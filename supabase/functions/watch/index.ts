// McGaw Lists — Watchlist helper
//  • Films & series: TMDB (UK age rating, where to watch in the UK, logos)
//  • Sport & live events: Claude with web search finds fixtures, UK times and UK TV channels
//  • Reads & listens: books (Open Library), audiobooks and podcasts (Apple's UK store) — no keys needed
// Secrets: TMDB_TOKEN (TMDB "API Read Access Token" or v3 API key), ANTHROPIC_API_KEY (already set for Outlook)
// Deploy with "Verify JWT" ON — only signed-in family members can use it.
import { createClient } from "npm:@supabase/supabase-js@2";

type Any = any; // deno-lint-ignore no-explicit-any
const env = (k: string) => Deno.env.get(k) ?? "";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

let fetcher: typeof fetch = (...a) => fetch(...a);
export const setFetch = (f: typeof fetch) => { fetcher = f; };
let db: Any = null;
export const setDb = (d: Any) => { db = d; };
const serviceKey = () => {
  const k = env("SUPABASE_SERVICE_ROLE_KEY");
  if (k) return k;
  try { const j = JSON.parse(env("SUPABASE_SECRET_KEYS")); return (j.default ?? Object.values(j)[0]) as string; } catch { return ""; }
};
const getDb = () => db ?? (db = createClient(env("SUPABASE_URL"), serviceKey(), { auth: { persistSession: false } }));
let nowFn = () => new Date();
export const setNow = (f: () => Date) => { nowFn = f; };

/* ---------- Cache (table watch_cache; works without it too) ---------- */
async function cacheGet(key: string, maxAgeH: number) {
  try {
    const { data } = await getDb().from("watch_cache").select("data,updated_at").eq("key", key).maybeSingle();
    if (data && nowFn().getTime() - new Date(data.updated_at).getTime() < maxAgeH * 3600e3) return data.data;
  } catch { /* no cache table */ }
  return null;
}
async function cachePut(key: string, data: unknown) {
  try { await getDb().from("watch_cache").upsert({ key, data, updated_at: nowFn().toISOString() }); } catch { /* */ }
}

/* ---------- TMDB ---------- */
const TMDB = "https://api.themoviedb.org/3";
async function tmdb(path: string) {
  const tok = env("TMDB_TOKEN").trim();
  if (!tok) throw new Error("Add your TMDB key (TMDB_TOKEN) in Supabase to search films and series");
  const v3 = /^[0-9a-f]{32}$/i.test(tok);
  const url = `${TMDB}${path}${path.includes("?") ? "&" : "?"}language=en-GB${v3 ? `&api_key=${tok}` : ""}`;
  const r = await fetcher(url, { headers: v3 ? {} : { Authorization: `Bearer ${tok}`, accept: "application/json" } });
  if (r.status === 401) throw new Error("TMDB didn’t accept the key — check TMDB_TOKEN in Supabase");
  if (!r.ok) throw new Error(`TMDB error ${r.status}`);
  return await r.json();
}
const img = (p: string | null, size = "w185") => (p ? `https://image.tmdb.org/t/p/${size}${p}` : null);

export async function search(q: string) {
  q = String(q || "").trim();
  if (!q) return { results: [] };
  const j = await tmdb(`/search/multi?query=${encodeURIComponent(q)}&region=GB&include_adult=false`);
  const results = (j.results || []).filter((r: Any) => r.media_type === "movie" || r.media_type === "tv").slice(0, 8).map((r: Any) => ({
    id: r.id, type: r.media_type,
    title: r.title || r.name,
    year: (r.release_date || r.first_air_date || "").slice(0, 4),
    poster: img(r.poster_path, "w154"),
    overview: (r.overview || "").slice(0, 220),
  }));
  return { results };
}

// UK certificate from TMDB's release info
export function ukRating(type: string, d: Any): string {
  if (type === "movie") {
    const gb = (d.release_dates?.results || []).find((x: Any) => x.iso_3166_1 === "GB");
    const rel = (gb?.release_dates || []).filter((x: Any) => x.certification);
    rel.sort((a: Any, b: Any) => ([3, 2, 4, 5, 6, 1].indexOf(a.type) - [3, 2, 4, 5, 6, 1].indexOf(b.type)));
    return tidyCert(rel[0]?.certification || "");
  }
  const gb = (d.content_ratings?.results || []).find((x: Any) => x.iso_3166_1 === "GB");
  return tidyCert(gb?.rating || "");
}
function tidyCert(c: string) {
  c = c.trim().toUpperCase();
  if (["U", "PG", "12A", "12", "15", "18", "R18"].includes(c)) return c;
  if (c === "UC") return "U";
  return "";
}

