// McGaw Lists — Family dates as a calendar (.ics).
//
//   …/functions/v1/dates?k=KEY           everything from Family dates that's ticked for that person
//                                        (subscribe to it from iPhone Calendar, Outlook or Google)
//   …/functions/v1/dates?k=KEY&ids=a,b   just those dates (the app's "Add" button on an iPhone)
//
// KEY is a long random key each person gets from the app (table cal_tokens) — it only ever
// shows Family dates for that person, nothing else in the app.
//
// Deploy as an Edge Function named "dates" and turn "Verify JWT" OFF — calendar apps fetch it
// without signing in. Run supabase/dates.sql first. No secrets needed.
import { createClient } from "npm:@supabase/supabase-js@2";

// deno-lint-ignore no-explicit-any
type Any = any;
const sb = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", { auth: { persistSession: false } });

const CATS: Record<string, string> = { birthday: "Birthday", school: "School", holiday: "Holiday", appt: "Appointment", social: "Social", sport: "Sport & clubs", work: "Work", other: "Other" };
const esc = (s: unknown) => String(s ?? "").replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
const fold = (line: string) => { const cp = Array.from(line), out: string[] = []; for (let i = 0; i < cp.length; i += 70) out.push((i ? " " : "") + cp.slice(i, i + 70).join("")); return out.join("\r\n"); };
const day = (s: string) => s.replace(/-/g, "");
const plus = (d: string, time: string, mins: number) => {
  const [y, m, dd] = d.split("-").map(Number), [h, mi] = time.split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, dd, h, mi + mins)).toISOString().slice(0, 16).replace(/[-:]/g, "") + "00";
};
const nextDay = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return new Date(Date.UTC(y, m - 1, dd + 1)).toISOString().slice(0, 10); };
const TZ = ["BEGIN:VTIMEZONE", "TZID:Europe/London", "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0000", "TZOFFSETTO:+0100", "TZNAME:BST", "DTSTART:19700329T010000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT", "BEGIN:STANDARD", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0000", "TZNAME:GMT", "DTSTART:19701025T020000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD", "END:VTIMEZONE"];

export function buildIcs(items: Any[], names: Record<string, string>, calName = "McGaw family dates") {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//McGaw Lists//Family dates//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(calName)}`, "X-WR-TIMEZONE:Europe/London", "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H", ...TZ];
  for (const it of items) {
    const d = it.data || {};
    const end = d.endDate && d.endDate > it.due ? d.endDate : it.due;
    L.push("BEGIN:VEVENT", `UID:${it.id}@mcgaw-lists`, `DTSTAMP:${stamp}`, `SEQUENCE:${d.seq || 0}`, `SUMMARY:${esc(it.text)}`);
    if (d.time) {
      const s = plus(it.due, d.time, 0);
      let e = d.endTime ? plus(end, d.endTime, 0) : plus(it.due, d.time, 60);
      if (e <= s) e = plus(it.due, d.time, 60);
      L.push(`DTSTART;TZID=Europe/London:${s}`, `DTEND;TZID=Europe/London:${e}`);
    } else {
      L.push(`DTSTART;VALUE=DATE:${day(it.due)}`, `DTEND;VALUE=DATE:${day(nextDay(end))}`, "TRANSP:TRANSPARENT");
    }
    if (d.yearly) L.push("RRULE:FREQ=YEARLY");
    if (d.where) L.push(`LOCATION:${esc(d.where)}`);
    if (CATS[d.cat]) L.push(`CATEGORIES:${esc(CATS[d.cat])}`);
    L.push(`DESCRIPTION:${esc([it.notes, `Added by ${names[it.created_by] || "the family"} in McGaw Lists`].filter(Boolean).join("\n\n"))}`, "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}

const notFound = () => new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: { "Access-Control-Allow-Origin": "*" } });
  try {
    const u = new URL(req.url);
    const k = u.searchParams.get("k") || "";
    if (!/^[a-f0-9]{32,80}$/.test(k)) return notFound();
    const { data: tok } = await sb.from("cal_tokens").select("member").eq("token", k).maybeSingle();
    if (!tok) return notFound();
    const m = tok.member as string;
    const [{ data: lists }, { data: acc }, { data: mem }] = await Promise.all([
      sb.from("lists").select("id, owner").eq("type", "diary"),
      sb.from("list_access").select("list_id").eq("member", m),
      sb.from("members").select("id, name"),
    ]);
    const mine = new Set((acc || []).map((a: Any) => a.list_id));
    const ok = (lists || []).filter((l: Any) => l.owner === m || mine.has(l.id)).map((l: Any) => l.id);
    const names = Object.fromEntries((mem || []).map((x: Any) => [x.id, x.name]));
    let items: Any[] = [];
    if (ok.length) {
      let q = sb.from("items").select("id, text, notes, due, assignees, data, created_by").in("list_id", ok).not("due", "is", null).is("parent_id", null);
      const ids = (u.searchParams.get("ids") || "").split(",").filter((x) => /^[0-9a-f-]{36}$/i.test(x)).slice(0, 100);
      if (ids.length) q = q.in("id", ids);
      else {
        const since = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
        q = q.contains("assignees", [m]).or(`due.gte.${since},data->>yearly.eq.true`);
      }
      const { data, error } = await q;
      if (error) throw error;
      items = data || [];
    }
    const one = items.length === 1 && u.searchParams.get("ids");
    const file = one ? (String(items[0].text).replace(/[^\w\s'-]/g, "").trim().slice(0, 40) || "Date") : "McGaw family dates";
    return new Response(buildIcs(items, names), {
      headers: {
        "Content-Type": "text/calendar; charset=utf-8",
        "Content-Disposition": `inline; filename="${file}.ics"`,
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (e) {
    console.error(e);
    return new Response("Something went wrong", { status: 500 });
  }
});
