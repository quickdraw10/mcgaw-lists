// McGaw Lists — live bus departure board.
// Lady Bay, adj Primary School (Trent Boulevard), towards the city: NCT Green 11 / 11C.
//
// Data: first NCT's own stop page (the same "Due / 3 mins" as the screen at the stop); if that
// can't be read, the Bus Open Data Service (BODS). Timetables come from NCT's published TransXChange
// dataset (cached for a day); live bus positions come from BODS SIRI-VM every call (cached ~20s).
// BODS gives positions, not predictions, so "expected" times are estimates: each bus is matched to
// its timetabled journey, its lateness is worked out from where it is now, and that lateness is
// carried forward to this stop.
//
// Deploy as an Edge Function named "bus" (leave "Verify JWT" ON — the app calls it signed in).
// Secret: BODS_API_KEY. Run supabase/bus.sql once first (a small cache table).
import { createClient } from "npm:@supabase/supabase-js@2";
import { XMLParser } from "npm:fast-xml-parser@4.4.1";
import { Unzip, UnzipInflate } from "npm:fflate@0.8.2";

// deno-lint-ignore no-explicit-any
type Any = any;
const env = (k: string) => Deno.env.get(k) ?? "";
const BODS = "https://data.bus-data.dft.gov.uk/api/v1";
const NAPTAN = "https://naptan.api.dft.gov.uk/v1/access-nodes";
export const CFG = {
  stop: "3300RU0481",
  stopName: "Lady Bay, Primary School",
  towards: "City Centre",
  noc: "NCTR",
  lines: ["11", "11C"],
  // A box around Lady Bay, Trent Bridge and the city centre (lon/lat)
  box: [-1.165, 52.925, -1.105, 52.962],
};
const TZ = "Europe/London";

function serviceKey() {
  const k = env("SUPABASE_SERVICE_ROLE_KEY");
  if (k) return k;
  try { const j = JSON.parse(env("SUPABASE_SECRET_KEYS")); return (j.default ?? Object.values(j)[0]) as string; } catch { return ""; }
}
let db: Any = null;
export function setDb(x: Any) { db = x; }
const getDb = () => db ?? (db = createClient(env("SUPABASE_URL"), serviceKey(), { auth: { persistSession: false } }));
let fetcher: typeof fetch = (...a) => fetch(...a);
export function setFetch(f: typeof fetch) { fetcher = f; }

const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", removeNSPrefix: true, parseTagValue: false, trimValues: true });
const arr = <T>(x: T | T[] | undefined | null): T[] => (x == null ? [] : Array.isArray(x) ? x : [x]);
const txt = (x: Any): string => (x == null ? "" : typeof x === "object" ? String(x["#text"] ?? "") : String(x));