const KIND_ORDER: Record<string, number> = { flatrate: 0, free: 1, ads: 2, rent: 3, buy: 4 };
const KIND_LABEL: Record<string, string> = { flatrate: "stream", free: "free", ads: "free", rent: "rent", buy: "buy" };
export function ukWhere(d: Any) {
  const gb = d["watch/providers"]?.results?.GB;
  if (!gb) return { where: [], link: null };
  const seen = new Set<string>();
  const where: Any[] = [];
  for (const k of Object.keys(KIND_ORDER).sort((a, b) => KIND_ORDER[a] - KIND_ORDER[b])) {
    for (const p of (gb[k] || []).sort((a: Any, b: Any) => a.display_priority - b.display_priority)) {
      const name = tidyProvider(p.provider_name);
      if (seen.has(name)) continue;
      seen.add(name);
      where.push({ name, logo: img(p.logo_path, "w92"), how: KIND_LABEL[k] });
    }
  }
  return { where: where.slice(0, 10), link: gb.link || null };
}
const tidyProvider = (n: string) => n.replace(/ Amazon Channel$/i, " (Prime channel)").replace(/^Amazon Prime Video with Ads$/i, "Amazon Prime Video").replace(/^Netflix Standard with Ads$/i, "Netflix").replace(/^Disney Plus$/i, "Disney+").replace(/^Apple TV Plus$/i, "Apple TV+").replace(/^Paramount Plus$/i, "Paramount+");

export async function details(id: number, type: string) {
  if (!["movie", "tv"].includes(type)) throw new Error("Unknown type");
  const extra = type === "movie" ? "release_dates" : "content_ratings";
  const d = await tmdb(`/${type}/${id}?append_to_response=${extra},watch/providers`);
  const { where, link } = ukWhere(d);
  return {
    id, type,
    kind: type === "movie" ? "film" : "series",
    title: d.title || d.name,
    year: (d.release_date || d.first_air_date || "").slice(0, 4),
    released: d.release_date || null,
    poster: img(d.poster_path, "w185"),
    overview: (d.overview || "").slice(0, 400),
    runtime: d.runtime || (d.episode_run_time || [])[0] || null,
    seasons: d.number_of_seasons || null,
    genres: (d.genres || []).map((g: Any) => g.name).slice(0, 3),
    rating: ukRating(type, d),
    where, link,
  };
}

// Logos for UK services (used to show a logo for services typed in by hand)
export async function providers() {
  const hit = await cacheGet("providers-gb", 24 * 7);
  if (hit) return hit;
  const [m, t] = await Promise.all([tmdb("/watch/providers/movie?watch_region=GB"), tmdb("/watch/providers/tv?watch_region=GB")]);
  const out: Record<string, string> = {};
  for (const p of [...(m.results || []), ...(t.results || [])]) {
    const n = tidyProvider(p.provider_name);
    if (!out[n] && p.logo_path) out[n] = img(p.logo_path, "w92")!;
  }
  const res = { logos: out };
  await cachePut("providers-gb", res);
  return res;
}

