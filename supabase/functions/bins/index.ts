// McGaw Lists — keeps the bin days up to date from Rushcliffe's "Find My Bin Day".
//
// Once a month the database calls this function (see supabase/bins.sql). It reads the council's
// lookup for the house, saves the next collection dates in the bin_schedule table (the app and the
// 3pm reminders read from there), and sends Mike a notification if anything has changed — or if
// the council's page couldn't be read, so it never fails silently.
//
// Deploy as an Edge Function named "bins" with Verify JWT OFF (the database calls it without a
// user sign-in). It only ever looks up this one address, and does nothing if it was run in the
// last 6 hours, so calling it again does no harm. No secrets needed.
import { createClient } from "npm:@supabase/supabase-js@2";

// deno-lint-ignore no-explicit-any
type Any = any;
const SITE = "https://selfservice.rushcliffe.gov.uk";
const FORM = `${SITE}/renderform.aspx?t=1242&k=86BDCD8DE8D868B9E23D10842A7A4FE0F1023CCA`;
const UPRN = "U3040022615"; // the house, from the council's address lookup
const TELL = ["mike"];      // who hears about changes or problems
const BINS: Record<string, { label: string; every: number; match: RegExp }> = {
  blue:   { label: "blue recycling bin", every: 14, match: /^blue/i },
  grey:   { label: "grey bin", every: 14, match: /^grey/i },
  glass:  { label: "glass bin (purple lid)", every: 42, match: /^glass/i },
  garden: { label: "green garden bin", every: 14, match: /^garden/i },
};

let fetcher: typeof fetch = fetch;
export const setFetch = (f: typeof fetch) => { fetcher = f; };
let db: Any = null;
export const setDb = (d: Any) => { db = d; };
const getDb = () => db ??= createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", { auth: { persistSession: false } });

const ukDate = (s: string) => { const [d, m, y] = s.split("/"); return `${y}-${m}-${d}`; };
const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

// "Your next grey bin collections will be 24/12/2026 and 07/01/2027" → { grey: ["2026-12-24", "2027-01-07"] }
export function parseBins(html: string) {
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
  const day = /normal collection day is:?\s*([A-Za-z]+)/i.exec(text)?.[1] ?? null;
  const bins: Record<string, string[]> = {};
  const re = /Your next (.+?) bin collections? (?:will be|is|are)\s*(\d{2}\/\d{2}\/\d{4})(?:\s*and\s*(\d{2}\/\d{2}\/\d{4}))?/gi;
  for (const m of text.matchAll(re)) {
    const key = Object.keys(BINS).find((k) => BINS[k].match.test(m[1].trim()));
    if (key) bins[key] = [m[2], m[3]].filter(Boolean).map(ukDate);
  }
  return { day, bins };
}

async function lookup() {
  // 1. Open the form (keeping its cookies), 2. post the address — the same two steps as the web page
  const jar = new Map<string, string>();
  const keep = (r: Response) => {
    const all = (r.headers as Any).getSetCookie?.() ?? [r.headers.get("set-cookie") ?? ""];
    for (const c of all) { const [kv] = String(c).split(";"); const i = kv.indexOf("="); if (i > 0) jar.set(kv.slice(0, i).trim(), kv.slice(i + 1)); }
  };
  const cookie = () => [...jar].map(([k, v]) => `${k}=${v}`).join("; ");
  const ua = { "User-Agent": "Mozilla/5.0 (McGaw family bin reminder)" };
  let url = FORM, page = "";
  for (let hop = 0; hop < 5; hop++) {
    const r = await fetcher(url, { redirect: "manual", headers: { ...ua, Cookie: cookie() } });
    keep(r);
    if (r.status >= 300 && r.status < 400 && r.headers.get("location")) { url = new URL(r.headers.get("location")!, url).toString(); continue; }
    if (!r.ok) throw new Error(`Council form returned ${r.status}`);
    page = await r.text();
    break;
  }
  const field = (name: string) => new RegExp(`name="${name}"[^>]*value="([^"]*)"`).exec(page)?.[1] ?? new RegExp(`value="([^"]*)"[^>]*name="${name}"`).exec(page)?.[1];
  const token = field("__RequestVerificationToken"), guid = field("FormGuid"), section = field("CurrentSectionID");
  if (!token || !guid) throw new Error("The council's form has changed (no token)");
  const addr = /id="(FF\d+)"[^>]*name="\1"[^>]*type="hidden"|name="(FF\d+)"[^>]*id="\2"/.exec(page);
  const ff = /id="(FF\d+)-text"/.exec(page)?.[1] ?? addr?.[1] ?? addr?.[2];
  if (!ff) throw new Error("The council's form has changed (no address box)");
  const body = new URLSearchParams({
    __RequestVerificationToken: token, FormGuid: guid, ObjectTemplateID: "1242", Trigger: "submit",
    CurrentSectionID: section ?? "", TriggerCtl: "", [ff]: UPRN, [`${ff}lbltxt`]: "Your address:", [`${ff}-text`]: "",
  });
  const r = await fetcher(`${SITE}/renderform/Form`, { method: "POST", headers: { ...ua, Cookie: cookie(), "Content-Type": "application/x-www-form-urlencoded", "X-Requested-With": "XMLHttpRequest" }, body });
  if (!r.ok) throw new Error(`Council lookup returned ${r.status}`);
  const res = parseBins(await r.text());
  if (!Object.keys(res.bins).length) throw new Error("Couldn't find any collection dates on the council's page");
  return res;
}

