// McGaw Lists — read the text in a photo or document (shopping lists, school letters, receipts, recipes…)
// Uses Claude's vision. Secret: ANTHROPIC_API_KEY (already set for Outlook). Optional: SCAN_MODEL.
// Deploy with "Verify JWT" ON — only signed-in family members can use it.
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

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function buildPrompt(today: string, listType: string) {
  return `Today is ${today} (UK). Read ALL the text in this ${listType ? "photo/document, which I want to add to my " + listType + " list" : "photo/document"}.
Reply with ONLY this JSON (no other words):
{"kind":"list|letter|receipt|recipe|note|other","title":"short title for what this is","text":"the full text, transcribed faithfully with line breaks (\\n), including handwriting","items":[{"text":"…","qty":"…","due":"YYYY-MM-DD","time":"HH:MM"}]}
Rules for "items" — the things someone would put on a list:
- A shopping/to-do list: one item per line, tidied (fix obvious spelling, no bullets/ticks), quantity in "qty" when written (e.g. "2", "500g").
- A recipe: the ingredients, as shopping items.
- A letter, email or notice: the actions and dates (e.g. "Non-uniform day — £1", "Return permission slip"), with "due" (and "time") when a date is given; work out the year from today.
- A receipt: the products bought.
- Leave out qty/due/time when not known. Maximum 60 items. Empty array if nothing list-like.
If there's no readable text, use "text":"" and "items":[].`;
}
export function readJson(t: string): Any {
  const s = t.indexOf("{"), e = t.lastIndexOf("}");
  if (s >= 0 && e > s) { try { return JSON.parse(t.slice(s, e + 1)); } catch { /* fall through */ } }
  return { kind: "other", title: "", text: t.trim(), items: [] };
}
export function tidy(r: Any) {
  const items = (Array.isArray(r.items) ? r.items : []).map((i: Any) => (typeof i === "string" ? { text: i } : i))
    .map((i: Any) => ({
      text: String(i.text || "").trim().slice(0, 200),
      qty: i.qty ? String(i.qty).trim().slice(0, 20) : null,
      due: /^\d{4}-\d\d-\d\d$/.test(i.due || "") ? i.due : null,
      time: /^\d\d:\d\d$/.test(i.time || "") ? i.time : null,
    })).filter((i: Any) => i.text).slice(0, 60);
  return { kind: String(r.kind || "other"), title: String(r.title || "").slice(0, 120), text: String(r.text || "").slice(0, 20000), items };
}

export async function scan(body: Any) {
  const key = env("ANTHROPIC_API_KEY");
  if (!key) throw new Error("Add ANTHROPIC_API_KEY in Supabase to read text");
  const data = String(body.data || "").replace(/^data:[^,]*,/, "");
  const mime = String(body.mime || "image/jpeg").toLowerCase();
  if (!data) throw new Error("No picture or file was sent");
  if (data.length > 14_000_000) throw new Error("That file is too big — try a smaller one");
  let block: Any;
  if (IMAGE_TYPES.includes(mime)) block = { type: "image", source: { type: "base64", media_type: mime, data } };
  else if (mime === "application/pdf") block = { type: "document", source: { type: "base64", media_type: "application/pdf", data } };
  else throw new Error("Use a photo (JPEG or PNG) or a PDF");
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });
  const r = await fetcher("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: env("SCAN_MODEL") || "claude-sonnet-5-5",
      max_tokens: 8000,
      messages: [{ role: "user", content: [block, { type: "text", text: buildPrompt(today, String(body.listType || "")) }] }],
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message ? `Claude: ${j.error.message}` : `Claude error ${r.status}`);
  const text = (j.content || []).filter((b: Any) => b.type === "text").map((b: Any) => b.text).join("\n");
  return tidy(readJson(text));
}

export async function handle(req: Request) {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: Any = {};
  try { body = await req.json(); } catch { /* */ }
  try {
    if (body.action === "ping") return json({ ok: true, claude: !!env("ANTHROPIC_API_KEY") });
    return json(await scan(body));
  } catch (e) {
    return json({ error: (e as Error).message || "Couldn’t read that" }, 400);
  }
}

if (!Deno.env.get("SCAN_TEST")) Deno.serve(handle);