/* ---------- Claude with web search: fixtures & UK channels ---------- */
const AI = "https://api.anthropic.com/v1/messages";
async function claude(prompt: string, maxSearches = 8) {
  const key = env("ANTHROPIC_API_KEY");
  if (!key) throw new Error("Add ANTHROPIC_API_KEY in Supabase to look up fixtures");
  const messages: Any[] = [{ role: "user", content: prompt }];
  let text = "";
  for (let turn = 0; turn < 4; turn++) {
    const r = await fetcher(AI, {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: env("WATCH_MODEL") || "claude-sonnet-5-5",
        max_tokens: 12000,
        tools: [{ type: env("WATCH_SEARCH_TOOL") || "web_search_20250305", name: "web_search", max_uses: maxSearches, user_location: { type: "approximate", country: "GB", city: "Nottingham", timezone: "Europe/London" } }],
        messages,
      }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j?.error?.message ? `Claude: ${j.error.message}` : `Claude error ${r.status}`);
    const blocks = j.content || [];
    text = blocks.filter((b: Any) => b.type === "text").map((b: Any) => b.text).join("\n") || text;
    if (j.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: blocks });
  }
  return text;
}
// Pull the JSON array out of Claude's answer, even if it's wrapped in words or cut short
export function readArray(text: string): Any[] {
  const s = text.indexOf("["), e = text.lastIndexOf("]");
  if (s >= 0 && e > s) { try { const a = JSON.parse(text.slice(s, e + 1)); if (Array.isArray(a)) return a; } catch { /* salvage below */ } }
  const out: Any[] = [];
  for (const m of text.matchAll(/\{[^{}]*\}/g)) { try { out.push(JSON.parse(m[0])); } catch { /* skip */ } }
  return out;
}
const ymd = (d: Date) => d.toISOString().slice(0, 10);
const cleanList = (a: unknown) => (Array.isArray(a) ? a : a ? [a] : []).map((x) => String(x).trim()).filter((x) => x && !/^(n\/a|none|tbc|tba|unknown)$/i.test(x)).slice(0, 5);
export function tidyEvents(raw: Any[], from: string, to: string) {
  const seen = new Set<string>();
  return raw.map((e) => {
    const start = String(e.start || e.datetime || e.date || "").replace(" ", "T").slice(0, 16);
    const date = start.slice(0, 10);
    const time = /T\d\d:\d\d/.test(start) ? start.slice(11, 16) : "";
    return {
      title: String(e.title || e.name || "").trim().slice(0, 120),
      date, time,
      kind: String(e.kind || e.type || "").toLowerCase().slice(0, 30),
      channels: cleanList(e.channels || e.channel || e.tv),
      highlights: cleanList(e.highlights),
      tbc: !cleanList(e.channels || e.channel || e.tv).length || /tbc|tba|to be confirmed/i.test(String(e.channels || "")),
      venue: String(e.venue || "").slice(0, 80),
      note: String(e.note || "").slice(0, 140),
    };
  }).filter((e) => e.title && /^\d{4}-\d\d-\d\d$/.test(e.date) && e.date >= from && e.date <= to)
    .filter((e) => { const k = `${e.date}|${e.time}|${e.title.toLowerCase()}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .slice(0, 80);
}

export async function fixtures(query: string, months = 3, force = false) {
  query = String(query || "").trim().slice(0, 200);
  if (!query) throw new Error("What should I look for?");
  months = Math.max(1, Math.min(12, +months || 3));
  const now = nowFn(), from = ymd(now), to = ymd(new Date(now.getTime() + months * 31 * 864e5));
  const key = `fx:${query.toLowerCase()}:${months}:${from}`;
  if (!force) { const hit = await cacheGet(key, 12); if (hit) return hit; }
  const prompt = `Today is ${now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" })}. I live in the UK (Nottingham).
Search the web and list every upcoming event for: "${query}" between ${from} and ${to}.
For motor racing include each race, sprint, sprint qualifying and qualifying session as separate events (not practice). For team sports, every fixture (all competitions).
For each event give the UK start time (Europe/London time, 24-hour clock) and the UK TV channel(s) or streaming service showing it live — be specific (e.g. "Sky Sports F1", "Sky Sports Main Event", "Sky Sports+", "TNT Sports 1", "BBC One", "BBC iPlayer", "ITV1", "ITVX", "Channel 4", "Amazon Prime Video"). Also give UK highlights programmes/channels if known. If live UK TV coverage hasn't been announced yet, use an empty channels list and say so in note.
Only use real, published information. Don't invent events or channels.
Reply with ONLY a JSON array, no other words:
[{"title":"Hull City v Leeds United","start":"2027-01-03T15:00","kind":"match","channels":["Sky Sports+"],"highlights":["Sky Sports YouTube"],"venue":"MKM Stadium","note":"Championship"}]
Use the title format: for football "Home v Away"; for F1 "Australian Grand Prix — Qualifying"; for cricket "England v India — 1st Test, Day 1" (one event per day for Tests).`;
  const text = await claude(prompt, 10);
  const events = tidyEvents(readArray(text), from, to);
  const res = { query, from, to, events, checked: now.toISOString() };
  if (events.length) await cachePut(key, res);
  return res;
}

// Re-check the UK channel for one event (TV picks are often announced a few weeks before)
export async function channel(title: string, date: string) {
  title = String(title || "").trim().slice(0, 160);
  if (!title) throw new Error("Which event?");
  const now = nowFn();
  const prompt = `Today is ${ymd(now)}. Search the web: which UK TV channel(s) or streaming services will show "${title}"${date ? ` on ${date}` : ""} live in the UK, and at what UK time (Europe/London, 24-hour) does it start? Include UK highlights if known.
Reply with ONLY a JSON array with one object: [{"title":"...","start":"YYYY-MM-DDTHH:MM","channels":["..."],"highlights":["..."],"note":"..."}]. Empty channels list if not announced. Don't guess.`;
  const text = await claude(prompt, 5);
  const ev = tidyEvents(readArray(text), "2000-01-01", "2100-01-01")[0] || null;
  return { event: ev, checked: now.toISOString() };
}

/* ---------- Reads & listens: books, audiobooks, podcasts ---------- */
const clean = (h: unknown) => String(h ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, "'").replace(/&nbsp;/g, " ").replace(/\n{3,}/g, "\n\n").trim();
const short = (t: string, n = 600) => (t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t);
async function getJson(url: string) {
  const r = await fetcher(url, { headers: { accept: "application/json", "User-Agent": "McGawLists/1.0 (family watchlist)" } });
  if (!r.ok) throw new Error(`Search failed (${r.status}) — try again in a moment`);
  return await r.json();
}
export async function reads(type: string, q: string) {
  q = String(q || "").trim();
  if (!q) return { results: [] };
  const key = `reads:${type}:${q.toLowerCase()}`;
  const hit = await cacheGet(key, 24);
  if (hit) return hit;
  let results: Any[] = [];
  if (type === "book") {
    // Open Library: free, no key. Covers come from covers.openlibrary.org
    const j = await getJson(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=10&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median,edition_count`);
    results = (j.docs || []).slice(0, 10).map((b: Any) => ({
      id: String(b.key || "").replace("/works/", ""), type: "book", title: b.title, by: (b.author_name || []).slice(0, 2).join(", "),
      year: b.first_publish_year ? String(b.first_publish_year) : "", poster: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : null,
      pages: b.number_of_pages_median || null, link: b.key ? `https://openlibrary.org${b.key}` : null, overview: "",
    }));
  } else if (type === "audio" || type === "podcast") {
    // Apple's search (UK store): audiobooks from Apple Books, podcasts from Apple Podcasts
    const media = type === "audio" ? "media=audiobook&entity=audiobook" : "media=podcast&entity=podcast";
    const j = await getJson(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&${media}&country=GB&limit=10`);
    results = (j.results || []).slice(0, 10).map((r: Any) => ({
      id: String(r.collectionId ?? r.trackId ?? ""), type, title: r.collectionName || r.trackName, by: r.artistName || "",
      year: r.releaseDate ? String(r.releaseDate).slice(0, 4) : "",
      poster: (r.artworkUrl600 || r.artworkUrl100 || "").replace(/\/\d+x\d+(bb)?\.(jpg|png)$/, "/300x300bb.$2") || null,
      overview: short(clean(r.description || "")), genre: r.primaryGenreName || "", episodes: type === "podcast" ? r.trackCount || null : null,
      explicit: /explicit/i.test(`${r.collectionExplicitness || ""} ${r.contentAdvisoryRating || ""}`),
      price: type === "audio" && typeof r.collectionPrice === "number" ? `£${r.collectionPrice.toFixed(2)}` : null,
      link: r.collectionViewUrl || r.trackViewUrl || null,
    }));
  } else throw new Error("Unknown kind of search");
  const out = { results };
  await cachePut(key, out);
  return out;
}
// A book's description (Open Library keeps it on the "work")
export async function bookInfo(id: string) {
  if (!/^OL\d+W$/.test(String(id))) return { overview: "" };
  const key = `book:${id}`;
  const hit = await cacheGet(key, 24 * 30);
  if (hit) return hit;
  const j = await getJson(`https://openlibrary.org/works/${id}.json`);
  const d = typeof j.description === "string" ? j.description : j.description?.value || "";
  const out = { overview: short(clean(d.replace(/\(\[source\]\[\d+\]\)[\s\S]*$/, "").replace(/-{5,}[\s\S]*$/, ""))) };
  await cachePut(key, out);
  return out;
}

/* ---------- Handler ---------- */
export async function handle(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: Any = {};
  try { body = await req.json(); } catch { /* */ }
  try {
    switch (body.action) {
      case "search": return json(await search(body.q));
      case "details": return json(await details(+body.id, body.type));
      case "providers": return json(await providers());
      case "fixtures": return json(await fixtures(body.query, body.months, !!body.force));
      case "channel": return json(await channel(body.title, body.date));
      case "reads": return json(await reads(body.type, body.q));
      case "book": return json(await bookInfo(body.id));
      case "ping": return json({ ok: true, tmdb: !!env("TMDB_TOKEN"), claude: !!env("ANTHROPIC_API_KEY") });
    }
    return json({ error: "Unknown action" }, 400);
  } catch (e) {
    return json({ error: (e as Error).message || "Something went wrong" }, 400);
  }
}

if (!Deno.env.get("WATCH_TEST")) Deno.serve(handle);