// Would the schedule we already had have said a bin goes out on this day?
const expected = (row: Any, d: string) => {
  if (!row) return false;
  if ((row.next_dates || []).includes(d)) return true;
  const last = [...(row.next_dates || [])].sort().pop();
  return (!last || d > last) && days(row.anchor, d) >= 0 && days(row.anchor, d) % row.every === 0;
};
const nice = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export async function check(force = false) {
  const sb = getDb();
  const { data: rows } = await sb.from("bin_schedule").select("*");
  const old = Object.fromEntries((rows || []).map((r: Any) => [r.bin, r]));
  const status = old._status;
  if (!force && status?.checked_at && Date.now() - Date.parse(status.checked_at) < 6 * 3600e3) return { skipped: true };
  const now = new Date().toISOString();
  try {
    const { day, bins } = await lookup();
    const changes: string[] = [];
    for (const [k, dates] of Object.entries(bins)) {
      const moved = dates.filter((d) => !expected(old[k], d));
      if (moved.length) changes.push(`${BINS[k].label}: ${dates.map(nice).join(", ")}`);
      const every = dates.length > 1 ? Math.max(7, Math.round(days(dates[0], dates[1]) / 7) * 7) : (old[k]?.every ?? BINS[k].every);
      await sb.from("bin_schedule").upsert({ bin: k, label: BINS[k].label, next_dates: dates, anchor: dates[dates.length - 1], every, day, checked_at: now });
    }
    for (const k of Object.keys(old)) if (k !== "_status" && !bins[k]) changes.push(`${old[k].label}: no longer listed`);
    await sb.from("bin_schedule").upsert({ bin: "_status", label: "ok", next_dates: [], anchor: now.slice(0, 10), every: 0, day, checked_at: now });
    if (changes.length && rows?.length) {
      await sb.from("notifications").insert(TELL.map((m) => ({ member: m, actor: null, kind: "bins", list_id: null, item_id: null,
        body: `🗑️ Rushcliffe have changed your bin days — ${changes.join("; ")}. The app and reminders are updated.` })));
    }
    return { ok: true, day, bins, changes };
  } catch (e) {
    const msg = (e as Error).message;
    console.error("bins", msg);
    // Say so (at most once every 3 weeks), so a broken check doesn't go unnoticed
    const lastWarn = status?.label?.startsWith("error") ? Date.parse(status.anchor) : 0;
    await sb.from("bin_schedule").upsert({ bin: "_status", label: "error: " + msg.slice(0, 200), next_dates: [], anchor: lastWarn && Date.now() - lastWarn < 21 * 864e5 ? status.anchor : now.slice(0, 10), every: 0, day: status?.day ?? null, checked_at: now });
    if (!lastWarn || Date.now() - lastWarn >= 21 * 864e5) {
      await sb.from("notifications").insert(TELL.map((m) => ({ member: m, actor: null, kind: "bins", list_id: null, item_id: null,
        body: `🗑️ Couldn't check Rushcliffe's bin days this month (${msg}). The app is still using the last dates it had.` })));
    }
    return { ok: false, error: msg };
  }
}

if (!Deno.env.get("BINS_TEST")) Deno.serve(async (req) => {
  const force = new URL(req.url).searchParams.get("force") === "1";
  const out = await check(force);
  return new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json" } });
});