/* ---------- time helpers (UK local) ---------- */
export function londonParts(d: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", weekday: "short", hour12: false }).formatToParts(d).map((x) => [x.type, x.value]));
  return { ymd: `${p.year}-${p.month}-${p.day}`, mins: (+p.hour % 24) * 60 + +p.minute + +p.second / 60, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday) };
}
// Local "YYYY-MM-DD" + minutes after midnight → a real Date (handles BST)
export function atLondon(ymd: string, mins: number) {
  const guess = new Date(`${ymd}T00:00:00Z`).getTime() + mins * 60000;
  const off = londonParts(new Date(guess)).mins - (((mins % 1440) + 1440) % 1440);
  const o = ((off + 720) % 1440 + 1440) % 1440 - 720; // -12h..+12h
  return new Date(guess - o * 60000);
}
const addDays = (ymd: string, n: number) => { const d = new Date(`${ymd}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export function durSecs(s: string) {
  const m = /P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?/.exec(s || "");
  return m ? (+(m[1] || 0)) * 86400 + (+(m[2] || 0)) * 3600 + (+(m[3] || 0)) * 60 + +(m[4] || 0) : 0;
}
const hhmm = (t: string) => { const [h, m, s] = (t || "0:0").split(":").map(Number); return h * 60 + m + (s || 0) / 60; };

/* ---------- TransXChange (timetables) ---------- */
type Pattern = { id: string; stops: string[]; offsets: number[]; dest: string };
type Journey = { line: string; dest: string; dep: number; pattern: string; atStop: number; code: string; days: Any; origin: string };
export type Schedule = { journeys: Journey[]; patterns: Record<string, Pattern>; stops: Record<string, { name: string; lat?: number; lon?: number }> };

const DAY_KEYS: Record<string, number[]> = {
  Monday: [1], Tuesday: [2], Wednesday: [3], Thursday: [4], Friday: [5], Saturday: [6], Sunday: [0],
  MondayToFriday: [1, 2, 3, 4, 5], MondayToSaturday: [1, 2, 3, 4, 5, 6], MondayToSunday: [0, 1, 2, 3, 4, 5, 6],
  Weekend: [0, 6], NotSaturday: [0, 1, 2, 3, 4, 5], NotSunday: [1, 2, 3, 4, 5, 6],
};
function profileDays(op: Any): { days: number[]; off: [string, string][]; on: [string, string][] } | null {
  if (!op) return null;
  const dow = op.RegularDayType?.DaysOfWeek;
  let days: number[] = [];
  if (dow && typeof dow === "object") for (const k of Object.keys(dow)) days.push(...(DAY_KEYS[k] || []));
  if (op.RegularDayType?.HolidaysOnly !== undefined) days = [];
  const ranges = (x: Any) => arr(x?.DateRange).map((r: Any) => [txt(r.StartDate), txt(r.EndDate) || txt(r.StartDate)] as [string, string]);
  return { days: [...new Set(days)], off: ranges(op.SpecialDaysOperation?.DaysOfNonOperation), on: ranges(op.SpecialDaysOperation?.DaysOfOperation) };
}
export function runsOn(days: Any, ymd: string, dow: number) {
  if (!days) return true;
  if (days.on.some(([a, b]: string[]) => ymd >= a && ymd <= b)) return true;
  if (days.off.some(([a, b]: string[]) => ymd >= a && ymd <= b)) return false;
  return days.days.includes(dow);
}

export function parseTxc(text: string, stopCode: string, lines: string[], into?: Schedule): Schedule {
  const out: Schedule = into ?? { journeys: [], patterns: {}, stops: {} };
  const doc = xml.parse(text).TransXChange;
  if (!doc) return out;
  for (const sp of arr(doc.StopPoints?.AnnotatedStopPointRef)) out.stops[txt(sp.StopPointRef)] = { name: txt(sp.CommonName) };
  for (const sp of arr(doc.StopPoints?.StopPoint)) {
    const code = txt(sp.AtcoCode);
    const loc = sp.Place?.Location?.Translation ?? sp.Place?.Location;
    out.stops[code] = { name: txt(sp.Descriptor?.CommonName), lat: loc?.Latitude ? +txt(loc.Latitude) : undefined, lon: loc?.Longitude ? +txt(loc.Longitude) : undefined };
  }
  // Sections: list of timing links
  const sections: Record<string, Any[]> = {};
  for (const s of arr(doc.JourneyPatternSections?.JourneyPatternSection)) sections[s["@id"]] = arr(s.JourneyPatternTimingLink);
  const linkTimes: Record<string, { run: number; waitFrom: number; waitTo: number }> = {};
  for (const svc of arr(doc.Services?.Service)) {
    const lineNames: Record<string, string> = {};
    for (const ln of arr(svc.Lines?.Line)) lineNames[ln["@id"]] = txt(ln.LineName);
    if (!Object.values(lineNames).some((n) => lines.includes(n))) continue;
    const svcDays = profileDays(svc.OperatingProfile);
    const svcStart = txt(svc.OperatingPeriod?.StartDate), svcEnd = txt(svc.OperatingPeriod?.EndDate);
    const pats: Record<string, { stops: string[]; offsets: number[]; dest: string; links: Any[] }> = {};
    for (const jp of arr(svc.StandardService?.JourneyPattern)) {
      const links = arr(jp.JourneyPatternSectionRefs).flatMap((r: Any) => sections[txt(r)] || []);
      const stops: string[] = [], offsets: number[] = [];
      let t = 0;
      links.forEach((lk: Any, i: number) => {
        const from = txt(lk.From?.StopPointRef), to = txt(lk.To?.StopPointRef);
        if (i === 0) { stops.push(from); offsets.push(t); }
        t += durSecs(txt(lk.From?.WaitTime)) / 60;
        t += durSecs(txt(lk.RunTime)) / 60;
        stops.push(to); offsets.push(t);
        t += durSecs(txt(lk.To?.WaitTime)) / 60;
        linkTimes[lk["@id"]] = { run: durSecs(txt(lk.RunTime)) / 60, waitFrom: durSecs(txt(lk.From?.WaitTime)) / 60, waitTo: durSecs(txt(lk.To?.WaitTime)) / 60 };
      });
      pats[jp["@id"]] = { stops, offsets, dest: txt(jp.DestinationDisplay), links };
    }
    for (const vj of arr(doc.VehicleJourneys?.VehicleJourney)) {
      if (txt(vj.ServiceRef) !== txt(svc.ServiceCode)) continue;
      const line = lineNames[txt(vj.LineRef)] || Object.values(lineNames)[0];
      if (!lines.includes(line)) continue;
      const p = pats[txt(vj.JourneyPatternRef)];
      if (!p) continue;
      const idx = p.stops.indexOf(stopCode);
      if (idx < 0 || idx === p.stops.length - 1) continue; // doesn't call here (or terminates here)
      const dep = hhmm(txt(vj.DepartureTime));
      // Journey-level run-time overrides (VehicleJourneyTimingLink), if any
      let offsets = p.offsets;
      const vtl = arr(vj.VehicleJourneyTimingLink);
      if (vtl.length) {
        const over: Record<string, Any> = {};
        for (const v of vtl) over[txt(v.JourneyPatternTimingLinkRef)] = v;
        offsets = []; let t = 0;
        p.links.forEach((lk: Any, i: number) => {
          const o = over[lk["@id"]], base = linkTimes[lk["@id"]];
          if (i === 0) offsets.push(t);
          t += o?.From?.WaitTime ? durSecs(txt(o.From.WaitTime)) / 60 : base.waitFrom;
          t += o?.RunTime ? durSecs(txt(o.RunTime)) / 60 : base.run;
          offsets.push(t);
          t += o?.To?.WaitTime ? durSecs(txt(o.To.WaitTime)) / 60 : base.waitTo;
        });
      }
      const pid = `${txt(vj.JourneyPatternRef)}:${vtl.length ? txt(vj.VehicleJourneyCode) : "std"}`;
      if (!out.patterns[pid]) out.patterns[pid] = { id: pid, stops: p.stops, offsets, dest: p.dest };
      const vjDays = profileDays(vj.OperatingProfile) ?? svcDays;
      out.journeys.push({
        line, dest: txt(vj.DestinationDisplay) || p.dest || txt(svc.StandardService?.Destination) || "Nottingham",
        dep, pattern: pid, atStop: dep + offsets[idx], code: txt(vj.Operational?.TicketMachine?.JourneyCode) || txt(vj.VehicleJourneyCode),
        days: vjDays ? { ...vjDays, start: svcStart, end: svcEnd } : { days: [0, 1, 2, 3, 4, 5, 6], off: [], on: [], start: svcStart, end: svcEnd },
        origin: p.stops[0],
      });
    }
  }
  return out;
}

async function bodsJson(path: string) {
  const r = await fetcher(`${BODS}${path}${path.includes("?") ? "&" : "?"}api_key=${env("BODS_API_KEY")}`);
  if (r.status === 401 || r.status === 403) throw new Error("The Bus Open Data key isn’t right — check BODS_API_KEY in Supabase");
  if (!r.ok) throw new Error(`Bus Open Data error ${r.status}`);
  return r.json();
}

// NCT's published timetables that include Green 11 / 11C (BODS lists the lines in each dataset)
async function datasetsFor(): Promise<Any[]> {
  const list = await bodsJson(`/dataset/?noc=${CFG.noc}&status=published&limit=25`);
  const all = arr(list.results).filter((d: Any) => d.url);
  if (!all.length) throw new Error("No NCT timetable found on Bus Open Data");
  const ours = all.filter((d: Any) => arr(d.lines).some((l: Any) => CFG.lines.includes(String(l))));
  return ours.length ? ours : all;
}
const stampOf = (ds: Any[]) => ds.map((d: Any) => `${d.id}:${d.modified ?? d.created ?? ""}`).sort().join("|");

// Download the timetable(s) and keep only Green 11 / 11C — one dataset at a time, and only the
// files named after line 11, so it stays well inside the function's memory and CPU limits
async function buildSchedule(datasets: Any[]): Promise<Schedule> {
  const sched: Schedule = { journeys: [], patterns: {}, stops: {} };
  const want = new RegExp(`<LineName>\\s*(${CFG.lines.join("|")})\\s*</LineName>`);
  const byName = new RegExp(`(^|[^0-9A-Za-z])(${CFG.lines.join("|")})([^0-9A-Za-z]|$)`, "i");
  const scan = (buf: Uint8Array, nameOk: (n: string) => boolean) => {
    if (buf[0] !== 0x50) { const t = new TextDecoder().decode(buf); if (want.test(t)) parseTxc(t, CFG.stop, CFG.lines, sched); return; }
    const uz = new Unzip();
    uz.register(UnzipInflate);
    uz.onfile = (f) => {
      if (!/\.xml$/i.test(f.name) || !nameOk(f.name.split("/").pop() || f.name)) return;
      const chunks: Uint8Array[] = [];
      f.ondata = (err, chunk, final) => {
        if (err) return;
        chunks.push(chunk);
        if (final) {
          const all = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
          let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
          const t = new TextDecoder().decode(all);
          if (want.test(t) && t.includes(CFG.stop)) parseTxc(t, CFG.stop, CFG.lines, sched);
        }
      };
      f.start();
    };
    uz.push(buf, true); // UnzipInflate works synchronously, so every file has been read by now
  };
  for (const d of datasets) {
    const r = await fetcher(d.url);
    if (!r.ok) continue;
    const before = sched.journeys.length;
    const buf = new Uint8Array(await r.arrayBuffer());
    scan(buf, (n) => byName.test(n));
    // Files not named by line? Only then read the rest — and only in a dataset that says it has line 11
    if (sched.journeys.length === before && arr(d.lines).some((l: Any) => CFG.lines.includes(String(l)))) scan(buf, (n) => !byName.test(n));
  }
  if (!sched.journeys.length) throw new Error("Couldn’t find Green 11 times for this stop in NCT’s timetable");
  await addStopLocations(sched);
  return sched;
}
async function addStopLocations(s: Schedule) {
  const need = new Set(Object.values(s.patterns).flatMap((p) => p.stops).filter((c) => !(s.stops[c]?.lat)));
  if (!need.size) return;
  try {
    const r = await fetcher(`${NAPTAN}?atcoAreaCodes=330&dataFormat=csv`);
    if (!r.ok) return;
    const lines = (await r.text()).split(/\r?\n/);
    const head = lines[0].split(",").map((h) => h.replace(/"/g, ""));
    const iA = head.indexOf("ATCOCode"), iLat = head.indexOf("Latitude"), iLon = head.indexOf("Longitude"), iN = head.indexOf("CommonName");
    for (const ln of lines.slice(1)) {
      const c = ln.split(",").map((x) => x.replace(/"/g, ""));
      if (!need.has(c[iA])) continue;
      s.stops[c[iA]] = { ...(s.stops[c[iA]] || { name: c[iN] }), lat: +c[iLat], lon: +c[iLon] };
    }
  } catch { /* stop locations are only used to fine-tune live estimates */ }
}

/* ---------- cache ----------
   The timetable is kept in bus_cache and only rebuilt when NCT publish a new one. The board never
   waits for a rebuild: it uses the saved copy and checks for a new timetable in the background
   (at most every 12 hours, and not again for 2 hours if a check fails). */
const memo: { sched?: { at: number; s: Schedule }; live?: { at: number; v: Any[] }; nct?: { at: number; v: Any[] | null } } = {};
const H = 3600e3;
async function saveCache(data: Any) {
  await getDb().from("bus_cache").upsert({ key: "schedule", data, updated_at: new Date().toISOString() });
}
const later = (p: Promise<unknown>) => {
  const q = p.catch((e) => console.error("timetable refresh", e));
  // deno-lint-ignore no-explicit-any
  (globalThis as any).EdgeRuntime?.waitUntil?.(q);
};
async function refresh(cached: Any) {
  const ds = await datasetsFor();
  const stamp = stampOf(ds);
  if (cached?.s && cached.stamp === stamp) { await saveCache({ ...cached, checkedAt: new Date().toISOString(), tryingAt: null }); return cached.s as Schedule; }
  const s = await buildSchedule(ds);
  await saveCache({ stop: CFG.stop, s, stamp, checkedAt: new Date().toISOString(), tryingAt: null });
  return s;
}
async function schedule(): Promise<Schedule> {
  if (memo.sched && Date.now() - memo.sched.at < H) return memo.sched.s;
  const { data } = await getDb().from("bus_cache").select("*").eq("key", "schedule");
  const row = data?.[0];
  const cached = row?.data?.stop === CFG.stop && row.data.s?.journeys?.length ? row.data : null;
  if (cached) {
    memo.sched = { at: Date.now(), s: cached.s };
    const checked = Date.parse(cached.checkedAt || row.updated_at || 0);
    const trying = Date.parse(cached.tryingAt || 0);
    if (Date.now() - checked > 12 * H && !(Date.now() - trying < 2 * H)) {
      await saveCache({ ...cached, tryingAt: new Date().toISOString() });
      later(refresh(cached));
    }
    return cached.s;
  }
  // First run: nothing saved yet, so build it now
  const s = await refresh(null);
  memo.sched = { at: Date.now(), s };
  return s;
}

/* ---------- live positions (SIRI-VM) ---------- */
export function parseSiri(text: string) {
  const d = xml.parse(text)?.Siri?.ServiceDelivery?.VehicleMonitoringDelivery;
  return arr(d).flatMap((x: Any) => arr(x.VehicleActivity)).map((a: Any) => {
    const j = a.MonitoredVehicleJourney || {};
    return {
      at: Date.parse(txt(a.RecordedAtTime)), line: txt(j.PublishedLineName) || txt(j.LineRef), dir: txt(j.DirectionRef),
      origin: txt(j.OriginRef), dest: txt(j.DestinationRef), destName: txt(j.DestinationName),
      originDep: txt(j.OriginAimedDepartureTime), lat: +txt(j.VehicleLocation?.Latitude), lon: +txt(j.VehicleLocation?.Longitude),
      code: txt(j.FramedVehicleJourneyRef?.DatedVehicleJourneyRef) || txt(j.VehicleJourneyRef), vehicle: txt(j.VehicleRef),
    };
  }).filter((v: Any) => CFG.lines.includes(v.line) && isFinite(v.lat) && isFinite(v.lon));
}
async function live(): Promise<Any[]> {
  if (memo.live && Date.now() - memo.live.at < 20000) return memo.live.v;
  const r = await fetcher(`${BODS}/datafeed/?operatorRef=${CFG.noc}&boundingBox=${CFG.box.join(",")}&api_key=${env("BODS_API_KEY")}`);
  if (r.status === 401 || r.status === 403) throw new Error("The Bus Open Data key isn’t right — check BODS_API_KEY in Supabase");
  const v = r.ok ? parseSiri(await r.text()) : [];
  memo.live = { at: Date.now(), v };
  return v;
}

/* ---------- NCT's own stop page: the same "Due / 3 mins" as the screen at the stop ----------
   NCT publish no feed for this, so we read their public stop page (nctx.co.uk/stops/<stop>).
   If the page can't be read or its layout changes, the board falls back to the estimates below. */
const NCT_PAGES = (stop: string) => [`https://www.nctx.co.uk/stops/${stop}`, `https://apps.nctx.co.uk/stops/${stop}`];
const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&(#39|#x27|rsquo|lsquo);/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
export function nctWhen(text: string, now: Date): Date | null {
  const t = text.trim().toLowerCase();
  if (/^due\b|^now\b/.test(t)) return now;
  const m = /^(\d+)\s*min/.exec(t);
  if (m) return new Date(now.getTime() + +m[1] * 60000);
  const c = /^(\d{1,2}):(\d{2})/.exec(t);
  if (c) {
    const { ymd, mins } = londonParts(now);
    let at = +c[1] * 60 + +c[2];
    if (at < mins - 120) at += 1440; // e.g. 00:10 seen at 23:50 is tomorrow
    return atLondon(ymd, at);
  }
  return null;
}
export function parseNct(html: string, now = new Date()) {
  const out: { line: string; dest: string; text: string; live: boolean; when: Date }[] = [];
  const push = (line: string, dest: string, text: string, live: boolean) => { const when = nctWhen(text, now); if (line && when) out.push({ line: line.trim(), dest: dest.trim(), text: text.trim(), live, when }); };
  // 1. The departure board's markup: one "single-visit" block per bus
  for (const b of html.split(/class="[^"]*\bsingle-visit\b(?!__)[^"]*"/).slice(1)) {
    const g = (cls: string) => { const m = new RegExp(`class="[^"]*${cls}[^"]*"[^>]*>([\\s\\S]*?)</(?:p|div|span|time)>`).exec(b); return m ? strip(m[1]) : ""; };
    const exp = g("single-visit__time--expected"), aim = g("single-visit__time--aimed");
    push(g("single-visit__name"), g("single-visit__description"), exp || aim, !!exp);
  }
  // 2. Or the screen-reader text: "Service - 11. Destination - City. Departure time - 3 mins. Departure 1 of 30. Live."
  if (!out.length) {
    const re = /Service\s*-\s*([^.]+?)\.\s*Destination\s*-\s*(.+?)\.\s*Departure time\s*-\s*([^.]+?)\.(?:\s*Departure \d+ of \d+\.)?\s*(Live|Scheduled)/gi;
    for (const m of strip(html).matchAll(re)) push(m[1], m[2], m[3], /live/i.test(m[4]));
  }
  return out;
}
async function nct(now: Date) {
  if (memo.nct && Date.now() - memo.nct.at < 20000) return memo.nct.v;
  let parsed: ReturnType<typeof parseNct> | null = null;
  for (const url of NCT_PAGES(CFG.stop)) {
    try {
      const r = await fetcher(url, { headers: { "User-Agent": "Mozilla/5.0 (McGaw family bus board)", "Accept": "text/html" } });
      if (!r.ok) { console.warn("nct page", url, r.status); continue; }
      parsed = parseNct(await r.text(), now);
      console.log("nct page", url, "departures read:", parsed.length);
      if (parsed.length) break;
    } catch (e) { console.warn("nct page", url, (e as Error).message); }
  }
  const v = parsed && parsed.length ? parsed.filter((d) => CFG.lines.includes(d.line.toUpperCase())) : null;
  memo.nct = { at: Date.now(), v };
  return v;
}

/* ---------- the board ---------- */
const metres = (a: { lat?: number; lon?: number }, b: { lat?: number; lon?: number }) => {
  if (a.lat == null || b.lat == null) return Infinity;
  const k = Math.PI / 180, x = (b.lon! - a.lon!) * k * Math.cos(((a.lat + b.lat) / 2) * k), y = (b.lat - a.lat) * k;
  return Math.sqrt(x * x + y * y) * 6371000;
};

export function board(s: Schedule, vehicles: Any[], now = new Date(), count = 6) {
  const { ymd: today, mins: nowM } = londonParts(now);
  const out: Any[] = [];
  // today (and after-midnight journeys from yesterday), then tomorrow if it's late
  for (const [day, shift] of [[addDays(today, -1), -1440], [today, 0], [addDays(today, 1), 1440]] as [string, number][]) {
    const dow = new Date(`${day}T12:00:00Z`).getUTCDay();
    for (const j of s.journeys) {
      if (j.days.start && day < j.days.start) continue;
      if (j.days.end && day > j.days.end) continue;
      if (!runsOn(j.days, day, dow)) continue;
      const t = j.atStop + shift; // minutes relative to today's midnight
      if (t < nowM - 30 || t > nowM + 24 * 60) continue;
      out.push({ j, day, t });
    }
  }
  out.sort((a, b) => a.t - b.t);
  const used = new Set<string>();
  const rows: Any[] = [];
  for (const { j, day, t } of out) {
    const sched = atLondon(day, j.atStop);
    const p = s.patterns[j.pattern];
    const idx = p.stops.indexOf(CFG.stop);
    // Match a live bus to this journey: same line, same timetabled start time (and journey code if given)
    const depLocal = (v: Any) => { if (!v.originDep) return NaN; const lp = londonParts(new Date(v.originDep)); return lp.ymd === day ? lp.mins : NaN; };
    const v = vehicles.find((x) => !used.has(x.vehicle) && x.line === j.line && Math.abs(depLocal(x) - j.dep) < 1.5);
    let expected: Date | null = null, departed = false, live = false;
    if (v && now.getTime() - v.at < 6 * 60000) {
      // Where is it along the route? Nearest timetabled stop to the bus.
      let best = -1, bestD = Infinity;
      p.stops.forEach((code, i) => { const d = metres(v, s.stops[code] || {}); if (d < bestD) { bestD = d; best = i; } });
      if (best >= 0 && bestD < 700) {
        used.add(v.vehicle); live = true;
        if (best > idx) departed = true;
        else {
          const shouldBeThere = atLondon(day, j.dep + p.offsets[best]).getTime();
          const late = Math.max(-3, Math.min(60, (v.at - shouldBeThere) / 60000)); // minutes late at its current stop
          expected = new Date(Math.max(now.getTime(), sched.getTime() + late * 60000));
        }
      } else if (bestD === Infinity) {
        // No stop locations: still say it's on its way, at the timetabled time
        used.add(v.vehicle); live = true; expected = sched;
      }
    }
    const when = expected ?? sched;
    if (departed || when.getTime() < now.getTime() - 60000) continue;
    rows.push({ line: j.line, dest: tidyDest(j.dest), scheduled: sched.toISOString(), expected: expected?.toISOString() ?? null, live, vehicle: live ? v?.vehicle : null });
    if (rows.length >= count) break;
  }
  return rows;
}
const tidyDest = (d: string) => (/nottingham|city|victoria|broad ?marsh|centre/i.test(d) ? "City Centre" : d);

async function handle(req: Request) {
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
  if (!env("BODS_API_KEY")) return json({ error: "Add your Bus Open Data key (BODS_API_KEY) in Supabase" }, 400);
  try {
    const now = new Date();
    const head = { stop: CFG.stopName, towards: CFG.towards, updated: now.toISOString() };
    // 1. NCT's own predictions — what the screen at the stop shows
    const fromNct = await nct(now);
    if (fromNct && fromNct.length) {
      const rows: Any[] = fromNct.filter((d) => d.when.getTime() >= now.getTime() - 60000).sort((a, b) => a.when.getTime() - b.when.getTime()).slice(0, 6)
        .map((d) => ({ line: d.line, dest: d.dest || "City", scheduled: d.when.toISOString(), expected: d.live ? d.when.toISOString() : null, live: d.live, vehicle: null }));
      // Fewer than a few buses listed? Top up with later timetable times
      if (rows.length < 4) {
        try {
          const last = rows.length ? Date.parse(rows[rows.length - 1].scheduled) : 0;
          for (const r of board(await schedule(), [], now, 8)) if (rows.length < 6 && Date.parse(r.scheduled) > last + 90000) rows.push({ ...r, expected: null, live: false });
        } catch (e) { console.warn("timetable top-up", (e as Error).message); }
      }
      return json({ ...head, live: true, source: "nct", departures: rows });
    }
    // 2. Otherwise our own estimate from the timetable and bus positions
    const s = await schedule();
    let vehicles: Any[] = [], liveOk = true;
    try { vehicles = await live(); } catch (e) { liveOk = false; console.warn("live", (e as Error).message); }
    return json({ ...head, live: liveOk, source: "bods", departures: board(s, vehicles, now) });
  } catch (e) {
    console.error(e);
    return json({ error: (e as Error).message || "Couldn’t get bus times" }, 500);
  }
}
export { handle };
if (!Deno.env.get("BUS_TEST")) Deno.serve(handle);
