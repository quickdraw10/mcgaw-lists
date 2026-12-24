/* McGaw Lists — family lists web app (installable on iPhone from Safari) */
'use strict';

const CFG = window.MCGAW_CONFIG || {};
const DEMO = !CFG.supabaseUrl || !CFG.supabaseAnonKey;

/* ============================================================
   Constants
   ============================================================ */
const FAMILY = [
  { id: 'mike',   name: 'Mike',   role_label: 'Dad', colour: '#0A84FF', sort: 1, can_budget: true },
  { id: 'louise', name: 'Louise', role_label: 'Mum', colour: '#FF375F', sort: 2, can_budget: true },
  { id: 'esme',   name: 'Esme',   role_label: null,  colour: '#BF5AF2', sort: 3 },
  { id: 'oscar',  name: 'Oscar',  role_label: null,  colour: '#30D158', sort: 4 },
];

const IC = {
  bus: '<rect x="4.5" y="3.5" width="15" height="14" rx="3"/><path d="M4.5 10h15M8 17.5V20M16 17.5V20"/><circle cx="8" cy="14" r=".9"/><circle cx="16" cy="14" r=".9"/>',
  voice: '<path d="M12 3v18M8 7v10M16 7v10M4 10.5v3M20 10.5v3"/>',
  cart: '<path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.5 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.8"/><path d="M2.5 9h19M12 9v11.5M12 9S10.8 4 8.2 4.4C6 4.8 6.8 9 12 9Zm0 0s1.2-5 3.8-4.6C18 4.8 17.2 9 12 9Z"/>',
  bag: '<rect x="5" y="7" width="14" height="13.5" rx="2.5"/><path d="M9.5 7V4.8a1 1 0 0 1 1-.8h3a1 1 0 0 1 1 .8V7M9 11v6M15 11v6M8 20.5v1M16 20.5v1"/>',
  meal: '<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6M17 21V3c-2.2 1.3-3 4.2-3 7v2.5h3"/>',
  pin: '<path d="M9 4h6l-1 6 3 3H7l3-3-1-6ZM12 13v8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chevR: '<path d="m9.5 6 6 6-6 6"/>',
  chevL: '<path d="m14.5 6-6 6 6 6"/>',
  people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.8 14.6c2.4-.4 4.2 1.1 4.7 4.4"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
  send: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5v6A2 2 0 0 0 7 20.5h10a2 2 0 0 0 2-2v-6"/>',
  more: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  grip: '<path d="M5 9h14M5 15h14"/>',
  inbox: '<path d="M4 13l2.5-7.5h11L20 13v5.5H4z"/><path d="M4 13h4.5l1 2h5l1-2H20"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
  person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c.8-4 3.8-6.3 7.5-6.3s6.7 2.3 7.5 6.3"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15ZM10 20.5a2.2 2.2 0 0 0 4 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  camera: '<path d="M4 8.5A2 2 0 0 1 6 6.5h2l1.6-2h4.8l1.6 2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="3.6"/>',
  tv: '<rect x="3" y="5" width="18" height="12.5" rx="2.2"/><path d="M8.5 21h7M12 17.5V21"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z"/>',
  house: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z"/>',
  flag: '<path d="M5 21V4M5 4.5h11l-2 4 2 4H5"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5l1-12.5M9 7V4.5h6V7"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
};
const EYE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.6A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.2 3.9M6.6 6.7C3.9 8.5 2.5 12 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const pwRow = (id, ph, ac) => `<label class="login-row" for="${id}"><input id="${id}" type="password" placeholder="${ph}" autocomplete="${ac}" autocapitalize="off" autocorrect="off" spellcheck="false" required><button type="button" class="eye" data-eye="${id}" aria-label="Show password">${EYE}</button></label>`;
function wireEyes(root = document) {
  root.querySelectorAll('[data-eye]').forEach((b) => {
    if (b.dataset.wired) return;
    b.dataset.wired = '1';
    b.addEventListener('mousedown', (e) => e.preventDefault()); // keep the keyboard up
    b.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    const flip = () => {
      const inp = document.getElementById(b.dataset.eye);
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.innerHTML = show ? EYE_OFF : EYE;
      b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    };
    b.addEventListener('touchend', (e) => { e.preventDefault(); flip(); });
    b.addEventListener('click', flip);
  });
}
const icon = (n, s = 22, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

const TYPES = {
  shopping:  { name: 'Shopping',        icon: 'cart',  colour: '#30B05A', title: 'Weekly shop',   desc: 'Sorted by aisle. Tick things into the trolley.', sub: false },
  todo:      { name: 'To do',           icon: 'check', colour: '#0A84FF', title: 'To do',         desc: 'Due dates, sub-tasks and who’s doing what.', sub: true },
  work:      { name: 'Work',            icon: 'brief', colour: '#5E5CE6', title: 'Work',          desc: 'Prioritised tasks, sorted your way or by due date.', sub: true },
  christmas: { name: 'Gift list',       icon: 'gift',  colour: '#E0352B', title: 'Christmas 2026', desc: 'Christmas, birthdays, weddings, christenings — ideas by person, budget and secrets.', sub: true },
  packing:   { name: 'Travel packing', icon: 'bag',   colour: '#FF9500', title: 'Travel packing', desc: 'A bag each, how many of each, and a countdown to departure.', sub: true },
  meals:     { name: 'Meal planner',    icon: 'meal',  colour: '#FF375F', title: 'Meal planner',  desc: 'This week’s meals and who’s home for them.', sub: false },
  notice:    { name: 'Notice board',    icon: 'pin',   colour: '#F5B800', title: 'Notice board',  desc: 'Family notes, pinned with “seen by”.', sub: false },
  watch:     { name: 'Watchlist',       icon: 'tv',    colour: '#1098AD', title: 'Watchlist',     desc: 'Films, series and sport — UK age rating, channel and who’s watching.', sub: false },
  diary:     { name: 'Family dates',    icon: 'cal',   colour: '#E8590C', title: 'Family dates',  desc: 'Dates coming up — everyone gets a nudge to put them in their own diary, with one tap into Outlook or iPhone Calendar.', sub: false },
  sleep:     { name: 'Sleep log',       icon: 'moon',  colour: '#4C6EF5', title: 'My sleep',      desc: 'Start and stop when you sleep and wake — a log and a graph. Just for you.', sub: false },
};
const TYPE_ORDER = ['notice', 'diary', 'meals', 'shopping', 'todo', 'work', 'christmas', 'packing', 'watch', 'sleep'];
const BRIGHT = ['#0A84FF', '#5E5CE6', '#BF5AF2', '#FF375F', '#E0352B', '#FF9500', '#F5B800', '#30B05A', '#00A5A8', '#8E8E93'];
const PASTEL = ['#A9CBEF', '#C5B6E8', '#E7B8E6', '#F5BCC9', '#F7C1A8', '#FBD9A6', '#F6E7A1', '#BFE3C4', '#A8DDD6', '#D6CFC7'];
const COLOURS = [...BRIGHT, ...PASTEL];
const THEMES = {
  classic:  { name: 'Classic',  accent: '#0A84FF', bgL: '#F2F2F7', bgD: '#000000', cardD: '#1C1C1E' },
  lavender: { name: 'Lavender', accent: '#7C63C9', bgL: '#F3F0FA', bgD: '#100D18', cardD: '#1E1A28' },
  mint:     { name: 'Mint',     accent: '#239A7C', bgL: '#EDF7F3', bgD: '#0A1411', cardD: '#17221E' },
  peach:    { name: 'Peach',    accent: '#D9714A', bgL: '#FCF1EB', bgD: '#170F0B', cardD: '#261C17' },
  blush:    { name: 'Blush',    accent: '#C95482', bgL: '#FBEFF3', bgD: '#170C11', cardD: '#26191F' },
  sky:      { name: 'Sky',      accent: '#3B8FCB', bgL: '#EDF4FA', bgD: '#0A1117', cardD: '#172029' },
  lemon:    { name: 'Lemon',    accent: '#A98410', bgL: '#FAF7E8', bgD: '#14120A', cardD: '#232014' },
  sage:     { name: 'Sage',     accent: '#5E8A5A', bgL: '#F0F4EE', bgD: '#0E130D', cardD: '#1B2219' },
  ocean:    { name: 'Ocean',    accent: '#0B7A99', bgL: '#E9F4F7', bgD: '#061115', cardD: '#112027' },
  forest:   { name: 'Forest',   accent: '#2E7D4F', bgL: '#EAF3EC', bgD: '#08130C', cardD: '#13221A' },
  sunset:   { name: 'Sunset',   accent: '#E4572E', bgL: '#FFF1EA', bgD: '#180C08', cardD: '#2A1912' },
  berry:    { name: 'Berry',    accent: '#9B2C6E', bgL: '#F8ECF3', bgD: '#14080F', cardD: '#25141E' },
  gold:     { name: 'Gold',     accent: '#B8892E', bgL: '#F7F3EA', bgD: '#12100B', cardD: '#221F17' },
  slate:    { name: 'Slate',    accent: '#4A5D73', bgL: '#EEF1F4', bgD: '#0B0E12', cardD: '#181D24' },
  midnight: { name: 'Midnight', accent: '#6E7BFF', bgL: '#ECEEFB', bgD: '#05061A', cardD: '#12142E' },
  mono:     { name: 'Mono',     accent: '#3A3A3C', bgL: '#F4F4F4', bgD: '#000000', cardD: '#1A1A1A' },
};
const CUSTOM_DEFAULT = { accent: '#0A84FF', bgL: '#F2F2F7', cardL: '#FFFFFF', bgD: '#000000', cardD: '#1C1C1E' };
function customTheme() {
  try { return { ...CUSTOM_DEFAULT, ...JSON.parse(pref('custom', '{}')) }; } catch { return { ...CUSTOM_DEFAULT }; }
}
const currentTheme = () => (pref('theme', 'classic') === 'custom' ? { name: 'Your own', ...customTheme() } : THEMES[pref('theme', 'classic')] || THEMES.classic);
function isLight(hex) {
  const h = (hex || '').replace('#', '');
  if (h.length !== 6) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.62;
}
const ink = (c) => (isLight(c) ? 'rgba(0,0,0,.72)' : '#fff');
function swatchHtml(cur, attrs) {
  const one = (c) => `<button class="swatch ${cur === c ? 'on' : ''}" style="--c:${c}" ${attrs} data-c="${c}" aria-label="Colour"></button>`;
  return `<div class="group swatch-group"><div class="swatch-label">Bright</div><div class="swatches">${BRIGHT.map(one).join('')}</div><div class="swatch-label">Pastel</div><div class="swatches">${PASTEL.map(one).join('')}</div></div>`;
}

/* ---------- Appearance (saved on this iPhone) ---------- */
const PREF = 'mcgaw-lists-pref-';
const pref = (k, d) => { try { const v = localStorage.getItem(PREF + k); return v === null ? d : v; } catch { return d; } };
const setPref = (k, v) => { try { if (v === null) localStorage.removeItem(PREF + k); else localStorage.setItem(PREF + k, v); return true; } catch { return false; } };
function applyAppearance() {
  const root = document.documentElement;
  const mode = pref('mode', 'system');
  if (mode === 'system') delete root.dataset.theme; else root.dataset.theme = mode;
  const t = currentTheme();
  let st = document.getElementById('theme-style');
  if (!st) { st = document.createElement('style'); st.id = 'theme-style'; document.head.appendChild(st); }
  // Text follows the background. If a card colour clashes with its background (dark card on a light page),
  // it's blended towards the background's brightness so text stays readable on both.
  const isLt = (c) => isLight(c) || /^#f/i.test(c);
  const blend = (c, toward, amt) => { const h = (x) => [0, 2, 4].map((i) => parseInt(x.replace('#', '').slice(i, i + 2), 16)); const [a1, b1] = [h(c), h(toward)]; return '#' + a1.map((v, i) => Math.round(v + (b1[i] - v) * amt).toString(16).padStart(2, '0')).join(''); };
  const fit = (card, bg) => (isLt(card) === isLt(bg) ? card : blend(card, isLt(bg) ? '#ffffff' : '#000000', 0.78));
  const txt = (bg, darkMode) => {
    if (isLt(bg) === !darkMode) return '';
    return isLt(bg)
      ? '--label:#000000;--label2:rgba(60,60,67,.62);--label3:rgba(60,60,67,.32);--sep:rgba(60,60,67,.16);--card2:rgba(0,0,0,.05);--seg-on:#FFFFFF;color-scheme:light;'
      : '--label:#FFFFFF;--label2:rgba(235,235,245,.62);--label3:rgba(235,235,245,.32);--sep:rgba(255,255,255,.16);--card2:rgba(255,255,255,.08);--seg-on:rgba(255,255,255,.22);color-scheme:dark;';
  };
  const custom = pref('theme', 'classic') === 'custom';
  const lightVars = `--accent:${t.accent};--bg:${t.bgL};${t.cardL ? `--card:${fit(t.cardL, t.bgL)};` : ''}${custom ? txt(t.bgL, false) : ''}`;
  const darkVars = `--bg:${t.bgD};--card:${custom ? fit(t.cardD, t.bgD) : t.cardD};${custom ? txt(t.bgD, true) : ''}`;
  st.textContent = `:root{${lightVars}}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${darkVars}}}
:root[data-theme="dark"]{${darkVars}}`;
  let bg = document.getElementById('bg');
  const img = pref('bg', null);
  if (img) {
    if (!bg) { bg = document.createElement('div'); bg.id = 'bg'; document.body.prepend(bg); }
    bg.style.backgroundImage = `url("${img}")`;
    bg.style.setProperty('--dim', String(+pref('dim', '55') / 100));
    document.body.classList.add('has-bg');
  } else {
    if (bg) bg.remove();
    document.body.classList.remove('has-bg');
  }
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? t.bgD : t.bgL));
}
function inkPass(root) {
  root.querySelectorAll('[style*="--c:"]').forEach((el) => { const c = el.style.getPropertyValue('--c').trim(); if (c.startsWith('#')) el.style.setProperty('--ink', ink(c)); });
}
async function setBackground(file) {
  try {
    const url = URL.createObjectURL(file);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const k = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement('canvas');
    cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    URL.revokeObjectURL(url);
    let ok = setPref('bg', cv.toDataURL('image/jpeg', 0.8));
    if (!ok) ok = setPref('bg', cv.toDataURL('image/jpeg', 0.55));
    if (!ok) return toast('That photo is too large — try a smaller one');
    applyAppearance(); render(); toast('Background updated');
  } catch (e) { console.error(e); toast('Couldn’t open that photo — try another'); }
}

const AISLES = ['Fruit & veg', 'Bakery', 'Meat & fish', 'Dairy & eggs', 'Chilled', 'Frozen', 'Food cupboard', 'Drinks', 'Snacks', 'Household', 'Toiletries', 'Other'];
const AISLE_WORDS = {
  'Fruit & veg': 'apple banana orange lemon lime grape berr strawberr raspberr blueberr melon pear peach plum kiwi mango pineapple avocado tomato potato onion garlic carrot broccoli cauli pepper cucumber lettuce salad spinach kale courgette mushroom leek celery herb coriander parsley basil ginger chilli sweetcorn pea bean sprout veg fruit',
  'Bakery': 'bread loaf roll bagel croissant wrap tortilla pitta naan muffin crumpet cake bun brioche',
  'Meat & fish': 'chicken beef mince pork lamb bacon sausage ham turkey steak fish salmon cod tuna prawn haddock',
  'Dairy & eggs': 'milk butter cheese cheddar yog yoghurt yogurt cream egg creme crème mozzarella parmesan feta halloumi',
  'Chilled': 'hummus houmous dip pesto coleslaw pizza fresh pasta quiche',
  'Frozen': 'frozen ice_cream ice_lolly chips fish_fingers waffle peas_frozen',
  'Food cupboard': 'pasta rice flour sugar oil vinegar sauce ketchup mayo mustard stock cereal oats porridge tin tinned beans soup spice salt honey jam peanut nutella noodle lentil chickpea tomatoes coffee tea',
  'Drinks': 'juice water squash cola lemonade wine beer lager gin prosecco tonic',
  'Snacks': 'crisp biscuit chocolate sweets popcorn nuts bar',
  'Household': 'kitchen_roll toilet_roll loo bin_bag washing up liquid detergent fabric softener dishwasher tablet foil cling bleach sponge battery light bulb',
  'Toiletries': 'shampoo conditioner soap shower gel toothpaste toothbrush deodorant razor plaster paracetamol ibuprofen tissues cotton sun cream suncream',
};
const PACK_ESSENTIALS = ['Passport', 'Phone & charger', 'Toothbrush', 'Underwear', 'Socks', 'Pyjamas', 'T-shirts', 'Shorts / trousers', 'Jumper or hoodie', 'Swimwear', 'Sunglasses', 'Headphones', 'Any medication'];
const PACK_SHARED = ['Tickets / boarding passes', 'Travel insurance', 'Plug adaptors', 'Sun cream', 'First aid kit', 'Toothpaste', 'Shampoo & shower gel', 'Euros / cards', 'Car keys', 'Snacks for the journey'];
const SLOTS = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };
const GIFT_STATUS = { idea: 'Idea', bought: 'Bought', wrapped: 'Wrapped' };
// To-do priority: stored 0–3, shown top to bottom as 3, 2, 1, 0
const PRIORITY = [
  { v: 0, label: 'Standard' },
  { v: 2, label: 'Urgent', cls: 'orange' },
  { v: 1, label: 'Important', cls: 'blue' },
  { v: 3, label: 'Urgent & important', cls: 'red' },
];
const PRI_ORDER = [3, 2, 1, 0];
const priOf = (it) => Math.max(0, Math.min(3, +it.priority || 0));
const priPill = (it) => { const p = PRIORITY.find((x) => x.v === priOf(it)); return p && p.v ? `<span class="pill ${p.cls}">${p.label}</span>` : ''; };
function parsePackQty(raw) {
  let m = raw.match(/^(.+?)\s*[x×]\s*(\d+)$/i);
  if (m) return { text: m[1].trim().charAt(0).toUpperCase() + m[1].trim().slice(1), qty: m[2] };
  m = raw.match(/^(\d+)\s*[x×]?\s+(.+)$/i);
  if (m) return { text: m[2].charAt(0).toUpperCase() + m[2].slice(1), qty: m[1] };
  return { text: raw, qty: '' };
}
const WORK_STATUS = { todo: 'To do', doing: 'Doing', done: 'Done' };

/* ============================================================
   Helpers
   ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); }));
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const startOfWeek = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addDays(x, -((x.getDay() + 6) % 7)); };
const today = () => ymd(new Date());
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDay = (d) => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
function fmtDue(s) {
  if (!s) return '';
  const diff = Math.round((parseYmd(s) - parseYmd(today())) / 864e5);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff > 1 && diff < 7) return DAYS[parseYmd(s).getDay()];
  return fmtDay(parseYmd(s));
}
function timeAgo(ts) {
  const s = (Date.now() - new Date(ts).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return fmtDay(new Date(ts));
}
const money = (n) => '£' + (Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const AISLE_PAIRS = Object.entries(AISLE_WORDS).flatMap(([a, ws]) => ws.split(' ').filter(Boolean).map((w) => [a, w])).sort((x, y) => y[1].length - x[1].length);
function guessAisle(text) {
  const t = ' ' + text.toLowerCase() + ' ';
  for (const [aisle, w] of AISLE_PAIRS) if (t.includes(' ' + w.replace(/_/g, ' '))) return aisle;
  return 'Other';
}
function parseQty(s) {
  const m = s.match(/^(\d+(?:\.\d+)?\s*(?:x|kg|g|ml|l|ltr|pk|packs?|tins?|bottles?|bags?|boxes?)?)\s+(.+)$/i);
  return m ? { qty: m[1].replace(/\s+/g, ''), text: m[2].charAt(0).toUpperCase() + m[2].slice(1) } : { qty: '', text: s };
}
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
const sortItems = (a, b) => a.position - b.position;

/* ============================================================
   Stores — Supabase (real) or Demo (this phone only)
   ============================================================ */
const TABLES = ['members', 'lists', 'list_access', 'items', 'meal_slots', 'meal_presence', 'notifications'];
// Added in the November update — the app keeps working if they're not set up yet
const OPTIONAL = ['bin_schedule', 'deleted_items', 'gift_status', 'countdowns', 'budget_accounts', 'budget_pots', 'budget_entries', 'budget_recurring', 'budget_transactions', 'budget_refs'];

class SupaStore {
  constructor() {
    // A "reset password" email link: remember it before the sign-in library tidies the address away
    if (/type=recovery/.test(location.hash + location.search)) window.PW_RECOVERY = true;
    this.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } });
    this.sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') { window.PW_RECOVERY = true; if (S.me) askNewPassword(); } });
  }
  async session() { const { data } = await this.sb.auth.getSession(); return data.session; }
  async signIn(email, password) { const { error } = await this.sb.auth.signInWithPassword({ email, password }); if (error) throw error; }
  async signOut() { await this.sb.auth.signOut(); }
  async resetPassword(email) { const { error } = await this.sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); if (error) throw error; }
  async setPassword(password) { const { error } = await this.sb.auth.updateUser({ password }); if (error) throw error; }
  async whoAmI() { const { data, error } = await this.sb.rpc('me'); if (error) throw error; return data; }
  async fetchAll(t) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      let q = this.sb.from(t).select('*').range(from, from + 999);
      if (t === 'notifications') q = q.order('created_at', { ascending: false });
      const { data, error } = await q;
      if (error) throw error;
      out.push(...data);
      if (data.length < 1000 || t === 'notifications') break;
    }
    return out;
  }
  async loadAll() {
    const missing = [];
    const opt = (t) => this.fetchAll(t).catch((e) => { missing.push(t); console.warn(t, e.message); return []; });
    const res = await Promise.all([...TABLES.map((t) => this.fetchAll(t)), ...OPTIONAL.map(opt)]);
    const all = [...TABLES, ...OPTIONAL];
    const out = Object.fromEntries(all.map((t, i) => [t, res[i]]));
    out.missing = missing;
    return out;
  }
  async insert(t, rows) { const { error } = await this.sb.from(t).insert(rows); if (error) throw error; }
  async update(t, where, patch) { const { error } = await this.sb.from(t).update(patch).match(where); if (error) throw error; }
  async remove(t, where) { const { error } = await this.sb.from(t).delete().match(where); if (error) throw error; }
  async upsert(t, row, onConflict) { const { error } = await this.sb.from(t).upsert(row, { onConflict }); if (error) throw error; }
  async insertIgnore(t, rows, key) { const { error } = await this.sb.from(t).upsert(rows, { onConflict: key, ignoreDuplicates: true }); if (error) throw error; }
  subscribe(cb) {
    this.sb.channel('mcgaw-all').on('postgres_changes', { event: '*', schema: 'public' }, cb).subscribe();
  }
  async todo(action, payload = {}) {
    const { data, error } = await this.sb.functions.invoke('todo', { body: { action, ...payload } });
    if (error) {
      let msg = error.message;
      try { const j = await error.context.json(); if (j.error) msg = j.error; } catch { /* keep message */ }
      if (/Failed to send|not found|404/i.test(msg)) msg = 'The To Do sync isn’t set up in Supabase yet';
      throw new Error(msg);
    }
    return data;
  }
  async bus() {
    const { data, error } = await this.sb.functions.invoke('bus', { body: {} });
    if (error) {
      const st = error.context?.status || 0;
      let j = null;
      try { j = await error.context.json(); } catch { /* not JSON */ }
      // Only a real "no such function" hides the board; anything else is shown on it so we can see what's wrong
      const missing = st === 404 || j?.code === 'NOT_FOUND' || /function was not found/i.test(j?.message || '');
      let msg = j?.error || j?.message || j?.msg;
      if (!msg) msg = /Failed to send/i.test(error.message) ? 'Couldn’t reach the bus service' : st ? `Bus service error ${st}${st === 546 ? ' (ran out of time)' : st === 401 ? ' (not signed in)' : ''}` : error.message;
      const e = new Error(msg); e.missing = missing; e.status = st; throw e;
    }
    return data;
  }
  async scan(data, mime, listType) {
    const { data: r, error } = await this.sb.functions.invoke('scan', { body: { data, mime, listType } });
    if (error) {
      const st = error.context?.status || 0;
      let j = null; try { j = await error.context.json(); } catch { /* */ }
      const e = new Error(j?.error || j?.message || (st === 404 ? 'One setup step first: add the “scan” function in Supabase' : 'Couldn’t read that — check your connection'));
      e.missing = st === 404 || j?.code === 'NOT_FOUND';
      throw e;
    }
    return r;
  }
  async watch(action, payload = {}) {
    const { data, error } = await this.sb.functions.invoke('watch', { body: { action, ...payload } });
    if (error) {
      const st = error.context?.status || 0;
      let j = null; try { j = await error.context.json(); } catch { /* */ }
      if (st === 404 || j?.code === 'NOT_FOUND') throw new Error('One setup step first: add the “watch” function in Supabase');
      throw new Error(j?.error || j?.message || (st === 546 ? 'That took too long — try a shorter time span' : 'Couldn’t reach the watchlist helper'));
    }
    return data;
  }
  async outlook(action, payload = {}) {
    const { data, error } = await this.sb.functions.invoke('outlook', { body: { action, ...payload } });
    if (error) {
      let msg = error.message;
      try { const j = await error.context.json(); if (j.error) msg = j.error; } catch { /* keep message */ }
      if (/Failed to send|not found|404/i.test(msg)) msg = 'The Outlook connection isn’t set up in Supabase yet';
      throw new Error(msg);
    }
    return data;
  }
  async calToken(me) {
    // A private key for this person's calendar links (the "dates" function swaps it for their dates)
    const { data, error } = await this.sb.from('cal_tokens').select('token').eq('member', me).maybeSingle();
    if (error) throw error;
    if (data) return data.token;
    const token = Array.from(crypto.getRandomValues(new Uint8Array(20)), (b) => b.toString(16).padStart(2, '0')).join('');
    const r = await this.sb.from('cal_tokens').insert({ member: me, token });
    if (r.error) throw r.error;
    return token;
  }
  async savePush(sub, me) {
    const j = sub.toJSON();
    await this.upsert('push_subscriptions', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, member: me }, 'endpoint');
  }
}

class DemoStore {
  constructor() {
    this.key = 'mcgaw-lists-demo-v7';
    try { this.db = JSON.parse(localStorage.getItem(this.key)); } catch { this.db = null; }
    if (!this.db) this.db = seedDemo();
    this.me = null;
    try { this.me = localStorage.getItem(this.key + '-me'); } catch { /* storage unavailable */ }
  }
  persist() { try { localStorage.setItem(this.key, JSON.stringify(this.db)); } catch { /* storage unavailable */ } }
  async session() { return this.me ? { demo: true } : null; }
  async signInAs(id) { this.me = id; try { localStorage.setItem(this.key + '-me', id); } catch { /* */ } }
  async signOut() { this.me = null; try { localStorage.removeItem(this.key + '-me'); } catch { /* */ } }
  async whoAmI() { return this.me; }
  reset() { this.db = seedDemo(); this.persist(); }
  canSee(listId) { const l = this.db.lists.find((x) => x.id === listId); return !!l && (l.owner === this.me || this.db.list_access.some((a) => a.list_id === listId && a.member === this.me)); }
  async loadAll() {
    const me = this.me, db = this.db;
    const lists = db.lists.filter((l) => this.canSee(l.id));
    const ids = new Set(lists.map((l) => l.id));
    const items = db.items.filter((i) => ids.has(i.list_id) && !(i.hidden_from || []).includes(me));
    const giftOk = new Set(items.filter((i) => i.data?.for !== me).map((i) => i.id));
    const budget = !!db.members.find((m) => m.id === me)?.can_budget;
    return JSON.parse(JSON.stringify({
      members: db.members, lists,
      list_access: db.list_access.filter((a) => ids.has(a.list_id)),
      items,
      gift_status: (db.gift_status || []).filter((g) => giftOk.has(g.item_id)),
      countdowns: (db.countdowns || []).filter((c) => c.owner === me || (c.members || []).includes(me) || (c.list_id && ids.has(c.list_id))),
      budget_accounts: budget ? db.budget_accounts || [] : [],
      budget_pots: budget ? db.budget_pots || [] : [],
      budget_entries: budget ? db.budget_entries || [] : [],
      budget_recurring: budget ? db.budget_recurring || [] : [],
      budget_transactions: budget ? db.budget_transactions || [] : [],
      budget_refs: budget ? db.budget_refs || [] : [],
      deleted_items: (db.deleted_items || []).filter((b) => ids.has(b.list_id) && !(b.hidden_from || []).includes(me)),
      missing: [],
      meal_slots: db.meal_slots.filter((m) => ids.has(m.list_id)),
      meal_presence: db.meal_presence.filter((m) => ids.has(m.list_id)),
      notifications: db.notifications.filter((n) => n.member === me).sort((a, b) => b.created_at.localeCompare(a.created_at)),
    }));
  }
  match(r, where) { return Object.entries(where).every(([k, v]) => r[k] === v); }
  notify(member, kind, list_id, body, item_id = null) {
    if (member === this.me) return;
    this.db.notifications.push({ id: Date.now() + Math.random(), member, actor: this.me, kind, list_id, item_id, body, read: false, created_at: new Date().toISOString() });
  }
  after(t, op, row, old) {
    const name = memberName(this.me);
    const list = this.db.lists.find((l) => l.id === row.list_id);
    if (t === 'list_access' && list) {
      if (op === 'insert') this.notify(row.member, 'added', row.list_id, `${name} added you to “${list.title}”${row.role === 'admin' ? ' as an admin' : ''}`);
      if (op === 'update' && row.role === 'admin' && old.role !== 'admin') this.notify(row.member, 'admin', row.list_id, `${name} made you an admin of “${list.title}”`);
    }
    if (t === 'items' && list) {
      for (const m of row.assignees || []) {
        if (op === 'insert' || !(old.assignees || []).includes(m)) { if (list.type === 'sleep') continue; this.notify(m, 'assigned', row.list_id, list.type === 'watch' ? `${name} wants to watch “${row.text.slice(0, 60)}” with you` : list.type === 'diary' ? `📅 ${name} added a date: “${row.text.slice(0, 60)}” ${fmtDay(parseYmd(row.due))}${row.data?.time ? ', ' + row.data.time : ''} — pop it in your diary` : `${name} assigned you “${row.text.slice(0, 60)}” in ${list.title}`, row.id); }
      }
    }
  }
  async insert(t, rows) {
    if (!this.db[t]) this.db[t] = [];
    for (const r of [].concat(rows)) { this.db[t].push({ ...r }); this.after(t, 'insert', r, null); }
    this.persist();
  }
  async update(t, where, patch) {
    for (const r of this.db[t]) if (this.match(r, where)) { const old = { ...r }; Object.assign(r, patch); this.after(t, 'update', r, old); }
    this.persist();
  }
  async remove(t, where) {
    const gone = this.db[t].filter((r) => this.match(r, where));
    this.db[t] = this.db[t].filter((r) => !this.match(r, where));
    for (const r of gone) {
      if (t === 'lists') for (const tt of ['list_access', 'items', 'meal_slots', 'meal_presence', 'notifications']) this.db[tt] = this.db[tt].filter((x) => x.list_id !== r.id);
      if (t === 'items') { this.db.items = this.db.items.filter((x) => x.parent_id !== r.id); this.db.gift_status = (this.db.gift_status || []).filter((g) => g.item_id !== r.id); }
      if (t === 'budget_accounts') { this.db.budget_entries = this.db.budget_entries.filter((e) => e.account_id !== r.id); this.db.budget_recurring = (this.db.budget_recurring || []).filter((e) => e.account_id !== r.id); this.db.budget_transactions = (this.db.budget_transactions || []).filter((e) => e.account_id !== r.id); }
      if (t === 'budget_recurring') (this.db.budget_transactions || []).forEach((x) => { if (x.matched_rule === r.id) x.matched_rule = null; });
      if (t === 'budget_recurring') this.db.budget_entries = this.db.budget_entries.filter((e) => e.rule_id !== r.id);
    }
    this.persist();
  }
  async upsert(t, row, onConflict) {
    const keys = onConflict.split(',');
    const hit = (this.db[t] || []).find((r) => keys.every((k) => r[k] === row[k]));
    if (!this.db[t]) this.db[t] = [];
    if (hit) Object.assign(hit, row); else this.db[t].push({ ...row });
    this.persist();
  }
  subscribe() {}
  async savePush() {}
  async insertIgnore(t, rows, key) { if (!this.db[t]) this.db[t] = []; const have = new Set(this.db[t].map((r) => r[key])); this.db[t].push(...rows.filter((r) => !have.has(r[key]))); this.persist(); }
  async todo() { throw new Error('Microsoft To Do sync works once the app is connected to Supabase'); }
  async outlook() { throw new Error('Outlook works once the app is connected to Supabase'); }
  async calToken() { return null; }
  async scan(data, mime, listType) {
    // Demo: a pretend result
    await new Promise((r) => setTimeout(r, 900));
    const d = (n) => ymd(addDays(new Date(), n));
    if (/shopping/i.test(listType)) return { kind: 'list', title: 'Handwritten shopping list', text: 'milk x2\nbread\n6 eggs\nbananas\ncheddar\nwashing up liquid', items: [{ text: 'Milk', qty: '2' }, { text: 'Bread' }, { text: 'Eggs', qty: '6' }, { text: 'Bananas' }, { text: 'Cheddar' }, { text: 'Washing up liquid' }] };
    return { kind: 'letter', title: 'Letter from school', text: 'Dear parents,\nNon-uniform day this Friday — please bring £1.\nThe Christmas fair is on ' + d(9) + ' from 3:30pm.\nPlease return the trip permission slip by Monday.', items: [{ text: 'Non-uniform day — bring £1', due: d(3) }, { text: 'Christmas fair', due: d(9), time: '15:30' }, { text: 'Return trip permission slip', due: d(6) }] };
  }
  async watch(action, p = {}) {
    // Demo: pretend answers so the screens can be tried out
    await new Promise((r) => setTimeout(r, 400));
    const dd = (n) => ymd(addDays(new Date(), n));
    if (action === 'search') return { results: [{ id: 1, type: 'movie', title: p.q.replace(/^./, (c) => c.toUpperCase()), year: '2026', poster: null, overview: 'A demo result — in the real app this comes from TMDB.' }, { id: 2, type: 'tv', title: p.q + ' (the series)', year: '2025', poster: null, overview: 'Another demo result.' }] };
    if (action === 'details') return { id: p.id, type: p.type, kind: p.type === 'tv' ? 'series' : 'film', title: p.type === 'tv' ? 'Demo series' : 'Demo film', year: '2026', poster: null, overview: 'In the real app the summary, UK age rating and where to watch come from TMDB.', rating: p.type === 'tv' ? '15' : '12A', where: [{ name: 'Netflix', how: 'stream' }, { name: 'Amazon Prime Video', how: 'rent' }], link: null };
    if (action === 'providers') return { logos: {} };
    if (action === 'reads') {
      const T = p.q.replace(/^./, (c) => c.toUpperCase());
      if (p.type === 'book') return { results: [{ id: 'OL1W', type: 'book', title: T, by: 'A. Author', year: '2019', poster: null, pages: 320, link: null, overview: '' }, { id: 'OL2W', type: 'book', title: T + ': the sequel', by: 'A. Author', year: '2021', poster: null, pages: 288, link: null, overview: '' }] };
      if (p.type === 'audio') return { results: [{ id: '1', type: 'audio', title: T, by: 'A. Author', year: '2020', poster: null, overview: 'A demo audiobook — in the real app this comes from Apple Books (UK).', genre: 'Mysteries', price: '£19.99', link: null }] };
      return { results: [{ id: '2', type: 'podcast', title: T, by: 'Goalhanger', year: '2026', poster: null, overview: '', genre: 'Sport', episodes: 412, explicit: true, link: null }] };
    }
    if (action === 'book') return { overview: 'In the real app the book’s description comes from Open Library.' };
    if (action === 'fixtures') return { events: [
      { title: 'Hull City v Derby County', date: dd(3), time: '15:00', channels: ['Sky Sports+'], highlights: ['Sky Sports YouTube'], note: 'Championship', tbc: false },
      { title: 'Middlesbrough v Hull City', date: dd(7), time: '19:45', channels: ['Sky Sports Football', 'Sky Sports+'], highlights: [], note: 'Championship', tbc: false },
      { title: 'Hull City v Sheffield Wednesday', date: dd(14), time: '12:30', channels: [], highlights: [], note: 'Championship · TV pick not announced yet', tbc: true }] };
    if (action === 'channel') return { event: { title: p.title, date: p.date, time: '19:45', channels: ['Sky Sports Main Event'], highlights: ['ITV4'] } };
    return {};
  }
  async bus() {
    // Demo: a pretend board so you can see how it looks
    const t = (m) => new Date(Date.now() + m * 60000).toISOString();
    return { stop: 'Lady Bay, Primary School', towards: 'City Centre', live: true, source: 'nct', updated: new Date().toISOString(), departures: [
      { line: '11', dest: 'City Loop', scheduled: t(2), expected: t(4), live: true },
      { line: '11C', dest: 'City Loop', scheduled: t(14), expected: t(14), live: true },
      { line: '11', dest: 'City Loop', scheduled: t(26), expected: null, live: false },
      { line: '11', dest: 'City Loop', scheduled: t(41), expected: null, live: false }] };
  }
}

function seedDemo() {
  const now = Date.now() / 1000, t = today(), d = (n) => ymd(addDays(new Date(), n));
  const L = (id, type, title, owner, extra = {}) => ({ id, type, title, owner, colour: TYPES[type].colour, settings: {}, created_at: new Date().toISOString(), ...extra });
  const I = (list_id, text, extra = {}) => ({ id: uid(), list_id, parent_id: null, text, notes: null, done: false, done_by: null, done_at: null, assignees: [], due: null, priority: 0, status: null, category: null, quantity: null, hidden_from: [], data: {}, position: now + Math.random(), created_by: 'mike', created_at: new Date().toISOString(), ...extra });
  const lists = [
    L('l-notice', 'notice', 'Family notices', 'louise'),
    L('l-meals', 'meals', 'Meal planner', 'louise', { settings: { slots: ['dinner'] } }),
    L('l-shop', 'shopping', 'Weekly shop', 'louise'),
    L('l-todo', 'todo', 'House jobs', 'mike'),
    L('l-work', 'work', 'Cloudbass', 'mike'),
    L('l-xmas', 'christmas', 'Christmas 2026', 'mike'),
    L('l-pack', 'packing', 'February half-term', 'louise'),
    L('l-watch', 'watch', 'Watchlist', 'mike', { settings: { have: ['BBC', 'ITV', 'Channel 4', 'Channel 5', 'YouTube', 'Sky Sports', 'Netflix', 'Amazon Prime Video', 'In cinemas'] } }),
    L('l-sleep', 'sleep', 'My sleep', 'mike'),
    L('l-dates', 'diary', 'Family dates', 'louise', { settings: { how: { louise: 'paper' } } }),
  ];
  const access = [];
  const share = (list, ids, role = 'member') => ids.forEach((m) => access.push({ list_id: list, member: m, role, added_by: 'mike', added_at: new Date().toISOString() }));
  share('l-notice', ['mike', 'esme', 'oscar']); share('l-meals', ['mike', 'esme', 'oscar']);
  share('l-shop', ['mike'], 'admin'); share('l-shop', ['esme', 'oscar']);
  share('l-todo', ['louise'], 'admin'); share('l-todo', ['esme', 'oscar']);
  share('l-xmas', ['louise'], 'admin'); share('l-xmas', ['oscar']);
  share('l-pack', ['mike', 'esme', 'oscar']);
  share('l-watch', ['louise', 'esme', 'oscar']);
  share('l-dates', ['mike', 'esme', 'oscar'], 'admin');
  const fam = ['mike', 'louise', 'esme', 'oscar'];
  const D = (text, extra) => I('l-dates', text, { created_by: 'louise', ...extra });
  const dateItems = [
    D('School Christmas concert', { due: d(3), assignees: fam, data: { cat: 'school', time: '18:30', endTime: '20:00', where: 'School hall', added: { louise: true } } }),
    D('Dentist — Oscar', { due: d(9), assignees: ['louise', 'oscar'], data: { cat: 'appt', time: '09:10', added: { louise: true } } }),
    D('New Year at Nana’s', { due: d(17), assignees: fam, data: { cat: 'social', endDate: d(19) } }),
    D('Esme’s birthday', { due: '2012-' + d(26).slice(5), assignees: fam, data: { cat: 'birthday', yearly: true, added: { louise: true, mike: true } } }),
    D('Parents’ evening', { due: d(33), assignees: ['mike', 'louise'], data: { cat: 'school', time: '17:30', where: 'Lady Bay Primary' } }),
  ];
  const W = (text, extra) => I('l-watch', text, extra);
  const watchItems = [
    W('Abu Dhabi Grand Prix — Race', { due: d(1), assignees: ['mike', 'oscar'], data: { kind: 'sport', time: '13:00', where: [{ name: 'Sky Sports F1', how: 'tv' }, { name: 'Sky Sports Main Event', how: 'tv' }], highlights: ['Channel 4'], comp: 'Formula 1', emoji: '🏎️' } }),
    W('Hull City v Derby County', { due: d(3), assignees: ['mike'], data: { kind: 'sport', time: '15:00', where: [{ name: 'Sky Sports+', how: 'tv' }], comp: 'Championship', emoji: '⚽' } }),
    W('England v South Africa', { due: d(8), assignees: ['mike', 'louise', 'esme', 'oscar'], created_by: 'louise', data: { kind: 'sport', time: '17:40', where: [], comp: 'Rugby', emoji: '🏉' } }),
    W('Paddington in Peru', { assignees: ['mike', 'louise', 'esme', 'oscar'], created_by: 'esme', data: { kind: 'film', rating: 'PG', year: '2024', where: [{ name: 'Netflix', how: 'stream' }, { name: 'Sky Cinema', how: 'stream' }, { name: 'Amazon Prime Video', how: 'rent' }] } }),
    W('The Traitors', { assignees: ['mike', 'louise'], created_by: 'louise', data: { kind: 'series', rating: '12', year: '2022', where: [{ name: 'BBC iPlayer', how: 'free' }] } }),
    W('Gladiator II', { assignees: ['mike'], data: { kind: 'film', rating: '15', year: '2024', where: [{ name: 'Paramount+', how: 'stream' }, { name: 'Apple TV', how: 'rent' }] } }),
  ];
  const sleepItems = Array.from({ length: 24 }, (_, k) => { const n = k + 1, st = new Date(); st.setDate(st.getDate() - n); st.setHours(22 + (n % 3 === 0 ? 1 : 0), (n * 17) % 60, 0, 0); const en = new Date(st.getTime() + (6.2 + ((n * 37) % 23) / 10) * 3600e3); return I('l-sleep', 'Sleep', { done: true, done_at: en.toISOString(), data: { start: st.toISOString(), end: en.toISOString() } }); }).filter((_, k) => k !== 5);
  const fix = I('l-todo', 'Sort out the garage', { assignees: ['mike', 'oscar'], due: d(1), priority: 1 });
  const lego = I('l-xmas', 'Lego Technic set', { data: { for: 'oscar', price: 89.99 }, created_by: 'oscar' });
  const art = I('l-xmas', 'Art set & sketchbook', { data: { for: 'esme', price: 35 }, hidden_from: ['esme'] });
  const items = [
    I('l-shop', 'Semi-skimmed milk', { quantity: '2', category: 'Dairy & eggs' }),
    I('l-shop', 'Bananas', { category: 'Fruit & veg' }),
    I('l-shop', 'Sourdough loaf', { category: 'Bakery' }),
    I('l-shop', 'Chicken thighs', { category: 'Meat & fish', quantity: '1kg' }),
    ...[['Cheddar', 'Dairy & eggs', 6], ['Eggs', 'Dairy & eggs', 8], ['Butter', 'Dairy & eggs', 3], ['Apples', 'Fruit & veg', 5], ['Broccoli', 'Fruit & veg', 4], ['Pasta', 'Food cupboard', 4], ['Tinned tomatoes', 'Food cupboard', 3], ['Toilet roll', 'Household', 2], ['Washing up liquid', 'Household', 1], ['Orange juice', 'Drinks', 3]]
      .map(([t, c, n]) => I('l-shop', t, { category: c, done: true, data: { cleared: true, uses: n } })),
    I('l-shop', 'Fish fingers', { category: 'Frozen', created_by: 'oscar' }),
    I('l-shop', 'Dishwasher tablets', { category: 'Household' }),
    I('l-shop', 'Free-range eggs', { category: 'Dairy & eggs', done: true, done_by: 'louise' }),
    fix,
    I('l-todo', 'Clear the shelves', { parent_id: fix.id, assignees: ['oscar'], done: true }),
    I('l-todo', 'Take old paint to the tip', { parent_id: fix.id, assignees: ['mike'] }),
    I('l-todo', 'Put bikes on the wall hooks', { parent_id: fix.id, assignees: ['mike', 'oscar'] }),
    I('l-todo', 'Book dentist for the kids', { assignees: ['louise'], due: d(-1), created_by: 'louise', priority: 3 }),
    I('l-todo', 'Renew car insurance', { assignees: ['mike'], due: d(9), priority: 2 }),
    I('l-todo', 'Tidy bedroom', { assignees: ['esme'], due: t, created_by: 'louise' }),
    I('l-todo', 'Fix the gate latch', {}),
    I('l-work', 'Kit list for Saturday OB', { status: 'doing', priority: 1, due: d(2), assignees: ['mike'] }),
    I('l-work', 'Crew hotel bookings', { status: 'todo', due: d(4), assignees: ['mike'] }),
    I('l-work', 'Expenses for October', { status: 'todo', due: d(1), assignees: ['mike'] }),
    I('l-work', 'Send rate card', { status: 'done', done: true, assignees: ['mike'] }),
    lego,
    I('l-xmas', 'Football boots', { data: { for: 'oscar', price: 55 }, hidden_from: ['oscar'] }),
    art,
    I('l-xmas', 'Concert tickets', { data: { for: 'esme', price: 120 }, hidden_from: ['esme'] }),
    I('l-xmas', 'Spa day', { data: { for: 'louise', price: 150 }, hidden_from: ['louise'], created_by: 'mike' }),
    I('l-xmas', 'Biscuit tin & card', { data: { for: 'Grandma', price: 20 } }),
    I('l-pack', 'Passport', { data: { bag: 'esme' }, done: true }),
    I('l-pack', 'Phone & charger', { data: { bag: 'esme' } }),
    I('l-pack', 'Swimwear', { data: { bag: 'esme' } }),
    I('l-pack', 'Underwear', { data: { bag: 'esme' }, quantity: '8' }),
    I('l-pack', 'Passport', { data: { bag: 'oscar' } }),
    I('l-pack', 'Football kit', { data: { bag: 'oscar' } }),
    I('l-pack', 'Passport', { data: { bag: 'mike' }, done: true }),
    I('l-pack', 'Laptop', { data: { bag: 'mike' } }),
    I('l-pack', 'Plug adaptors', { data: { bag: 'shared' } }),
    I('l-pack', 'Sun cream', { data: { bag: 'shared' }, done: true }),
    I('l-notice', 'Bin day is Tuesday', { notes: 'Green bin this week, black next week. Last one out on Monday night puts them out please!', data: { colour: '#30B05A', pinned: true, seen: ['mike', 'louise'] }, created_by: 'louise' }),
    I('l-notice', 'Swimming moved to Thursday', { notes: 'Esme’s lessons are 5:30pm on Thursdays from next week.', data: { colour: '#0A84FF', seen: ['louise'] }, created_by: 'louise' }),
    ...watchItems, ...sleepItems, ...dateItems,
    I('l-notice', 'Wi-Fi password', { notes: 'Guest network is McGaw-Guest — ask Dad for the password.', data: { colour: '#8E8E93', seen: [] }, created_by: 'mike' }),
  ];
  const meal_slots = [], meal_presence = [];
  const meals = ['Spag bol', 'Chicken fajitas', 'Leftovers', 'Fish pie', 'Pizza night', 'Roast chicken', 'Stir fry'];
  const ws = startOfWeek(new Date());
  meals.forEach((m, i) => {
    const day = ymd(addDays(ws, i));
    meal_slots.push({ list_id: 'l-meals', day, slot: 'dinner', meal: m, cook: ['louise', 'mike', null, 'louise', 'mike', 'mike', 'louise'][i], notes: null, ingredients: null });
    for (const mm of ['mike', 'louise', 'esme', 'oscar']) {
      const status = (mm === 'mike' && (i === 1 || i === 2)) ? 'out' : (mm === 'esme' && i === 3) ? 'late' : 'home';
      meal_presence.push({ list_id: 'l-meals', day, slot: 'dinner', member: mm, status });
    }
  });
  const notifications = [
    { id: 1, member: 'mike', actor: 'louise', kind: 'added', list_id: 'l-shop', body: 'Louise added you to “Weekly shop” as an admin', read: false, created_at: new Date(Date.now() - 36e5).toISOString() },
    { id: 2, member: 'esme', actor: 'louise', kind: 'added', list_id: 'l-pack', body: 'Louise added you to “February half-term”', read: false, created_at: new Date(Date.now() - 72e5).toISOString() },
    { id: 3, member: 'oscar', actor: 'mike', kind: 'assigned', list_id: 'l-todo', body: 'Mike assigned you “Sort out the garage” in House jobs', read: false, created_at: new Date(Date.now() - 5e6).toISOString() },
  ];
  const gift_status = [{ item_id: lego.id, status: 'bought', buyer: 'mike' }, { item_id: art.id, status: 'wrapped', buyer: 'louise' }];
  const at = (days, h = 0) => { const x = new Date(); x.setDate(x.getDate() + days); x.setHours(h, 0, 0, 0); return x.toISOString(); };
  const countdowns = [
    { id: uid(), title: 'Departure', target: at(103, 6), colour: '#FF9500', kind: 'departure', list_id: 'l-pack', owner: 'louise', members: [], style: 'station' },
    { id: uid(), title: 'Christmas Day', target: new Date(new Date().getFullYear(), 11, 25).toISOString(), colour: '#E0352B', kind: 'general', list_id: 'l-xmas', owner: 'mike', members: [], style: 'flip' },
    { id: uid(), title: 'Oscar’s birthday', target: at(41), colour: '#30B05A', kind: 'general', list_id: null, owner: 'mike', members: ['louise', 'esme', 'oscar'], style: 'scoreboard' },
  ];
  return { members: FAMILY, lists, list_access: access, items, meal_slots, meal_presence, notifications, gift_status, countdowns, ...seedBudget() };
}

/* ============================================================
   State
   ============================================================ */
const store = DEMO ? new DemoStore() : new SupaStore();
const S = {
  me: null, ready: false,
  data: { members: FAMILY, lists: [], list_access: [], items: [], meal_slots: [], meal_presence: [], notifications: [], gift_status: [], countdowns: [], budget_accounts: [], budget_pots: [], budget_entries: [], budget_recurring: [], budget_transactions: [], missing: [] },
  sheets: [], filter: 'all', ui: {},
};
const ui = (k, def) => (k in S.ui ? S.ui[k] : def);

const member = (id) => S.data.members.find((m) => m.id === id);
function memberName(id) { return (S.data.members.find((m) => m.id === id) || FAMILY.find((m) => m.id === id) || {}).name || 'Someone'; }
const membersSorted = () => [...S.data.members].sort((a, b) => a.sort - b.sort);
const getList = (id) => S.data.lists.find((l) => l.id === id);
const getItem = (id) => S.data.items.find((i) => i.id === id);
const accessOf = (listId) => S.data.list_access.filter((a) => a.list_id === listId);
const listMembers = (l) => membersSorted().filter((m) => m.id === l.owner || accessOf(l.id).some((a) => a.member === m.id));
const isOwner = (l) => l.owner === S.me;
const isAdmin = (l) => isOwner(l) || accessOf(l.id).some((a) => a.member === S.me && a.role === 'admin');
const itemsOf = (listId) => S.data.items.filter((i) => i.list_id === listId && !i.parent_id && !i.data?.cleared).sort(sortItems);
// Shopping items cleared from the trolley are kept (one per name) so they can be suggested again
const pastOf = (listId) => S.data.items.filter((i) => i.list_id === listId && !i.parent_id && i.data?.cleared);
const pastSorted = (listId) => pastOf(listId).sort((a, b) => (b.data.uses || 1) - (a.data.uses || 1) || a.text.localeCompare(b.text));
const childrenOf = (id) => S.data.items.filter((i) => i.parent_id === id).sort(sortItems);
const unreadCount = () => S.data.notifications.filter((n) => !n.read).length;
const listColour = (l) => l.colour || TYPES[l.type].colour;
const giftOf = (id) => (S.data.gift_status || []).find((g) => g.item_id === id) || null;
const giftState = (id) => giftOf(id)?.status || 'idea';
const isMyWish = (it) => it.data?.for === S.me;
// Buyers who aren't in the app (Grandma, Auntie Sue…): remembered on the gift lists so they come back as suggestions
const buyerLabel = (g) => (g?.buyer ? memberName(g.buyer) : g?.buyer_name || '');
function buyerNames() {
  const names = new Set(), hidden = new Set();
  const gls = S.data.lists.filter((x) => x.type === 'christmas');
  for (const l of gls) for (const n of l.settings?.hiddenBuyers || []) hidden.add(n.toLowerCase());
  for (const l of gls) for (const n of l.settings?.buyers || []) names.add(n);
  for (const g of S.data.gift_status || []) if (g.buyer_name) names.add(g.buyer_name);
  return [...names].filter((n) => !hidden.has(n.toLowerCase())).sort((a, b) => a.localeCompare(b));
}
// Fix a spelling everywhere it's used, or take a name off the suggestions
async function renameBuyer(from, to) {
  for (const l of S.data.lists.filter((x) => x.type === 'christmas' && isAdmin(x))) {
    const b = l.settings?.buyers || [], h = l.settings?.hiddenBuyers || [];
    const nb = [...new Set(b.map((n) => (n === from ? to : n)))], nh = h.filter((n) => n.toLowerCase() !== to.toLowerCase());
    if (nb.join() !== b.join() || nh.length !== h.length) { try { await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), buyers: nb, hiddenBuyers: nh } }); } catch { /* */ } }
  }
  for (const g of (S.data.gift_status || []).filter((x) => x.buyer_name === from)) {
    try { await upd('gift_status', { item_id: g.item_id }, { buyer_name: to, updated_by: S.me, updated_at: new Date().toISOString() }); } catch { /* */ }
  }
}
async function hideBuyer(name) {
  for (const l of S.data.lists.filter((x) => x.type === 'christmas' && isAdmin(x))) {
    const b = (l.settings?.buyers || []).filter((n) => n !== name), h = [...new Set([...(l.settings?.hiddenBuyers || []), name])];
    try { await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), buyers: b, hiddenBuyers: h } }); } catch { /* */ }
  }
}
async function rememberBuyer(l, name) {
  const cur = l.settings?.buyers || [], hid = l.settings?.hiddenBuyers || [];
  const unhide = hid.filter((n) => n.toLowerCase() !== name.toLowerCase());
  if (cur.some((n) => n.toLowerCase() === name.toLowerCase()) && unhide.length === hid.length) return;
  try { await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), buyers: [...new Set([...cur, name])].slice(-30), hiddenBuyers: unhide } }); } catch { /* only admins can change list settings — still saved on the gift */ }
}
const canBudget = () => !!member(S.me)?.can_budget;
const missing = (t) => (S.data.missing || []).includes(t);

function avatar(id, size = 28) {
  const m = member(id) || { name: '?', colour: '#8E8E93' };
  return `<span class="av" style="--c:${m.colour};--s:${size}px" title="${esc(m.name)}">${esc(m.name[0])}</span>`;
}
const avatarStack = (ids, size = 24) => (ids && ids.length ? `<span class="stack">${ids.map((i) => avatar(i, size)).join('')}</span>` : '');

/* ============================================================
   Data changes (optimistic, then saved)
   ============================================================ */
function applyLocal(t, op, a, b) {
  const rows = S.data[t];
  const m = (r, w) => Object.entries(w).every(([k, v]) => r[k] === v);
  if (op === 'insert') rows.push(...[].concat(a).map((r) => ({ ...r })));
  if (op === 'update') rows.forEach((r) => { if (m(r, a)) Object.assign(r, b); });
  if (op === 'remove') S.data[t] = rows.filter((r) => !m(r, a));
  if (op === 'upsert') { const keys = b.split(','); const hit = rows.find((r) => keys.every((k) => r[k] === a[k])); if (hit) Object.assign(hit, a); else rows.push({ ...a }); }
}
async function act(t, op, a, b) {
  applyLocal(t, op, a, b);
  render();
  try {
    await store[op](t, a, b);
    if (DEMO) await reload();
  } catch (e) {
    console.error(e);
    toast(/lists_type_check/.test(e.message || '') ? 'One setup step first: run supabase/watch.sql in Supabase' : e.message && e.message.length < 90 ? e.message : 'Couldn’t save that — check your connection');
    await reload();
  }
}
const ins = (t, rows) => act(t, 'insert', rows);
const upd = (t, where, patch) => act(t, 'update', where, patch);
const del = (t, where) => act(t, 'remove', where);
const ups = (t, row, keys) => act(t, 'upsert', row, keys);

function newItem(list, text, extra = {}) {
  return { id: uid(), list_id: list.id, parent_id: null, text, notes: null, done: false, done_by: null, done_at: null, assignees: [], due: null, priority: 0, status: null, category: null, quantity: null, hidden_from: [], data: {}, position: Date.now() / 1000, created_by: S.me, created_at: new Date().toISOString(), ...extra };
}

let reloadTimer = null, lastUnread = 0;
async function reload() {
  try {
    const data = await store.loadAll();
    if (!data.members || !data.members.length) data.members = FAMILY;
    S.data = data;
    const u = unreadCount();
    if (S.ready && u > lastUnread) {
      const n = S.data.notifications.find((x) => !x.read);
      if (n) toast(n.body);
    }
    lastUnread = u;
    if (navigator.setAppBadge) { try { u ? navigator.setAppBadge(u) : navigator.clearAppBadge(); } catch { /* not supported */ } }
    S.ready = true;
    render();
  } catch (e) {
    console.error(e);
    toast('Couldn’t load — check your connection');
  }
}
const scheduleReload = () => { clearTimeout(reloadTimer); reloadTimer = setTimeout(reload, 350); };

/* ============================================================
   Routing & rendering
   ============================================================ */
// Tapped a sleep notification: start or stop the timer, then show the sleep log
let sleepLinkLast = '';
async function sleepDeepLink() {
  const m = location.hash.match(/^#\/sleep-(start|stop)\/([\w-]+)/);
  if (!m || !S.me || !S.data?.lists) return false;
  // The same tap can arrive twice (app opening + message from the notification) — only act once
  const key = m[0] + '@' + Math.floor(Date.now() / 60000);
  if (sleepLinkLast === key) { history.replaceState(null, '', '#/'); return true; }
  sleepLinkLast = key;
  const l = getList(m[2]) || S.data.lists.find((x) => x.type === 'sleep' && x.owner === S.me);
  history.replaceState(null, '', l ? `#/list/${l.id}` : '#/');
  if (!l) return true;
  if (m[1] === 'start' && !sleepActive(l)) await A.sleepStart({ dataset: { id: l.id } });
  if (m[1] === 'stop' && sleepActive(l)) await A.sleepStop({ dataset: { id: l.id } });
  render();
  return true;
}
window.addEventListener('hashchange', () => { if (/^#\/sleep-(start|stop)\//.test(location.hash)) sleepDeepLink(); });
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [name, id] = h.split('/');
  if (name === 'list' && id) return { name: 'list', id };
  if (['today', 'mine', 'activity', 'family', 'countdowns', 'budget', 'tv'].includes(name)) return { name };
  return { name: 'home' };
}
const go = (hash) => { location.hash = hash; };

document.addEventListener('scroll', (e) => {
  if (e.target?.id !== 'view') return;
  const nav = e.target.querySelector('.nav'); if (nav) nav.classList.toggle('stuck', e.target.scrollTop > 60);
}, true);
function render() {
  if (typeof OWN_MEMO !== 'undefined') OWN_MEMO = new Map();
  const app = $('#view');
  if (!S.me) { renderSheets(); return; }
  if (DRAG.active) { DRAG.pending = true; return; }
  const picking = pickerOpen(app);
  if (picking) { afterPicker(picking, () => render()); return; }
  const r = route();
  // keep focus & typing across re-renders
  const ae = document.activeElement;
  const keep = ae && ae.id && app.contains(ae) ? { id: ae.id, v: ae.value, s: ae.selectionStart } : null;
  // Anything half-typed in an add bar survives every redraw (tapping a chip, a family member's change syncing in…)
  const typed = [...app.querySelectorAll('input[id^="qa-"]')].filter((i) => i.value).map((i) => [i.id, i.value]);
  let html = '';
  if (!S.ready) html = '<div class="empty">Loading…</div>';
  else if (r.name === 'list') html = listView(r.id);
  else if (r.name === 'today') html = todayView();
  else if (r.name === 'mine') html = mineView();
  else if (r.name === 'activity') html = activityView();
  else if (r.name === 'family') html = familyView();
  else if (r.name === 'countdowns') html = countdownsView();
  else if (r.name === 'budget') html = budgetView();
  else if (r.name === 'tv') html = tvView();
  else html = homeView();
  app.innerHTML = html;
  app.classList.toggle('no-tabs', ['list', 'countdowns', 'budget', 'tv'].includes(r.name));
  document.body.classList.toggle('tv-mode', r.name === 'tv');
  tvWake(r.name === 'tv');
  for (const [id, v] of typed) { const el = document.getElementById(id); if (el && !el.value) el.value = v; }
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.value = keep.v; el.focus(); try { el.setSelectionRange(keep.s, keep.s); } catch { /* */ } } }
  inkPass(app);
  spinFlaps(app);
  renderTabs(r);
  renderSheets();
}

/* ---------- TV dashboard (Fire TV / any big screen) ---------- */
// Only lists that more than one person can see — nothing private, no gift lists, no budget.
const tvLists = () => S.data.lists.filter((l) => l.type !== 'christmas' && listMembers(l).length > 1);
function tvBest(type) {
  return tvLists().filter((l) => l.type === type).sort((a, b) => listMembers(b).length - listMembers(a).length || itemsOf(b.id).length - itemsOf(a.id).length)[0];
}
let TV_WAKE = null;
async function tvWake(on) {
  try {
    if (on && !TV_WAKE && navigator.wakeLock) { TV_WAKE = await navigator.wakeLock.request('screen'); TV_WAKE.addEventListener('release', () => { TV_WAKE = null; }); }
    if (!on && TV_WAKE) { await TV_WAKE.release(); TV_WAKE = null; }
  } catch { /* not supported: set the Fire TV screensaver to Never */ }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && route().name === 'tv') tvWake(true); });
function tvView() {
  const who = ui('tvWho', 'family');
  const t = today(), d1 = ymd(addDays(new Date(), 1)), wk = ymd(addDays(new Date(), 7));
  const people = membersSorted();
  const now = new Date();
  setTimeout(() => wxFetch(), 0);
  const clock = `<div class="tv-clock">${wxMini()}<b data-clock>${now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</b><span>${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>`;
  const chips = `<div class="tv-who">${[['family', 'Everyone'], ...people.map((m) => [m.id, m.name])].map(([k, n]) => `<button class="${who === k ? 'on' : ''}" data-a="setUi" data-k="tvWho" data-v="${k}">${k === 'family' ? '' : avatar(k, 26)}${esc(n)}</button>`).join('')}<button class="tv-exit" data-a="go" data-h="#/family">Exit</button></div>`;
  // Dinner
  const ml = tvBest('meals');
  let dinner = '<div class="tv-card"><div class="tv-k" style="--c:#FF375F">Dinner tonight</div><div class="tv-big muted">No meal planner shared</div></div>';
  if (ml) {
    const slotOf = (day) => S.data.meal_slots.find((m) => m.list_id === ml.id && m.day === day && m.slot === 'dinner') || {};
    const s = slotOf(t);
    const eaters = listMembers(ml);
    const stat = (day, id) => S.data.meal_presence.find((p) => p.list_id === ml.id && p.day === day && p.slot === 'dinner' && p.member === id)?.status || 'home';
    const week = [1, 2, 3, 4, 5, 6].map((n) => ymd(addDays(new Date(), n))).map((day) => `<div class="tv-day"><span>${day === d1 ? 'Tomorrow' : new Date(day + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' })}</span><b>${esc(slotOf(day).meal || '—')}</b></div>`).join('');
    dinner = `<button class="tv-card" data-a="go" data-h="#/list/${ml.id}"><div class="tv-k" style="--c:#FF375F">Dinner tonight</div>
      <div class="tv-big">${esc(s.meal || 'Not planned yet')}</div>
      ${s.cook ? `<div class="tv-sub">${esc(memberName(s.cook))} cooking</div>` : ''}
      <div class="tv-eaters">${eaters.map((m) => `<span class="tv-eater ${stat(t, m.id)}">${avatar(m.id, 40)}<i>${stat(t, m.id) === 'out' ? 'out' : stat(t, m.id) === 'late' ? 'late' : ''}</i></span>`).join('')}</div>
      <div class="tv-week">${week}</div></button>`;
  }
  // Tasks
  const taskLists = tvLists().filter((l) => l.type === 'todo' || l.type === 'work');
  let tasks = taskLists.flatMap((l) => itemsOf(l.id).filter((i) => !i.done && i.status !== 'done').map((i) => ({ i, l })));
  tasks = tasks.filter(({ i }) => (i.due && i.due <= wk) || (i.priority || 0) >= 2);
  if (who !== 'family') tasks = tasks.filter(({ i, l }) => (i.assignees || []).includes(who) || (!(i.assignees || []).length && l.owner === who));
  tasks.sort((a, b) => (a.i.due || '9999').localeCompare(b.i.due || '9999') || (b.i.priority || 0) - (a.i.priority || 0));
  const dueLabel = (d) => !d ? '' : d < t ? 'Overdue' : d === t ? 'Today' : d === d1 ? 'Tomorrow' : new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' });
  const taskCard = `<div class="tv-card tall"><div class="tv-k" style="--c:#0A84FF">${who === 'family' ? 'Everyone’s week' : `${esc(memberName(who))}’s week`} · ${tasks.length}</div>
    ${tasks.length ? `<div class="tv-tasks">${tasks.slice(0, 9).map(({ i, l }) => `<button class="tv-task ${i.due && i.due < t ? 'late' : ''}" data-a="toggle" data-id="${i.id}"><span class="tv-dot" style="--c:${['#8E8E93', '#0A84FF', '#FF9F0A', '#FF453A'][i.priority || 0]}"></span><span class="tv-tt">${esc(i.text)}</span><span class="tv-due">${dueLabel(i.due)}</span>${avatarStack(i.assignees, 30)}</button>`).join('')}${tasks.length > 9 ? `<div class="tv-more">+${tasks.length - 9} more</div>` : ''}</div>` : '<div class="tv-big muted">Nothing due this week 🎉</div>'}</div>`;
  // Notices
  const nl = tvBest('notice');
  const notes = nl ? itemsOf(nl.id).filter((i) => !i.done && !expired(i)).sort((a, b) => (b.data?.pinned ? 1 : 0) - (a.data?.pinned ? 1 : 0) || b.position - a.position).slice(0, 2) : [];
  const noteCard = notes.length ? `<div class="tv-notes">${notes.map((n) => `<div class="tv-note" style="--n:${n.data?.colour || '#FFD60A'}"><b>${esc(n.text)}</b><span>${esc(memberName(n.created_by))}</span></div>`).join('')}</div>` : '';
  // Countdowns
  const cds = (S.data.countdowns || []).filter((c) => new Date(c.target) > new Date(Date.now() - 864e5) && (!c.list_id || tvLists().some((l) => l.id === c.list_id))).sort((a, b) => a.target.localeCompare(b.target));
  const cdCard = cds.length ? `<button class="tv-card tv-cd" data-a="go" data-h="#/countdowns" style="--c:${cdColour(cds[0])}"><div class="tv-k" style="--c:${cdColour(cds[0])}">${esc(cds[0].title)}</div><div class="tv-cdface">${cdBox(cds[0], 'big')}</div>
    ${cds.slice(1, 3).map((c) => `<div class="tv-cdrow"><span>${esc(c.title)}</span>${cdBox(c, 'chip')}</div>`).join('')}</button>` : '';
  // Shopping
  const sl = tvBest('shopping');
  const shop = sl ? itemsOf(sl.id).filter((i) => !i.done) : [];
  const shopCard = sl ? `<button class="tv-card" data-a="go" data-h="#/list/${sl.id}"><div class="tv-k" style="--c:#30B05A">${esc(sl.title)} · ${shop.length}</div>
    <div class="tv-shop">${shop.length ? shop.slice(0, 14).map((i) => `<span>${esc(i.text)}${i.quantity ? ` <i>${esc(i.quantity)}</i>` : ''}</span>`).join('') + (shop.length > 14 ? `<span class="muted">+${shop.length - 14} more</span>` : '') : '<span class="muted">Nothing on the list</span>'}</div></button>` : '';
  return `<div class="tv-board"><div class="tv-top">${clock}${chips}</div>
    <div class="tv-grid"><div class="tv-col">${dinner}${noteCard}</div><div class="tv-col">${taskCard}</div><div class="tv-col">${cdCard}${shopCard}</div></div></div>`;
}
setInterval(() => { const c = document.querySelector('[data-clock]'); if (c) c.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }, 5000);
let TV_DAY = today();
setInterval(() => { if (route().name === 'tv' && today() !== TV_DAY) { TV_DAY = today(); render(); } }, 60000);

// Laptop and desktop: a sidebar instead of the bottom tab bar, and wider layouts
const WIDE = matchMedia('(min-width: 1000px)');
WIDE.addEventListener?.('change', () => { if (S.me) render(); });
function renderTabs(r) {
  const tb = $('#tabbar');
  const wide = WIDE.matches;
  document.body.classList.toggle('side', !!(wide && S.me && r.name !== 'tv'));
  if (!S.me || r.name === 'tv' || (!wide && ['list', 'countdowns', 'budget'].includes(r.name))) { tb.className = 'hide'; tb.innerHTML = ''; return; }
  tb.className = '';
  const mine = myOpenTasks().length;
  const u = unreadCount();
  const tab = (key, hash, ic, label, badge) => `<button class="${r.name === key ? 'on' : ''}" data-a="go" data-h="${hash}">${icon(ic, 26, 1.8)}${badge ? `<span class="badge">${badge}</span>` : ''}<span>${label}</span></button>`;
  tb.innerHTML = (wide ? '<div class="side-brand">McGaw Lists</div>' : '') + tab('home', '#/', 'house', 'Lists') + tab('today', '#/today', 'sun', 'Today') + tab('mine', '#/mine', 'person', 'My tasks', mine || '') + tab('activity', '#/activity', 'bell', 'Activity', u || '') + tab('family', '#/family', 'people', 'Family');
}

/* ---------- Home ---------- */
function listSubtitle(l) {
  const items = itemsOf(l.id);
  const open = items.filter((i) => !i.done);
  switch (l.type) {
    case 'shopping': return open.length ? `${open.length} to get` : 'All got';
    case 'todo': case 'work': {
      const od = open.filter((i) => i.due && i.due < today()).length;
      if (l.type === 'work') {
        const t = today(), tm = ymd(addDays(new Date(), 1)), wk = ymd(addDays(new Date(), 7));
        const hot = open.filter((i) => priOf(i) > 0 && i.due);
        const n = (f) => hot.filter(f).length;
        const pills = [[n((i) => i.due < t), 'overdue', 'red'], [n((i) => i.due === t), 'today', 'red'], [n((i) => i.due === tm), 'tomorrow', 'orange'], [n((i) => i.due > tm && i.due <= wk), 'this week', 'blue']]
          .filter(([c]) => c).map(([c, w, cls]) => `<span class="pill ${cls}">${c} ${w}</span>`).join('');
        return pills ? `<span class="muted">Priority:</span> ${pills}` : `${open.length} open · nothing urgent this week`;
      }
      return `${open.length} open${od ? ` · <span style="color:var(--red)">${od} overdue</span>` : ''}`;
    }
    case 'christmas': {
      const total = items.reduce((s, i) => s + (+i.data?.price || 0), 0);
      return `${items.length} gift${items.length === 1 ? '' : 's'}${total ? ' · ' + money(total) : ''}`;
    }
    case 'packing': return `${items.filter((i) => i.done).length} of ${items.length} packed`;
    case 'meals': {
      const s = S.data.meal_slots.find((m) => m.list_id === l.id && m.day === today() && m.slot === 'dinner');
      return s && s.meal ? `Tonight: ${esc(s.meal)}` : 'Nothing planned tonight';
    }
    case 'notice': return `${items.filter((i) => !expired(i)).length} notes`;
    case 'watch': {
      const nx = open.filter((i) => i.due && i.due >= today()).sort((a, b) => (a.due + (a.data?.time || '')).localeCompare(b.due + (b.data?.time || '')))[0];
      return `${open.length} to watch${nx ? ` · next: ${esc(nx.text)}, ${watchWhen(nx)}` : ''}`;
    }
    case 'sleep': {
      const a = sleepActive(l); if (a) return `Asleep since ${hm(new Date(a.data.start))}`;
      const last = [...sleepNights(l).entries()].sort((x, y) => y[0].localeCompare(x[0]))[0];
      return last ? `${last[0] === ymd(addDays(new Date(), -1)) ? 'Last night' : fmtDay(parseYmd(last[0]))} ${dur(last[1])} · 7-night avg ${dur(sleepAvg(sleepNights(l), 7))}` : 'Tap to start logging';
    }
  }
  return '';
}
function shareSummary(l) {
  const others = listMembers(l).filter((m) => m.id !== S.me);
  if (!others.length) return 'Just you';
  if (others.length === S.data.members.length - 1) return 'Everyone';
  return others.map((m) => m.name).join(', ');
}
// Your own order of lists on the home screen (press and hold to move; saved on this phone)
function sortLists(ls) {
  const order = pref('listOrder', []);
  const at = (l) => { const i = order.indexOf(l.id); return i < 0 ? 1e6 : i; };
  return ls.map((l, i) => [l, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map((x) => x[0]);
}
function saveListOrder(ids) {
  const order = pref('listOrder', []).filter((id) => !ids.includes(id));
  // keep this section's new order, slotted in front of everything else
  setPref('listOrder', [...ids, ...order]);
  render();
}
function listRow(l) {
  const others = listMembers(l).map((m) => m.id).filter((id) => id !== S.me);
  return `<div class="row tap" data-a="go" data-h="#/list/${l.id}" data-iid="${l.id}">
    <span class="tile-icon" style="--c:${listColour(l)}">${icon(TYPES[l.type].icon, 22)}</span>
    <div class="row-main"><div class="row-title">${esc(l.title)}</div><div class="row-sub">${listSubtitle(l)}</div></div>
    ${avatarStack(others, 22)}
    <span class="chev">${icon('chevR', 16, 2.4)}</span></div>`;
}
function homeView() {
  const me = member(S.me);
  const mine = myOpenTasks();
  const dueToday = mine.filter((i) => i.due && i.due <= today()).length;
  const unseen = S.data.items.filter((i) => getList(i.list_id)?.type === 'notice' && !i.parent_id && !expired(i) && i.created_by !== S.me && !(i.data?.seen || []).includes(S.me)).length;
  const mealList = S.data.lists.find((l) => l.type === 'meals');
  let tonight = '—', home = '';
  if (mealList) {
    const s = S.data.meal_slots.find((m) => m.list_id === mealList.id && m.day === today() && m.slot === 'dinner');
    tonight = s && s.meal ? esc(s.meal) : 'Not planned';
    const n = S.data.meal_presence.filter((p) => p.list_id === mealList.id && p.day === today() && p.slot === 'dinner' && p.status !== 'out').length;
    home = n ? `${n} home` : '';
  }
  const shopping = S.data.lists.filter((l) => l.type === 'shopping');
  const toGet = shopping.reduce((s, l) => s + itemsOf(l.id).filter((i) => !i.done).length, 0);

  const lists = S.data.lists.filter((l) => S.filter === 'all' || (S.filter === 'mine' ? listMembers(l).length === 1 : S.filter === 'shared' ? listMembers(l).length > 1 : l.type === S.filter));
  const usedTypes = TYPE_ORDER.filter((t) => S.data.lists.some((l) => l.type === t));
  const chip = (k, label, c) => `<button class="chip ${S.filter === k ? 'on' : ''}" data-a="filter" data-k="${k}">${c ? `<span class="dot" style="--c:${c}"></span>` : ''}${label}</button>`;

  const lay = homeLayout();
  const tiles = `<div class="tiles">
    <button class="tile" data-a="go" data-h="#/mine"><div class="top"><span class="tile-icon sm" style="--c:#0A84FF">${icon('person', 18)}</span><span class="num">${mine.length}</span></div><div class="lbl">My tasks${dueToday ? ` · ${dueToday} due` : ''}</div></button>
    <button class="tile" ${mealList ? `data-a="go" data-h="#/list/${mealList.id}"` : 'data-a="newList" data-type="meals"'}><div class="top"><span class="tile-icon sm" style="--c:${TYPES.meals.colour}">${icon('meal', 18)}</span><span class="val">${tonight}</span></div><div class="lbl">Dinner tonight${home ? ' · ' + home : ''}</div></button>
    <button class="tile" ${shopping[0] ? `data-a="go" data-h="#/list/${shopping[0].id}"` : 'data-a="newList" data-type="shopping"'}><div class="top"><span class="tile-icon sm" style="--c:${TYPES.shopping.colour}">${icon('cart', 18)}</span><span class="num">${toGet}</span></div><div class="lbl">To buy</div></button>
    <button class="tile" data-a="noticeTile"><div class="top"><span class="tile-icon sm" style="--c:${TYPES.notice.colour}">${icon('pin', 18)}</span><span class="num">${unseen}</span></div><div class="lbl">New notices</div></button>
  </div>`;
  const chips = `<div class="chips" style="margin-top:14px">${chip('all', 'All')}${chip('shared', 'Shared')}${chip('mine', 'Just me')}${usedTypes.map((t) => chip(t, TYPES[t].name, TYPES[t].colour)).join('')}</div>`;
  let out = '', chipsDone = false, listShown = 0, flow = [];
  const flush = () => { if (flow.length) { out += `<div class="flow">${flow.join('')}</div>`; flow = []; } };
  for (const id of lay.order) {
    const hidden = lay.hidden.includes(id);
    if (id === 'tiles') { flush(); if (!hidden) out += tiles; continue; }
    if (id === 'budget') { flush(); if (!hidden && canBudget()) out += budgetTile(); continue; }
    if (id === 'countdowns') { flush(); if (!hidden) out += homeCountdowns(); continue; }
    if (id === 'bus') { flush(); if (!hidden) out += busBoard(); continue; }
    if (id === 'bins') { flush(); if (!hidden) out += binLine(); continue; }
    if (!TYPES[id] || !S.data.lists.length) continue;
    if (hidden && S.filter !== id) continue;
    if (!chipsDone) { flush(); out += chips; chipsDone = true; }
    const ls = sortLists(lists.filter((l) => l.type === id));
    if (!ls.length) continue;
    listShown++;
    flow.push(`<div class="fsec"><div class="section-label">${TYPES[id].name}</div><div class="group" style="--indent:64px" ${ls.length > 1 ? 'data-reorder="lists"' : ''}>${ls.map(listRow).join('')}</div></div>`);
  }
  flush();
  if (!S.data.lists.length) out += `<div class="empty"><div class="big">No lists yet</div>Make a shopping list, a meal plan or a notice board, then choose who in the family can see it.<br><br><button class="btn" data-a="newList">${icon('plus', 20, 2.4)} New list</button></div>`;
  else if (!chipsDone) out += chips + '<p class="hint">All list sections are hidden. Pick a type above, or edit the home screen.</p>';
  else if (!listShown) out += '<div class="empty">No lists match that filter.</div>';

  return `
  <div class="nav"><span class="eyebrow">${fmtDay(new Date())}</span><div class="actions"><button class="icon-btn solid" data-a="newList" aria-label="New list">${icon('plus', 20, 2.4)}</button></div></div>
  <h1 class="large">${greet()}, ${esc(me?.name || '')}</h1>
  ${out}
  <button class="link-btn home-edit" data-a="editHome">${icon('grip', 16, 2.4)} Edit home screen</button>`;
}

/* ---------- Bus departure board (Green 11, Lady Bay → town) ---------- */
const BUS = { data: null, at: 0, err: '', missing: false, busy: false };
async function busFetch(force) {
  if (BUS.busy || BUS.missing || (!force && Date.now() - BUS.at < 28000)) return;
  BUS.busy = true;
  try { BUS.data = await store.bus(); BUS.err = ''; }
  catch (e) { BUS.err = e.message; if (e.missing) BUS.missing = true; }
  BUS.at = Date.now(); BUS.busy = false;
  const el = document.getElementById('busboard');
  if (el) el.outerHTML = busBoard(true, route().name === 'today');
}
const BUS_OP = '<span class="bb-op" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><rect x="5" y="3.5" width="14" height="14" rx="3" fill="none" stroke="#062" stroke-width="2"/><path d="M5 11h14M8 20.5v-3M16 20.5v-3" stroke="#062" stroke-width="2" stroke-linecap="round"/></svg></span>';
function busRow(d) {
  const when = new Date(d.expected || d.scheduled);
  const mins = Math.round((when - Date.now()) / 60000);
  // Like the screen at the stop: tracked buses count down ("Due", "5 mins"); timetable-only buses show the clock time
  const right = d.expected ? (mins <= 0 ? 'Due' : mins === 1 ? '1 min' : `${mins} mins`) : when.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const late = d.expected && d.scheduled && new Date(d.expected) - new Date(d.scheduled) > 120000;
  return `<div class="bb-row"><span class="bb-line">${esc(d.line)}</span><span class="bb-dest">${esc(d.dest)}</span>${BUS_OP}<span class="bb-time ${late ? 'late' : ''} ${d.expected ? 'live' : ''}">${right}</span></div>`;
}
function busBoard(skipFetch, always) {
  if (!skipFetch) setTimeout(() => busFetch(), 0);
  if (BUS.missing && !always) return '';
  const D = BUS.data;
  const clock = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  let body;
  if (BUS.missing) body = '<div class="bb-msg">Bus times aren’t set up yet — the “bus” function wasn’t found in Supabase. Tap to try again.</div>';
  else if (!D && !BUS.err) body = '<div class="bb-msg">Getting bus times…</div>';
  else if (!D) body = `<div class="bb-msg">${esc(BUS.err)}</div>`;
  else if (!D.departures.length) body = '<div class="bb-msg">No more buses today</div>';
  else body = D.departures.slice(0, 3).map(busRow).join('');
  const src = !D ? '' : D.source === 'nct' ? (D.departures.some((d) => d.expected) ? 'Live times from NCT' : 'Timetable times · no buses tracked yet') : D.live === false ? 'Timetable times · live tracking unavailable' : D.departures.some((d) => d.expected) ? 'Estimated from bus positions' : 'Timetable times';
  return `<div class="busboard" id="busboard" data-a="busRefresh" role="region" aria-label="Bus departures">
    <div class="bb-panel">
      <div class="bb-tile"><img class="bb-heron" src="logos/heron.png" alt=""><b data-busclock>${clock}</b><span>Lady Bay</span></div>
      <div class="bb-rows">${body}</div>
    </div>
    <div class="bb-foot"><span>${esc(D?.stop || 'Lady Bay, Primary School')} → ${esc((D?.towards || 'City Centre').replace(/ Centre$/, ''))}</span>${src ? `<span>${src}${BUS.err && D ? ' · couldn’t refresh' : ''}</span>` : ''}</div>
  </div>`;
}
// Refresh every 30 seconds while the home screen is showing
setInterval(() => {
  const el = document.getElementById('busboard');
  if (!el || document.visibilityState !== 'visible') return;
  if (Date.now() - BUS.at >= 28000) busFetch(); else el.outerHTML = busBoard(true, route().name === 'today');
}, 30000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && document.getElementById('busboard')) busFetch(true); });

/* ---------- Weather (Open-Meteo: free, no key) — Lady Bay, West Bridgford ---------- */
const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=52.937&longitude=-1.122'
  + '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,is_day'
  + '&hourly=temperature_2m,precipitation_probability,weather_code,is_day'
  + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset'
  + '&timezone=Europe%2FLondon&forecast_days=6&wind_speed_unit=mph';
const WX = { data: null, at: 0, err: '', busy: false };
try { const c = JSON.parse(localStorage.getItem('mcgaw-wx') || 'null'); if (c && Date.now() - c.at < 3 * 3600e3) Object.assign(WX, { data: c.data, at: c.at }); } catch { /* */ }
async function wxFetch(force) {
  if (WX.busy || (!force && Date.now() - WX.at < 15 * 60e3)) return;
  WX.busy = true;
  try {
    const r = await fetch(WX_URL);
    if (!r.ok) throw new Error('Weather unavailable');
    WX.data = await r.json(); WX.err = ''; WX.at = Date.now();
    try { localStorage.setItem('mcgaw-wx', JSON.stringify({ at: WX.at, data: WX.data })); } catch { /* */ }
  } catch (e) { WX.err = 'Couldn’t get the weather'; WX.at = Date.now() - 13 * 60e3; }
  WX.busy = false;
  if (route().name === 'today') render();
  else { const m = document.querySelector('[data-wxmini]'); if (m) m.outerHTML = wxMini(); }
}
const WMO = {
  0: ['Clear', '☀️', '🌙'], 1: ['Mostly clear', '🌤️', '🌙'], 2: ['Partly cloudy', '⛅', '☁️'], 3: ['Cloudy', '☁️'],
  45: ['Fog', '🌫️'], 48: ['Freezing fog', '🌫️'], 51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌦️'], 55: ['Heavy drizzle', '🌧️'],
  56: ['Freezing drizzle', '🌧️'], 57: ['Freezing drizzle', '🌧️'], 61: ['Light rain', '🌦️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '🌧️'],
  66: ['Freezing rain', '🌧️'], 67: ['Freezing rain', '🌧️'], 71: ['Light snow', '🌨️'], 73: ['Snow', '🌨️'], 75: ['Heavy snow', '❄️'], 77: ['Snow grains', '🌨️'],
  80: ['Showers', '🌦️'], 81: ['Showers', '🌧️'], 82: ['Heavy showers', '⛈️'], 85: ['Snow showers', '🌨️'], 86: ['Snow showers', '❄️'],
  95: ['Thunderstorm', '⛈️'], 96: ['Thunder & hail', '⛈️'], 99: ['Thunder & hail', '⛈️'],
};
const wxName = (c) => (WMO[c] || ['—'])[0];
const wxIcon = (c, day = 1) => { const w = WMO[c] || ['', '🌡️']; return !day && w[2] ? w[2] : w[1]; };
const deg = (t) => `${Math.round(t)}°`;
const hhmm = (iso) => iso.slice(11, 16);
const nowLocal = () => { const d = new Date(); return `${ymd(d)}T${String(d.getHours()).padStart(2, '0')}:00`; };
// Next hour index from the hourly arrays
function wxHourIdx(H) { const n = nowLocal(); const i = H.time.findIndex((t) => t >= n); return i < 0 ? 0 : i; }
function wxAt(H, day, hm) { const i = H.time.indexOf(`${day}T${hm}`); return i < 0 ? null : { t: H.temperature_2m[i], p: H.precipitation_probability[i] ?? 0, c: H.weather_code[i], d: H.is_day?.[i] ?? 1 }; }
// One plain-English line about the next 12 hours
function wxAdvice(D) {
  const H = D.hourly, i0 = wxHourIdx(H), out = [];
  const next = H.time.slice(i0, i0 + 12).map((t, k) => ({ t, p: H.precipitation_probability[i0 + k] ?? 0, temp: H.temperature_2m[i0 + k], c: H.weather_code[i0 + k] }));
  const wet = next.find((h) => h.p >= 50);
  const snow = next.find((h) => [71, 73, 75, 77, 85, 86].includes(h.c));
  if (snow) out.push(`Snow possible around ${hhmm(snow.t)}`);
  else if (wet) out.push(wet === next[0] ? 'Rain about now — take a coat' : `Rain likely from about ${hhmm(wet.t)} — take a coat`);
  else if (next.every((h) => h.p < 20)) out.push('Dry for the next 12 hours');
  const cold = Math.min(...next.map((h) => h.temp));
  if (cold <= 1) out.push('frosty — allow time to de-ice the car');
  if (D.current.wind_speed_10m >= 25) out.push('very windy');
  const s = out.join(', ');
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}
function wxCard() {
  setTimeout(() => wxFetch(), 0);
  const D = WX.data;
  if (!D) return `<section class="dash-card wx" id="wxcard"><div class="dash-k" style="--c:#1AA3D9">Weather · Lady Bay</div><div class="wx-msg">${WX.err ? esc(WX.err) : 'Getting the forecast…'}</div></section>`;
  const C = D.current, H = D.hourly, Dy = D.daily;
  const i0 = wxHourIdx(H);
  const hours = H.time.slice(i0, i0 + 12).map((t, k) => { const i = i0 + k; const p = H.precipitation_probability[i] ?? 0;
    return `<div class="wx-h"><span>${k ? hhmm(t).slice(0, 2) : 'Now'}</span><b>${wxIcon(H.weather_code[i], H.is_day?.[i])}</b><span class="wx-t">${deg(H.temperature_2m[i])}</span><span class="wx-p ${p >= 50 ? 'wet' : ''}">${p >= 10 ? p + '%' : ''}</span></div>`; }).join('');
  const days = Dy.time.slice(0, 6).map((d, i) => `<div class="wx-d"><span>${i === 0 ? 'Today' : new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short' })}</span><b>${wxIcon(Dy.weather_code[i])}</b><span class="wx-rng"><em>${deg(Dy.temperature_2m_min[i])}</em> ${deg(Dy.temperature_2m_max[i])}</span><span class="wx-p ${Dy.precipitation_probability_max[i] >= 50 ? 'wet' : ''}">${Dy.precipitation_probability_max[i] >= 10 ? Dy.precipitation_probability_max[i] + '%' : ''}</span></div>`).join('');
  const adv = wxAdvice(D);
  const sr = hhmm(Dy.sunrise[0]), ss = hhmm(Dy.sunset[0]);
  const light = Math.round((new Date(Dy.sunset[0]) - new Date(Dy.sunrise[0])) / 60000);
  return `<section class="dash-card wx" id="wxcard" data-a="wxRefresh">
    <div class="dash-k" style="--c:#1AA3D9">Weather · Lady Bay</div>
    <div class="wx-now"><span class="wx-big">${wxIcon(C.weather_code, C.is_day)}</span>
      <div><div class="wx-temp">${deg(C.temperature_2m)}</div><div class="wx-cond">${wxName(C.weather_code)}</div></div>
      <div class="wx-facts"><span>Feels like <b>${deg(C.apparent_temperature)}</b></span><span>High <b>${deg(Dy.temperature_2m_max[0])}</b> · Low <b>${deg(Dy.temperature_2m_min[0])}</b></span><span>Wind <b>${Math.round(C.wind_speed_10m)} mph</b></span></div></div>
    ${adv ? `<div class="wx-adv">${esc(adv)}</div>` : ''}
    <div class="wx-hours">${hours}</div>
    <div class="wx-days">${days}</div>
    <div class="wx-sun"><span>🌅 Sunrise <b>${sr}</b></span><span>🌇 Sunset <b>${ss}</b></span><span>${Math.floor(light / 60)}h ${light % 60}m daylight</span></div>
  </section>`;
}
// Small temperature for the TV clock
function wxMini() {
  const C = WX.data?.current;
  return `<span class="wx-mini" data-wxmini>${C ? `${wxIcon(C.weather_code, C.is_day)} ${deg(C.temperature_2m)}` : ''}</span>`;
}
// The school run: weather at drop-off and pick-up for the next school day
function schoolRunCard() {
  const D = WX.data; if (!D) return '';
  const now = new Date(); let d = new Date(now); const hm = now.getHours() * 60 + now.getMinutes();
  if (hm > 15 * 60 + 30 || [0, 6].includes(d.getDay())) { do d = addDays(d, 1); while ([0, 6].includes(d.getDay())); }
  const day = ymd(d), isToday = day === today();
  const slots = [['Drop-off', '08:00'], ['Pick-up', '15:00']].filter(([, t]) => !(isToday && t === '08:00' && hm > 9 * 60));
  const rows = slots.map(([n, t]) => { const w = wxAt(D.hourly, day, t); if (!w) return '';
    const tip = [71, 73, 75, 77, 85, 86].includes(w.c) ? 'Snow — boots & gloves' : w.p >= 50 ? 'Coats & umbrellas' : w.p >= 30 ? 'Pack a coat' : w.t <= 4 ? 'Hats & gloves' : w.t >= 22 ? 'Sun cream & water' : 'Dry';
    return `<div class="sr-row"><span class="sr-n">${n}<small>${n === 'Drop-off' ? '8:30' : '3:15'}</small></span><b>${wxIcon(w.c, w.d)}</b><span class="sr-t">${deg(w.t)}</span><span class="sr-tip ${w.p >= 50 ? 'wet' : ''}">${tip}${w.p >= 10 ? ` · ${w.p}%` : ''}</span></div>`; }).join('');
  if (!rows) return '';
  return `<section class="dash-card"><div class="dash-k" style="--c:#FF9500">School run · ${isToday ? 'today' : d.toLocaleDateString('en-GB', { weekday: 'long' })}</div>${rows}</section>`;
}
setInterval(() => { if (route().name === 'today' && document.visibilityState === 'visible') wxFetch(); }, 5 * 60e3);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && (route().name === 'today' || route().name === 'tv')) wxFetch(); });

/* ---------- Today: a family dashboard ---------- */
function todayView() {
  const t = today(), now = new Date();
  // Dinner
  const ml = S.data.lists.find((l) => l.type === 'meals');
  let dinner = '';
  if (ml) {
    const s = S.data.meal_slots.find((m) => m.list_id === ml.id && m.day === t && m.slot === 'dinner') || {};
    const stat = (id) => S.data.meal_presence.find((p) => p.list_id === ml.id && p.day === t && p.slot === 'dinner' && p.member === id)?.status || 'home';
    const eaters = listMembers(ml);
    const homeN = eaters.filter((m) => stat(m.id) !== 'out').length;
    dinner = `<section class="dash-card tap" data-a="go" data-h="#/list/${ml.id}"><div class="dash-k" style="--c:${TYPES.meals.colour}">Dinner tonight</div>
      <div class="dash-big">${esc(s.meal || 'Not planned yet')}</div>
      <div class="dash-sub">${s.cook ? `${esc(memberName(s.cook))} cooking · ` : ''}${homeN} home</div>
      <div class="dash-eaters">${eaters.map((m) => `<span class="tv-eater ${stat(m.id)}">${avatar(m.id, 34)}<i>${stat(m.id) === 'out' ? 'out' : stat(m.id) === 'late' ? 'late' : ''}</i></span>`).join('')}</div></section>`;
  }
  // My tasks due
  const mine = myOpenTasks();
  const due = mine.filter((i) => i.due && i.due <= t).sort((a, b) => a.due.localeCompare(b.due) || (b.priority || 0) - (a.priority || 0));
  const wk = ymd(addDays(now, 7));
  const soon = mine.filter((i) => i.due && i.due > t && i.due <= wk).length;
  const tasks = `<section class="dash-card"><div class="dash-k" style="--c:#0A84FF">Due for you · ${due.length}</div>
    ${due.length ? due.slice(0, 6).map((i) => `<button class="dash-task" data-a="toggle" data-id="${i.id}"><span class="tv-dot" style="--c:${['#8E8E93', '#0A84FF', '#FF9F0A', '#FF453A'][i.priority || 0]}"></span><span class="dash-tt">${esc(i.text)}</span><span class="dash-due ${i.due < t ? 'late' : ''}">${i.due < t ? 'Overdue' : 'Today'}</span></button>`).join('') + (due.length > 6 ? `<div class="dash-more">+${due.length - 6} more</div>` : '') : '<div class="dash-sub">Nothing due today 🎉</div>'}
    <button class="link-btn dash-link" data-a="go" data-h="#/mine">${soon ? `${soon} more this week · ` : ''}All my tasks ›</button></section>`;
  // Countdowns
  const cds = (S.data.countdowns || []).filter((c) => new Date(c.target) > new Date(Date.now() - 864e5)).sort((a, b) => a.target.localeCompare(b.target)).slice(0, 3);
  const cdCard = cds.length ? `<section class="dash-card tap" data-a="go" data-h="#/countdowns"><div class="dash-k" style="--c:#5E5CE6">Coming up</div>
    ${cds.map((c) => `<div class="tv-cdrow dash-cd"><span><i class="dash-dot" style="--c:${cdColour(c)}"></i>${esc(c.title)}</span>${cdBox(c, 'chip')}</div>`).join('')}</section>` : '';
  // Notices
  const notes = S.data.items.filter((i) => getList(i.list_id)?.type === 'notice' && !i.parent_id && !i.done && !expired(i))
    .sort((a, b) => (b.data?.pinned ? 1 : 0) - (a.data?.pinned ? 1 : 0) || String(b.created_at || '').localeCompare(String(a.created_at || ''))).slice(0, 3);
  const noteCard = notes.length ? `<section class="dash-card tap" data-a="noticeTile"><div class="dash-k" style="--c:${TYPES.notice.colour}">Notice board</div>
    <div class="dash-notes">${notes.map((n) => `<div class="tv-note" style="--n:${n.data?.colour || '#FFD60A'}"><b>${esc(n.text)}</b><span>${esc(memberName(n.created_by))}</span></div>`).join('')}</div></section>` : '';
  // Shopping
  const sl = S.data.lists.filter((l) => l.type === 'shopping');
  const toGet = sl.flatMap((l) => itemsOf(l.id).filter((i) => !i.done));
  const shopCard = sl.length ? `<section class="dash-card tap" data-a="go" data-h="#/list/${sl[0].id}"><div class="dash-k" style="--c:${TYPES.shopping.colour}">Shopping · ${toGet.length} to get</div>
    <div class="tv-shop dash-shop">${toGet.length ? toGet.slice(0, 10).map((i) => `<span>${esc(i.text)}</span>`).join('') + (toGet.length > 10 ? `<span class="muted">+${toGet.length - 10}</span>` : '') : '<span class="muted">All done</span>'}</div></section>` : '';
  const bus = `<section class="dash-bus">${busBoard(false, true)}</section>`;
  const onToday = watchToday();
  const tvCard = onToday.length ? `<section class="dash-card"><div class="dash-k" style="--c:${TYPES.watch.colour}">On today</div>${onToday.map((i) => { const l = getList(i.list_id); const ch = (i.data?.where || []).filter((w) => !['rent', 'buy'].includes(w.how)); const cr = teamCrest(i); return `<button class="dash-task" data-a="openWatch" data-id="${i.id}">${cr ? `<img class="fx-crest" src="${cr}" alt="">` : ''}<span class="dash-time">${i.data?.time || ''}</span><span class="dash-tt">${esc(i.text)}</span><span class="w-svcs mini">${ch.slice(0, 2).map((w) => svcBadge(l, w)).join('') || '<span class="pill">TBC</span>'}</span></button>`; }).join('')}</section>` : '';
  const slp = S.data.lists.find((x) => x.type === 'sleep' && x.owner === S.me);
  const sleepCard = slp ? `<section class="dash-card"><div class="dash-k tap" style="--c:${TYPES.sleep.colour}" data-a="go" data-h="#/list/${slp.id}">Sleep ›</div>${sleepHero(slp, true)}</section>` : '';
  const cards = { weather: wxCard(), school: schoolRunCard(), sleep: sleepCard, bus, tv: tvCard, dinner, tasks, dates: datesCard(), countdowns: cdCard, notices: noteCard, shopping: shopCard };
  const lay = todayLayout();
  const out = lay.order.filter((id) => !lay.hidden.includes(id) && cards[id]).map((id) => `<div class="dash-item">${cards[id]}</div>`).join('');
  return `<div class="nav"><span class="eyebrow">${fmtDay(now)}</span></div>
  <h1 class="large">Today</h1>
  <div class="dash dash-flow">${out}</div>
  <button class="link-btn home-edit" data-a="editToday">${icon('grip', 16, 2.4)} Edit Today page</button>`;
}
/* Today page layout (saved on this device, like the home screen) */
const TODAY_BLOCKS = [
  { id: 'weather', name: 'Weather', desc: 'Now, next 12 hours and 6 days', ic: 'sun', c: '#1AA3D9' },
  { id: 'school', name: 'School run', desc: 'Weather at drop-off and pick-up', ic: 'sun', c: '#FF9500' },
  { id: 'sleep', name: 'Sleep', desc: 'Start and stop your sleep log', ic: 'moon', c: '#4C6EF5', show: () => S.data.lists.some((x) => x.type === 'sleep' && x.owner === S.me) },
  { id: 'bus', name: 'Bus times', desc: 'Green 11 from Lady Bay', ic: 'bus', c: '#00A651' },
  { id: 'tv', name: 'On today', desc: 'Sport and shows from the watchlist (only when something’s on)', ic: 'tv', c: '#1098AD' },
  { id: 'dinner', name: 'Dinner tonight', desc: 'Meal, cook and who’s home', ic: TYPES.meals.icon, c: '#FF375F' },
  { id: 'tasks', name: 'Due for you', desc: 'Your tasks due today or overdue', ic: 'check', c: '#0A84FF' },
  { id: 'dates', name: 'Dates coming up', desc: 'Family dates in the next few weeks, and any still to go in your diary', ic: 'cal', c: '#E8590C', show: () => S.data.lists.some((x) => x.type === 'diary') },
  { id: 'countdowns', name: 'Coming up', desc: 'The next three countdowns', ic: 'cal', c: '#5E5CE6' },
  { id: 'notices', name: 'Notice board', desc: 'Latest notes', ic: 'pin', c: '#F5B800' },
  { id: 'shopping', name: 'Shopping', desc: 'What’s still to get', ic: 'bag', c: '#30B05A' },
];
function todayLayout() {
  let o = null;
  try { o = JSON.parse(pref('today', 'null')); } catch { o = null; }
  o = o || {};
  const ids = TODAY_BLOCKS.map((b) => b.id);
  const order = (o.order || []).filter((id) => ids.includes(id));
  ids.forEach((id, i) => { if (!order.includes(id)) order.splice(Math.min(i, order.length), 0, id); });
  return { order, hidden: (o.hidden || []).filter((id) => ids.includes(id)) };
}
function saveTodayLayout(lay) { setPref('today', JSON.stringify(lay)); render(); renderSheets(true); }
function saveTodayOrder(ids) { const lay = todayLayout(); lay.order = [...ids, ...lay.order.filter((id) => !ids.includes(id))]; saveTodayLayout(lay); }
function todayEditSheet() {
  const lay = todayLayout();
  const byId = Object.fromEntries(TODAY_BLOCKS.filter((b) => !b.show || b.show()).map((b) => [b.id, b]));
  const rows = lay.order.filter((id) => byId[id]).map((id) => {
    const b = byId[id], on = !lay.hidden.includes(id);
    const ic = IC[b.ic] ? icon(b.ic, 16) : '';
    return `<div class="row home-row ${on ? '' : 'off'}" data-iid="${id}" style="--indent:58px"><span class="grip-ic">${icon('grip', 18, 2.4)}</span><span class="tile-icon sm" style="--c:${b.c}">${ic}</span><div class="row-main" style="cursor:grab"><div class="row-title">${esc(b.name)}</div><div class="row-sub">${esc(b.desc)}</div></div><span class="switch ${on ? 'on' : ''}" data-a="todayToggle" data-id="${id}" role="switch" aria-checked="${on}"></span></div>`;
  }).join('');
  return head('Today page', '<button class="txt" data-a="todayReset">Reset</button>') + `
    <p class="hint" style="margin:0 4px 12px">Press and hold a row to move it. Switch off anything you don’t want. This only changes this device, so everyone can set it up their own way.</p>
    <div class="group" data-reorder="today">${rows}</div>`;
}

/* ---------- Bins: Rushcliffe collections for the house (normal day Thursday) ----------
   From Rushcliffe's Find My Bin Day (Dec 2026): blue and grey alternate fortnightly, glass every six weeks
   with the grey bin, garden waste fortnightly from January. Used until the bin_schedule table (kept up to date
   monthly by the "bins" function) is set up. supabase/bins.sql sends the 3pm reminder the day before. */
const BINS = [
  { k: 'blue', n: 'Blue', d: 'recycling', c: '#1C7ED6', from: '2026-12-17', every: 14 },
  { k: 'grey', n: 'Grey', d: 'general waste', c: '#868E96', from: '2026-12-24', every: 14 },
  { k: 'glass', n: 'Glass', d: 'purple lid', c: '#9C36B5', from: '2026-12-24', every: 42 },
  { k: 'garden', n: 'Garden', d: 'green bin', c: '#2F9E44', from: '2027-01-14', every: 14 },
];
// The council's dates (bin_schedule, refreshed monthly by the "bins" function) win; the pattern fills in after them
const binRows = () => (S.data?.bin_schedule || []).filter((r) => r.bin !== '_status');
const binsOn = (day) => {
  const rows = binRows();
  return BINS.filter((b) => {
    const r = rows.length ? rows.find((x) => x.bin === b.k) : { next_dates: [], anchor: b.from, every: b.every };
    if (!r) return false;
    const nd = (r.next_dates || []).map(String);
    if (nd.includes(day)) return true;
    const last = [...nd].sort().pop(), n = Math.round((parseYmd(day) - parseYmd(String(r.anchor))) / 864e5);
    return (!last || day > last) && n >= 0 && n % r.every === 0;
  });
};
// The next collection days. On collection day, today's bins stay showing until midday
function binDays(count = 1) {
  const now = new Date(), out = [];
  let d = now.getHours() >= 12 ? addDays(now, 1) : now;
  for (let i = 0; i < 400 && out.length < count; i++, d = addDays(d, 1)) { const s = ymd(d), bs = binsOn(s); if (bs.length) out.push({ day: s, bins: bs }); }
  return out;
}
function binLine() {
  const n = binDays(1)[0];
  if (!n) return '';
  const tmr = n.day === ymd(addDays(new Date(), 1)), tdy = n.day === today();
  return `<button class="bin-line ${tmr || tdy ? 'soon' : ''}" data-a="binsOpen" aria-label="Bin collections">
    <span class="bin-dots">${n.bins.map((b) => `<i style="--c:${b.c}"></i>`).join('')}</span>
    <span class="bin-txt"><b>${tdy ? 'Bins today' : 'Next bins'}: ${n.bins.map((b) => `${b.n} <span>(${b.d})</span>`).join(' + ')}</b><span>${n.day === today() ? 'Today · ' : tmr ? 'Tomorrow · ' : ''}${parseYmd(n.day).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${tmr ? ' · put out tonight' : tdy ? ' · being collected today' : ''}</span></span>
    <span class="bin-chev">${icon('chevR', 16, 2.4)}</span></button>`;
}
function binsSheet() {
  const st = (S.data?.bin_schedule || []).find((r) => r.bin === '_status'), day = binRows()[0]?.day || 'Thursday';
  let html = head('Bin collections', '<span></span>') + `<p class="hint" style="margin-top:0">77 Trent Boulevard · normally ${esc(day)}s. Everyone gets a reminder at 3pm the day before.</p>`;
  html += `<div class="group">${binDays(10).map((n) => `<div class="field"><label style="display:flex;align-items:center;gap:10px"><span class="bin-dots">${n.bins.map((b) => `<i style="--c:${b.c}"></i>`).join('')}</span>${fmtDay(parseYmd(n.day))}</label><span class="muted">${n.bins.map((b) => b.n).join(' + ')}</span></div>`).join('')}</div>`;
  html += `<p class="hint">${st ? (st.label === 'ok' ? `Checked with Rushcliffe ${timeAgo(st.checked_at)} — ` : `Last check with Rushcliffe didn’t work (${esc(st.label.replace(/^error: /, ''))}) — `) : ''}${st ? 'the' : 'The'} app checks <a href="https://rushcliffe.gov.uk/bincollections" target="_blank" rel="noopener">Find My Bin Day</a> on the 1st of each month and lets Mike know if anything changes. Garden waste is only collected if you’re in the Garden Waste Scheme.</p>`;
  return html;
}

/* ---------- Home layout (saved on this iPhone) ---------- */
function homeBlocks() {
  return [
    { id: 'tiles', name: 'Quick view', desc: 'My tasks, dinner, shopping, notices', ic: 'house', c: '#0A84FF' },
    { id: 'budget', name: 'Budget', desc: 'Only you and Louise see this', ic: 'brief', c: '#248A3D', show: canBudget() },
    { id: 'countdowns', name: 'Countdowns', ic: 'cal', c: '#5E5CE6', show: !missing('countdowns') },
    { id: 'bins', name: 'Next bins', desc: 'Which bin and when', ic: 'cal', c: '#1C7ED6' },
    { id: 'bus', name: 'Bus times', desc: 'Green 11 from Lady Bay into town, live', ic: 'bus', c: '#00A651', show: !BUS.missing },
    ...TYPE_ORDER.map((t) => ({ id: t, name: TYPES[t].name, desc: `${S.data.lists.filter((l) => l.type === t).length} list${S.data.lists.filter((l) => l.type === t).length === 1 ? '' : 's'}`, ic: TYPES[t].icon, c: TYPES[t].colour })),
  ];
}
function homeLayout() {
  let o = null;
  try { o = JSON.parse(pref('home', 'null')); } catch { o = null; }
  o = o || {};
  const ids = homeBlocks().map((b) => b.id);
  const order = (o.order || []).filter((id) => ids.includes(id));
  ids.forEach((id) => { if (!order.includes(id)) order.splice(id === 'tiles' ? 0 : id === 'bins' ? order.indexOf('tiles') + 1 : order.length, 0, id); });
  return { order, hidden: (o.hidden || []).filter((id) => ids.includes(id)) };
}
function saveHomeLayout(lay) { setPref('home', JSON.stringify(lay)); render(); renderSheets(true); }
function saveHomeOrder(visibleIds) {
  const lay = homeLayout();
  lay.order = [...visibleIds, ...lay.order.filter((id) => !visibleIds.includes(id))];
  saveHomeLayout(lay);
}
function homeEditSheet() {
  const lay = homeLayout();
  const blocks = homeBlocks().filter((b) => b.show !== false);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, b]));
  const rows = lay.order.filter((id) => byId[id]).map((id) => {
    const b = byId[id], on = !lay.hidden.includes(id);
    return `<div class="row home-row ${on ? '' : 'off'}" data-iid="${id}" style="--indent:58px"><span class="grip-ic">${icon('grip', 18, 2.4)}</span><span class="tile-icon sm" style="--c:${b.c}">${icon(b.ic, 16)}</span><div class="row-main" style="cursor:grab"><div class="row-title">${esc(b.name)}</div>${b.desc ? `<div class="row-sub">${esc(b.desc)}</div>` : ''}</div><span class="switch ${on ? 'on' : ''}" data-a="homeToggle" data-id="${id}" role="switch" aria-checked="${on}"></span></div>`;
  }).join('');
  return head('Home screen', '<button class="txt" data-a="homeReset">Reset</button>') + `
    <p class="hint" style="margin:0 4px 12px">Press and hold a row to move it. Switch off anything you don’t use. This only changes your iPhone, so everyone can set it up their own way.</p>
    <div class="group" data-reorder="home">${rows}</div>
    <p class="hint">Hidden list types are still there — tap their filter on the home screen to see them.</p>`;
}

/* ---------- My tasks ---------- */
// Everything open and assigned to me (and not already ticked off by me on a shared task)
function myAllTasks() {
  return S.data.items.filter((i) => {
    const l = getList(i.list_id);
    return l && !i.done && (i.assignees || []).includes(S.me) && !i.data?.doneBy?.[S.me] && !['notice', 'meals', 'watch', 'sleep', 'packing', 'diary'].includes(l.type);
  });
}
// Work, home or both — set on My tasks, saved on this device, and used for every count in the app
const mineScope = () => pref('mineScope', 'both');
const isWorkTask = (i) => getList(i.list_id)?.type === 'work';
function myOpenTasks() {
  const sc = mineScope(), all = myAllTasks();
  return sc === 'work' ? all.filter(isWorkTask) : sc === 'home' ? all.filter((i) => !isWorkTask(i)) : all;
}
function mineListView(items) {
  const t = today(), wk = ymd(addDays(new Date(), 7));
  const buckets = [
    ['Overdue', items.filter((i) => i.due && i.due < t)],
    ['Today', items.filter((i) => i.due === t)],
    ['This week', items.filter((i) => i.due && i.due > t && i.due <= wk)],
    ['Later', items.filter((i) => i.due && i.due > wk)],
    ['No date', items.filter((i) => !i.due)],
  ];
  let body = '';
  for (const [label, rows] of buckets) {
    if (!rows.length) continue;
    rows.sort((a, b) => priOf(b) - priOf(a) || (a.due || '').localeCompare(b.due || ''));
    body += `<div class="section-label">${label}</div><div class="group">${rows.map((i) => itemRow(i, getList(i.list_id), { context: true })).join('')}</div>`;
  }
  return body;
}

function mineView() {
  const items = myOpenTasks();
  const view = pref('mineView', 'week');
  const views = `<div class="seg small cal-views" style="margin-top:4px">${WORK_VIEWS.map(([k, t]) => `<button class="${view === k ? 'on' : ''}" data-a="setMineView" data-v="${k}">${t}</button>`).join('')}</div>`;
  let body;
  if (!items.length) body = `<div class="empty"><div class="big">All clear 🎉</div>Anything assigned to you across the family’s lists will show up here.</div>`;
  else if (view === 'list') body = mineListView(items);
  else body = workCalendar(null, items, view === 'day' ? 1 : view === '3' ? 3 : 7, true);
  const all = myAllTasks(), sc = mineScope();
  const nWork = all.filter(isWorkTask).length, nHome = all.length - nWork;
  const scope = `<div class="seg mine-scope">${[['home', '🏠 Home', nHome], ['work', '💼 Work', nWork], ['both', 'Both', all.length]].map(([k, n, c]) => `<button class="${sc === k ? 'on' : ''}" data-a="setMineScope" data-v="${k}">${n} <span class="muted">${c}</span></button>`).join('')}</div>`;
  const hidden = all.length - items.length;
  const note = hidden ? `<p class="hint" style="margin:6px 4px 0">${hidden} ${sc === 'home' ? 'work' : 'home'} task${hidden === 1 ? '' : 's'} hidden</p>` : '';
  if (!items.length && all.length) body = `<div class="empty"><div class="big">Nothing ${sc === 'home' ? 'at home' : 'for work'} 🎉</div>${hidden} ${sc === 'home' ? 'work' : 'home'} task${hidden === 1 ? '' : 's'} hidden.</div>`;
  return `<div class="nav"><span></span></div><h1 class="large">My tasks</h1>${all.length ? scope + note : ''}${items.length ? views : ''}${body}`;
}

/* ---------- Activity ---------- */
function activityView() {
  const ns = S.data.notifications;
  const rows = ns.map((n) => `<div class="row tap" data-a="openNote" data-id="${n.id}">
      ${n.kind === 'reminder' ? '<span class="av" style="--c:#1098AD;--s:34px">⏰</span>' : avatar(n.actor, 34)}
      <div class="row-main"><div class="row-title" style="font-size:15px;${n.read ? '' : 'font-weight:600'}">${esc(n.body)}</div><div class="row-sub">${timeAgo(n.created_at)}</div></div>
      ${n.read ? '' : '<span class="unread-dot"></span>'}</div>`).join('');
  return `<div class="nav"><span></span>${ns.some((n) => !n.read) ? '<button class="link-btn" data-a="readAll">Mark all read</button>' : ''}</div>
    <h1 class="large">Activity</h1>
    ${rows ? `<div class="group">${rows}</div>` : '<div class="empty"><div class="big">Nothing new</div>You’ll see it here when someone adds you to a list or gives you a task.</div>'}`;
}

/* ---------- Family / settings ---------- */
function familyView() {
  const me = member(S.me);
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const pushOn = typeof Notification !== 'undefined' && Notification.permission === 'granted';
  const fam = membersSorted().map((m) => {
    const shared = S.data.lists.filter((l) => listMembers(l).some((x) => x.id === m.id) && listMembers(l).some((x) => x.id === S.me)).length;
    return `<div class="row">${avatar(m.id, 36)}<div class="row-main" style="cursor:default"><div class="row-title">${esc(m.name)}${m.id === S.me ? ' <span class="muted">(you)</span>' : ''}</div><div class="row-sub">${m.role_label ? esc(m.role_label) + ' · ' : ''}${shared} shared list${shared === 1 ? '' : 's'}</div></div></div>`;
  }).join('');
  return `<div class="nav"><span></span></div><h1 class="large">Family</h1>
    <div class="profile-card">${avatar(S.me, 76)}<h2>${esc(me?.name)}</h2><p>The McGaw Family${DEMO ? ' · demo mode' : ''}</p></div>
    <div class="section-label">Tools</div>
    <div class="group"><div class="row tap" data-a="scan"><span class="tile-icon sm" style="--c:#0A84FF">${icon('camera', 18)}</span><div class="row-main"><div class="row-title">Scan text</div><div class="row-sub">From a photo, the camera or a PDF — copy it or add it to a list</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div></div>
    <div class="section-label">This iPhone</div>
    <div class="group">
      <div class="row tap" data-a="push"><span class="tile-icon sm" style="--c:#FF3B30">${icon('bell', 18)}</span><div class="row-main"><div class="row-title">Notifications</div><div class="row-sub">${pushOn ? 'On for this iPhone' : standalone ? 'Tap to turn on' : 'Add to Home Screen first'}</div></div><span class="switch ${pushOn ? 'on' : ''}"></span></div>
      <div class="row tap" data-a="install"><span class="tile-icon sm" style="--c:#8E8E93">${icon('plus', 18, 2.4)}</span><div class="row-main"><div class="row-title">Add to Home Screen</div><div class="row-sub">${standalone ? 'Installed' : 'How to install the app'}</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>
    </div>
    <div class="section-label">Bring in your lists</div>
    <div class="group">
      ${todoRow()}
      ${outlookRow()}
      <div class="row tap" data-a="openImport" data-tab="paste"><span class="tile-icon sm" style="--c:#25A366">${icon('list', 18)}</span><div class="row-main"><div class="row-title">Paste a list</div><div class="row-sub">From WhatsApp, Notes, an email…</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>
      <div class="row tap" data-a="openImport" data-tab="sheet"><span class="tile-icon sm" style="--c:#1D6F42">${icon('list', 18)}</span><div class="row-main"><div class="row-title">Import a spreadsheet</div><div class="row-sub">Meeting actions from Excel — yours go into your Work list</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>
    </div>
    <div class="section-label">Alexa</div>
    <div class="group">
      <div class="row tap" data-a="alexaOpen"><span class="tile-icon sm" style="--c:#1AA3D9">${icon('voice', 18, 2.2)}</span><div class="row-main"><div class="row-title">Alexa &amp; Echo Show</div><div class="row-sub">Link your voice, and things to say</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>
    </div>
    <div class="group" style="margin-top:12px">
      <div class="row tap" data-a="go" data-h="#/tv"><span class="tile-icon sm" style="--c:#5E5CE6">${icon('house', 18, 2.2)}</span><div class="row-main"><div class="row-title">TV dashboard</div><div class="row-sub">For the Fire TV: open <b>quickdraw10.github.io/mcgaw-lists/tv</b> in Silk</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>
    </div>
    <div class="section-label">Appearance</div>
    <div class="group">
      <div class="field"><label>Mode</label><div class="seg" style="flex:1">${[['system', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([k, v]) => `<button class="${pref('mode', 'system') === k ? 'on' : ''}" data-a="setMode" data-v="${k}">${v}</button>`).join('')}</div></div>
      <div class="field col"><label>Countdowns show as</label>${boardSeg()}</div>
      <div class="field tap" data-a="openThemes"><label>Theme</label><span class="theme-now"><span class="tp-dot" style="--a:${currentTheme().accent};--b:${currentTheme().bgL};--d:${currentTheme().bgD}"></span>${esc(currentTheme().name)} <span class="muted">›</span></span></div>
      <div class="field col"><label>Background photo</label>
        ${pref('bg', null) ? `<div class="bg-preview" style="background-image:url('${pref('bg', '')}')"></div>
          <div class="dim-row"><span>Photo</span><input type="range" id="bg-dim" min="0" max="90" step="5" value="${pref('dim', '55')}" data-input="bgDim" aria-label="Fade the photo"><span>Faded</span></div>
          <div class="bg-btns"><label class="btn secondary" for="bg-file">Change photo</label><button class="btn danger" data-a="bgRemove">Remove</button></div>`
        : '<label class="btn secondary" for="bg-file">Choose a photo</label>'}
        <input type="file" id="bg-file" accept="image/*" hidden data-change="bgFile">
      </div>
    </div>
    <div class="group" style="margin-top:10px"><div class="row tap" data-a="editHome"><span class="tile-icon sm" style="--c:#5E5CE6">${icon('grip', 18, 2.4)}</span><div class="row-main"><div class="row-title">Home screen layout</div><div class="row-sub">Reorder or hide sections</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div></div>
    <p class="hint">Appearance and layout are saved on this iPhone, so each of you can choose your own.</p>
    <div class="section-label">The McGaws</div><div class="group">${fam}</div>
    <div class="stack-gap" style="margin-top:22px">
      ${DEMO ? '<button class="btn secondary" data-a="resetDemo">Reset demo data</button>' : ''}
      ${DEMO ? '' : '<button class="btn secondary" style="margin-bottom:10px" data-a="changePassword">Change password</button>'}
      <button class="btn danger" data-a="signOut">${DEMO ? 'Switch person' : 'Sign out'}</button>
    </div>
    <p class="hint" style="text-align:center;margin-top:16px">McGaw Lists · just for the four of us</p>`;
}

/* ============================================================
   List screen
   ============================================================ */
function listView(id) {
  const l = getList(id);
  if (!l) return `<div class="nav"><button class="back" data-a="go" data-h="#/">${icon('chevL', 22, 2.4)}Lists</button></div><div class="empty"><div class="big">List not found</div>It may have been deleted, or you’re no longer on it.</div>`;
  const people = listMembers(l).map((m) => m.id);
  const head = `<div class="nav">
      <button class="back" data-a="go" data-h="#/">${icon('chevL', 22, 2.4)}Back</button>
      <span class="nav-title">${esc(l.title)}</span>
      <div class="actions">
        <button data-a="share" data-id="${l.id}" aria-label="Sharing">${avatarStack(people, 28)}</button>
        ${EXPORT_TYPES.includes(l.type) ? `<button class="icon-btn" data-a="exportList" data-id="${l.id}" aria-label="Send this list">${icon('send', 20, 2.2)}</button>` : ''}
        <button class="icon-btn" data-a="listMenu" data-id="${l.id}" aria-label="List options">${icon('more', 20, 2.6)}</button>
      </div></div>
    <div class="eyebrow" style="color:${isLight(listColour(l)) ? `color-mix(in srgb, ${listColour(l)} 55%, var(--label))` : listColour(l)}">${TYPES[l.type].name}${isOwner(l) ? '' : ' · ' + esc(memberName(l.owner)) + '’s list'}</div>
    <h1 class="large">${esc(l.title)}</h1>${['packing', 'sleep'].includes(l.type) ? '' : listCountdowns(l)}`;
  const body = { shopping: shoppingView, todo: todoView, work: workView, christmas: christmasView, packing: packingView, meals: mealsView, notice: noticeView, watch: watchView, sleep: sleepView, diary: diaryView }[l.type](l);
  return `<div style="--c:${listColour(l)}">${head}${body}${l.type === 'sleep' ? '' : binLink(l)}</div>`;
}

function itemRow(it, l, opts = {}) {
  const subs = childrenOf(it.id);
  const meta = [];
  if (opts.context) meta.push(`<span>${esc(l.title)}${it.parent_id ? ' · ' + esc(getItem(it.parent_id)?.text || '') : ''}</span>`);
  if (['todo', 'work'].includes(l.type)) { const pp = priPill(it); if (pp) meta.push(pp); }
  if (it.due) meta.push(`<span class="pill ${!it.done && it.due < today() ? 'red' : it.due === today() ? 'orange' : ''}">${fmtDue(it.due)}</span>`);
  if (it.quantity) meta.push(`<span class="pill">${l.type === 'packing' && /^\d+$/.test(it.quantity) ? '×' + esc(it.quantity) : esc(it.quantity)}</span>`);
  if (l.type === 'work' && it.status === 'doing' && !opts.context) meta.push(`<span class="pill blue">Doing</span>`);
  let gift = null;
  if (l.type === 'christmas' && !it.parent_id) {
    if (isMyWish(it)) meta.push('<span class="pill">On your list</span>');
    else {
      gift = giftOf(it.id);
      const st = gift?.status || 'idea';
      meta.push(`<span class="pill ${st === 'bought' ? 'blue' : st === 'wrapped' ? 'green' : ''}">${GIFT_STATUS[st]}</span>`);
      if (gift?.buyer || gift?.buyer_name) meta.push(`<span>${esc(buyerLabel(gift))} buying</span>`);
    }
    if (it.data?.price) meta.push(`<span class="price">${money(+it.data.price)}</span>`);
    if ((it.hidden_from || []).length) meta.push(`<span>🤫 hidden from ${it.hidden_from.map(memberName).join(', ')}</span>`);
  }
  if (it.data?.repeat && ['todo', 'work'].includes(l.type)) meta.push(`<span class="pill purple">↻ ${REPEAT_SHORT[it.data.repeat] || 'Repeats'}${it.done && it.data.next ? ` · back ${fmtDue(ymd(addDays(parseYmd(it.data.next), -repeatLead(it.data.repeat))))}` : ''}</span>`);
  const each = isEach(it, l);
  const doneBy = it.data?.doneBy || {};
  const nDone = each ? it.assignees.filter((a) => doneBy[a]).length : 0;
  if (each && !it.done) meta.push(`<span class="pill ${nDone ? 'green' : ''}">${nDone}/${it.assignees.length} done</span>`);
  if (subs.length) meta.push(`<span>${subs.filter((s) => s.done).length}/${subs.length} sub-tasks</span>`);
  if (it.notes && l.type !== 'notice') meta.push('<span>📝</span>');
  if (l.type === 'shopping' && it.created_by && it.created_by !== S.me && !it.assignees.length) meta.push(`<span>added by ${esc(memberName(it.created_by))}${it.data?.via === 'alexa' ? ' via Alexa' : ''}</span>`);
  else if (it.data?.via === 'alexa' && !opts.context && !it.done) meta.push('<span>via Alexa</span>');
  const xmas = l.type === 'christmas' && !it.parent_id;
  const half = xmas && gift?.status === 'bought';
  const on = xmas ? gift?.status === 'wrapped' : it.done;
  const mine = each && !it.done && doneBy[S.me];
  const c = listColour(l);
  const box = xmas && isMyWish(it)
    ? `<span class="wish" style="--c:${c}" aria-hidden="true">${icon('gift', 16, 2)}</span>`
    : `<button class="check ${on ? 'on' : mine ? 'on mine' : half || (each && nDone) ? 'half' : ''}" style="--c:${c}" data-a="toggle" data-id="${it.id}" aria-label="${each ? 'Tick off for me' : 'Tick'}"></button>`;
  return `<div class="row item ${on ? 'done' : ''}" style="--indent:50px" ${opts.context ? '' : `data-iid="${it.id}"`}>
    ${box}
    <div class="row-main" data-a="openItem" data-id="${it.id}"><div class="row-title">${esc(it.text)}</div>${meta.length ? `<div class="row-meta">${meta.join('')}</div>` : ''}</div>
    ${xmas ? '' : each ? `<span class="stack each">${it.assignees.map((a) => `<span class="each-av ${doneBy[a] || it.done ? 'ok' : ''}">${avatar(a, 22)}</span>`).join('')}</span>` : avatarStack(it.assignees, 22)}</div>`;
}
const quickAdd = (l, ph, extra = '') => `<div class="quick"><span class="plus">${icon('plus', 22, 2.4)}</span><input id="qa-${l.id}" placeholder="${ph}" enterkeyhint="done" autocomplete="off" data-enter="quickAdd" data-id="${l.id}"${l.type === 'shopping' ? ' data-input="shopSuggest"' : ''}>${extra}${scanBtn(l)}${['todo', 'work', 'christmas'].includes(l.type) ? `<button class="qa-add" data-a="qaAddBtn" data-id="${l.id}">Add</button>` : ''}</div>${l.type === 'shopping' ? `<div class="suggest" id="sg-${l.id}"></div>` : ''}`;
// Everything bought before on this list: in the trolley now, or cleared out earlier — one per name
function boughtBefore(listId) {
  const seen = new Map();
  for (const i of S.data.items) {
    if (i.list_id !== listId || i.parent_id || !(i.done || i.data?.cleared)) continue;
    const k = i.text.trim().toLowerCase();
    const cur = seen.get(k);
    // prefer the one in the trolley (unticking it keeps its quantity)
    if (!cur || (cur.data?.cleared && !i.data?.cleared)) seen.set(k, i);
  }
  return [...seen.values()];
}
function suggestChips(l, q) {
  q = q.trim().toLowerCase();
  if (q.length < 1) return '';
  const words = (parseQty(q).text || q).toLowerCase();
  const open = new Set(itemsOf(l.id).filter((i) => !i.done).map((i) => i.text.trim().toLowerCase()));
  const score = (i) => { const t = i.text.toLowerCase(); return t.startsWith(words) ? 0 : t.split(/\s+/).some((w) => w.startsWith(words)) ? 1 : 2; };
  const hits = boughtBefore(l.id)
    .filter((i) => !open.has(i.text.trim().toLowerCase()) && score(i) < 2)
    .sort((a, b) => score(a) - score(b) || (b.data?.uses || 1) - (a.data?.uses || 1) || a.text.localeCompare(b.text))
    .slice(0, 6);
  return hits.length ? `<span class="muted">Bought before</span>${hits.map((i) => `<button class="chip" data-a="restorePast" data-id="${i.id}">${icon('plus', 13, 2.6)}${esc(i.text)}${i.data?.cleared ? '' : ' <i class="in-trolley">in trolley</i>'}</button>`).join('')}` : '';
}
function pastSection(l) {
  const past = pastSorted(l.id);
  if (!past.length) return '';
  const open = ui('showPast-' + l.id, true), all = ui('allPast-' + l.id, false), edit = ui('editPast-' + l.id, false);
  const shown = all || edit ? past : past.slice(0, 18);
  return `<div class="section-label"><span>Used before (${past.length})</span><span>${open ? `<button data-a="toggleUi" data-k="editPast-${l.id}">${edit ? 'Done' : 'Edit'}</button> · ` : ''}<button data-a="toggleUi" data-k="showPast-${l.id}">${open ? 'Hide' : 'Show'}</button></span></div>
    ${open ? `<div class="past-chips">${shown.map((i) => edit
      ? `<button class="chip forget" data-a="forgetPast" data-id="${i.id}" aria-label="Forget ${esc(i.text)}">${esc(i.text)}<span class="x">×</span></button>`
      : `<button class="chip" data-a="restorePast" data-id="${i.id}" aria-label="Add ${esc(i.text)} back to the list">${icon('plus', 13, 2.6)}${esc(i.text)}</button>`).join('')}
      ${!all && !edit && past.length > shown.length ? `<button class="chip more" data-a="toggleUi" data-k="allPast-${l.id}">Show all ${past.length}</button>` : ''}</div>
      <p class="hint" style="margin:8px 4px 0">${edit ? 'Tap an item to forget it.' : 'Tap to put something back on the list.'}</p>` : ''}`;
}
const doneSection = (l, done, label, limit = 30) => {
  if (!done.length) return '';
  const open = ui('showDone-' + l.id, l.type === 'shopping');
  return `<div class="section-label"><span>${label} (${done.length})</span><span>${isAdmin(l) || done.every((d) => d.created_by === S.me) ? `<button data-a="clearDone" data-id="${l.id}">Clear</button> · ` : ''}<button data-a="toggleUi" data-k="showDone-${l.id}">${open ? 'Hide' : 'Show'}</button></span></div>
    ${open ? `<div class="group">${done.slice(0, limit).map((i) => itemRow(i, l)).join('')}</div>` : ''}`;
};
function mineToggle(l) {
  const on = ui('mine-' + l.id, false);
  return `<div class="seg" style="margin:12px 0 0"><button class="${on ? '' : 'on'}" data-a="setUi" data-k="mine-${l.id}" data-v="0">Everyone</button><button class="${on ? 'on' : ''}" data-a="setUi" data-k="mine-${l.id}" data-v="1">Just mine</button></div>`;
}

/* ---------- Shopping ---------- */
function shoppingView(l) {
  const items = itemsOf(l.id);
  const open = items.filter((i) => !i.done), done = items.filter((i) => i.done);
  let body = '';
  for (const a of AISLES) {
    const rows = open.filter((i) => (i.category || 'Other') === a);
    if (rows.length) body += `<div class="fsec"><div class="section-label">${a}</div><div class="group" data-reorder>${rows.map((i) => itemRow(i, l)).join('')}</div></div>`;
  }
  if (body) body = `<div class="flow">${body}</div>`;
  if (!open.length) body = `<div class="empty"><div class="big">${done.length ? 'Everything’s in the trolley 🛒' : 'Nothing on the list'}</div>Type what you need — try “2 milk” or “500g mince”. Items are sorted into aisles automatically.</div>`;
  return quickAdd(l, 'Add an item') + body + doneSection(l, done, 'In the trolley') + pastSection(l);
}

/* ---------- To do ---------- */
function todoView(l) {
  let items = itemsOf(l.id);
  if (ui('mine-' + l.id, false)) items = items.filter((i) => i.assignees.includes(S.me) || childrenOf(i.id).some((s) => s.assignees.includes(S.me)));
  const open = items.filter((i) => !i.done), done = items.filter((i) => i.done);
  let body = priorityGroups(open, l);
  if (!open.length) body = `<div class="empty"><div class="big">Nothing to do</div>Add a task, then tap it to set a due date, assign it, or break it into sub-tasks.</div>`;
  return quickAdd(l, 'New task') + workDueChips(l) + mineToggle(l) + body + doneSection(l, done, 'Completed') + outlookBar(l);
}

function priorityGroups(rows, l, sort = 'order') {
  const used = PRI_ORDER.filter((p) => rows.some((i) => priOf(i) === p));
  const byDue = (a, b) => (a.due || '9999') < (b.due || '9999') ? -1 : (a.due || '9999') > (b.due || '9999') ? 1 : a.position - b.position;
  let html = '';
  for (const p of used) {
    const g = rows.filter((i) => priOf(i) === p).sort(sort === 'due' ? byDue : (a, b) => a.position - b.position);
    const info = PRIORITY.find((x) => x.v === p);
    const label = p ? info.label : used.length > 1 ? 'Everything else' : '';
    html += `<div class="fsec">${label ? `<div class="section-label"><span class="pri-label ${info.cls || ''}">${label}</span><span class="muted">${g.length}</span></div>` : '<div style="height:14px"></div>'}<div class="group"${sort === 'due' ? '' : ' data-reorder'}>${g.map((i) => itemRow(i, l)).join('')}</div></div>`;
  }
  return html ? `<div class="flow">${html}</div>` : html;
}

/* ---------- Work ---------- */
// Changing a task's date also moves a countdown made from it (keeping its time of day)
async function setItemDue(it, due) {
  if (!it) return;
  await upd('items', { id: it.id }, { due });
  const cd = it.data?.cd && (S.data.countdowns || []).find((c) => c.id === it.data.cd);
  if (cd && due) {
    const t = new Date(cd.target), hm = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
    await upd('countdowns', { id: cd.id }, { target: new Date(`${due}T${hm}`).toISOString() });
  }
}
function cdShort(c) {
  const ms = new Date(c.target) - Date.now();
  if (ms <= 0) return 'Here!';
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24;
  return d >= 1 ? `${d} day${d === 1 ? '' : 's'}${d < 3 && h ? ` ${h}h` : ''} to go` : `${h}h ${Math.floor(ms / 6e4) % 60}m to go`;
}
/* ---------- Work: calendar by day, priority rows ---------- */
const WORK_VIEWS = [['day', 'Today'], ['3', '3 days'], ['week', 'Week'], ['list', 'List']];
const PRI_BANDS = [[3, 'Urgent & important', 'U&I', 'red'], [2, 'Urgent', 'Urgent', 'orange'], [1, 'Important', 'Important', 'blue'], [0, 'Everything else', 'Other', 'grey']];
// "This week" = the coming Friday (today if it's Friday)
function nextFriday(from = new Date()) { const d = new Date(from); d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7)); return ymd(d); }
const DUE_SHORTCUTS = () => [['today', 'Today', today()], ['tomorrow', 'Tomorrow', ymd(addDays(new Date(), 1))], ['week', 'This week', nextFriday()]];
/* Repeating tasks and ticking off one person at a time */
const REPEATS = [['', 'Doesn’t repeat'], ['day', 'Every day'], ['week', 'Every week'], ['2week', 'Every 2 weeks'], ['month', 'Every month']];
const REPEAT_SHORT = { day: 'Daily', week: 'Weekly', '2week': 'Fortnightly', month: 'Monthly' };
function stepDate(d, r) {
  const x = parseYmd(d);
  if (r === 'day') x.setDate(x.getDate() + 1); else if (r === 'week') x.setDate(x.getDate() + 7);
  else if (r === '2week') x.setDate(x.getDate() + 14); else x.setMonth(x.getMonth() + 1);
  return ymd(x);
}
// Next time it's due: the next step after its due date that's still to come (or from today if it has no date)
function nextDue(it) { const r = it.data?.repeat; let n = stepDate(it.due || today(), r); while (n <= today()) n = stepDate(n, r); return n; }
const repeatLead = (r) => (r === 'day' ? 0 : 1); // comes back the day before (daily ones on the day)
const isEach = (it, l) => ['todo', 'work'].includes(l.type) && !it.parent_id && (it.assignees || []).length > 1 && it.data?.each !== false;
function donePatch(it, l, done, extraData = {}) {
  const data = { ...(it.data || {}), ...extraData };
  if (done && data.repeat) data.next = nextDue(it); else delete data.next;
  const p = { done, done_by: done ? S.me : null, done_at: done ? new Date().toISOString() : null, data };
  if (l.type === 'work' && !it.parent_id) p.status = done ? 'done' : 'todo';
  return p;
}
async function tickPart(it, l, m) {
  const db = { ...(it.data?.doneBy || {}) };
  if (db[m]) delete db[m]; else db[m] = new Date().toISOString();
  const all = it.assignees.every((a) => db[a]);
  if (navigator.vibrate) navigator.vibrate(8);
  if (all !== !!it.done) await upd('items', { id: it.id }, donePatch(it, l, all, { doneBy: db }));
  else await upd('items', { id: it.id }, { data: { ...(it.data || {}), doneBy: db } });
  const n = it.assignees.filter((a) => db[a]).length;
  toast(all ? (it.data?.repeat ? `Everyone’s done — back ${fmtDue(nextDue(it))}` : 'Everyone’s done 🎉') : db[m] ? `Done for ${m === S.me ? 'you' : memberName(m)} · ${n} of ${it.assignees.length}` : `Not done for ${m === S.me ? 'you' : memberName(m)}`);
}
async function finishAll(it, l, done) {
  const db = done ? Object.fromEntries(it.assignees.map((a) => [a, it.data?.doneBy?.[a] || new Date().toISOString()])) : {};
  await upd('items', { id: it.id }, donePatch(it, l, done, { doneBy: db }));
  if (done) for (const c of childrenOf(it.id).filter((c) => !c.done)) await upd('items', { id: c.id }, { done, done_by: S.me, done_at: new Date().toISOString() });
  if (done && it.data?.repeat) toast(`Done — back ${fmtDue(nextDue(it))}`);
}
// Bring finished repeating tasks back when they're next needed
let rolling = false;
async function rollRepeats() {
  if (rolling || !S.me || !S.data?.items) return;
  rolling = true;
  try {
    for (const it of S.data.items.filter((i) => i.done && i.data?.repeat && i.data?.next)) {
      if (today() < ymd(addDays(parseYmd(it.data.next), -repeatLead(it.data.repeat)))) continue;
      const l = getList(it.list_id); if (!l) continue;
      const data = { ...it.data, doneBy: {} }; delete data.next;
      await upd('items', { id: it.id }, { done: false, done_by: null, done_at: null, due: it.due ? it.data.next : null, data, ...(l.type === 'work' ? { status: 'todo' } : {}) });
      for (const c of childrenOf(it.id).filter((c) => c.done)) await upd('items', { id: c.id }, { done: false, done_by: null, done_at: null });
    }
  } catch (e) { console.warn(e); }
  rolling = false;
}
setInterval(rollRepeats, 5 * 60e3);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(rollRepeats, 1500); });

// Who and when for the next thing typed into the add bar (task lists)
const qaWhoDefault = (l) => (l.type === 'christmas' ? [] : l.type === 'work' || listMembers(l).length === 1 ? [S.me] : []);
const qaWho = (l) => { const v = S.ui['qwho-' + l.id]; return Array.isArray(v) ? (l.type === 'christmas' ? v.slice(-1) : v) : qaWhoDefault(l); };
function qaDue(l) {
  const v = ui('wdue-' + l.id, '');
  if (v.startsWith('date:')) return v.slice(5);
  return DUE_SHORTCUTS().find(([k]) => k === v)?.[2] || null;
}
function workDueChips(l) {
  const on = ui('wdue-' + l.id, '');
  const custom = on.startsWith('date:') ? on.slice(5) : '';
  const people = listMembers(l);
  const who = qaWho(l);
  const gift = l.type === 'christmas';
  const whoRow = people.length > 1 ? `<div class="ao-row"><span class="ao-k">${gift ? 'Buyer' : 'For'}</span><div class="ao-chips">
      <button class="chip ${who.length || (gift && ui('qbuyer-' + l.id, '')) ? '' : 'on'}" data-a="qaWhoNone" data-id="${l.id}">${gift ? 'Not decided' : 'Anyone'}</button>
      ${people.map((m) => `<button class="chip ao-p ${who.includes(m.id) ? 'on' : ''}" data-a="qaWho" data-id="${l.id}" data-m="${m.id}">${avatar(m.id, 20)}${esc(m.id === S.me ? 'Me' : m.name)}</button>`).join('')}
      ${gift ? `${[...new Set([...buyerNames(), ...(ui('qbuyer-' + l.id, '') ? [ui('qbuyer-' + l.id, '')] : [])])].map((n) => `<button class="chip ${ui('qbuyer-' + l.id, '') === n ? 'on' : ''}" data-a="qaBuyerName" data-id="${l.id}" data-n="${esc(n)}">${esc(n)}</button>`).join('')}<button class="chip" data-a="buyerOther" data-l="${l.id}">+ Other</button>` : ''}</div></div>` : '';
  const dueRow = `<div class="ao-row"><span class="ao-k">${gift ? 'By' : 'Due'}</span><div class="ao-chips">
      <button class="chip ${on ? '' : 'on'}" data-a="setWorkDue" data-id="${l.id}" data-v="">No date</button>
      ${DUE_SHORTCUTS().map(([k, label, d]) => `<button class="chip ${on === k ? 'on' : ''}" data-a="setWorkDue" data-id="${l.id}" data-v="${k}">${label}${k === 'week' ? ` <i>· ${new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' })}</i>` : ''}</button>`).join('')}
      <button class="chip ao-date ${custom ? 'on' : ''}" data-a="qaPickDate" data-id="${l.id}">${icon('cal', 14, 2.2)} ${custom ? fmtDue(custom) : 'Pick a date'}<input type="date" value="${custom}" data-change="qaDate" data-id="${l.id}" tabindex="-1" aria-hidden="true"></button></div></div>`;
  const rep = ui('qrep-' + l.id, '');
  const repRow = l.type === 'christmas' ? '' : `<div class="ao-row"><span class="ao-k">Repeat</span><div class="ao-chips"><label class="chip ao-sel ${rep ? 'on' : ''}">↻ ${REPEATS.find(([k]) => k === rep)[1]}<select data-change="qaRepeat" data-id="${l.id}" aria-label="Repeat">${REPEATS.map(([k, n]) => `<option value="${k}" ${k === rep ? 'selected' : ''}>${n}</option>`).join('')}</select></label>${rep && !on ? '<span class="ao-note">Comes back after it’s done</span>' : rep ? '<span class="ao-note">Comes back the day before</span>' : ''}</div></div>`;
  const pri = +ui('qpri-' + l.id, 0);
  const priRow = ['todo', 'work'].includes(l.type) ? `<div class="ao-row"><span class="ao-k">Priority</span><div class="ao-chips">${PRI_ORDER.slice().reverse().map((v) => { const p = PRIORITY.find((x) => x.v === v); return `<button class="chip ${pri === v ? 'on' : ''} ${p.cls ? 'pri-' + p.cls : ''}" data-a="qaPri" data-id="${l.id}" data-v="${v}">${p.label}</button>`; }).join('')}</div></div>` : '';
  const stv = ui('qst-' + l.id, 'todo');
  const stRow = l.type === 'work' ? `<div class="ao-row"><span class="ao-k">Status</span><div class="ao-chips">${[['todo', 'To do'], ['doing', 'Doing']].map(([k, n]) => `<button class="chip ${stv === k ? 'on' : ''}" data-a="qaStatus" data-id="${l.id}" data-v="${k}">${n}</button>`).join('')}</div></div>` : '';
  // Gift lists: no deadline when adding an idea
  return `<div class="add-opts">${whoRow}${gift ? '' : dueRow}${priRow}${stRow}${repRow}</div>`;
}
// Re-draw without losing what's half-typed in the add bar
function qaRedraw(id) {
  const q = document.getElementById('qa-' + id), v = q ? q.value : '';
  render();
  const n = document.getElementById('qa-' + id);
  if (n) { n.value = v; if (v || document.activeElement === document.body) n.focus(); }
}
function workView(l) {
  let items = itemsOf(l.id);
  if (ui('mine-' + l.id, false)) items = items.filter((i) => i.assignees.includes(S.me));
  let st = ui('ws-' + l.id, 'active');
  if (st !== 'done') st = 'active';
  const isDone = (i) => i.status === 'done' || i.done;
  const active = items.filter((i) => !isDone(i)), done = items.filter(isDone);
  const view = pref('workView', 'week');
  const seg = `<div class="seg" style="margin:12px 0 0"><button class="${st === 'active' ? 'on' : ''}" data-a="setUi" data-k="ws-${l.id}" data-v="active">Active · ${active.length}</button><button class="${st === 'done' ? 'on' : ''}" data-a="setUi" data-k="ws-${l.id}" data-v="done">Done · ${done.length}</button></div>`;
  const mine = listMembers(l).length > 1 ? mineToggle(l) : '';
  if (st === 'done') {
    const list = done.length ? priorityGroups(done.slice(0, 40), l, 'order') : '<div class="empty">Nothing finished yet.</div>';
    const clear = done.length && isAdmin(l) ? `<button class="link-btn" data-a="clearDone" data-id="${l.id}">Clear finished tasks</button>` : '';
    return quickAdd(l, 'New work task') + workDueChips(l) + seg + list + clear + outlookBar(l) + mine;
  }
  const views = `<div class="seg small cal-views">${WORK_VIEWS.map(([k, t]) => `<button class="${view === k ? 'on' : ''}" data-a="setWorkView" data-v="${k}">${t}</button>`).join('')}</div>`;
  let body;
  if (view === 'list') {
    const sort = pref('workSort', 'order');
    const sortBar = active.length > 1 ? `<div class="sort-row"><span class="muted">Sort</span><div class="seg small"><button class="${sort === 'order' ? 'on' : ''}" data-a="setWorkSort" data-v="order">My order</button><button class="${sort === 'due' ? 'on' : ''}" data-a="setWorkSort" data-v="due">Due date</button></div></div>` : '';
    body = sortBar + (active.length ? priorityGroups(active, l, sort) : '<div class="empty">Nothing to do. Add a task above.</div>');
  } else body = workCalendar(l, active, view === 'day' ? 1 : view === '3' ? 3 : 7);
  return quickAdd(l, 'New work task') + workDueChips(l) + seg + views + body + outlookBar(l) + mine;
}
function workCalendar(l, items, n, multi = false) {
  const t = today();
  const days = Array.from({ length: n }, (_, i) => ymd(addDays(new Date(), i)));
  const last = days[days.length - 1];
  const colOf = (i) => (!i.due ? 'later' : i.due <= t ? t : i.due > last ? 'later' : i.due);
  const cols = [...days.map((d) => ({ key: d, due: d })), { key: 'later', due: '' }];
  const head = cols.map((c) => {
    const cnt = items.filter((i) => colOf(i) === c.key).length;
    if (c.key === 'later') return `<div class="cal-h later"><b>Later</b><span>${cnt ? cnt + ' · ' : ''}after that / no date</span></div>`;
    const dt = new Date(c.key + 'T12:00'), we = [0, 6].includes(dt.getDay());
    return `<div class="cal-h ${c.key === t ? 'today' : ''} ${we ? 'we' : ''}"><b>${c.key === t ? 'Today' : c.key === days[1] ? 'Tomorrow' : dt.toLocaleDateString('en-GB', { weekday: 'long' })}</b><span>${dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}${cnt ? ` · ${cnt}` : ''}</span></div>`;
  }).join('');
  const card = (i) => {
    const late = i.due && i.due < t;
    const subs = childrenOf(i.id), sd = subs.filter((x) => x.done).length;
    const meta = [];
    if (late) meta.push(`<span class="late">${fmtDue(i.due)}</span>`);
    else if (colOf(i) === 'later' && i.due) meta.push(`<span>${new Date(i.due + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</span>`);
    if (i.status === 'doing') meta.push('<span class="doing">Doing</span>');
    if (subs.length) meta.push(`<span>${sd}/${subs.length}</span>`);
    const L = multi ? getList(i.list_id) : l;
    if (multi && L) meta.unshift(`<span class="lst" style="--c:${listColour(L)}">${esc(L.title)}</span>`);
    return `<div class="cal-card ${late ? 'is-late' : ''}" data-iid="${i.id}"><button class="check sm" style="--c:${listColour(L)}" data-a="toggle" data-id="${i.id}" aria-label="Done"></button><div class="cc-main" data-a="openItem" data-id="${i.id}"><div class="cc-t">${esc(i.text)}</div>${meta.length || (i.assignees || []).some((a) => a !== S.me) ? `<div class="cc-m">${meta.join('')}${(i.assignees || []).filter((a) => a !== S.me).length ? avatarStack(i.assignees, 16) : ''}</div>` : ''}</div></div>`;
  };
  const sortIn = (a, b) => (a.due || '9999').localeCompare(b.due || '9999') || a.position - b.position;
  const bands = PRI_BANDS.map(([p, label, short, cls]) => {
    const inBand = items.filter((i) => priOf(i) === p);
    return `<div class="cal-band ${inBand.length ? '' : 'is-empty'}"><div class="cal-bl ${cls}"><span>${label}</span>${inBand.length ? `<i>${inBand.length}</i>` : ''}</div>
      <div class="cal-row">${cols.map((c) => `<div class="cal-cell b-${cls} ${c.key === 'later' ? 'later' : ''}" data-cell data-due="${c.due}" data-pri="${p}">${inBand.filter((i) => colOf(i) === c.key).sort(sortIn).map(card).join('')}</div>`).join('')}</div></div>`;
  }).join('');
  return `<div class="cal n${n}"><div class="cal-scroll"><div class="cal-grid" style="--cols:${cols.length}"><div class="cal-row cal-head">${head}</div>${bands}</div></div>
    <p class="hint" style="margin:10px 4px 0">Press and hold a task to move it to another day or priority. Overdue tasks sit in Today.</p></div>`;
}
/* ---------- Christmas ---------- */
function giftFor(it) { return it.data?.for || 'unsorted'; }
function forLabel(f) { return member(f) ? member(f).name : f === 'unsorted' ? 'Not decided yet' : f; }
function christmasView(l) {
  const items = itemsOf(l.id);
  const fors = [...new Set(items.map(giftFor))].sort((a, b) => (member(a) ? member(a).sort : 10) - (member(b) ? member(b).sort : 10) || a.localeCompare(b));
  const total = items.reduce((s, i) => s + (+i.data?.price || 0), 0);
  const bought = items.filter((i) => !isMyWish(i) && ['bought', 'wrapped'].includes(giftState(i.id))).reduce((s, i) => s + (+i.data?.price || 0), 0);
  const curFor = ui('for-' + l.id, null);
  const chips = `<div class="chips" style="margin:10px -16px 0">${membersSorted().map((m) => `<button class="chip ${curFor === m.id ? 'on' : ''}" data-a="setUi" data-k="for-${l.id}" data-v="${m.id}"><span class="dot" style="--c:${m.colour}"></span>For ${esc(m.name)}</button>`).join('')}<button class="chip ${curFor && !member(curFor) ? 'on' : ''}" data-a="forOther" data-id="${l.id}">${curFor && !member(curFor) ? 'For ' + esc(curFor) : 'Someone else…'}</button></div>`;
  let body = `<div class="tiles" style="margin-top:14px"><div class="tile"><div class="num price">${money(total)}</div><div class="lbl">Planned</div></div><div class="tile"><div class="num price">${money(bought)}</div><div class="lbl">Bought so far</div></div></div>`;
  for (const f of fors) {
    const rows = items.filter((i) => giftFor(i) === f);
    const sum = rows.reduce((s, i) => s + (+i.data?.price || 0), 0);
    const doneN = rows.filter((i) => giftState(i.id) === 'wrapped').length;
    const mine = f === S.me;
    body += `<div class="ghead">${member(f) ? avatar(f, 30) : `<span class="tile-icon sm" style="--c:#8E8E93">${icon('gift', 16)}</span>`}<span class="t">${mine ? 'Your list' : esc(forLabel(f))}</span><span class="s">${mine ? `${rows.length} idea${rows.length === 1 ? '' : 's'}` : `${doneN}/${rows.length} wrapped`}${sum ? ' · ' + money(sum) : ''}</span></div>
      <div class="group" data-reorder>${rows.map((i) => itemRow(i, l)).join('')}</div>
      ${mine ? '<p class="hint">You won’t see when any of these are bought 🤫</p>' : ''}`;
  }
  if (!items.length) body += '<div class="empty"><div class="big">No gift ideas yet</div>Pick who it’s for, then add ideas. Tap the circle to move a gift from Idea → Bought → Wrapped. The person a gift is for never sees that it’s been bought.</div>';
  return quickAdd(l, curFor ? `Gift idea for ${forLabel(curFor)}` : 'Gift idea (pick who it’s for below)') + workDueChips(l) + chips + body;
}

/* ---------- Packing ---------- */
function packingView(l) {
  const items = itemsOf(l.id);
  const people = listMembers(l);
  const cur = ui('bag-' + l.id, S.me);
  const bags = [...people.map((m) => m.id), 'shared'];
  const chips = `<div class="chips" style="margin:10px -16px 0">${bags.map((b) => `<button class="chip ${cur === b ? 'on' : ''}" data-a="setUi" data-k="bag-${l.id}" data-v="${b}">${b === 'shared' ? '🧳 Shared' : `<span class="dot" style="--c:${member(b).colour}"></span>${esc(member(b).name)}’s bag`}</button>`).join('')}</div>`;
  const all = items.length, packed = items.filter((i) => i.done).length;
  let body = `<div class="ghead" style="margin-top:16px"><span class="t" style="flex:none">${packed} of ${all} packed</span><div class="bar" style="max-width:none"><i style="width:${all ? (packed / all) * 100 : 0}%"></i></div></div>`;
  for (const b of bags) {
    const rows = items.filter((i) => (i.data?.bag || 'shared') === b);
    if (!rows.length) continue;
    const p = rows.filter((i) => i.done).length;
    rows.sort((a, z) => a.done - z.done || a.position - z.position);
    body += `<div class="ghead">${b === 'shared' ? `<span class="tile-icon sm" style="--c:${listColour(l)}">${icon('bag', 16)}</span>` : avatar(b, 30)}<span class="t">${b === 'shared' ? 'Shared' : esc(member(b).name)}</span><span class="s">${p}/${rows.length}</span><div class="bar" style="--c:${b === 'shared' ? listColour(l) : member(b).colour}"><i style="width:${(p / rows.length) * 100}%"></i></div></div><div class="group" data-reorder>${rows.map((i) => itemRow(i, l)).join('')}</div>`;
  }
  if (!all) body += '<div class="empty"><div class="big">Nothing packed yet</div>Choose whose bag above, then add things — or start from the essentials list.</div>';
  return departureCards(l) + quickAdd(l, cur === 'shared' ? 'Add to the shared bag — try “8 socks”' : `Add to ${member(cur)?.name || 'your'}’s bag — try “underwear x8”`) + chips +
    `<button class="link-btn" data-a="essentials" data-id="${l.id}">+ Add the essentials</button>` + body;
}

/* ---------- Meal planner ---------- */
function mealsView(l) {
  const off = ui('week-' + l.id, 0);
  const ws = addDays(startOfWeek(new Date()), off * 7);
  const slots = l.settings?.slots?.length ? l.settings.slots : ['dinner'];
  const people = listMembers(l);
  const label = off === 0 ? 'This week' : off === 1 ? 'Next week' : off === -1 ? 'Last week' : `Week of ${ws.getDate()} ${MONTHS[ws.getMonth()]}`;
  let html = `<div class="week-nav"><button class="icon-btn" data-a="week" data-id="${l.id}" data-d="-1">${icon('chevL', 18, 2.6)}</button><div class="label">${label}<small>${fmtDay(ws)} – ${fmtDay(addDays(ws, 6))}</small></div><button class="icon-btn" data-a="week" data-id="${l.id}" data-d="1">${icon('chevR', 18, 2.6)}</button></div>`;
  for (let i = 0; i < 7; i++) {
    const d = addDays(ws, i), day = ymd(d), isToday = day === today();
    html += `<div class="day ${isToday ? 'today' : ''} ${slots.length === 1 ? 'one-slot' : ''}"><div class="day-head"><b>${DAYS[d.getDay()]} ${d.getDate()}</b><span>${isToday ? 'Today' : MONTHS[d.getMonth()]}</span></div>`;
    for (const slot of slots) {
      const s = S.data.meal_slots.find((m) => m.list_id === l.id && m.day === day && m.slot === slot) || {};
      const pres = (mid) => S.data.meal_presence.find((p) => p.list_id === l.id && p.day === day && p.slot === slot && p.member === mid);
      const homeN = people.filter((m) => ['home', 'late'].includes(pres(m.id)?.status)).length;
      const known = people.filter((m) => pres(m.id)).length;
      html += `<div class="slot"><div class="slot-top" data-a="meal" data-id="${l.id}" data-day="${day}" data-slot="${slot}">
          ${slots.length > 1 ? `<span class="slot-name">${SLOTS[slot]}</span>` : ''}<span class="slot-meal ${s.meal ? '' : 'ph'}">${s.meal ? esc(s.meal) : 'Add a meal'}</span>
          ${s.cook ? `<span title="Cooking">👩‍🍳</span>${avatar(s.cook, 22)}` : ''}</div>
        <div class="presence">${people.map((m) => { const p = pres(m.id); return `<button class="pres ${p ? p.status : 'unset'}" data-a="presence" data-id="${l.id}" data-day="${day}" data-slot="${slot}" data-m="${m.id}" aria-label="${esc(m.name)}">${avatar(m.id, 30)}</button>`; }).join('')}
          <span class="headcount">${known ? `${homeN} home` : 'Who’s in?'}</span></div></div>`;
    }
    html += '</div>';
  }
  html += '<div class="legend"><span>Tap a face: home → out → late → not sure</span></div>';
  if (isAdmin(l)) {
    const hidden = Object.keys(SLOTS).filter((k) => !slots.includes(k));
    html += `<div class="legend">${hidden.map((k) => `<button class="link-btn" data-a="slotToggle" data-id="${l.id}" data-s="${k}">+ Show ${SLOTS[k].toLowerCase()}</button>`).join('')}${slots.filter((k) => k !== 'dinner').map((k) => `<button class="link-btn" data-a="slotToggle" data-id="${l.id}" data-s="${k}">Hide ${SLOTS[k].toLowerCase()}</button>`).join('')}</div>`;
  }
  return html;
}

/* ---------- Notice board ---------- */
function expired(i) { return i.data?.until && i.data.until < today(); }
function noticeView(l) {
  const all = itemsOf(l.id);
  const showOld = ui('old-' + l.id, false);
  const items = all.filter((i) => showOld || !expired(i)).sort((a, b) => (b.data?.pinned ? 1 : 0) - (a.data?.pinned ? 1 : 0) || b.position - a.position);
  const oldN = all.filter(expired).length;
  const cards = items.map((n) => {
    const seen = n.data?.seen || [];
    const c = n.data?.colour || listColour(l);
    const mine = n.created_by === S.me;
    return `<div class="note tint" style="--c:${c}" data-a="openNotice" data-id="${n.id}" data-iid="${n.id}">
      ${n.data?.pinned ? `<span class="pin">${icon('pin', 18, 2.2)}</span>` : ''}
      <h4>${esc(n.text)}</h4>${n.notes ? `<p>${esc(n.notes)}</p>` : ''}
      <div class="note-foot">${avatar(n.created_by, 22)}<span>${esc(memberName(n.created_by))} · ${timeAgo(n.created_at)}${n.data?.until ? ` · until ${fmtDay(parseYmd(n.data.until))}` : ''}</span>
        <span class="seen">${seen.length ? `<span class="muted">Seen</span>${avatarStack(seen, 20)}` : ''}${!mine && !seen.includes(S.me) ? `<button class="seen-btn" data-a="seen" data-id="${n.id}">Mark seen</button>` : ''}</span></div></div>`;
  }).join('');
  return `<button class="btn tinted" data-a="newNotice" data-id="${l.id}" style="--c:${listColour(l)}">${icon('plus', 20, 2.4)} New note</button>
    <div class="notes" style="margin-top:14px" data-reorder data-order="desc">${cards || '<div class="empty"><div class="big">The board is empty</div>Post reminders, plans and house rules for everyone on this board.</div>'}</div>
    ${oldN ? `<button class="link-btn" data-a="toggleUi" data-k="old-${l.id}">${showOld ? 'Hide' : 'Show'} ${oldN} expired note${oldN === 1 ? '' : 's'}</button>` : ''}`;
}

/* ---------- Watchlist ---------- */
// TV families we might have at home — prefix-matched against channel names ("Sky Sports" covers "Sky Sports F1")
const TV_FAMILIES = [
  { n: 'BBC', g: 'Free TV', also: ['BBC One', 'BBC Two', 'BBC Three', 'BBC Four', 'BBC iPlayer'] },
  { n: 'ITV', g: 'Free TV', also: ['ITV1', 'ITV4', 'ITVX'] },
  { n: 'Channel 4', g: 'Free TV', also: ['Channel 4', 'E4', 'More4'] },
  { n: 'Channel 5', g: 'Free TV', also: ['Channel 5', 'My5', '5'] },
  { n: 'YouTube', g: 'Free TV' },
  { n: 'Sky Sports', g: 'Sport', also: ['Sky Sports Main Event', 'Sky Sports F1', 'Sky Sports Football', 'Sky Sports Premier League', 'Sky Sports Cricket', 'Sky Sports Action', 'Sky Sports Golf', 'Sky Sports Arena', 'Sky Sports+', 'Sky Sports Mix'] },
  { n: 'TNT Sports', g: 'Sport', also: ['TNT Sports 1', 'TNT Sports 2', 'TNT Sports 3', 'TNT Sports 4'] },
  { n: 'DAZN', g: 'Sport' },
  { n: 'Premier Sports', g: 'Sport' },
  { n: 'Sky Cinema', g: 'TV & films' },
  { n: 'Sky Atlantic', g: 'TV & films' },
  { n: 'Netflix', g: 'Streaming' },
  { n: 'Amazon Prime Video', g: 'Streaming' },
  { n: 'Disney+', g: 'Streaming' },
  { n: 'Apple TV+', g: 'Streaming' },
  { n: 'NOW', g: 'Streaming' },
  { n: 'Paramount+', g: 'Streaming' },
  { n: 'Discovery+', g: 'Streaming' },
  { n: 'In cinemas', g: 'Out' },
];
const DEFAULT_HAVE = ['BBC', 'ITV', 'Channel 4', 'Channel 5', 'YouTube', 'Sky Sports', 'In cinemas'];
const KIND = { film: { n: 'Film', e: '🎬' }, series: { n: 'Series', e: '📺' }, sport: { n: 'Sport', e: '🏆' }, event: { n: 'Event', e: '🎟️' }, book: { n: 'Book', e: '📖' }, audio: { n: 'Audiobook', e: '🎧' }, podcast: { n: 'Podcast', e: '🎙️' } };
// Reads & listens live on the watchlist too: books (Open Library), audiobooks and podcasts (Apple, UK store)
const READS = ['book', 'audio', 'podcast'];
const isRead = (k) => READS.includes(k);
const READ_SVCS = { book: ['Kindle', 'Apple Books', 'Library', 'Paperback', 'Hardback'], audio: ['Audible', 'Apple Books', 'Spotify', 'BorrowBox', 'Libby'], podcast: ['Apple Podcasts', 'Spotify', 'BBC Sounds', 'YouTube', 'Global Player'] };
const READ_PH = { book: 'Search books — title or author…', audio: 'Search audiobooks…', podcast: 'Search podcasts…' };
const REMIND_OPTS = [[0, 'Off'], [10, '10 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour'], [120, '2 hours'], [1440, '1 day']];
const remindLabel = (m) => (REMIND_OPTS.find(([v]) => v === m)?.[1] || `${m} min`);
// Reminders are off unless switched on for a programme (or for everything, in My reminders)
const myLead = (l) => { const v = l?.settings?.remind?.[S.me]; return v === undefined || v === null ? 0 : +v; };
const remindOn = (it, l, m = S.me) => { const v = it.data?.remind?.[m]; const on = v === undefined || v === null ? (l?.settings?.remind?.[m] ?? 0) > 0 : +v > 0; return on && (it.assignees || []).includes(m); };
async function setRemind(it, on) {
  const data = { ...(it.data || {}), remind: { ...(it.data?.remind || {}), [S.me]: on ? 30 : 0 } };
  const assignees = on && !(it.assignees || []).includes(S.me) ? [...(it.assignees || []), S.me] : it.assignees;
  await upd('items', { id: it.id }, { data, assignees });
}
const RATINGS = ['U', 'PG', '12A', '12', '15', '18'];
const RATING_C = { U: '#2E9E44', PG: '#E8B100', '12A': '#F08A00', 12: '#F08A00', 15: '#E5317E', 18: '#D7191C', R18: '#8B0000' };
const FIX_PRESETS = [
  { n: 'Formula 1', q: 'Formula 1 World Championship — every Grand Prix race, sprint race, sprint qualifying and qualifying session', e: '🏎️' },
  { n: 'WRC rally', q: 'FIA World Rally Championship (WRC) — each rally weekend: the start, Saturday stages and the final day with the Power Stage', e: '🏁' },
  { n: 'Hull City', q: 'Hull City AFC men’s first team — every fixture in all competitions', e: '⚽' },
  { n: 'Nottingham Forest', q: 'Nottingham Forest men’s first team — every fixture in all competitions', e: '⚽' },
  { n: 'England men’s football', q: 'England men’s national football team — every match (World Cup, qualifiers, Nations League, friendlies)', e: '⚽' },
  { n: 'England men’s cricket', q: 'England men’s cricket team — every Test (one event per day), ODI and T20 international', e: '🏏' },
  { n: 'England rugby', q: 'England men’s rugby union team — every international match (Six Nations, Autumn Nations Series, tours, World Cup)', e: '🏉' },
];
// Team crests for sport (in /logos/teams). First match wins; text is the title plus competition.
const TEAM_CRESTS = [
  { src: 'logos/teams/hull-city.png', re: /\bhull city\b|\bhull\b(?! fc| kr| kingston)/i },
  { src: 'logos/teams/nottingham-forest.png', re: /nottingham forest|\bforest\b(?! green)/i },
  { src: 'logos/teams/england-cricket.png', re: /england/i, also: /cricket|\btest\b|\bodi\b|\bt20|ashes|🏏/i },
  { src: 'logos/teams/england-rugby.png', re: /england/i, also: /rugby|six nations|autumn nations|🏉/i },
  { src: 'logos/teams/wrc.png', re: /\bwrc\b|world rally|rally (of |de |di )?[a-z]+|rallye|safari rally|monte[- ]carlo/i },
  { src: 'logos/teams/formula-1.png', re: /formula 1|formula one|grand prix|\bf1\b|🏎️/i },
  { src: 'logos/teams/england-football.png', re: /england/i, also: /football|world cup|euro\b|euros|nations league|qualifier|friendly|wembley|⚽/i },
];
function teamCrest(it) {
  const d = it.data || {};
  if (!['sport', 'event'].includes(d.kind)) return null;
  const txt = `${it.text} ${d.comp || ''} ${d.emoji || ''}`;
  return TEAM_CRESTS.find((c) => c.re.test(txt) && (!c.also || c.also.test(txt)))?.src || null;
}
const WATCH_LOGOS = (() => { try { return JSON.parse(localStorage.getItem('mcgaw-logos') || '{}'); } catch { return {}; } })();
let logosAsked = false;
function loadLogos() {
  if (logosAsked || DEMO) return; logosAsked = true;
  if (Object.keys(WATCH_LOGOS).length && pref('logos-at') && Date.now() - +pref('logos-at') < 7 * 864e5) return;
  store.watch('providers').then((r) => { Object.assign(WATCH_LOGOS, r.logos || {}); try { localStorage.setItem('mcgaw-logos', JSON.stringify(WATCH_LOGOS)); } catch { /* */ } setPref('logos-at', String(Date.now())); render(); }).catch(() => {});
}
const haveList = (l) => (l?.settings?.have || DEFAULT_HAVE);
const lc = (s) => String(s || '').toLowerCase();
function weHave(l, name) {
  const n = lc(name);
  return haveList(l).some((h) => { const f = TV_FAMILIES.find((x) => x.n === h); return n.startsWith(lc(h)) || (f?.also || []).some((a) => lc(a) === n); });
}
// Channel logos the family has added (in /logos). Matched by exact name, or by prefix where "prefix" is set
const OWN_LOGOS = [
  { n: 'Sky Sports F1', src: 'logos/sky-sports-f1.png', wide: true },
  { n: 'TNT Sports', src: 'logos/tnt-sports.png', prefix: true },
];
const ownLogo = (name) => { const n = lc(name); return OWN_LOGOS.find((o) => (o.prefix ? n.startsWith(lc(o.n)) : n === lc(o.n))); };
function logoFor(w) {
  const own = ownLogo(w.name);
  if (own) return own.src;
  if (w.logo) return w.logo;
  const n = lc(w.name);
  const k = Object.keys(WATCH_LOGOS).find((x) => lc(x) === n) || (n.startsWith('sky sports') || n.startsWith('sky cinema') || n.startsWith('sky atlantic') ? null : Object.keys(WATCH_LOGOS).find((x) => n.startsWith(lc(x)) && x.length > 2));
  return k ? WATCH_LOGOS[k] : null;
}
// A service as a logo (from TMDB) or a plain name badge
function svcBadge(l, w, big = false) {
  const have = w.how === 'rent' || w.how === 'buy' ? false : weHave(l, w.name);
  const logo = logoFor(w);
  const tip = `${w.name}${w.how && w.how !== 'stream' && w.how !== 'tv' ? ` (${w.how})` : ''}${have ? ' — we have this' : ''}`;
  const own = ownLogo(w.name);
  const num = own?.prefix ? w.name.slice(own.n.length).trim() : '';
  return `<span class="svc ${have ? 'have' : ''} ${big ? 'big' : ''} ${own ? 'own' : ''} ${own?.wide ? 'wide' : ''}" title="${esc(tip)}">${logo ? `<img src="${esc(logo)}" alt="${esc(w.name)}" loading="lazy">${num ? `<b class="svc-num">${esc(num)}</b>` : ''}` : `<b>${esc(w.name)}</b>`}${have ? '<i>✓</i>' : ''}</span>`;
}
const ratingBadge = (r, size = '') => (r ? `<span class="cert ${size}" style="--c:${RATING_C[r] || '#8E8E93'}">${esc(r)}</span>` : '');
const watchWhen = (it) => (it.due ? `${fmtDue(it.due)}${it.data?.time ? ' ' + it.data.time : ''}` : '');
const watchStart = (it) => (it.due ? new Date(`${it.due}T${it.data?.time || '00:00'}`) : null);
const watchEveryone = (l, ids) => { const all = membersSorted().map((m) => m.id); return all.length > 1 && all.every((m) => (ids || []).includes(m)); };
function watchWho(l, it) {
  const w = it.assignees || [];
  const others = w.filter((m) => m !== it.created_by);
  const withTxt = watchEveryone(l, w) ? '<span class="pill blue">All family</span>' : others.length ? avatarStack(others, 20) : '';
  return `<span class="w-by">${avatar(it.created_by, 18)}<span>${esc(memberName(it.created_by))}</span></span>${withTxt ? `<span class="w-with"><span class="muted">with</span>${withTxt}</span>` : ''}`;
}
function watchRow(it, l) {
  const d = it.data || {};
  const k = KIND[d.kind] || KIND.film;
  const live = (d.where || []).filter((w) => !['rent', 'buy'].includes(w.how));
  const rent = (d.where || []).filter((w) => ['rent', 'buy'].includes(w.how));
  const meta = isRead(d.kind)
    ? [`<span>${k.n}${d.by ? ' · ' + esc(d.by) : ''}${d.year && d.kind !== 'podcast' ? ' · ' + esc(d.year) : ''}</span>`, d.explicit ? '<span class="pill">Explicit</span>' : '']
    : [ratingBadge(d.rating), `<span>${k.n}${d.year ? ' · ' + esc(d.year) : ''}${d.comp ? ' · ' + esc(d.comp) : ''}</span>`];
  if (it.due) meta.push(`<span class="pill ${it.due === today() ? 'orange' : ''}">${watchWhen(it)}</span>`);
  const cd = d.cd && (S.data.countdowns || []).find((c) => c.id === d.cd);
  if (cd) meta.push(`<button class="pill purple" data-a="editCd" data-id="${cd.id}">⏱ ${esc(cdShort(cd))}</button>`);
  if (d.kind === 'sport' && !live.length) meta.push('<span class="pill">Channel TBC</span>');
  const bell = it.due && d.time && !it.done && it.due >= today() ? `<button class="w-bell ${remindOn(it, l) ? 'on' : ''}" data-a="watchBell" data-id="${it.id}" aria-label="Remind me">${remindOn(it, l) ? '🔔' : '🔕'}</button>` : '';
  const crest = !d.poster && teamCrest(it);
  const thumb = d.poster ? `<img class="w-poster ${['audio', 'podcast'].includes(d.kind) ? 'sq' : ''}" src="${esc(d.poster)}" alt="" loading="lazy">` : crest ? `<span class="w-poster crest ${/formula-1|wrc/.test(crest) ? 'wide' : ''}"><img src="${crest}" alt="" loading="lazy"></span>` : `<span class="w-poster ph ${['audio', 'podcast'].includes(d.kind) ? 'sq' : ''}" style="--c:${listColour(l)}">${d.emoji || k.e}</span>`;
  return `<div class="row item wrow ${it.done ? 'done' : ''}" data-iid="${it.id}">
    <button class="check ${it.done ? 'on' : ''}" style="--c:${listColour(l)}" data-a="toggle" data-id="${it.id}" aria-label="Watched"></button>
    <div class="row-main w-main" data-a="openWatch" data-id="${it.id}">${thumb}
      <div class="w-body"><div class="row-title">${esc(it.text)}</div>
        <div class="row-meta">${meta.join('')}</div>
        ${live.length ? `<div class="w-svcs">${live.slice(0, 6).map((w) => svcBadge(l, w)).join('')}${rent.length ? `<span class="w-rent">or rent</span>` : ''}</div>` : rent.length ? `<div class="w-svcs"><span class="w-rent">Rent/buy:</span>${rent.slice(0, 4).map((w) => svcBadge(l, w)).join('')}</div>` : ''}
        <div class="w-who">${watchWho(l, it)}</div></div></div>${bell}</div>`;
}
// The watchlist belongs to the whole family: make sure everyone can see and edit it
const famShared = new Set();
async function shareWithFamily(l) {
  if (famShared.has(l.id) || l.owner !== S.me) return;
  famShared.add(l.id);
  const rows = membersSorted().filter((m) => m.id !== l.owner && !accessOf(l.id).some((a) => a.member === m.id))
    .map((m) => ({ list_id: l.id, member: m.id, role: 'admin', added_by: S.me, added_at: new Date().toISOString() }));
  if (rows.length) { try { await ins('list_access', rows); } catch { famShared.delete(l.id); } }
}
function watchView(l) {
  loadLogos();
  setTimeout(() => shareWithFamily(l), 0);
  const kf = ui('wk-' + l.id, 'all'), pf = ui('wp-' + l.id, 'all');
  const t = today();
  let items = itemsOf(l.id).filter((i) => !i.parent_id);
  if (kf !== 'all') items = items.filter((i) => (kf === 'sport' ? ['sport', 'event'] : kf === 'reads' ? READS : [kf]).includes(i.data?.kind || 'film'));
  if (pf !== 'all') items = items.filter((i) => (i.assignees || []).includes(pf) || i.created_by === pf);
  const open = items.filter((i) => !i.done);
  const upcoming = open.filter((i) => i.due && i.due >= t).sort((a, b) => (a.due + (a.data?.time || '')).localeCompare(b.due + (b.data?.time || '')));
  const keeps = (k) => ['film', 'series', ...READS].includes(k || 'film'); // stay on the list after their date
  const later = open.filter((i) => !i.due || (i.due < t && keeps(i.data?.kind))).sort((a, b) => b.position - a.position);
  const toWatch = later.filter((i) => !isRead(i.data?.kind)), toRead = later.filter((i) => isRead(i.data?.kind));
  const gone = open.filter((i) => i.due && i.due < t && !keeps(i.data?.kind));
  const watched = items.filter((i) => i.done).sort((a, b) => String(b.done_at || '').localeCompare(String(a.done_at || '')));
  const kchips = [['all', 'All'], ['film', '🎬 Films'], ['series', '📺 Series'], ['sport', '🏆 Sport & events'], ['reads', '📚 Reads & listens']].map(([v, n]) => `<button class="chip ${kf === v ? 'on' : ''}" data-a="setUi" data-k="wk-${l.id}" data-v="${v}">${n}</button>`).join('');
  const pchips = [`<button class="chip ${pf === 'all' ? 'on' : ''}" data-a="setUi" data-k="wp-${l.id}" data-v="all">Everyone’s</button>`, ...membersSorted().map((m) => `<button class="chip ${pf === m.id ? 'on' : ''}" data-a="setUi" data-k="wp-${l.id}" data-v="${m.id}"><span class="dot" style="--c:${m.colour}"></span>${esc(m.name)}</button>`)].join('');
  let html = `<div class="w-actions">
      <button class="btn tinted" data-a="newWatch" data-id="${l.id}" style="--c:${listColour(l)}">${icon('plus', 20, 2.4)} Film or show</button>
      <button class="btn tinted" data-a="fixtures" data-id="${l.id}" style="--c:${listColour(l)}">🏆 Add fixtures</button>
      <button class="btn secondary" data-a="ourTv" data-id="${l.id}" aria-label="Our TV">${icon('tv', 20)}</button>
      <button class="btn secondary" data-a="remindSet" data-id="${l.id}" aria-label="My reminders">${myLead(l) ? '🔔' : '🔕'}</button>
      <button class="btn tinted w-reads" data-a="newRead" data-id="${l.id}" style="--c:${listColour(l)}">📚 Book, audiobook or podcast</button></div>
    <div class="chips" style="margin:12px -16px 0">${kchips}</div>
    <div class="chips" style="margin:6px -16px 0">${pchips}</div>`;
  if (upcoming.length) {
    html += '<div class="section-label"><span>Coming up</span></div>';
    let day = '';
    for (const it of upcoming) {
      if (it.due !== day) { if (day) html += '</div>'; day = it.due; html += `<div class="w-day">${it.due === t ? 'Today' : fmtDue(it.due) === DAYS[parseYmd(it.due).getDay()] ? fmtDay(parseYmd(it.due)) : fmtDue(it.due)}</div><div class="group">`; }
      html += watchRow(it, l);
    }
    html += '</div>';
  }
  if (toWatch.length) html += `<div class="section-label"><span>To watch</span><span class="muted">${toWatch.length}</span></div><div class="group">${toWatch.map((i) => watchRow(i, l)).join('')}</div>`;
  if (toRead.length) html += `<div class="section-label"><span>To read & listen</span><span class="muted">${toRead.length}</span></div><div class="group">${toRead.map((i) => watchRow(i, l)).join('')}</div>`;
  if (!upcoming.length && !toWatch.length && !toRead.length) html += `<div class="empty"><div class="big">${items.length ? 'All watched' : 'Nothing on the watchlist yet'}</div>Add a film or series — it fills in the age rating and where to watch it in the UK. Add fixtures for F1, football, cricket and rugby with the UK channel. Books, audiobooks and podcasts go here too.</div>`;
  if (gone.length) {
    const show = ui('wgone-' + l.id, false);
    html += `<button class="link-btn" data-a="toggleUi" data-k="wgone-${l.id}">${show ? 'Hide' : 'Show'} ${gone.length} past event${gone.length === 1 ? '' : 's'}</button>`;
    if (show) html += `<div class="group">${gone.sort((a, b) => b.due.localeCompare(a.due)).map((i) => watchRow(i, l)).join('')}</div><button class="link-btn danger-link" data-a="clearPastEvents" data-id="${l.id}">Remove past events</button>`;
  }
  if (watched.length) {
    const show = ui('wdone-' + l.id, false);
    html += `<button class="link-btn" data-a="toggleUi" data-k="wdone-${l.id}">${show ? 'Hide' : 'Show'} ${watched.length} finished</button>`;
    if (show) html += `<div class="group">${watched.map((i) => watchRow(i, l)).join('')}</div>`;
  }
  return html;
}
function watchToday() {
  // Today's sport and live events across the watchlists
  const t = today();
  return S.data.items.filter((i) => getList(i.list_id)?.type === 'watch' && !i.done && i.due === t)
    .sort((a, b) => (a.data?.time || '99').localeCompare(b.data?.time || '99'));
}

/* ---------- Family dates: one shared place for dates, and a nudge to put them in your own diary ---------- */
const DCAT = {
  birthday: { e: '🎂', n: 'Birthday', c: '#E64980' },
  school:   { e: '🏫', n: 'School', c: '#1C7ED6' },
  holiday:  { e: '✈️', n: 'Holiday', c: '#0CA678' },
  appt:     { e: '🩺', n: 'Appointment', c: '#7950F2' },
  social:   { e: '🎉', n: 'Social', c: '#F76707' },
  sport:    { e: '⚽', n: 'Sport & clubs', c: '#2F9E44' },
  work:     { e: '💼', n: 'Work', c: '#495057' },
  other:    { e: '📌', n: 'Other', c: '#E8590C' },
};
const DIARY_HOW = {
  calendar: { e: '📅', n: 'Outlook or iPhone Calendar', d: 'One tap adds a date — on the laptop it opens in Outlook, on the iPhone in Calendar.', act: 'Add' },
  google:   { e: '🗓️', n: 'Google Calendar', d: 'One tap opens the date in Google Calendar, ready to save.', act: 'Add' },
  paper:    { e: '📒', n: 'A paper diary', d: 'You’ll see what’s new — tick it once it’s written in.', act: 'Written in' },
  feed:     { e: '🔄', n: 'A calendar that updates itself', d: 'Subscribe once and every date for you appears (and moves) on its own.', act: '' },
  app:      { e: '👀', n: 'Just this app', d: 'No diary — tick dates to say you’ve seen them.', act: 'Got it' },
};
const diaryHow = (l, m = S.me) => l?.settings?.how?.[m] || null;
const dateAdded = (it, l, m) => diaryHow(l, m) === 'feed' || !!it.data?.added?.[m];
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const dateEnd = (it) => it.data?.endDate && it.data.endDate > it.due ? it.data.endDate : it.due;
// The days a date happens on between from and to (yearly ones repeat; trips can span days)
function dateOcc(it, from, to) {
  if (!it.due) return [];
  if (!it.data?.yearly) return it.due <= to && dateEnd(it) >= from ? [it.due] : [];
  const out = [], md = it.due.slice(4);
  for (let y = +from.slice(0, 4) - 1; y <= +to.slice(0, 4); y++) {
    if (y < +it.due.slice(0, 4)) continue;
    const s = y + md;
    if (s >= from && s <= to) out.push(s);
  }
  return out;
}
const dateTimeText = (it) => {
  const d = it.data || {};
  let t = d.time ? d.time + (d.endTime ? '–' + d.endTime : '') : 'All day';
  if (dateEnd(it) !== it.due) t += ` · until ${fmtDay(parseYmd(dateEnd(it)))}`;
  if (d.yearly) t += ' · every year';
  return t;
};
// Everything in the diary lists I can see, with the day each one falls on
function dateEntries(from, to, l = null) {
  const lists = l ? [l] : S.data.lists.filter((x) => x.type === 'diary');
  const ids = new Set(lists.map((x) => x.id));
  return S.data.items.filter((i) => ids.has(i.list_id) && !i.parent_id && i.due)
    .flatMap((it) => dateOcc(it, from, to).map((day) => ({ it, day })))
    .sort((a, b) => (a.day + (a.it.data?.time || '')).localeCompare(b.day + (b.it.data?.time || '')));
}
const datesToAdd = (l, m = S.me) => itemsOf(l.id).filter((i) => i.due && !i.parent_id && (i.assignees || []).includes(m) && !dateAdded(i, l, m)
  && (i.data?.yearly || dateEnd(i) >= today()));

/* .ics calendar files (Outlook, Apple Calendar, Google all read these) */
const icsEsc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsFold = (line) => { const cp = Array.from(line), out = []; for (let i = 0; i < cp.length; i += 70) out.push((i ? ' ' : '') + cp.slice(i, i + 70).join('')); return out.join('\r\n'); };
const icsDay = (s) => s.replace(/-/g, '');
const icsPlus = (day, time, mins) => { const [y, m, d] = day.split('-').map(Number), [h, mi] = time.split(':').map(Number); const x = new Date(Date.UTC(y, m - 1, d, h, mi + mins)); return x.toISOString().slice(0, 16).replace(/[-:]/g, '') + '00'; };
const ICS_TZ = ['BEGIN:VTIMEZONE', 'TZID:Europe/London', 'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0000', 'TZOFFSETTO:+0100', 'TZNAME:BST', 'DTSTART:19700329T010000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT', 'BEGIN:STANDARD', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0000', 'TZNAME:GMT', 'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD', 'END:VTIMEZONE'];
function icsEvent(it, stamp) {
  const d = it.data || {}, end = dateEnd(it);
  const L = ['BEGIN:VEVENT', `UID:${it.id}@mcgaw-lists`, `DTSTAMP:${stamp}`, `SEQUENCE:${d.seq || 0}`, `SUMMARY:${icsEsc(it.text)}`];
  if (d.time) {
    L.push(`DTSTART;TZID=Europe/London:${icsPlus(it.due, d.time, 0)}`);
    let e = d.endTime ? icsPlus(end, d.endTime, 0) : icsPlus(it.due, d.time, 60);
    if (e <= icsPlus(it.due, d.time, 0)) e = icsPlus(it.due, d.time, 60);
    L.push(`DTEND;TZID=Europe/London:${e}`);
  } else {
    L.push(`DTSTART;VALUE=DATE:${icsDay(it.due)}`, `DTEND;VALUE=DATE:${icsDay(ymd(addDays(parseYmd(end), 1)))}`, 'TRANSP:TRANSPARENT');
  }
  if (d.yearly) L.push('RRULE:FREQ=YEARLY');
  if (d.where) L.push(`LOCATION:${icsEsc(d.where)}`);
  const cat = DCAT[d.cat];
  if (cat) L.push(`CATEGORIES:${icsEsc(cat.n)}`);
  L.push(`DESCRIPTION:${icsEsc([it.notes, `Added by ${memberName(it.created_by)} in McGaw Lists`].filter(Boolean).join('\n\n'))}`, 'END:VEVENT');
  return L;
}
function icsFor(items, name = 'McGaw family dates') {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//McGaw Lists//Family dates//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${icsEsc(name)}`, 'X-WR-TIMEZONE:Europe/London', ...ICS_TZ, ...items.flatMap((i) => icsEvent(i, stamp)), 'END:VCALENDAR'];
  return L.map(icsFold).join('\r\n') + '\r\n';
}
const calFeedUrl = (ids) => S.calToken && CFG.supabaseUrl ? `${CFG.supabaseUrl}/functions/v1/dates?k=${S.calToken}${ids ? '&ids=' + ids.join(',') : ''}` : null;
function openIcs(items) {
  // Downloads a calendar file: on a laptop it opens in Outlook. (On an iPhone the app can't hand a file to
  // Calendar — dateDo offers the subscription instead.)
  const blob = new Blob([icsFor(items)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (items.length === 1 ? items[0].text.replace(/[^\w\s'-]/g, '').trim().slice(0, 40) || 'Date' : 'McGaw dates') + '.ics';
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
}
function googleUrl(it) {
  const d = it.data || {};
  const dates = d.time ? `${icsPlus(it.due, d.time, 0)}/${d.endTime ? icsPlus(dateEnd(it), d.endTime, 0) : icsPlus(it.due, d.time, 60)}` : `${icsDay(it.due)}/${icsDay(ymd(addDays(parseYmd(dateEnd(it)), 1)))}`;
  const p = new URLSearchParams({ action: 'TEMPLATE', text: it.text, dates, ctz: 'Europe/London', details: it.notes || '', location: d.where || '' });
  if (d.yearly) p.set('recur', 'RRULE:FREQ=YEARLY');
  return 'https://calendar.google.com/calendar/render?' + p.toString();
}
async function ensureCalToken() {
  if (S.calToken || S.calTokenBusy || !store.calToken) return;
  S.calTokenBusy = true;
  try { S.calToken = await store.calToken(S.me); } catch (e) { console.warn('cal token', e.message); }
  S.calTokenBusy = false;
}
async function markAdded(items, on) {
  for (const it of items) await upd('items', { id: it.id }, { data: { ...(it.data || {}), added: { ...(it.data?.added || {}), [S.me]: on } } });
}
// Put dates into my diary, whichever kind I keep
async function dateDo(l, items) {
  const how = diaryHow(l);
  if (!how) { openSheet({ kind: 'diaryHow', listId: l.id, then: items.map((i) => i.id) }); return; }
  if (how === 'calendar' && isIOS()) { ensureCalToken().then(() => { if (topSheet()?.kind === 'iphoneCal') renderSheets(true); }); openSheet({ kind: 'iphoneCal', listId: l.id, ids: items.map((i) => i.id) }); return; }
  if (how === 'calendar') openIcs(items);
  else if (how === 'google') { if (items.length === 1) window.open(googleUrl(items[0]), '_blank'); else openIcs(items); }
  await markAdded(items, true);
  const n = items.length;
  toast(how === 'paper' ? `Ticked ${n === 1 ? 'as written in' : n + ' as written in'}` : how === 'app' ? 'Ticked' : how === 'google' && n > 1 ? 'Downloaded — in Google Calendar use Settings → Import' : `${n === 1 ? 'Opening it' : 'Opening ' + n + ' dates'} in your calendar`,
    { label: 'Undo', fn: () => markAdded(items.map((i) => getItem(i.id) || i), false) });
}

function dateRow(it, l, day) {
  const d = it.data || {}, c = DCAT[d.cat] || DCAT.other, dt = parseYmd(day);
  const mine = (it.assignees || []).includes(S.me), how = diaryHow(l);
  const live = d.yearly || dateEnd(it) >= today();
  let act = '';
  if (mine && live && how !== 'feed') act = dateAdded(it, l, S.me)
    ? `<button class="d-act on" data-a="dateUnmark" data-id="${it.id}" aria-label="In my diary — tap to undo">✓</button>`
    : `<button class="d-act" data-a="dateAdd" data-id="${it.id}">${how && DIARY_HOW[how] ? DIARY_HOW[how].act : 'Add'}</button>`;
  const who = (it.assignees || []).map((m) => `<span class="d-who ${dateAdded(it, l, m) ? 'ok' : ''}">${avatar(m, 22)}</span>`).join('');
  return `<div class="row item drow" data-iid="${it.id}">
    <div class="d-date" style="--c:${c.c}"><b>${dt.getDate()}</b><span>${DAYS[dt.getDay()]}</span></div>
    <div class="row-main" data-a="openDate" data-id="${it.id}"><div class="row-title">${c.e} ${esc(it.text)}</div>
      <div class="row-meta"><span>${dateTimeText(it)}</span>${d.where ? `<span>· ${esc(d.where)}</span>` : ''}</div>
      ${who ? `<div class="d-whos">${who}</div>` : ''}</div>${act}</div>`;
}
const monthName = (ym) => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+ym.slice(5, 7) - 1];
const ymAdd = (ym, n) => { const x = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + n, 1); return ymd(x).slice(0, 7); };
const ymLast = (ym) => ymd(new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0));
// A calendar dot: the person's own colour, or a pie split equally between everyone the date is for
function whoDot(it) {
  const cols = (it.assignees || []).map((m) => member(m)?.colour).filter(Boolean);
  if (!cols.length) return DCAT[it.data?.cat]?.c || DCAT.other.c;
  if (cols.length === 1) return cols[0];
  const step = 100 / cols.length;
  return `conic-gradient(${cols.map((c, i) => `${c} ${(i * step).toFixed(2)}% ${((i + 1) * step).toFixed(2)}%`).join(', ')})`;
}
function dateGrid(l, ym, entries) {
  const t = today(), sel = ui('dsel-' + l.id, null);
  const first = parseYmd(ym + '-01'), last = parseYmd(ymLast(ym));
  const byDay = {};
  for (const { it, day } of entries) {
    const span = it.data?.yearly ? 0 : Math.min(40, Math.round((parseYmd(dateEnd(it)) - parseYmd(it.due)) / 864e5));
    for (let k = 0; k <= span; k++) { const s = ymd(addDays(parseYmd(day), k)); (byDay[s] = byDay[s] || []).push(whoDot(it)); }
  }
  let cells = '';
  for (let d = startOfWeek(first); d <= last || d.getDay() !== 1; d = addDays(d, 1)) {
    const s = ymd(d), dots = byDay[s] || [];
    cells += `<button class="dcal-d ${s.slice(0, 7) !== ym ? 'out' : ''} ${s === t ? 'today' : ''} ${s === sel ? 'sel' : ''}" data-a="dateDay" data-id="${l.id}" data-v="${s}"><span>${d.getDate()}</span><i>${dots.slice(0, 3).map((bg) => `<b style="background:${bg}"></b>`).join('')}</i></button>`;
  }
  return `<div class="group dcal"><div class="dcal-h"><button class="icon-btn" data-a="dateMonth" data-id="${l.id}" data-v="-1" aria-label="Previous month">${icon('chevL', 20, 2.4)}</button>
    <b>${monthName(ym)} ${ym.slice(0, 4)}</b><button class="icon-btn" data-a="dateMonth" data-id="${l.id}" data-v="1" aria-label="Next month" style="transform:scaleX(-1)">${icon('chevL', 20, 2.4)}</button></div>
    <div class="dcal-w">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => `<span>${x}</span>`).join('')}</div><div class="dcal-g">${cells}</div></div>`;
}
function diaryView(l) {
  setTimeout(() => { shareWithFamily(l); ensureCalToken(); }, 0);
  const t = today(), thisM = t.slice(0, 7);
  const pf = ui('dp-' + l.id, 'all'), pend = ui('dpend-' + l.id, false);
  const ym = ui('dmon-' + l.id, thisM), sel = ui('dsel-' + l.id, null);
  const keep = (e) => pf === 'all' || (e.it.assignees || []).includes(pf) || e.it.created_by === pf;
  const todo = datesToAdd(l);
  const how = diaryHow(l);
  let html = `<div class="w-actions">
      <button class="btn tinted" data-a="newDate" data-id="${l.id}" style="--c:${listColour(l)}">${icon('plus', 20, 2.4)} Add a date</button>
      <button class="btn secondary" data-a="diaryHowOpen" data-id="${l.id}">${how ? DIARY_HOW[how].e : '📅'} My diary</button>
      <button class="btn secondary" data-a="outlookCalOpen" data-id="${l.id}" title="Pick events from your Outlook calendar — or drag an Outlook appointment onto this page">📥 Outlook</button></div>
      <input type="file" id="d-import" accept=".ics,.msg,text/calendar,application/vnd.ms-outlook" multiple hidden data-change="dateImportFile" data-id="${l.id}">`;
  if (!how) html += `<button class="d-banner" data-a="diaryHowOpen" data-id="${l.id}" style="--c:${listColour(l)}"><b>How do you keep your diary?</b><span>Outlook, iPhone, Google or paper — so the right button shows on each date.</span></button>`;
  else if (todo.length && how !== 'feed') html += `<div class="d-banner" style="--c:${listColour(l)}"><b>${todo.length} date${todo.length === 1 ? '' : 's'} to put in your diary</b>
    <div class="d-banner-b"><button class="btn tinted" style="--c:${listColour(l)}" data-a="dateAddAll" data-id="${l.id}">${how === 'paper' ? 'Tick all as written in' : how === 'app' ? 'Tick all' : (todo.length === 1 ? 'Add it' : 'Add all ' + todo.length)}</button><button class="btn secondary" data-a="setUi" data-k="dpend-${l.id}" data-v="${pend ? '0' : '1'}">${pend ? 'Show everything' : 'Show them'}</button></div></div>`;
  const pchips = [`<button class="chip ${pf === 'all' ? 'on' : ''}" data-a="setUi" data-k="dp-${l.id}" data-v="all">Everyone’s</button>`, ...membersSorted().map((m) => `<button class="chip ${pf === m.id ? 'on' : ''}" data-a="setUi" data-k="dp-${l.id}" data-v="${m.id}"><span class="dot" style="--c:${m.colour}"></span>${esc(m.name)}</button>`)].join('');
  html += `<div class="chips" style="margin:12px -16px 0">${pchips}</div>`;
  if (pend && todo.length) {
    const rows = todo.map((it) => ({ it, day: dateOcc(it, t, ymd(addDays(new Date(), 400)))[0] || it.due })).sort((a, b) => a.day.localeCompare(b.day));
    return html + `<div class="section-label"><span>Still to go in your diary</span></div><div class="group">${rows.map((e) => dateRow(e.it, l, e.day)).join('')}</div>`;
  }
  // Month calendar
  const gridE = dateEntries(ym + '-01', ymLast(ym), l).filter(keep);
  html += dateGrid(l, ym, gridE);
  if (sel) {
    const onDay = dateEntries(ymd(addDays(parseYmd(sel), -40)), sel, l).filter(keep).filter((e) => e.day === sel || (!e.it.data?.yearly && dateEnd(e.it) >= sel));
    html += `<div class="section-label"><span>${sel === t ? 'Today' : fmtDay(parseYmd(sel))}</span><button data-a="newDate" data-id="${l.id}" data-v="${sel}">+ Add</button></div>`;
    html += onDay.length ? `<div class="group">${onDay.map((e) => dateRow(e.it, l, e.day)).join('')}</div>` : '<p class="hint" style="margin-top:0">Nothing on.</p>';
  }
  // Highlights: the rest of this month and next month
  const nextM = ymAdd(thisM, 1);
  const sec = (label, from, to) => {
    const es = dateEntries(from, to, l).filter(keep);
    return `<div class="section-label"><span>${label}</span><span class="muted">${es.length || ''}</span></div>` + (es.length ? `<div class="group">${es.map((e) => dateRow(e.it, l, e.day)).join('')}</div>` : '<p class="hint" style="margin-top:0">Nothing yet.</p>');
  };
  html += sec(`Rest of ${monthName(thisM)}`, t, ymLast(thisM));
  html += sec(`${monthName(nextM)}`, nextM + '-01', ymLast(nextM));
  const later = dateEntries(ymAdd(thisM, 2) + '-01', ymd(addDays(new Date(), 366)), l).filter(keep);
  if (later.length) {
    const show = ui('dlater-' + l.id, false);
    html += `<button class="link-btn" data-a="toggleUi" data-k="dlater-${l.id}">${show ? 'Hide' : 'Show'} ${later.length} later in the year</button>`;
    if (show) html += `<div class="group">${later.map((e) => dateRow(e.it, l, e.day)).join('')}</div>`;
  }
  const past = dateEntries(ymd(addDays(new Date(), -60)), ymd(addDays(new Date(), -1)), l).filter(keep).filter((e) => e.it.data?.yearly || dateEnd(e.it) < t).reverse();
  if (past.length) {
    const show = ui('dpast-' + l.id, false);
    html += `<button class="link-btn" data-a="toggleUi" data-k="dpast-${l.id}">${show ? 'Hide' : 'Show'} the last 2 months</button>`;
    if (show) html += `<div class="group">${past.map((e) => dateRow(e.it, l, e.day)).join('')}</div>`;
  }
  return html;
}
// Today page: what's coming up, and how many still need to go in my diary
function datesCard() {
  const dl = S.data.lists.find((x) => x.type === 'diary');
  if (!dl) return '';
  const t = today(), es = dateEntries(t, ymd(addDays(new Date(), 45))).filter((e) => (e.it.assignees || []).includes(S.me) || e.it.created_by === S.me).slice(0, 5);
  const todo = S.data.lists.filter((x) => x.type === 'diary').reduce((n, x) => n + datesToAdd(x).length, 0);
  return `<section class="dash-card"><div class="dash-k tap" style="--c:${TYPES.diary.colour}" data-a="go" data-h="#/list/${dl.id}">Dates coming up ›</div>
    ${es.length ? es.map(({ it, day }) => `<button class="dash-task" data-a="openDate" data-id="${it.id}"><span class="dash-time">${day === t ? 'Today' : fmtDue(day)}</span><span class="dash-tt">${(DCAT[it.data?.cat] || DCAT.other).e} ${esc(it.text)}</span></button>`).join('') : '<div class="dash-sub">Nothing in the next few weeks</div>'}
    ${todo ? `<button class="link-btn dash-link" data-a="go" data-h="#/list/${dl.id}">${todo} to put in your diary ›</button>` : ''}</section>`;
}

/* Bringing dates in from Outlook (or any calendar): .ics files, picked or dragged onto the page */
const londonParts = (d) => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value])); return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` }; };
function icsWhen(prop) {
  // "DTSTART;VALUE=DATE:20270108", "DTSTART;TZID=GMT Standard Time:20270108T180000", "DTSTART:20270108T180000Z"
  if (!prop) return null;
  const v = prop.value.trim(), m = /(\d{4})-?(\d{2})-?(\d{2})(?:T(\d{2}):?(\d{2}):?(\d{2})?(Z)?)?\s*$/.exec(v);
  if (!m) return null;
  const date = `${m[1]}-${m[2]}-${m[3]}`;
  if (!m[4] || /VALUE=DATE(?!-)/i.test(prop.params)) return { date, time: null };
  if (m[7]) return londonParts(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5])));
  return { date, time: `${m[4]}:${m[5]}` }; // a named time zone (Outlook uses UK time here) or local time
}
function parseIcs(text) {
  const lines = String(text).replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n');
  const unesc = (v) => v.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
  const out = []; let ev = null;
  for (const ln of lines) {
    if (/^BEGIN:VEVENT/i.test(ln)) { ev = {}; continue; }
    if (/^END:VEVENT/i.test(ln)) { if (ev) out.push(ev); ev = null; continue; }
    if (!ev) continue;
    const m = /^([A-Z0-9-]+)((?:;(?:"[^"]*"|[^:;"])*)*):(.*)$/i.exec(ln.replace(/^\uFEFF/, ''));
    if (m && !ev[m[1].toUpperCase()]) ev[m[1].toUpperCase()] = { params: m[2] || '', value: m[3] };
  }
  return out.map((e) => {
    const st = icsWhen(e.DTSTART), en = icsWhen(e.DTEND);
    if (!st) return null;
    let endDate = '', endTime = '';
    if (en) {
      if (!st.time && en.date > st.date) { const last = ymd(addDays(parseYmd(en.date), -1)); if (last > st.date) endDate = last; } // all-day ends are "the day after"
      if (st.time && en.time) { endTime = en.time; if (en.date > st.date) endDate = en.date; }
    }
    // Outlook adds Teams joining details and long lines of underscores — keep just the note itself
    let notes = unesc(e.DESCRIPTION?.value || '').split(/_{10,}|Microsoft Teams (?:meeting|Need help)|Join on your computer/i)[0].replace(/\n{3,}/g, '\n\n').trim();
    if (notes.length > 500) notes = notes.slice(0, 500).replace(/\s+\S*$/, '') + '…';
    return { text: unesc(e.SUMMARY?.value || 'Untitled').trim(), date: st.date, time: st.time || '', endTime, endDate,
      where: unesc(e.LOCATION?.value || '').replace(/^Microsoft Teams Meeting$/i, 'Teams').trim(), notes, yearly: /FREQ=YEARLY/i.test(e.RRULE?.value || '') };
  }).filter(Boolean);
}
// Outlook items (.msg — what classic Outlook makes when you drag an appointment out). The reader is only
// downloaded the first time one is used (vendor/msgreader.min.js, Apache 2.0).
async function loadMsgReader() {
  if (window.MsgReader) return;
  await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'vendor/msgreader.min.js'; sc.onload = res; sc.onerror = () => rej(new Error('Couldn’t load the Outlook reader — check your connection')); document.head.appendChild(sc); });
}
function msgEvents(buf) {
  const d = new window.MsgReader(buf).getFileData();
  if (!d.apptStartWhole) return [];
  const a = londonParts(new Date(d.apptStartWhole)), b = londonParts(new Date(d.apptEndWhole || d.apptStartWhole));
  const allDay = a.time === '00:00' && b.time === '00:00' && b.date > a.date; // all-day events run midnight to midnight
  let endDate = '', endTime = '';
  if (allDay) { const last = ymd(addDays(parseYmd(b.date), -1)); if (last > a.date) endDate = last; }
  else { endTime = b.time; if (b.date > a.date) endDate = b.date; }
  let notes = String(d.body || '').split(/_{10,}|Microsoft Teams (?:meeting|Need help)|Join on your computer/i)[0].replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
  if (notes.length > 500) notes = notes.slice(0, 500).replace(/\s+\S*$/, '') + '…';
  return [{ text: String(d.subject || 'Untitled').trim(), date: a.date, time: allDay ? '' : a.time, endTime, endDate,
    where: String(d.apptLocation || '').replace(/^Microsoft Teams Meeting$/i, 'Teams').trim(), notes, yearly: false }];
}
async function dateImport(l, files) {
  const evs = [];
  for (const f of files) {
    const isMsg = /\.msg$/i.test(f.name) || /ms-outlook/i.test(f.type);
    if (!isMsg && !/\.ics$/i.test(f.name) && !/calendar/i.test(f.type)) { toast(`${f.name} isn’t a calendar file — use an Outlook appointment (.msg) or a calendar file (.ics)`); continue; }
    if (!f.size) { toast('That came through empty — drag the event from Outlook onto your desktop first, then drop that file here'); return; }
    if (isMsg) {
      try { await loadMsgReader(); const got = msgEvents(await f.arrayBuffer()); if (!got.length) console.warn('No appointment in', f.name); evs.push(...got); }
      catch (e) { console.warn('msg', e); toast(/reader/i.test(e.message) ? e.message : 'Couldn’t read that Outlook item'); return; }
      continue;
    }
    let txt = await f.text();
    if (txt.includes('\u0000')) txt = new TextDecoder('utf-16le').decode(await f.arrayBuffer()); // Outlook sometimes saves as UTF-16
    const got = parseIcs(txt);
    if (!got.length) console.warn('No events read from', f.name, txt.slice(0, 600));
    evs.push(...got);
  }
  if (!evs.length) { if (files.length) toast('Couldn’t read a date from that file — send it to Claude to take a look'); return; }
  if (evs.length === 1) { const e = evs[0]; openSheet({ kind: 'date', listId: l.id, draft: { ...blankDate(e.date), ...e, cat: 'other' } }); return; }
  openSheet({ kind: 'dateImport', listId: l.id, evs: evs.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), pick: evs.map(() => true) });
}
function dateImportSheet(s) {
  const n = s.pick.filter(Boolean).length;
  let html = head(`${s.evs.length} dates found`, undefined, `<button class="txt r" data-a="dateImportAdd" ${n ? '' : 'disabled style="opacity:.4"'}>Add ${n}</button>`);
  html += '<p class="hint" style="margin-top:0">They’ll go in everyone’s diary — tap one afterwards to change who it’s for or the category.</p>';
  html += `<div class="group">${s.evs.map((e, i) => `<button class="row d-how" data-a="dateImportTick" data-i="${i}"><span class="d-how-e">${s.pick[i] ? '☑️' : '⬜'}</span><div class="row-main"><div class="row-title">${esc(e.text)}</div><div class="row-meta"><span>${e.yearly ? parseYmd(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' · every year' : fmtDay(parseYmd(e.date))}${e.time ? ', ' + e.time + (e.endTime ? '–' + e.endTime : '') : ''}${e.endDate ? ' – ' + fmtDay(parseYmd(e.endDate)) : ''}</span>${e.where ? `<span>· ${esc(e.where)}</span>` : ''}</div></div></button>`).join('')}</div>`;
  return html;
}
// Drag a calendar file anywhere onto a Family dates list
document.addEventListener('dragover', (ev) => {
  const l = S.data && (location.hash.match(/^#\/list\/(.+)$/) || [])[1] && getList(location.hash.split('/')[2]);
  if (l?.type !== 'diary' || !ev.dataTransfer?.types?.includes('Files')) return;
  ev.preventDefault(); document.body.classList.add('d-dropping');
});
document.addEventListener('dragleave', (ev) => { if (!ev.relatedTarget) document.body.classList.remove('d-dropping'); });
document.addEventListener('drop', (ev) => {
  document.body.classList.remove('d-dropping');
  const l = S.data && getList((location.hash.split('/')[2]) || '');
  if (l?.type !== 'diary' || !ev.dataTransfer?.files?.length) return;
  ev.preventDefault(); dateImport(l, [...ev.dataTransfer.files]);
});

/* Pick events straight from the Outlook calendar (read-only; the "outlook" function) */
async function outlookCalLoad(s) {
  s.busy = true; s.err = ''; s.reconnect = false; s.notConnected = false;
  if (topSheet() === s) renderSheets(true);
  try {
    const r = await store.outlook('events', { days: s.days });
    if (r.needsReconnect) s.reconnect = true;
    else { s.events = (r.events || []).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)); s.pick = {}; }
  } catch (e) { if (/isn’t connected|not connected/i.test(e.message)) s.notConnected = true; else s.err = e.message; }
  s.busy = false;
  if (topSheet() === s) renderSheets(true);
}
function outlookCalSheet(s) {
  const l = getList(s.listId);
  const added = new Set(itemsOf(l.id).map((i) => i.data?.src?.outlook).filter(Boolean));
  const q = lc(s.q || '');
  const evs = (s.events || []).filter((e) => (!s.hideRepeats || !e.recurring) && (!q || lc(e.subject + ' ' + e.where).includes(q)));
  const n = Object.values(s.pick || {}).filter(Boolean).length;
  let html = head('From Outlook', undefined, `<button class="txt r" data-a="outlookCalAdd" ${n ? '' : 'disabled style="opacity:.4"'}>Add${n ? ' ' + n : ''}</button>`);
  if (s.notConnected) return html + `<p class="hint" style="margin-top:0">Connect your work Outlook and you can pick events from its calendar here. The app only reads it — nothing in Outlook changes.</p><button class="btn tinted" style="--c:${listColour(l)}" data-a="outlookConnect">Connect work Outlook</button><button class="link-btn" data-a="dateImportPick" data-id="${l.id}">Or use an Outlook appointment or calendar file</button>`;
  if (s.reconnect) return html + `<p class="hint" style="margin-top:0">To show your calendar here, Outlook needs to be reconnected once so the app can ask Microsoft for permission to <b>read</b> your calendar (it never changes anything). Your emails-to-tasks keep working either way.</p><button class="btn tinted" style="--c:${listColour(l)}" data-a="outlookConnect">Reconnect Outlook</button><button class="link-btn" data-a="dateImportPick" data-id="${l.id}">Or use an Outlook appointment or calendar file</button>`;
  html += `<div class="seg" style="margin-top:4px">${[[14, 'Next 2 weeks'], [60, '2 months'], [180, '6 months']].map(([d, t]) => `<button class="${s.days === d ? 'on' : ''}" data-a="outlookCalDays" data-v="${d}">${t}</button>`).join('')}</div>
    <input class="big-input" style="margin-top:10px" placeholder="Search your calendar…" value="${esc(s.q || '')}" data-input="outlookCalQ" autocomplete="off">
    <div class="chips wrap" style="margin-top:10px"><button class="chip" data-a="outlookCalRepeats">${s.hideRepeats ? '☑️' : '⬜'} Hide repeating meetings</button></div>`;
  if (s.busy) html += '<p class="hint">Reading your calendar…</p>';
  else if (s.err) html += `<p class="hint" style="color:var(--red)">${esc(s.err)}</p>`;
  else if (!evs.length) html += '<p class="hint">Nothing in your calendar for then.</p>';
  else {
    let month = '';
    html += evs.map((e) => {
      const m = monthName(e.date.slice(0, 7)) + ' ' + e.date.slice(0, 4), done = added.has(e.id);
      const label = m !== month ? `${month ? '</div>' : ''}<div class="section-label"><span>${m}</span></div><div class="group">` : '';
      month = m;
      return label + `<button class="row d-how" ${done ? 'disabled style="opacity:.55"' : `data-a="outlookCalTick" data-v="${esc(e.id)}"`}><span class="d-how-e">${done ? '✅' : s.pick[e.id] ? '☑️' : '⬜'}</span><div class="row-main"><div class="row-title">${esc(e.subject)}</div><div class="row-meta"><span>${fmtDay(parseYmd(e.date))}${e.time ? ', ' + e.time + (e.endTime && !e.endDate ? '–' + e.endTime : '') : ''}${e.endDate ? ' – ' + fmtDay(parseYmd(e.endDate)) + (e.endTime ? ' ' + e.endTime : '') : ''}</span>${e.where ? `<span>· ${esc(e.where)}</span>` : ''}${done ? '<span>· added</span>' : e.recurring ? '<span>· repeats</span>' : ''}</div></div></button>`;
    }).join('') + '</div>';
    html += '<p class="hint">They go in everyone’s diary as Work — tap one afterwards to change who it’s for or the category.</p>';
  }
  html += `<button class="link-btn" data-a="dateImportPick" data-id="${l.id}">Or use an Outlook appointment or calendar file</button>`;
  return html;
}

/* Date sheet: add or edit a date */
function blankDate(day) { return { text: '', cat: 'other', date: day || '', time: '', endTime: '', endDate: '', where: '', yearly: false, assignees: membersSorted().map((m) => m.id), notes: '' }; }
function dateDraftFrom(it) { const d = it.data || {}; return { text: it.text, cat: d.cat || 'other', date: it.due || '', time: d.time || '', endTime: d.endTime || '', endDate: d.endDate || '', where: d.where || '', yearly: !!d.yearly, assignees: [...(it.assignees || [])], notes: it.notes || '' }; }
function dateSheet(s) {
  const l = getList(s.listId), d = s.draft, it = s.id ? getItem(s.id) : null;
  const ok = d.text.trim() && d.date;
  const canDel = it && (isAdmin(l) || it.created_by === S.me);
  let html = head(it ? 'Date' : 'New date', it ? `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>` : undefined,
    `<button class="txt r" data-a="saveDate" ${ok ? '' : 'disabled style="opacity:.4"'}>${it ? 'Save' : 'Add'}</button>`);
  html += `<input class="big-input" id="d-title" value="${esc(d.text)}" placeholder="What’s on? e.g. Parents’ evening" data-input="dateField" data-f="text" autocomplete="off">
    <div class="chips wrap" style="margin-top:10px">${Object.entries(DCAT).map(([k, v]) => `<button class="chip ${d.cat === k ? 'on' : ''}" data-a="dateCat" data-v="${k}">${v.e} ${v.n}</button>`).join('')}</div>
    <div class="group" style="margin-top:10px">
      <div class="field"><label>Date</label><input type="date" value="${d.date}" data-change="dateF" data-f="date"></div>
      <div class="field"><label>Starts</label><input type="time" value="${d.time}" data-change="dateF" data-f="time">${d.time ? '' : '<span class="muted" style="margin-left:6px">All day</span>'}</div>
      ${d.time ? `<div class="field"><label>Ends</label><input type="time" value="${d.endTime}" data-change="dateF" data-f="endTime"></div>` : ''}
      ${d.yearly ? '' : `<div class="field"><label>Last day (for trips)</label><input type="date" value="${d.endDate}" min="${d.date}" data-change="dateF" data-f="endDate"></div>`}
      <div class="field tap" data-a="dateYearly"><label>Every year</label><span style="flex:1"></span><span class="switch ${d.yearly ? 'on' : ''}"></span></div>
      <div class="field"><label>Where</label><input value="${esc(d.where)}" placeholder="Optional" data-input="dateField" data-f="where"></div>
    </div>`;
  const people = membersSorted(), all = people.every((m) => d.assignees.includes(m.id));
  html += `<div class="section-label"><span>Whose diary does it go in?</span><button data-a="dateAll">${all ? 'Clear' : 'All family'}</button></div>
    <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${d.assignees.includes(m.id) ? 'on' : ''}" data-a="dateWho" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
    <p class="hint" style="margin-top:6px">${it ? 'Changing the day or time lets everyone know so they can update their diary.' : 'Everyone ticked gets a notification to put it in their diary.'}</p>
    <div class="group" style="margin-top:12px"><textarea class="textarea" placeholder="Notes" data-input="dateField" data-f="notes">${esc(d.notes)}</textarea></div>`;
  if (it && (it.assignees || []).length) {
    html += `<div class="section-label"><span>In their diaries</span></div><div class="group">${it.assignees.map((m) => {
      const h = diaryHow(l, m), done = dateAdded(it, l, m);
      return `<div class="field"><label style="display:flex;align-items:center;gap:8px">${avatar(m, 26)}${esc(memberName(m))}</label><span class="muted">${h ? DIARY_HOW[h].e + ' ' : ''}${done ? '✓ In' : 'Not yet'}</span></div>`;
    }).join('')}</div>`;
    if (it.assignees.includes(S.me) && diaryHow(l) !== 'feed') html += dateAdded(it, l, S.me)
      ? `<button class="btn secondary" data-a="dateUnmark" data-id="${it.id}" style="margin-top:12px">✓ In my diary — undo</button>`
      : `<button class="btn tinted" data-a="dateAdd" data-id="${it.id}" style="--c:${listColour(l)};margin-top:12px">${diaryHow(l) === 'paper' ? '✍️ I’ve written it in' : diaryHow(l) === 'app' ? '👍 Got it' : '📅 Add to my calendar'}</button>`;
    if (diaryHow(l) !== 'calendar' && diaryHow(l) !== 'google') html += `<button class="link-btn" data-a="dateIcs" data-id="${it.id}">Download a calendar file (.ics)</button>`;
  }
  if (it && canDel) html += `<button class="btn delete-btn" data-a="deleteDate">${icon('trash', 18, 2.2)} Delete this date</button>`;
  if (it) html += `<p class="hint">Added by ${esc(memberName(it.created_by))} · ${timeAgo(it.created_at)}</p>`;
  return html;
}
// iPhone: apps added to the Home Screen can't pass a single date to Calendar, so subscribe once instead
function iphoneCalSheet(s) {
  const l = getList(s.listId), feed = calFeedUrl(), n = s.ids.length;
  let html = head('Add to your iPhone calendar', '<span></span>');
  html += `<p class="hint" style="margin-top:0">On an iPhone this app can’t hand dates to Calendar one at a time. Instead, subscribe once: every family date that’s ticked for you appears in your Calendar by itself, and moves if someone changes it.</p>`;
  if (feed) html += `<div class="group"><a class="row" href="${feed.replace(/^https:/, 'webcal:')}"><span class="d-how-e">📅</span><div class="row-main"><div class="row-title">1. Subscribe on this iPhone</div><div class="row-meta"><span>Opens Calendar — tap Subscribe, then Add</span></div></div></a>
      <button class="row d-how" data-a="iphoneCalDone"><span class="d-how-e">✅</span><div class="row-main"><div class="row-title">2. Done — I’ve subscribed</div><div class="row-meta"><span>Your dates count as in your diary from now on</span></div></div></button></div>
    <p class="hint">New dates can take a little while to show — iPhone checks subscribed calendars every so often. Keep the link to yourself.</p>`;
  else html += `<p class="hint">${DEMO ? 'Works once the app is connected to Supabase.' : 'Getting your calendar link…'}</p>`;
  html += `<button class="link-btn" data-a="iphoneCalMark">Just tick ${n === 1 ? 'it' : 'them'} as in my diary</button>`;
  return html;
}
function diaryHowSheet(s) {
  const l = getList(s.listId), cur = diaryHow(l);
  let html = head('My diary', '<span></span>') + '<p class="hint" style="margin-top:0">How do you keep your diary? Everyone picks their own — it decides what the button on each date does.</p>';
  html += `<div class="group">${Object.entries(DIARY_HOW).map(([k, v]) => `<button class="row d-how ${cur === k ? 'on' : ''}" data-a="diaryHowSet" data-v="${k}"><span class="d-how-e">${v.e}</span><div class="row-main"><div class="row-title">${v.n}</div><div class="row-meta"><span>${v.d}</span></div></div>${cur === k ? icon('check', 20, 2.6) : ''}</button>`).join('')}</div>`;
  const feed = calFeedUrl();
  if (cur === 'feed' || cur === 'calendar' || cur === 'google') {
    html += '<div class="section-label"><span>Subscribe — dates appear on their own</span></div>';
    if (!feed) html += `<p class="hint" style="margin-top:0">${DEMO ? 'Works once the app is connected to Supabase.' : 'One setup step first: run dates.sql and add the “dates” function in Supabase.'}</p>`;
    else html += `<div class="group">
        <a class="row" href="${feed.replace(/^https:/, 'webcal:')}"><span class="d-how-e">📱</span><div class="row-main"><div class="row-title">Subscribe on this iPhone</div><div class="row-meta"><span>Opens Calendar — tap Subscribe</span></div></div></a>
        <button class="row" data-a="diaryCopyFeed"><span class="d-how-e">📧</span><div class="row-main"><div class="row-title">Copy the link for Outlook or Google</div><div class="row-meta"><span>Outlook: Add calendar → Subscribe from web. Google: Other calendars → From URL</span></div></div></button></div>
      <p class="hint">Only dates ticked for you. Updates every few hours. Some work accounts block subscribed calendars — if yours does, use the Add button on each date. Keep the link to yourself.</p>`;
  }
  return html;
}

/* Watch sheet: add or edit a film, series, sport fixture or event */
function blankWatch(l, kind = 'film') { return { text: '', kind, by: '', explicit: false, episodes: null, pages: null, genre: '', src: null, date: '', time: '', rating: '', where: [], assignees: [S.me], notes: '', poster: null, year: '', tmdb: null, overview: '', link: null, comp: '', highlights: [] }; }
function watchDraftFrom(it) { const d = it.data || {}; return { text: it.text, kind: d.kind || 'film', by: d.by || '', explicit: !!d.explicit, episodes: d.episodes || null, pages: d.pages || null, genre: d.genre || '', src: d.src || null, date: it.due || '', time: d.time || '', rating: d.rating || '', where: [...(d.where || [])], assignees: [...(it.assignees || [])], notes: it.notes || '', poster: d.poster || null, year: d.year || '', tmdb: d.tmdb || null, overview: d.overview || '', link: d.link || null, comp: d.comp || '', highlights: [...(d.highlights || [])], emoji: d.emoji || '', remind: d.remind?.[S.me] ?? undefined }; }
function watchSheet(s) {
  const l = getList(s.listId), d = s.draft;
  if (isRead(d.kind)) return readSheet(s);
  const it = s.id ? getItem(s.id) : null;
  const canDel = it && (isAdmin(l) || it.created_by === S.me);
  const sport = ['sport', 'event'].includes(d.kind);
  let html = head(it ? (sport ? 'Event' : KIND[d.kind].n) : 'Add to watchlist', it ? `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>` : undefined,
    `<button class="txt r" data-a="saveWatch" ${d.text.trim() ? '' : 'disabled style="opacity:.4"'}>${it ? 'Save' : 'Add'}</button>`);
  if (!it && !sport) {
    html += `<div class="w-search"><input id="ws-q" class="big-input" placeholder="Search films & series…" value="${esc(s.q || '')}" data-input="watchQ" data-enter="watchSearch" enterkeyhint="search" autocomplete="off"><button class="btn tinted" style="--c:${listColour(l)}" data-a="watchSearch">${s.busy === 'search' ? '…' : 'Search'}</button></div>`;
    if (s.err) html += `<p class="hint" style="color:var(--red)">${esc(s.err)}</p>`;
    if (s.results?.length) html += `<div class="group w-results">${s.results.map((r) => `<button class="row w-res" data-a="watchPick" data-tid="${r.id}" data-type="${r.type}">${r.poster ? `<img class="w-poster" src="${esc(r.poster)}" alt="" loading="lazy">` : `<span class="w-poster ph" style="--c:${listColour(l)}">${r.type === 'tv' ? '📺' : '🎬'}</span>`}<div class="row-main"><div class="row-title">${esc(r.title)}${r.year ? ` <span class="muted">(${esc(r.year)})</span>` : ''}</div><div class="row-meta"><span>${r.type === 'tv' ? 'Series' : 'Film'}</span></div><div class="w-ov">${esc(r.overview)}</div></div></button>`).join('')}</div>`;
    else if (s.results && !s.busy) html += '<p class="hint">Nothing found — type the details in yourself below.</p>';
    if (s.busy === 'details') html += '<p class="hint">Getting the age rating and where to watch…</p>';
  }
  if (d.poster || d.overview) html += `<div class="w-hero">${d.poster ? `<img src="${esc(d.poster)}" alt="">` : ''}<div>${d.overview ? `<p>${esc(d.overview)}</p>` : ''}${d.link ? `<a class="link-btn" href="${esc(d.link)}" target="_blank" rel="noopener" style="padding:0">More on where to watch ›</a>` : ''}</div></div>`;
  html += `<div class="seg" style="margin-top:12px">${Object.entries(KIND).filter(([k]) => !isRead(k)).map(([k, v]) => `<button class="${d.kind === k ? 'on' : ''}" data-a="watchKind" data-v="${k}">${v.e} ${v.n}</button>`).join('')}</div>
    <input class="big-input" id="w-title" value="${esc(d.text)}" placeholder="${sport ? 'e.g. Hull City v Leeds' : 'Title'}" data-input="watchField" data-f="text" autocomplete="off" style="margin-top:10px">
    <div class="group" style="margin-top:10px">
      <div class="field"><label>${sport ? 'Date' : 'Date (optional)'}</label><input type="date" value="${d.date}" data-change="watchDate"></div>
      <div class="field"><label>Time</label><input type="time" value="${d.time}" data-change="watchTime"></div>
      ${sport ? `<div class="field"><label>Competition</label><input value="${esc(d.comp)}" placeholder="e.g. Championship" data-input="watchField" data-f="comp"></div>` : ''}
    </div>`;
  if (d.date && !missing('countdowns')) {
    const cd = it?.data?.cd && (S.data.countdowns || []).find((c) => c.id === it.data.cd);
    html += cd ? `<div class="group" style="margin-top:10px"><div class="field tap" data-a="editCd" data-id="${cd.id}"><label>⏱ Countdown</label><span class="muted">${esc(cdShort(cd))} ›</span></div></div>`
      : `<div class="group" style="margin-top:10px"><div class="field tap" data-a="watchCountdown"><label style="color:var(--accent)">${icon('cal', 16, 2.2)} Make a countdown</label><span class="muted">›</span></div></div>`;
  }
  if (!sport) html += `<div class="section-label"><span>UK age rating</span>${d.rating ? '' : '<span class="muted">not set</span>'}</div><div class="certs">${RATINGS.map((r) => `<button class="cert-btn ${d.rating === r ? 'on' : ''}" data-a="watchRating" data-v="${r}">${ratingBadge(r, 'lg')}</button>`).join('')}</div>`;
  html += `<div class="section-label"><span>${sport ? 'UK channel' : 'Where to watch in the UK'}</span>${sport && it ? `<button data-a="watchRecheck">${s.busy === 'channel' ? 'Checking…' : 'Check again'}</button>` : ''}</div>
    <div class="w-svcs edit">${d.where.map((w, i) => `<button class="svc-x" data-a="watchSvcDel" data-i="${i}">${svcBadge(l, w, true)}${w.how && !['stream', 'tv'].includes(w.how) ? `<small>${w.how}</small>` : ''}<span class="x">×</span></button>`).join('') || `<span class="muted" style="padding:6px 2px">${sport ? 'Not announced yet' : 'None added'}</span>`}</div>
    ${d.highlights?.length ? `<p class="hint" style="margin-top:6px">Highlights: ${d.highlights.map(esc).join(', ')}</p>` : ''}
    ${s.pick ? `<div class="svc-pick">${TV_FAMILIES.flatMap((f) => (f.also && sport ? f.also : [f.n])).filter((n, i, a) => a.indexOf(n) === i).map((n) => `<button class="chip" data-a="watchSvcAdd" data-v="${esc(n)}">${esc(n)}</button>`).join('')}
      <div class="w-search" style="margin-top:8px"><input id="ws-svc" placeholder="Something else…" data-enter="watchSvcType" autocomplete="off"><button class="btn secondary" data-a="watchSvcType">Add</button></div></div>`
      : `<button class="link-btn" data-a="watchSvcPick">+ Add ${sport ? 'a channel' : 'a service'}</button>`}`;
  const people = membersSorted();
  const all = watchEveryone(l, d.assignees);
  html += `<div class="section-label"><span>Watch with</span>${people.length > 1 ? `<button data-a="watchAll">${all ? 'Clear' : 'All family'}</button>` : ''}</div>
    <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${d.assignees.includes(m.id) ? 'on' : ''}" data-a="watchWith" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
    ${(() => { const on = d.remind === undefined ? myLead(l) > 0 && d.assignees.includes(S.me) : d.remind > 0;
      return `<div class="group" style="margin-top:12px"><div class="field tap ${d.date && d.time ? '' : 'disabled'}" data-a="${d.date && d.time ? 'watchRemindToggle' : ''}"><label>🔔 Remind me</label><span style="flex:1"></span><span class="switch ${on && d.date && d.time ? 'on' : ''}"></span></div></div>
      <p class="hint" style="margin-top:6px">${d.date && d.time ? (on ? 'You’ll get a notification 30 minutes before, and another when it starts.' : 'Switch on for a notification 30 minutes before, and another when it starts.') : 'Add a date and time to get a reminder.'}</p>`; })()}
    <div class="group" style="margin-top:12px"><textarea class="textarea" placeholder="Notes" data-input="watchField" data-f="notes">${esc(d.notes)}</textarea></div>`;
  if (it && canDel) html += `<button class="btn delete-btn" data-a="deleteWatch">${icon('trash', 18, 2.2)} Remove from the watchlist</button>`;
  if (it) html += `<p class="hint">Added by ${esc(memberName(it.created_by))} · ${timeAgo(it.created_at)}${it.done ? ` · watched${it.done_by ? ' (' + esc(memberName(it.done_by)) + ')' : ''}` : ''}</p>`;
  return html;
}

/* Reads & listens sheet: books, audiobooks, podcasts — each with its own search */
function readSheet(s) {
  const l = getList(s.listId), d = s.draft;
  const it = s.id ? getItem(s.id) : null;
  const canDel = it && (isAdmin(l) || it.created_by === S.me);
  const k = KIND[d.kind];
  let html = head(it ? k.n : 'Add a read or listen', it ? `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>` : undefined,
    `<button class="txt r" data-a="saveWatch" ${d.text.trim() ? '' : 'disabled style="opacity:.4"'}>${it ? 'Save' : 'Add'}</button>`);
  html += `<div class="seg" style="margin-top:4px">${READS.map((r) => `<button class="${d.kind === r ? 'on' : ''}" data-a="readKind" data-v="${r}">${KIND[r].n}s</button>`).join('')}</div>`;
  if (!it) {
    html += `<div class="w-search" style="margin-top:10px"><input id="ws-q" class="big-input" placeholder="${READ_PH[d.kind]}" value="${esc(s.q || '')}" data-input="watchQ" data-enter="readSearch" enterkeyhint="search" autocomplete="off"><button class="btn tinted" style="--c:${listColour(l)}" data-a="readSearch">${s.busy === 'search' ? '…' : 'Search'}</button></div>`;
    if (s.err) html += `<p class="hint" style="color:var(--red)">${esc(s.err)}</p>`;
    if (s.results?.length) html += `<div class="group w-results">${s.results.map((r, i) => `<button class="row w-res" data-a="readPick" data-i="${i}">${r.poster ? `<img class="w-poster ${r.type === 'book' ? '' : 'sq'}" src="${esc(r.poster)}" alt="" loading="lazy">` : `<span class="w-poster ph ${r.type === 'book' ? '' : 'sq'}" style="--c:${listColour(l)}">${KIND[r.type].e}</span>`}<div class="row-main"><div class="row-title">${esc(r.title)}${r.year && r.type !== 'podcast' ? ` <span class="muted">(${esc(r.year)})</span>` : ''}</div><div class="row-meta"><span>${esc(r.by || '')}</span>${r.genre ? `<span>· ${esc(r.genre)}</span>` : ''}${r.episodes ? `<span>· ${r.episodes} episodes</span>` : ''}${r.pages ? `<span>· ${r.pages} pages</span>` : ''}${r.explicit ? '<span class="pill">Explicit</span>' : ''}</div>${r.overview ? `<div class="w-ov">${esc(r.overview)}</div>` : ''}</div></button>`).join('')}</div>`;
    else if (s.results && !s.busy) html += '<p class="hint">Nothing found — type the details in yourself below.</p>';
  }
  if (d.poster || d.overview) html += `<div class="w-hero">${d.poster ? `<img class="${d.kind === 'book' ? '' : 'sq'}" src="${esc(d.poster)}" alt="">` : ''}<div>${d.overview ? `<p>${esc(d.overview)}</p>` : ''}${d.link ? `<a class="link-btn" href="${esc(d.link)}" target="_blank" rel="noopener" style="padding:0">${d.kind === 'book' ? 'More on Open Library' : d.kind === 'audio' ? 'Open in Apple Books' : 'Open in Apple Podcasts'} ›</a>` : ''}</div></div>`;
  html += `<input class="big-input" id="w-title" value="${esc(d.text)}" placeholder="Title" data-input="watchField" data-f="text" autocomplete="off" style="margin-top:10px">
    <div class="group" style="margin-top:10px">
      <div class="field"><label>${d.kind === 'podcast' ? 'From' : 'By'}</label><input value="${esc(d.by)}" placeholder="${d.kind === 'podcast' ? 'e.g. Goalhanger' : 'Author'}" data-input="watchField" data-f="by"></div>
      <div class="field"><label>Date (optional)</label><input type="date" value="${d.date}" data-change="watchDate"></div>
    </div>
    <p class="hint" style="margin-top:6px">A date is handy for a book club, a release or a library return.</p>`;
  html += `<div class="section-label"><span>${d.kind === 'book' ? 'Where to get it' : 'Where to listen'}</span></div>
    <div class="w-svcs edit">${d.where.map((w, i) => `<button class="svc-x" data-a="watchSvcDel" data-i="${i}">${svcBadge(l, w, true)}<span class="x">×</span></button>`).join('') || '<span class="muted" style="padding:6px 2px">None added</span>'}</div>
    <div class="svc-pick" style="margin-top:8px">${READ_SVCS[d.kind].filter((n) => !d.where.some((w) => lc(w.name) === lc(n))).map((n) => `<button class="chip" data-a="watchSvcAdd" data-v="${esc(n)}">+ ${esc(n)}</button>`).join('')}</div>`;
  const people = membersSorted();
  const all = watchEveryone(l, d.assignees);
  html += `<div class="section-label"><span>Who’s it for</span>${people.length > 1 ? `<button data-a="watchAll">${all ? 'Clear' : 'All family'}</button>` : ''}</div>
    <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${d.assignees.includes(m.id) ? 'on' : ''}" data-a="watchWith" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
    <div class="group" style="margin-top:12px"><textarea class="textarea" placeholder="Notes" data-input="watchField" data-f="notes">${esc(d.notes)}</textarea></div>`;
  if (it && canDel) html += `<button class="btn delete-btn" data-a="deleteWatch">${icon('trash', 18, 2.2)} Remove from the list</button>`;
  if (it) html += `<p class="hint">Added by ${esc(memberName(it.created_by))} · ${timeAgo(it.created_at)}${it.done ? ` · finished${it.done_by ? ' (' + esc(memberName(it.done_by)) + ')' : ''}` : ''}</p>`;
  return html;
}

/* Fixtures sheet: find upcoming sport with UK channels */
function fixturesSheet(s) {
  const l = getList(s.listId);
  const existing = new Set(itemsOf(l.id).map((i) => `${i.due}|${lc(i.text)}`));
  let html = head('Add fixtures', undefined, s.events?.length ? `<button class="txt r" data-a="fixAdd" ${s.events.some((e, i) => s.sel[i]) ? '' : 'disabled style="opacity:.4"'}>Add ${s.events.filter((e, i) => s.sel[i]).length || ''}</button>` : '<span></span>');
  html += `<div class="past-chips" style="margin-top:6px">${FIX_PRESETS.map((p) => `<button class="chip ${s.preset === p.n ? 'on' : ''}" data-a="fixPreset" data-v="${esc(p.n)}">${p.e} ${esc(p.n)}</button>`).join('')}</div>
    <div class="w-search" style="margin-top:10px"><input id="fx-q" class="big-input" placeholder="Or anything — “Wimbledon finals”, “Nottingham Forest”" value="${esc(s.custom || '')}" data-input="fixQ" data-enter="fixFind" autocomplete="off"></div>
    <div class="seg" style="margin-top:10px">${[[1, '1 month'], [3, '3 months'], [6, '6 months'], [12, '12 months']].map(([m, n]) => `<button class="${s.months === m ? 'on' : ''}" data-a="fixMonths" data-v="${m}">${n}</button>`).join('')}</div>
    <button class="btn" style="margin-top:12px" data-a="fixFind" ${s.busy || !(s.preset || (s.custom || '').trim()) ? 'disabled' : ''}>${s.busy ? 'Searching the web for fixtures and UK channels…' : 'Find fixtures'}</button>`;
  if (s.busy) html += '<p class="hint">This can take up to a minute — it checks the latest listings.</p>';
  if (s.err) html += `<p class="hint" style="color:var(--red)">${esc(s.err)}</p>`;
  if (s.events) {
    if (!s.events.length) html += '<p class="hint">Couldn’t find any upcoming events for that. Try wording it differently.</p>';
    else {
      const allOn = s.events.every((e, i) => s.sel[i] || existing.has(`${e.date}|${lc(e.title)}`));
      html += `<div class="section-label"><span>${s.events.length} found</span><button data-a="fixAll">${allOn ? 'None' : 'All'}</button></div><div class="group">`;
      for (const [i, e] of s.events.entries()) {
        const dup = existing.has(`${e.date}|${lc(e.title)}`);
        const fc = teamCrest({ text: e.title, data: { kind: 'sport', comp: `${e.note || ''} ${FIX_PRESETS.find((x) => x.n === s.preset)?.n || s.custom || ''}` } });
        html += `<button class="row fx-row ${dup ? 'dup' : ''}" data-a="fixSel" data-i="${i}" ${dup ? 'disabled' : ''}><span class="check ${s.sel[i] ? 'on' : ''}" style="--c:${listColour(l)}"></span>${fc ? `<img class="fx-crest" src="${fc}" alt="">` : ''}
          <div class="row-main"><div class="row-title">${esc(e.title)}</div>
          <div class="row-meta"><span class="pill">${fmtDay(parseYmd(e.date))}${e.time ? ' ' + e.time : ''}</span>${dup ? '<span>Already on the list</span>' : ''}${e.note ? `<span>${esc(e.note)}</span>` : ''}</div>
          <div class="w-svcs">${e.channels.length ? e.channels.map((c) => svcBadge(l, { name: c, how: 'tv' })).join('') : '<span class="pill">UK channel TBC</span>'}</div></div></button>`;
      }
      html += '</div>';
      const people = membersSorted();
      html += `<div class="section-label"><span>Watch with</span>${people.length > 1 ? `<button data-a="fixWithAll">${watchEveryone(l, s.with) ? 'Just me' : 'All family'}</button>` : ''}</div>
        <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${s.with.includes(m.id) ? 'on' : ''}" data-a="fixWith" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
        <p class="hint">Channels come from the latest published listings. Football TV picks are often announced a few weeks ahead — open an event and tap “Check again” nearer the time.</p>`;
    }
  }
  return html;
}

/* Our TV: what we can watch at home */
function ourTvSheet(s) {
  const l = getList(s.listId), have = haveList(l);
  const groups = [...new Set(TV_FAMILIES.map((f) => f.g))];
  return head('Our TV & streaming', '<span></span>') + `<p class="hint" style="margin-top:0">Tick what we can watch at home. Anything on the watchlist that’s on one of these gets a ✓.</p>
    ${groups.map((g) => `<div class="section-label">${g}</div><div class="group">${TV_FAMILIES.filter((f) => f.g === g).map((f) => `<div class="field tap" data-a="ourTvToggle" data-v="${esc(f.n)}"><label>${logoFor({ name: f.n }) ? `<img class="svc-ico" src="${esc(logoFor({ name: f.n }))}" alt="">` : ''}${esc(f.n)}</label><span style="flex:1"></span><span class="switch ${have.includes(f.n) ? 'on' : ''}"></span></div>`).join('')}</div>`).join('')}
    <p class="hint">Changes are shared with everyone on this watchlist.</p>`;
}

/* ---------- Sleep log (private) ---------- */
const dur = (mins) => { mins = Math.max(0, Math.round(mins)); return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`; };
const hm = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const nightOf = (iso) => ymd(new Date(new Date(iso).getTime() - 12 * 3600e3)); // 01:00 Sat counts as Friday night
function sleepEntries(l) { return itemsOf(l.id).filter((i) => i.data?.start).sort((a, b) => b.data.start.localeCompare(a.data.start)); }
function sleepActive(l) { return sleepEntries(l).find((i) => !i.data.end) || null; }
const sleepMins = (i) => (i.data.end ? (new Date(i.data.end) - new Date(i.data.start)) / 60000 : 0);
function sleepNights(l) {
  const m = new Map();
  const byNight = new Map();
  for (const e of sleepEntries(l)) { if (!e.data.end) continue; const k = nightOf(e.data.start); (byNight.get(k) || byNight.set(k, []).get(k)).push([+new Date(e.data.start), +new Date(e.data.end)]); }
  // Overlapping entries (e.g. the same night saved twice) only count once
  for (const [k, iv] of byNight) {
    iv.sort((a, b) => a[0] - b[0]);
    let total = 0, [cs, ce] = iv[0];
    for (const [a, b] of iv.slice(1)) { if (a <= ce) ce = Math.max(ce, b); else { total += ce - cs; [cs, ce] = [a, b]; } }
    m.set(k, (total + ce - cs) / 60000);
  }
  return m; // night date → minutes
}
function sleepAvg(nights, days) {
  const from = ymd(addDays(new Date(), -days));
  const v = [...nights.entries()].filter(([k]) => k >= from).map(([, x]) => x);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
}
function sleepChart(l, nights, days) {
  const W = 340, H = 150, pad = 22, end = addDays(new Date(), -1);
  const keys = Array.from({ length: days }, (_, i) => ymd(addDays(end, i - days + 1)));
  const vals = keys.map((k) => (nights.get(k) || 0) / 60);
  const max = Math.max(10, Math.ceil(Math.max(...vals)));
  const bw = (W - pad) / days, avg = sleepAvg(nights, days) / 60;
  const y = (h) => H - 18 - (h / max) * (H - 30);
  const bars = vals.map((v, i) => v ? `<rect x="${pad + i * bw + bw * 0.15}" y="${y(v)}" width="${bw * 0.7}" height="${H - 18 - y(v)}" rx="${Math.min(4, bw * 0.25)}" class="sl-bar"><title>${fmtDay(parseYmd(keys[i]))} night: ${dur(v * 60)}</title></rect>` : '').join('');
  const step = days <= 14 ? 1 : days <= 31 ? 7 : 14;
  const labels = keys.map((k, i) => (i % step === (days - 1) % step ? `<text x="${pad + i * bw + bw / 2}" y="${H - 4}" text-anchor="middle">${days <= 14 ? DAYS[parseYmd(k).getDay()][0] : parseYmd(k).getDate()}</text>` : '')).join('');
  const grid = [0, 4, 8, max].filter((g, i, a) => a.indexOf(g) === i && g <= max).map((g) => `<line x1="${pad}" x2="${W}" y1="${y(g)}" y2="${y(g)}" class="sl-grid"/><text x="0" y="${y(g) + 4}" class="sl-ax">${g}h</text>`).join('');
  return `<svg class="sl-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hours slept each night">${grid}${bars}${avg ? `<line x1="${pad}" x2="${W}" y1="${y(avg)}" y2="${y(avg)}" class="sl-avg"/>` : ''}${labels}</svg>
    <div class="sl-legend"><span><i class="sl-key"></i>Hours asleep</span>${avg ? `<span><i class="sl-key avg"></i>Average ${dur(avg * 60)}</span>` : ''}</div>`;
}
function sleepHero(l, compact = false) {
  const a = sleepActive(l);
  const nights = sleepNights(l);
  const last = [...nights.entries()].sort((x, y) => y[0].localeCompare(x[0]))[0];
  if (a) return `<div class="sl-hero on ${compact ? 'compact' : ''}"><div><div class="sl-k">Asleep since ${hm(new Date(a.data.start))}</div><div class="sl-big" data-sleeptick="${esc(a.data.start)}">${dur((Date.now() - new Date(a.data.start)) / 60000)}</div></div><button class="btn sl-btn" data-a="sleepStop" data-id="${l.id}">☀️ I’m awake</button></div>`;
  return `<div class="sl-hero ${compact ? 'compact' : ''}"><div><div class="sl-k">${last ? (last[0] === ymd(addDays(new Date(), -1)) ? 'Last night' : `${fmtDay(parseYmd(last[0]))} night`) : 'No sleep logged yet'}</div><div class="sl-big">${last ? dur(last[1]) : '—'}</div></div><button class="btn sl-btn" data-a="sleepStart" data-id="${l.id}">🌙 Going to sleep</button></div>`;
}
// Remove entries that are copies of another (same start and end within 2 minutes) — keeps the first one saved
let sleepTidying = false;
async function sleepTidy(l) {
  if (sleepTidying || l.owner !== S.me) return;
  const es = sleepEntries(l).filter((e) => e.data.end).sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
  const near = (x, y) => Math.abs(new Date(x) - new Date(y)) < 120000;
  const dupes = es.filter((e, i) => es.slice(0, i).some((k) => near(k.data.start, e.data.start) && near(k.data.end, e.data.end)));
  if (!dupes.length) return;
  sleepTidying = true;
  try { for (const d of dupes) await del('items', { id: d.id }); } finally { sleepTidying = false; }
}
function sleepView(l) {
  setTimeout(() => sleepTidy(l), 0);
  const range = +ui('slr-' + l.id, 14);
  const nights = sleepNights(l);
  const entries = sleepEntries(l);
  let html = sleepHero(l);
  html += `<div class="sl-stats"><div><span>7-night average</span><b>${sleepAvg(nights, 7) ? dur(sleepAvg(nights, 7)) : '—'}</b></div><div><span>30-night average</span><b>${sleepAvg(nights, 30) ? dur(sleepAvg(nights, 30)) : '—'}</b></div><div><span>Nights logged</span><b>${nights.size}</b></div></div>`;
  html += `<div class="section-label"><span>Hours asleep</span></div><div class="seg">${[[14, '2 weeks'], [30, 'Month'], [90, '3 months']].map(([d, n]) => `<button class="${range === d ? 'on' : ''}" data-a="setUi" data-k="slr-${l.id}" data-v="${d}">${n}</button>`).join('')}</div>
    <div class="group sl-card">${sleepChart(l, nights, range)}</div>`;
  html += `<div class="section-label"><span>Log</span><button data-a="sleepAdd" data-id="${l.id}">+ Add a night</button></div>`;
  const done = entries.filter((e) => e.data.end);
  html += done.length ? `<div class="group">${done.slice(0, ui('slmore-' + l.id, false) ? 400 : 21).map((e) => { const s = new Date(e.data.start), en = new Date(e.data.end); return `<div class="row" data-a="sleepEdit" data-id="${e.id}"><span class="sl-moon">🌙</span><div class="row-main"><div class="row-title">${fmtDay(parseYmd(nightOf(e.data.start)))} night</div><div class="row-meta"><span>${hm(s)} – ${hm(en)}${ymd(en) !== ymd(s) ? '' : ' (same day)'}</span>${e.notes ? '<span>📝</span>' : ''}</div></div><b class="sl-dur">${dur(sleepMins(e))}</b></div>`; }).join('')}</div>${done.length > 21 && !ui('slmore-' + l.id, false) ? `<button class="link-btn" data-a="toggleUi" data-k="slmore-${l.id}">Show all ${done.length}</button>` : ''}`
    : '<div class="empty"><div class="big">No nights logged yet</div>Tap “Going to sleep” when you turn in and “I’m awake” in the morning. Forgot? Add a night by hand.</div>';
  const st = l.settings || {}, on = st.nudge !== false, bt = st.bedtime || '21:30';
  html += `<div class="section-label">Reminders</div>
    <div class="group">
      <div class="field tap" data-a="sleepNudge" data-id="${l.id}"><label>Bedtime notification</label><span style="flex:1"></span><span class="switch ${on ? 'on' : ''}"></span></div>
      ${on ? `<div class="field"><label>From</label><input type="time" value="${bt}" data-change="sleepBedtime" data-id="${l.id}"></div>` : ''}
    </div>
    <p class="hint">${on ? `At ${bt} your phone gets a notification — tap it to start the timer. Once it’s running, a “tap here when you wake up” notification stays on the lock screen until you tap it (or clear it).` : 'Turn on to get a notification at bedtime, and one to tap when you wake up.'}</p>`;
  html += '<p class="hint">Just a rough guide — only you can see this list.</p>';
  return html;
}
const toLocalInput = (d) => `${ymd(d)}T${hm(d)}`;
function sleepSheet(s) {
  const d = s.draft;
  const ok = d.start && d.end && new Date(d.end) > new Date(d.start);
  const mins = ok ? (new Date(d.end) - new Date(d.start)) / 60000 : 0;
  return head(s.id ? 'Edit night' : 'Add a night', s.id ? `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>` : undefined, `<button class="txt r" data-a="sleepSave" ${ok ? '' : 'disabled style="opacity:.4"'}>Save</button>`) + `
    <div class="group" style="margin-top:6px">
      <div class="field"><label>Went to sleep</label><input type="datetime-local" value="${d.start}" data-input="sleepField" data-f="start"></div>
      <div class="field"><label>Woke up</label><input type="datetime-local" value="${d.end}" data-input="sleepField" data-f="end"></div>
    </div>
    <div class="sl-preview">${ok ? dur(mins) : d.start && d.end ? 'Waking up must be after going to sleep' : ''}</div>
    <div class="group"><textarea class="textarea" placeholder="Notes (optional)" data-input="sleepField" data-f="notes">${esc(d.notes || '')}</textarea></div>
    ${s.id ? `<button class="btn delete-btn" data-a="sleepDel">${icon('trash', 18, 2.2)} Delete this night</button>` : ''}`;
}
setInterval(() => { document.querySelectorAll('[data-sleeptick]').forEach((el) => { el.textContent = dur((Date.now() - new Date(el.dataset.sleeptick)) / 60000); }); }, 20000);

/* ---------- Scan text from a photo or document ---------- */
const SCAN_TYPES = ['shopping', 'todo', 'work', 'christmas', 'packing', 'notice'];
const scanTargets = () => S.data.lists.filter((l) => SCAN_TYPES.includes(l.type)).sort((a, b) => TYPE_ORDER.indexOf(a.type) - TYPE_ORDER.indexOf(b.type));
const scanBtn = (l) => (SCAN_TYPES.includes(l.type) && l.type !== 'notice' ? `<button class="icon-btn scan-btn" data-a="scan" data-id="${l.id}" aria-label="Scan a photo or document">${icon('camera', 20)}</button>` : '');
// Shrink a photo so it uploads quickly (and turn iPhone formats into JPEG)
async function scanPrepImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Couldn’t open that picture — try a JPEG or PNG')); i.src = url; });
    const max = 2000, k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  } finally { URL.revokeObjectURL(url); }
}
const fileToDataUrl = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Couldn’t read that file')); r.readAsDataURL(file); });
// On-device fallback (no Claude): Tesseract, printed text only
let tessLoading = null;
async function scanOnDevice(dataUrl) {
  if (!window.Tesseract) {
    tessLoading = tessLoading || new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; s.onload = res; s.onerror = () => rej(new Error('Couldn’t load the text reader — check your connection')); document.head.appendChild(s); });
    await tessLoading;
  }
  const r = await window.Tesseract.recognize(dataUrl, 'eng');
  const text = (r.data?.text || '').trim();
  return { kind: 'other', title: '', text, items: linesToItems(text), engine: 'device' };
}
function linesToItems(text) {
  return text.split(/\r?\n/).map((x) => x.replace(/^\s*(?:[-*•·▪◦□☐✓✔]|\d+[.)]|\[\s?[xX]?\s?\])\s*/, '').trim()).filter((x) => x.length > 1 && x.length < 120).slice(0, 60).map((t) => ({ text: t, qty: null, due: null, time: null }));
}
function scanDefaultTarget(listId) {
  if (listId && getList(listId)) return listId;
  const ts = scanTargets();
  return (ts.find((l) => l.type === 'shopping') || ts.find((l) => l.type === 'todo') || ts[0])?.id || '';
}
function scanSheet(s) {
  let html = head('Scan text', '<button class="txt" data-a="closeSheet">Close</button>', s.stage === 'done' ? '<button class="txt r" data-a="scanAgain">New scan</button>' : '<span></span>');
  const pickers = `<input type="file" id="scan-cam" accept="image/*" capture="environment" hidden data-change="scanFile">
    <input type="file" id="scan-file" accept="image/*,application/pdf,.pdf,.txt,text/plain" hidden data-change="scanFile">`;
  if (s.stage === 'pick') {
    return html + pickers + `<p class="hint" style="margin-top:0">Shopping lists, school letters, recipes, receipts, handwritten notes — it reads the text, then you can copy it or add it to a list.</p>
      <div class="scan-pick">
        <button class="scan-big" data-a="scanCam"><span>📷</span><b>Take a photo</b><small>Use the camera</small></button>
        <button class="scan-big" data-a="scanPickFile"><span>🖼️</span><b>Photo or file</b><small>Photos, screenshots, PDFs</small></button>
      </div>
      ${s.err ? `<p class="hint" style="color:var(--red)">${esc(s.err)}</p>` : ''}
      <p class="hint">Tip: hold the phone flat over the page, in good light, with the whole page in view.</p>`;
  }
  if (s.thumb) html += `<div class="scan-thumb">${s.thumb.startsWith('data:image') ? `<img src="${s.thumb}" alt="">` : `<span class="scan-doc">📄 ${esc(s.fileName || 'Document')}</span>`}</div>`;
  if (s.stage === 'busy') return html + `<div class="scan-busy"><div class="spinner"></div>Reading the text…</div>`;
  const ts = scanTargets(), tgt = getList(s.target);
  const on = s.items.filter((i) => i.on).length;
  html += `${s.title ? `<div class="scan-title">${esc(s.title)}</div>` : ''}
    <div class="section-label"><span>Text</span><button data-a="scanCopy">Copy</button></div>
    <div class="group"><textarea class="textarea scan-text" data-input="scanText" rows="8" placeholder="No text found">${esc(s.text)}</textarea></div>
    ${s.engine === 'device' ? '<p class="hint">Read on this device (printed text only). Set up the “scan” function in Supabase for handwriting, PDFs and smarter lists.</p>' : ''}`;
  if (ts.length) {
    html += `<div class="section-label"><span>Add to a list</span></div>
      <div class="group"><div class="field"><label>List</label><select data-change="scanTarget">${ts.map((l) => `<option value="${l.id}" ${l.id === s.target ? 'selected' : ''}>${esc(l.title)} · ${TYPES[l.type].name}</option>`).join('')}</select></div></div>`;
    if (tgt?.type === 'notice') {
      html += `<button class="btn" style="margin-top:12px" data-a="scanNotice" ${s.text.trim() ? '' : 'disabled'}>Pin the text to ${esc(tgt.title)}</button>`;
    } else if (s.items.length) {
      html += `<div class="section-label"><span>${s.items.length} item${s.items.length === 1 ? '' : 's'} found</span><button data-a="scanAll">${on === s.items.length ? 'None' : 'All'}</button></div>
        <div class="group">${s.items.map((i, k) => `<div class="row scan-row"><button class="check ${i.on ? 'on' : ''}" style="--c:${listColour(tgt)}" data-a="scanTick" data-i="${k}"></button><div class="row-main"><input class="scan-in" value="${esc(i.text)}" data-input="scanItem" data-i="${k}"><div class="row-meta">${i.qty ? `<span class="pill">${esc(i.qty)}</span>` : ''}${i.due && ['todo', 'work'].includes(tgt?.type) ? `<span class="pill orange">${fmtDue(i.due)}${i.time ? ' ' + i.time : ''}</span>` : ''}</div></div></div>`).join('')}</div>
        <button class="btn" style="margin-top:12px" data-a="scanAdd" ${on ? '' : 'disabled'}>Add ${on} to ${esc(tgt?.title || 'the list')}</button>`;
    } else html += '<p class="hint">Nothing that looks like list items — you can still copy the text.</p>';
  }
  return html;
}
async function scanProcess(s, file) {
  s.err = ''; s.fileName = file.name;
  const isText = /^text\//.test(file.type) || /\.txt$/i.test(file.name);
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  if (!isText && !isPdf && !/^image\//.test(file.type) && !/\.(heic|heif|jpe?g|png|webp|gif)$/i.test(file.name)) { s.err = 'Use a photo, a PDF or a text file'; return renderSheets(true); }
  if (file.size > 10e6 && isPdf) { s.err = 'That PDF is too big (over 10 MB)'; return renderSheets(true); }
  s.stage = 'busy'; renderSheets(true);
  try {
    let r;
    if (isText) { const t = await file.text(); r = { kind: 'note', title: file.name.replace(/\.[^.]+$/, ''), text: t, items: linesToItems(t) }; s.thumb = 'file'; }
    else {
      const data = isPdf ? await fileToDataUrl(file) : await scanPrepImage(file);
      s.thumb = isPdf ? 'file' : data; renderSheets(true);
      try { r = await store.scan(data, isPdf ? 'application/pdf' : 'image/jpeg', TYPES[getList(s.target)?.type]?.name || ''); }
      catch (e) { if (e.missing && !isPdf) r = await scanOnDevice(data); else throw e; }
    }
    Object.assign(s, { stage: 'done', text: r.text || '', title: r.title || '', engine: r.engine || 'claude', items: (r.items || []).map((i) => ({ ...i, on: true })) });
  } catch (e) { s.stage = 'pick'; s.err = e.message || 'Couldn’t read that'; }
  if (S.sheets.includes(s)) renderSheets(true);
}
async function addScanned(l, it) {
  const text = it.text.trim(); if (!text) return;
  if (l.type === 'todo' || l.type === 'work') {
    const solo = listMembers(l).length === 1;
    return ins('items', newItem(l, text, { ...(l.type === 'work' ? { status: 'todo', assignees: [S.me] } : { assignees: solo ? [S.me] : [] }), due: it.due || null, ...(it.time ? { notes: `At ${it.time}` } : {}) }));
  }
  const qty = it.qty && /^\d/.test(it.qty) ? it.qty.replace(/\s+/g, '') : '';
  return ENTER.quickAdd({ dataset: { id: l.id }, value: qty && l.type === 'shopping' ? `${qty} ${text}` : text });
}
/* ---------- Send a list (WhatsApp, Messages, copy) ---------- */
const EXPORT_TYPES = ['shopping', 'todo', 'work', 'christmas', 'packing', 'watch'];
const isGiftDone = (i) => ['bought', 'wrapped'].includes(giftState(i.id)) && !isMyWish(i);
const exportOpen = (l, i) => (l.type === 'christmas' ? !isGiftDone(i) : !i.done);
function exportPool(l) { return itemsOf(l.id).filter((i) => !i.parent_id).sort((a, b) => a.position - b.position); }
function exportItems(l, s) {
  const pool = exportPool(l);
  if (s.mode === 'pick') return pool.filter((i) => s.sel[i.id]);
  if (s.mode === 'all') return pool;
  return pool.filter((i) => exportOpen(l, i));
}
function exportLine(l, i, s) {
  const done = !exportOpen(l, i);
  let t = i.text.trim();
  if (l.type === 'shopping' && i.quantity) t = /^\d+$/.test(String(i.quantity).trim()) ? `${i.quantity} × ${t}` : `${t} (${i.quantity})`;
  if (l.type === 'packing' && i.quantity) t = `${t} ×${i.quantity}`;
  const bits = [];
  if (['todo', 'work'].includes(l.type)) {
    if ((i.assignees || []).length) bits.push(i.assignees.map(memberName).join(' & '));
    if (i.due) bits.push(fmtDue(i.due));
  }
  if (l.type === 'christmas') {
    if (s.prices && i.data?.price) bits.push(money(+i.data.price));
    if (s.mode !== 'open' && isGiftDone(i)) bits.push('bought ✓');
  }
  if (l.type === 'watch') {
    if (i.due) bits.push(`${fmtDue(i.due)}${i.data?.time ? ' ' + i.data.time : ''}`);
    const ch = (i.data?.where || []).filter((w) => !['rent', 'buy'].includes(w.how)).map((w) => w.name);
    if (ch.length) bits.push(ch.slice(0, 3).join(', '));
  }
  const strike = done && l.type !== 'christmas';
  let line = `${strike ? '✅' : '•'} ${strike ? `~${t}~` : t}${bits.length ? ` — ${bits.join(' · ')}` : ''}`;
  if (l.type === 'christmas' && s.links && i.data?.link) line += `\n   ${i.data.link}`;
  for (const c of childrenOf(i.id).filter((c) => s.mode === 'all' || !c.done)) line += `\n   ◦ ${c.done ? `~${c.text}~` : c.text}`;
  return line;
}
function exportGroups(l, items) {
  const by = (key, label, order) => {
    const m = new Map();
    for (const i of items) { const k = key(i); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
    return [...m.entries()].sort((a, b) => (order ? order(a[0], b[0]) : 0)).map(([k, v]) => [label(k), v]);
  };
  if (l.type === 'shopping') return by((i) => i.category || 'Other', (k) => k, (a, b) => (AISLES.indexOf(a) + 99 * (AISLES.indexOf(a) < 0)) - (AISLES.indexOf(b) + 99 * (AISLES.indexOf(b) < 0)));
  if (l.type === 'christmas') return by((i) => i.data?.for || 'unsorted', (k) => (k === 'unsorted' ? 'Not decided yet' : `For ${forLabel(k)}`), (a, b) => (a === 'unsorted') - (b === 'unsorted'));
  if (l.type === 'packing') return by((i) => i.data?.bag || 'shared', (k) => (member(k) ? `${member(k).name}’s bag` : 'Shared'), (a, b) => (a === 'shared') - (b === 'shared'));
  return [[null, items]];
}
function exportText(l, s) {
  const items = exportItems(l, s);
  const lines = [`*${l.title}*`];
  if (!items.length) return lines.concat('', '(nothing to send)').join('\n');
  const groups = exportGroups(l, items);
  for (const [label, rows] of groups) {
    lines.push('');
    if (label && groups.length > 1) lines.push(`*${label}*`);
    for (const i of rows) lines.push(exportLine(l, i, s));
  }
  if (l.type === 'christmas' && s.prices) { const tot = items.reduce((n, i) => n + (+i.data?.price || 0), 0); if (tot) lines.push('', `Total ${money(tot)}`); }
  return lines.join('\n');
}
function exportSheet(s) {
  const l = getList(s.listId);
  const gift = l.type === 'christmas';
  const pool = exportPool(l);
  const nOpen = pool.filter((i) => exportOpen(l, i)).length;
  const modes = gift ? [['open', `Still to buy · ${nOpen}`], ['all', `All · ${pool.length}`], ['pick', 'Choose']] : [['open', `Still to do · ${nOpen}`], ['all', `All · ${pool.length}`], ['pick', 'Choose']];
  const text = exportText(l, s);
  const n = exportItems(l, s).length;
  let html = head(`Send “${esc(l.title)}”`, '<button class="txt" data-a="closeSheet">Close</button>', '<span></span>');
  html += `<div class="seg">${modes.map(([k, t]) => `<button class="${s.mode === k ? 'on' : ''}" data-a="exMode" data-v="${k}">${t}</button>`).join('')}</div>`;
  if (gift) html += `<p class="hint" style="margin:6px 4px 0">${s.mode === 'open' ? 'Leaves out anything already bought or wrapped.' : s.mode === 'all' ? 'Includes bought things, marked “bought ✓”.' : 'Tick exactly what to send.'} Who’s buying is never included.</p>
    <div class="group" style="margin-top:10px">
      <div class="row tap" data-a="exOpt" data-k="prices"><div class="row-main"><div class="row-title">Include prices</div></div><span class="switch ${s.prices ? 'on' : ''}"></span></div>
      <div class="row tap" data-a="exOpt" data-k="links"><div class="row-main"><div class="row-title">Include shop links</div></div><span class="switch ${s.links ? 'on' : ''}"></span></div></div>`;
  if (s.mode === 'pick') {
    const allOn = pool.length && pool.every((i) => s.sel[i.id]);
    html += `<div class="section-label"><span>${n} of ${pool.length} chosen</span><span><button data-a="exPickOpen">${gift ? 'Not bought' : 'Not done'}</button> · <button data-a="exPickAll">${allOn ? 'None' : 'All'}</button></span></div>
      <div class="group">${pool.map((i) => `<div class="row tap" data-a="exSel" data-id="${i.id}"><span class="check ${s.sel[i.id] ? 'on' : ''}" style="--c:${listColour(l)};pointer-events:none"></span><div class="row-main"><div class="row-title">${esc(i.text)}</div>${!exportOpen(l, i) ? `<div class="row-meta"><span class="pill ${gift ? 'blue' : ''}">${gift ? GIFT_STATUS[giftState(i.id)] : 'Done'}</span></div>` : ''}</div></div>`).join('')}</div>`;
  }
  html += `<div class="section-label"><span>Message</span><button data-a="exCopy">Copy</button></div>
    <pre class="ex-preview">${esc(text)}</pre>
    <div class="ex-btns">
      <button class="btn ex-wa" data-a="exWhatsApp" ${n ? '' : 'disabled'}>Send on WhatsApp</button>
      ${navigator.share ? `<button class="btn secondary" data-a="exShare" ${n ? '' : 'disabled'}>Share…</button>` : ''}
    </div>
    <p class="hint">WhatsApp opens with the message ready — pick who to send it to.</p>`;
  return html;
}
/* ---------- Recently deleted: deleted items wait here so a mistake can be undone ---------- */
const BIN_DAYS = 30;
const binOf = (listId) => (S.data.deleted_items || []).filter((b) => b.list_id === listId && !(b.hidden_from || []).includes(S.me)).sort((a, b) => String(b.deleted_at).localeCompare(String(a.deleted_at)));
let lastBinned = null;
function familyOf(it) { const out = [it]; for (const c of childrenOf(it.id)) out.push(...familyOf(c)); return out; }
// Delete items (and their sub-tasks), keeping a copy in Recently deleted
async function binItems(items, quiet) {
  const tops = items.filter((i) => !items.some((p) => p.id === i.parent_id));
  const saved = [];
  for (const it of tops) {
    const rows = familyOf(it).map((r) => ({ ...r }));
    const gift = giftOf(it.id);
    const entry = { id: it.id, list_id: it.list_id, item: { rows, gift: gift ? { ...gift } : null }, hidden_from: [...(it.hidden_from || [])], deleted_by: S.me, deleted_at: new Date().toISOString() };
    if (!missing('deleted_items')) { try { await ins('deleted_items', entry); } catch { /* keep going: undo still works from memory */ } }
    saved.push(entry);
    await del('items', { id: it.id });
  }
  lastBinned = saved;
  if (!quiet) toast(saved.length === 1 ? `Deleted “${saved[0].item.rows[0].text.slice(0, 40)}”` : `Deleted ${saved.length} items`, { label: 'Undo', fn: () => restoreBinned(saved) });
  return saved;
}
async function restoreBinned(entries) {
  for (const e of entries) {
    const rows = e.item.rows.map((r) => { const x = { ...r }; delete x.gift; return x; });
    try { await ins('items', rows); } catch (err) { toast('Couldn’t bring it back — it may have been restored already'); continue; }
    if (e.item.gift && !missing('gift_status')) { try { await ups('gift_status', e.item.gift, 'item_id'); } catch { /* */ } }
    if (!missing('deleted_items')) { try { await del('deleted_items', { id: e.id }); } catch { /* */ } }
  }
  toast(entries.length === 1 ? 'Restored' : `Restored ${entries.length} items`);
}
function binSheet(s) {
  const l = getList(s.listId), bin = binOf(s.listId);
  let html = head('Recently deleted', '<span></span>');
  if (!bin.length) return html + '<div class="empty"><div class="big">Nothing here</div>Deleted items wait here for 30 days so you can bring them back.</div>';
  html += `<p class="hint" style="margin-top:0">Deleted from ${esc(l?.title || 'this list')} in the last ${BIN_DAYS} days. Tap Restore to put one back.</p><div class="group">`;
  for (const b of bin) {
    const r = b.item.rows[0], n = b.item.rows.length - 1;
    html += `<div class="row"><div class="row-main"><div class="row-title">${esc(r.text)}</div><div class="row-meta"><span>${esc(memberName(b.deleted_by))} · ${timeAgo(b.deleted_at)}</span>${n ? `<span>+${n} sub-task${n === 1 ? '' : 's'}</span>` : ''}</div></div><button class="pill-btn" data-a="binRestore" data-id="${b.id}">Restore</button></div>`;
  }
  html += `</div><button class="link-btn danger-link" data-a="binEmpty" data-id="${s.listId}">Delete these for good</button>`;
  return html;
}
const binLink = (l) => { const n = binOf(l.id).length; return n ? `<button class="link-btn bin-link" data-a="openBin" data-id="${l.id}">${icon('trash', 15, 2.2)} Recently deleted · ${n}</button>` : ''; };
async function purgeBin() {
  if (missing('deleted_items') || !S.data.deleted_items) return;
  const cut = new Date(Date.now() - BIN_DAYS * 864e5).toISOString();
  for (const b of S.data.deleted_items.filter((x) => x.deleted_at < cut)) { try { await del('deleted_items', { id: b.id }); } catch { /* */ } }
}

/* ---------- Swipe left on an item to delete it ---------- */
const SWIPE = { row: null, x: 0, y: 0, dx: 0, on: false, until: 0 };
document.addEventListener('touchstart', (e) => {
  const t = e.touches[0], row = e.target.closest?.('.row.item[data-iid]');
  if (e.touches.length !== 1 || !row || e.target.closest('input, textarea, select, .switch')) { SWIPE.row = null; return; }
  const it = getItem(row.dataset.iid), l = it && getList(it.list_id);
  if (!it || !(isAdmin(l) || it.created_by === S.me)) { SWIPE.row = null; return; }
  Object.assign(SWIPE, { row, x: t.clientX, y: t.clientY, dx: 0, on: false });
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (!SWIPE.row || DRAG.active) return;
  const t = e.touches[0], dx = t.clientX - SWIPE.x, dy = t.clientY - SWIPE.y;
  if (!SWIPE.on) {
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { SWIPE.row = null; return; } // scrolling
    if (dx < -14 && Math.abs(dx) > Math.abs(dy) * 1.4) { SWIPE.on = true; cancelPress(); SWIPE.row.classList.add('swiping'); }
    else return;
  }
  if (e.cancelable) e.preventDefault();
  SWIPE.dx = Math.min(0, dx);
  SWIPE.row.style.transform = `translateX(${SWIPE.dx}px)`;
  SWIPE.row.classList.toggle('swipe-go', SWIPE.dx < -100);
}, { passive: false });
function swipeEnd() {
  const row = SWIPE.row; SWIPE.row = null;
  if (!row || !SWIPE.on) return;
  SWIPE.until = Date.now() + 400; // don't treat the end of a swipe as a tap
  if (SWIPE.dx < -100) {
    row.style.transition = 'transform .18s ease-in'; row.style.transform = 'translateX(-110%)';
    const it = getItem(row.dataset.iid);
    if (navigator.vibrate) navigator.vibrate(10);
    setTimeout(() => { if (it) binItems([it]); }, 160);
  } else {
    row.style.transition = 'transform .2s ease-out'; row.style.transform = '';
    setTimeout(() => { row.classList.remove('swiping', 'swipe-go'); row.style.transition = ''; }, 220);
  }
}
document.addEventListener('touchend', swipeEnd);
document.addEventListener('touchcancel', swipeEnd);
document.addEventListener('click', (e) => { if (Date.now() < SWIPE.until) { e.stopPropagation(); e.preventDefault(); } }, true);

/* ============================================================
   Sheets
   ============================================================ */
function openSheet(s) { S.sheets.push({ ...s, fresh: true }); renderSheets(true); }
function closeSheet() { S.sheets.pop(); renderSheets(true); render(); }
// iPhone fills a date or time box the moment it's touched and opens its picker; redrawing then would close the
// picker before anything is chosen. So while a date/time box is in use, wait until it's finished with.
const pickerOpen = (root) => { const ae = document.activeElement; return ae && root.contains(ae) && ae.tagName === 'INPUT' && /^(date|time|datetime-local|month|week)$/.test(ae.type) ? ae : null; };
let PTR_DOWN = false;
document.addEventListener('pointerdown', () => { PTR_DOWN = true; }, true);
document.addEventListener('pointerup', () => setTimeout(() => { PTR_DOWN = false; }, 0), true);
document.addEventListener('pointercancel', () => { PTR_DOWN = false; }, true);
function afterPicker(el, fn) {
  if (el._waiting) return;
  el._waiting = true;
  el.addEventListener('blur', () => {
    el._waiting = false;
    // Leaving the box by tapping something (e.g. Add)? Let that tap finish first, then redraw.
    if (!PTR_DOWN) { setTimeout(fn, 0); return; }
    let t;
    const done = () => { document.removeEventListener('click', done, true); clearTimeout(t); setTimeout(fn, 0); };
    document.addEventListener('click', done, true);
    t = setTimeout(done, 700);
  }, { once: true });
}
function renderSheets(force) {
  if (typeof OWN_MEMO !== 'undefined') OWN_MEMO = new Map();
  const host = $('#sheets');
  const picking = pickerOpen(host);
  if (picking) { afterPicker(picking, () => renderSheets(true)); return; }
  const ae = document.activeElement;
  if (!force && ae && host.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return; // don't disturb typing
  if (DRAG.active) { DRAG.pending = true; return; }
  const scrolls = [...host.querySelectorAll('.sheet')].map((el) => el.scrollTop);
  host.innerHTML = S.sheets.map((s, i) => {
    const html = sheetHtml(s);
    const cls = s.fresh ? ' enter' : '';
    return `<div class="scrim${cls}" data-a="closeSheet" style="z-index:${40 + i * 2}"></div><div class="sheet${cls}" style="z-index:${41 + i * 2}"><div class="grab"></div>${html}</div>`;
  }).join('');
  host.querySelectorAll('.sheet').forEach((el, i) => { if (!S.sheets[i].fresh && scrolls[i]) el.scrollTop = scrolls[i]; });
  wireEyes(host);
  inkPass(host);
  const fresh = S.sheets.find((s) => s.fresh && s.focus);
  S.sheets.forEach((s) => { s.fresh = false; });
  if (fresh) setTimeout(() => { const el = document.getElementById(fresh.focus); if (el) el.focus(); }, 60);
}
const head = (title, left = '<button class="txt" data-a="closeSheet">Cancel</button>', right = '<button class="txt r" data-a="closeSheet">Done</button>') => `<div class="sheet-head">${left}<h3>${title}</h3>${right}</div>`;
const topSheet = () => S.sheets[S.sheets.length - 1];

function sheetHtml(s) {
  switch (s.kind) {
    case 'newList': return newListSheet(s);
    case 'share': return shareSheet(s);
    case 'listMenu': return listMenuSheet(s);
    case 'bin': return binSheet(s);
    case 'buyerName': { const names = buyerNames(); return head('Who’s buying it?', undefined, '<button class="txt r" data-a="buyerSave">Save</button>') + `
      <div class="group"><input id="bn-name" class="big-input" placeholder="e.g. Grandma, Auntie Sue" maxlength="40" data-enter="buyerSave" autocomplete="off"></div>
      ${names.length ? `<div class="section-label"><span>Used before</span><button data-a="buyerManage">${s.manage ? 'Done' : 'Edit'}</button></div>
        ${s.manage ? `<div class="group">${names.map((n) => s.edit === n ? `<div class="row"><input id="bn-edit" class="scan-in" value="${esc(n)}" maxlength="40" data-enter="buyerRename" autocomplete="off" style="flex:1"><button class="pill-btn" data-a="buyerRename">Save</button></div>`
          : `<div class="row"><div class="row-main" style="cursor:default"><div class="row-title">${esc(n)}</div></div><button class="pill-btn" data-a="buyerEdit" data-n="${esc(n)}">Rename</button><button class="pill-btn danger-pill" data-a="buyerHide" data-n="${esc(n)}">Remove</button></div>`).join('')}</div>
          <p class="hint">Rename fixes the spelling on every gift. Remove just takes a name off the suggestions — gifts already marked keep it.</p>`
        : `<div class="buyer-names">${names.map((n) => `<button class="chip" data-a="buyerPick" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`}` : ''}
      <p class="hint">For someone who isn’t in the app. They’re remembered so they appear next time. Never shown to the person the gift is for.</p>`; }
    case 'export': return exportSheet(s);
    case 'item': return itemSheet(s);
    case 'meal': return mealSheet(s);
    case 'notice': return noticeSheet(s);
    case 'watch': return watchSheet(s);
    case 'date': return dateSheet(s);
    case 'diaryHow': return diaryHowSheet(s);
    case 'iphoneCal': return iphoneCalSheet(s);
    case 'dateImport': return dateImportSheet(s);
    case 'outlookCal': return outlookCalSheet(s);
    case 'bins': return binsSheet();
    case 'fixtures': return fixturesSheet(s);
    case 'ourTv': return ourTvSheet(s);
    case 'remindSet': { const l = getList(s.listId), cur = myLead(l) > 0; return head('My reminders', '<span></span>') + `<p class="hint" style="margin-top:0">Reminders come 30 minutes before a programme or match starts, and again when it starts. Switch them on for each one with the 🔔 on it — or for everything you’re watching here. Just for you; everyone picks their own.</p>
      <div class="group">
        <div class="field tap" data-a="remindPick" data-v="0"><label>Only the ones I switch on</label><span style="flex:1"></span>${!cur ? '<span style="color:var(--accent);font-weight:700">✓</span>' : ''}</div>
        <div class="field tap" data-a="remindPick" data-v="30"><label>Everything I’m watching</label><span style="flex:1"></span>${cur ? '<span style="color:var(--accent);font-weight:700">✓</span>' : ''}</div></div>
      <p class="hint">Reminders need notifications turned on for this app.</p>`; }
    case 'sleep': return sleepSheet(s);
    case 'essentials': return essentialsSheet(s);
    case 'install': return installSheet();
    case 'password': return passwordSheet();
    case 'import': return importSheet(s);
    case 'todo': return todoSheet(s);
    case 'alexa': return alexaSheet(s);
    case 'themes': return themesSheet(s);
    case 'outlook': return outlookSheet(s);
    case 'countdown': return countdownSheet(s);
    case 'homeEdit': return homeEditSheet();
    case 'todayEdit': return todayEditSheet();
    case 'scan': return scanSheet(s);
    case 'bEntry': return budgetEntrySheet(s);
    case 'bPot': return budgetPotSheet(s);
    case 'bAccounts': return budgetAccountsSheet(s);
    case 'bImport': return importSheetB(s);
    case 'bTxn': return txnSheet(s);
    case 'bLink': return linkSheet(s);
    case 'bReview': return reviewSheet(s);
  }
  return '';
}

/* ---------- New list ---------- */
const GIFT_OCCASIONS = () => { const y = new Date().getMonth() === 11 && new Date().getDate() > 26 ? new Date().getFullYear() + 1 : new Date().getFullYear(); return [`Christmas ${y}`, 'Birthday', 'Wedding', 'Christening', 'Baby shower', 'Anniversary']; };
function newListSheet(s) {
  const d = s.draft;
  const others = membersSorted().filter((m) => m.id !== S.me);
  return head('New list', undefined, `<button class="txt r" data-a="createList" ${d.title.trim() ? '' : 'disabled style="opacity:.4"'}>Create</button>`) + `
    <div class="types" style="margin-top:6px">${TYPE_ORDER.map((t) => `<button class="type-card ${d.type === t ? 'on' : ''}" style="--c:${TYPES[t].colour}" data-a="pickType" data-t="${t}"><span class="tile-icon sm" style="--c:${TYPES[t].colour}">${icon(TYPES[t].icon, 18)}</span><b>${TYPES[t].name}</b><span>${TYPES[t].desc}</span></button>`).join('')}</div>
    <div class="section-label">Name</div>
    <input class="big-input" id="nl-title" value="${esc(d.title)}" placeholder="List name" data-input="nlTitle" autocomplete="off">
    ${d.type === 'christmas' ? `<div class="past-chips" style="margin-top:10px">${GIFT_OCCASIONS().map((o) => `<button class="chip ${d.title === o ? 'on' : ''}" data-a="nlOccasion" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>` : ''}
    <div class="section-label">Colour</div>
    ${swatchHtml(d.colour, 'data-a="nlColour"')}
    ${d.type === 'sleep' ? '<p class="hint">Your sleep log is private — only you can see it.</p>' : d.type === 'watch' ? '<p class="hint">The watchlist is shared with the whole family — everyone can add to it and filter it for themselves.</p>' : d.type === 'diary' ? '<p class="hint">Family dates are shared with the whole family — everyone can add dates, and each person gets a nudge to put them in their own diary.</p>' : `<div class="section-label"><span>Who can see it</span><button data-a="nlAllAdmin">${others.every((m) => d.share[m.id] === 'admin') ? 'Undo admins' : 'Everyone admin'}</button></div>
    <div class="group" style="--indent:60px">${others.map((m) => shareRowHtml(m, d.share[m.id], 'nlShare')).join('')}</div>
    <p class="hint">Only you can change who sees this list. Admins can rename it, change settings and tidy up anyone’s items. Everyone you add gets a notification.</p>`}`;
}
function shareRowHtml(m, role, action, disabled = false) {
  const opt = (v, label) => `<button class="${(role || 'off') === v ? 'on' : ''}" ${disabled ? 'disabled' : `data-a="${action}" data-m="${m.id}" data-v="${v}"`}>${label}</button>`;
  return `<div class="row share-row">${avatar(m.id, 36)}<div class="row-main"><div class="row-title">${esc(m.name)}</div></div><div class="mini-seg">${opt('off', 'Hidden')}${opt('member', 'Can see')}${opt('admin', 'Admin')}</div></div>`;
}

/* ---------- Share ---------- */
function shareSheet(s) {
  const l = getList(s.id);
  if (!l) return head('Sharing');
  const owner = member(l.owner);
  const others = membersSorted().filter((m) => m.id !== l.owner);
  const roleOf = (mid) => accessOf(l.id).find((a) => a.member === mid)?.role;
  return head('Who can see this', '<span></span>') + `
    <div class="group" style="--indent:60px"><div class="row">${avatar(owner.id, 36)}<div class="row-main" style="cursor:default"><div class="row-title">${esc(owner.name)}</div><div class="row-sub">Owner</div></div></div></div>
    <div class="section-label"><span>Family</span>${isOwner(l) ? `<button data-a="shareAllAdmin" data-id="${l.id}">Everyone admin</button>` : ''}</div>
    <div class="group" style="--indent:60px">${others.map((m) => shareRowHtml(m, roleOf(m.id), 'shareSet', !isOwner(l))).join('')}</div>
    <p class="hint">${isOwner(l) ? 'People you add are told straight away. Admins can rename the list, change settings and clear anyone’s items, but only you decide who sees it.' : `Only ${esc(owner.name)} can change who sees this list.`}</p>
    ${!isOwner(l) ? `<div style="margin-top:20px"><button class="btn danger" data-a="leaveList" data-id="${l.id}">Leave this list</button></div>` : ''}`;
}

/* ---------- List options ---------- */
function listMenuSheet(s) {
  const l = getList(s.id);
  if (!l) return head('List');
  const admin = isAdmin(l);
  const slots = l.settings?.slots?.length ? l.settings.slots : ['dinner'];
  let html = head('List options', '<span></span>');
  if (admin) {
    html += `<div class="section-label">Name</div><input class="big-input" id="lm-title" value="${esc(l.title)}" data-change="renameList" data-id="${l.id}" autocomplete="off">
      <div class="section-label">Colour</div>${swatchHtml(listColour(l), `data-a="listColour" data-id="${l.id}"`)}`;
    if (l.type === 'meals') {
      html += `<div class="section-label">Meals to plan</div><div class="group">${Object.entries(SLOTS).map(([k, v]) => `<div class="row tap" data-a="slotToggle" data-id="${l.id}" data-s="${k}"><div class="row-main"><div class="row-title">${v}</div></div><span class="switch ${slots.includes(k) ? 'on' : ''}"></span></div>`).join('')}</div>`;
    }
  } else {
    html += `<p class="hint" style="margin-top:12px">${esc(memberName(l.owner))} owns this list. Ask them for admin rights to rename it or change settings.</p>`;
  }
  if (!['meals'].includes(l.type)) html += '<p class="hint" style="margin-top:14px">Tip: press and hold any item to pick it up and move it.</p>';
  html += '<div class="stack-gap" style="margin-top:22px">';
  html += `<button class="btn secondary" data-a="share" data-id="${l.id}">${icon('people', 20)} Sharing</button>`;
  if (!missing('countdowns')) html += `<button class="btn secondary" data-a="newCd" data-list="${l.id}" data-kind="${l.type === 'packing' ? 'departure' : 'general'}">${icon('cal', 20)} Add a countdown</button>`;
  if (!['meals', 'notice'].includes(l.type)) html += `<button class="btn secondary" data-a="openImport" data-tab="paste" data-id="${l.id}">${icon('list', 20)} Paste in items</button>`;
  if (admin && l.type === 'packing') html += `<button class="btn secondary" data-a="unpack" data-id="${l.id}">Unpack everything (reuse list)</button>`;
  if (admin && ['shopping', 'todo', 'work'].includes(l.type)) html += `<button class="btn secondary" data-a="clearDone" data-id="${l.id}">Clear completed items</button>`;
  if (isOwner(l)) html += `<button class="btn danger" data-a="deleteList" data-id="${l.id}">${icon('trash', 20)} Delete list</button>`;
  else html += `<button class="btn danger" data-a="leaveList" data-id="${l.id}">Leave list</button>`;
  return html + '</div>';
}

/* ---------- Item details ---------- */
function itemSheet(s) {
  const it = getItem(s.id);
  if (!it) return head('Item', '<span></span>') + '<div class="empty">This item has been removed.</div>';
  const l = getList(it.list_id);
  const T = l.type;
  const canDelete = isAdmin(l) || it.created_by === S.me;
  const people = listMembers(l);
  const allOn = people.every((m) => it.assignees.includes(m.id));
  const parent = it.parent_id ? getItem(it.parent_id) : null;
  let html = head(parent ? 'Sub-task' : T === 'shopping' ? 'Item' : T === 'christmas' ? 'Gift' : 'Task',
    parent ? `<button class="txt back-txt" data-a="openItem" data-id="${parent.id}">${icon('chevL', 18, 2.6)}Back</button>` : `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>`);
  if (parent) html += `<button class="link-btn" data-a="openItem" data-id="${parent.id}" style="padding-top:0">↑ ${esc(parent.text)}</button>`;
  html += `<textarea class="big-input" id="it-text" rows="1" data-change="itemText" data-id="${it.id}">${esc(it.text)}</textarea>`;

  if ((people.length > 1 || T !== 'shopping') && !(T === 'christmas' && !parent)) {
    html += `<div class="section-label"><span>${T === 'packing' ? 'Who’s packing it' : 'Assigned to'}</span>${people.length > 2 ? `<button data-a="assignAll" data-id="${it.id}">${allOn ? 'Clear' : 'Everyone'}</button>` : ''}</div>
      <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${it.assignees.includes(m.id) ? 'on' : ''}" data-a="assign" data-id="${it.id}" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>`;
  }
  if (['todo', 'work'].includes(T) && !parent && it.assignees.length > 1) {
    const each = it.data?.each !== false, db = it.data?.doneBy || {};
    html += `<div class="section-label"><span>Ticking it off</span></div>
      <div class="seg"><button class="${each ? 'on' : ''}" data-a="setEach" data-id="${it.id}" data-v="1">Each person</button><button class="${each ? '' : 'on'}" data-a="setEach" data-id="${it.id}" data-v="0">Once for everyone</button></div>`;
    if (each) html += `<div class="group" style="padding:12px 10px;margin-top:10px"><div class="who">${it.assignees.map((a) => `<button class="${db[a] || it.done ? 'on' : ''}" data-a="tickFor" data-id="${it.id}" data-m="${a}">${avatar(a, 46)}${esc(memberName(a))}${db[a] || it.done ? ' ✓' : ''}</button>`).join('')}</div></div>
      <button class="link-btn" data-a="finishAll" data-id="${it.id}">${it.done ? 'Mark not done for everyone' : 'Mark done for everyone'}</button>
      <p class="hint" style="margin-top:0">Each person ticks it off for themselves. When everyone has, it’s done.</p>`;
  }

  const f = [];
  if (['todo', 'work'].includes(T)) {
    f.push(`<div class="field"><label>Due</label><input type="date" value="${it.due || ''}" data-change="itemField" data-f="due" data-id="${it.id}"></div>`);
    f.push(`<div class="field col due-quick"><div class="due-chips" style="margin:0">${DUE_SHORTCUTS().map(([k, label, d]) => `<button class="chip ${it.due === d ? 'on' : ''}" data-a="setDue" data-id="${it.id}" data-v="${d}">${label}${k === 'week' ? ` <i>· ${new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' })}</i>` : ''}</button>`).join('')}${it.due ? `<button class="chip" data-a="setDue" data-id="${it.id}" data-v="">No date</button>` : ''}</div></div>`);
    if (!parent) f.push(`<div class="field"><label>↻ Repeat</label><select data-change="itemRepeat" data-id="${it.id}">${REPEATS.map(([k, n]) => `<option value="${k}" ${(it.data?.repeat || '') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>`);
    if (!parent && it.data?.repeat) f.push(`<div class="field col"><span class="hint" style="margin:0;padding:0">${it.done && it.data.next ? `Done — comes back ${fmtDue(ymd(addDays(parseYmd(it.data.next), -repeatLead(it.data.repeat))))}${it.due ? `, due ${fmtDue(it.data.next)}` : ''}.` : `When it’s done it comes back ${it.data.repeat === 'day' ? 'the next day' : 'the day before it’s next due'}${it.due ? '' : ' (add a due date to fix the day)'}.`}</span></div>`);
    if (it.due && !missing('countdowns')) {
      const cd = it.data?.cd && (S.data.countdowns || []).find((c) => c.id === it.data.cd);
      f.push(cd
        ? `<div class="field tap" data-a="editCd" data-id="${cd.id}"><label>${icon('cal', 16, 2.2)} Countdown</label><span class="muted">${esc(cdShort(cd))} ›</span></div>`
        : `<div class="field tap" data-a="taskCountdown" data-id="${it.id}"><label style="color:var(--accent)">${icon('cal', 16, 2.2)} Make a countdown</label><span class="muted">›</span></div>`);
    }
    f.push(`<div class="field col"><label>Priority</label><div class="pri-grid">${PRIORITY.map((p) => `<button class="pri ${p.cls || ''} ${priOf(it) === p.v ? 'on' : ''}" data-a="setPriority" data-id="${it.id}" data-v="${p.v}">${p.label}</button>`).join('')}</div></div>`);
  }
  if (T === 'work' && !parent) {
    f.push(`<div class="field"><label>Status</label><div class="seg" style="flex:1">${Object.entries(WORK_STATUS).map(([k, v]) => `<button class="${(it.status || 'todo') === k ? 'on' : ''}" data-a="workStatus" data-id="${it.id}" data-v="${k}">${v}</button>`).join('')}</div></div>`);
  }
  if (T === 'shopping') {
    f.push(`<div class="field"><label>Quantity</label><input value="${esc(it.quantity || '')}" placeholder="e.g. 2 or 500g" data-change="itemField" data-f="quantity" data-id="${it.id}"></div>`);
    f.push(`<div class="field"><label>Aisle</label><select data-change="itemField" data-f="category" data-id="${it.id}">${AISLES.map((a) => `<option ${(it.category || 'Other') === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>`);
  }
  if (T === 'christmas' && !parent) {
    const fr = it.data?.for || '';
    f.push(`<div class="field"><label>For</label><select data-change="giftFor" data-id="${it.id}" ${isMyWish(it) ? 'disabled' : ''}><option value="">Not decided</option>${membersSorted().map((m) => `<option value="${m.id}" ${fr === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}${fr && !member(fr) ? `<option selected>${esc(fr)}</option>` : ''}<option value="__other">Someone else…</option></select></div>`);
    f.push(`<div class="field"><label>Price (£)</label><input inputmode="decimal" value="${it.data?.price ?? ''}" placeholder="0.00" data-change="giftPrice" data-id="${it.id}"></div>`);
    f.push(`<div class="field"><label>Link</label><input type="url" value="${esc(it.data?.link || '')}" placeholder="Paste a shop link" data-change="giftLink" data-id="${it.id}"></div>`);
    if (it.data?.link) f.push(`<div class="field"><label></label><a href="${esc(it.data.link)}" target="_blank" rel="noopener" style="color:var(--accent);flex:1;text-align:right">Open link ↗</a></div>`);
  }
  if (T === 'packing') f.push(`<div class="field"><label>How many</label><input inputmode="numeric" value="${esc(it.quantity || '')}" placeholder="e.g. 8" data-change="itemField" data-f="quantity" data-id="${it.id}"></div>`);
  if (T === 'packing' && !parent) {
    const bag = it.data?.bag || 'shared';
    f.push(`<div class="field"><label>Bag</label><select data-change="packBag" data-id="${it.id}">${people.map((m) => `<option value="${m.id}" ${bag === m.id ? 'selected' : ''}>${esc(m.name)}’s bag</option>`).join('')}<option value="shared" ${bag === 'shared' ? 'selected' : ''}>Shared</option></select></div>`);
  }
  if (f.length) html += `<div class="group" style="margin-top:18px">${f.join('')}</div>`;

  if (T === 'christmas' && !parent && isMyWish(it)) {
    html += `<p class="hint" style="margin-top:12px">🎁 This is on your list. You won’t see if it’s been bought or wrapped — that stays a surprise.</p>`;
  }
  if (T === 'christmas' && !parent && !isMyWish(it)) {
    const g = giftOf(it.id) || {};
    const forM = member(it.data?.for);
    html += `<div class="section-label">Private${forM ? ` — hidden from ${esc(forM.name)}` : ''}</div>
      <div class="group">
        <div class="field"><label>Status</label><div class="seg" style="flex:1">${Object.entries(GIFT_STATUS).map(([k, v]) => `<button class="${(g.status || 'idea') === k ? 'on' : ''}" data-a="giftStatus" data-id="${it.id}" data-v="${k}">${v}</button>`).join('')}</div></div>
        <div class="field col"><label>Who’s buying it</label><div class="who">${people.filter((m) => m.id !== it.data?.for).map((m) => `<button class="${g.buyer === m.id ? 'on' : ''}" data-a="giftBuyer" data-id="${it.id}" data-m="${m.id}">${avatar(m.id, 40)}${esc(m.name)}</button>`).join('')}</div>
          <div class="buyer-names">${[...new Set([...buyerNames(), ...(g.buyer_name ? [g.buyer_name] : [])])].map((n) => `<button class="chip ${g.buyer_name === n ? 'on' : ''}" data-a="giftBuyerName" data-id="${it.id}" data-n="${esc(n)}">${esc(n)}</button>`).join('')}<button class="chip" data-a="buyerOther" data-id="${it.id}">+ Other</button>${buyerNames().length ? `<button class="link-btn" style="padding:6px 4px" data-a="buyerOther" data-id="${it.id}" data-manage="1">Edit names</button>` : ''}</div></div>
        <textarea class="textarea" style="min-height:64px;border-top:.5px solid var(--sep)" placeholder="Private note — where it’s from, where it’s hidden…" data-change="giftNote" data-id="${it.id}">${esc(g.note || '')}</textarea>
      </div>
      ${forM ? `<p class="hint">${esc(forM.name)} can${(it.hidden_from || []).includes(forM.id) ? '’t see this gift at all' : ' see this idea, but never its status, buyer or private note'}.</p>` : ''}`;
    const others = people.filter((m) => m.id !== S.me);
    if (others.length) {
      html += `<div class="section-label">🤫 Keep secret from</div><div class="group" style="padding:12px 10px"><div class="who">${others.map((m) => `<button class="${(it.hidden_from || []).includes(m.id) ? 'on' : ''}" data-a="secret" data-id="${it.id}" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
      <p class="hint">Anyone ticked here won’t see this gift at all.</p>`;
    }
  }

  if (TYPES[T].sub && !parent) {
    const subs = childrenOf(it.id);
    html += `<div class="section-label">Sub-tasks${subs.length ? ` · ${subs.filter((x) => x.done).length}/${subs.length}` : ''}</div><div class="group" data-reorder>
      ${subs.map((x) => `<div class="row item ${x.done ? 'done' : ''}" style="--indent:48px" data-iid="${x.id}"><button class="check sm ${x.done ? 'on' : ''}" style="--c:${listColour(l)}" data-a="toggle" data-id="${x.id}"></button><div class="row-main" data-a="openItem" data-id="${x.id}"><div class="row-title" style="font-size:16px">${esc(x.text)}</div>${x.due ? `<div class="row-meta"><span class="pill ${!x.done && x.due < today() ? 'red' : ''}">${fmtDue(x.due)}</span></div>` : ''}</div>${avatarStack(x.assignees, 22)}</div>`).join('')}
      <div class="row" style="--indent:48px"><span class="plus" style="--c:${listColour(l)};width:20px">${icon('plus', 20, 2.4)}</span><input id="sub-${it.id}" placeholder="Add a sub-task" style="flex:1;border:0;outline:0;background:transparent;padding:8px 0" enterkeyhint="done" data-enter="addSub" data-id="${it.id}" autocomplete="off"></div></div>
      ${subs.length ? '<p class="hint">Tap a sub-task to assign it or give it a date.</p>' : ''}`;
  }

  html += `<div class="section-label">${T === 'christmas' && !parent ? 'Notes — everyone on the list can see' : 'Notes'}</div><div class="group"><textarea class="textarea" placeholder="Add notes" data-change="itemField" data-f="notes" data-id="${it.id}">${esc(it.notes || '')}</textarea></div>`;
  html += `<p class="hint">Added by ${esc(memberName(it.created_by))} · ${timeAgo(it.created_at)}${it.done && it.done_by ? ` · ticked by ${esc(memberName(it.done_by))}` : ''}</p>`;
  if (canDelete) html += `<button class="btn delete-btn" data-a="deleteItem" data-id="${it.id}">${icon('trash', 18, 2.2)} Delete ${parent ? 'sub-task' : T === 'shopping' ? 'item' : T === 'christmas' ? 'gift' : 'task'}</button><p class="hint" style="text-align:center;margin-top:6px">You can bring it back from Recently deleted for ${BIN_DAYS} days.</p>`;
  return html;
}

/* ---------- Meal ---------- */
function mealSheet(s) {
  const l = getList(s.id);
  const d = s.draft;
  const people = listMembers(l);
  const shopLists = S.data.lists.filter((x) => x.type === 'shopping');
  const date = parseYmd(s.day);
  return head(`${DAYS[date.getDay()]} ${date.getDate()} · ${SLOTS[s.slot]}`, undefined, '<button class="txt r" data-a="saveMeal">Save</button>') + `
    <input class="big-input" id="ml-meal" value="${esc(d.meal)}" placeholder="What’s for ${SLOTS[s.slot].toLowerCase()}?" data-input="mealField" data-f="meal" autocomplete="off" style="margin-top:6px">
    <div class="section-label">Who’s cooking</div>
    <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => `<button class="${d.cook === m.id ? 'on' : ''}" data-a="mealCook" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
    <div class="section-label">Who’s home</div>
    <div class="group" style="padding:12px 10px"><div class="who">${people.map((m) => { const st = d.presence[m.id]; return `<button class="${st === 'home' || st === 'late' ? 'on' : ''}" data-a="mealPres" data-m="${m.id}">${avatar(m.id, 46)}${st === 'home' ? 'Home' : st === 'late' ? 'Late' : st === 'out' ? 'Out' : esc(m.name)}</button>`; }).join('')}</div></div>
    <div class="section-label">Ingredients</div>
    <div class="group"><textarea class="textarea" placeholder="One per line, e.g.&#10;500g mince&#10;Spaghetti&#10;Chopped tomatoes" data-input="mealField" data-f="ingredients">${esc(d.ingredients)}</textarea></div>
    ${shopLists.length ? `<div class="group" style="margin-top:10px"><div class="field"><label>Shopping list</label><select data-input="mealField" data-f="shopList">${shopLists.map((x) => `<option value="${x.id}" ${d.shopList === x.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></div></div>
      <div style="margin-top:10px"><button class="btn secondary" data-a="mealToShop">${icon('cart', 20)} Add ingredients to shopping</button></div>` : '<p class="hint">Make a shopping list to send ingredients straight to it.</p>'}
    <div class="section-label">Notes</div>
    <div class="group"><textarea class="textarea" placeholder="Recipe link, timings…" data-input="mealField" data-f="notes">${esc(d.notes)}</textarea></div>
    ${d.meal ? '<div style="margin-top:16px"><button class="btn danger" data-a="clearMeal">Clear this meal</button></div>' : ''}`;
}

/* ---------- Notice ---------- */
function noticeSheet(s) {
  const d = s.draft;
  const l = getList(s.listId);
  const editing = !!s.id;
  const it = editing ? getItem(s.id) : null;
  const canEdit = !editing || it?.created_by === S.me || isAdmin(l);
  if (!canEdit) {
    const seen = it.data?.seen || [];
    return head('Note', '<span></span>') + `<div class="note tint" style="--c:${it.data?.colour || listColour(l)};margin-top:6px"><h4>${esc(it.text)}</h4>${it.notes ? `<p>${esc(it.notes)}</p>` : ''}<div class="note-foot">${avatar(it.created_by, 22)}<span>${esc(memberName(it.created_by))} · ${timeAgo(it.created_at)}</span></div></div>
      <div class="section-label">Seen by</div><div class="group">${seen.length ? seen.map((m) => `<div class="row">${avatar(m, 30)}<div class="row-main"><div class="row-title">${esc(memberName(m))}</div></div></div>`).join('') : '<div class="row"><div class="row-main muted">Nobody yet</div></div>'}</div>
      ${!seen.includes(S.me) ? `<div style="margin-top:16px"><button class="btn" data-a="seen" data-id="${it.id}">Mark as seen</button></div>` : ''}`;
  }
  const ok = d.text.trim();
  return head(editing ? 'Edit note' : 'New note', editing ? `<button class="txt back-txt" data-a="closeSheet">${icon('chevL', 18, 2.6)}Back</button>` : undefined, `<button class="txt r" data-a="saveNotice" ${ok ? '' : 'disabled style="opacity:.4"'}>${editing ? 'Save' : 'Post'}</button>`) + `
    <input class="big-input" id="nt-text" value="${esc(d.text)}" placeholder="Headline" data-input="noticeField" data-f="text" autocomplete="off" style="margin-top:6px">
    <div class="group" style="margin-top:10px"><textarea class="textarea" style="min-height:120px" placeholder="Write the note…" data-input="noticeField" data-f="notes">${esc(d.notes)}</textarea></div>
    <div class="section-label">Colour</div>${swatchHtml(d.colour, 'data-a="noticeColour"')}
    <div class="group" style="margin-top:18px">
      <div class="field tap" data-a="noticePin"><label>Pin to top</label><span style="flex:1"></span><span class="switch ${d.pinned ? 'on' : ''}"></span></div>
      <div class="field"><label>Show until</label><input type="date" value="${d.until || ''}" data-input="noticeField" data-f="until"></div>
    </div>
    <p class="hint">Leave “Show until” empty to keep it up until someone deletes it.</p>
    ${editing && it.data?.seen?.length ? `<div class="section-label">Seen by</div><div class="group" style="padding:10px 14px">${avatarStack(it.data.seen, 30)}</div>` : ''}`;
}

/* ---------- Packing essentials ---------- */
function essentialsSheet(s) {
  const l = getList(s.id);
  const bags = [...listMembers(l).map((m) => m.id), 'shared'];
  return head('Add the essentials', undefined, `<button class="txt r" data-a="addEssentials" ${s.pick.length ? '' : 'disabled style="opacity:.4"'}>Add</button>`) + `
    <p class="hint" style="margin-top:4px">Adds a starter set to each bag you choose. Anything already there is skipped.</p>
    <div class="group" style="margin-top:14px">${bags.map((b) => `<div class="row tap" data-a="pickBag" data-b="${b}">${b === 'shared' ? `<span class="tile-icon sm" style="--c:${listColour(l)}">${icon('bag', 16)}</span>` : avatar(b, 30)}<div class="row-main"><div class="row-title">${b === 'shared' ? 'Shared bag' : esc(member(b).name) + '’s bag'}</div><div class="row-sub">${(b === 'shared' ? PACK_SHARED : PACK_ESSENTIALS).length} items</div></div><span class="switch ${s.pick.includes(b) ? 'on' : ''}"></span></div>`).join('')}</div>
    <div class="section-label">Each person gets</div><p class="hint" style="margin-top:0">${PACK_ESSENTIALS.join(' · ')}</p>
    <div class="section-label">Shared bag gets</div><p class="hint" style="margin-top:0">${PACK_SHARED.join(' · ')}</p>`;
}

/* ---------- Import (Microsoft To Do / paste) ---------- */
const IMPORTABLE = ['todo', 'work', 'shopping', 'packing', 'christmas'];
const GRAPH_EXPLORER = 'https://developer.microsoft.com/en-us/graph/graph-explorer';
function parsePasted(text) {
  let lines = text.replace(/\r/g, '').split('\n');
  if (lines.filter((x) => x.trim()).length === 1 && /,/.test(text)) lines = text.split(',');
  const out = [];
  for (let raw of lines) {
    let t = raw
      .replace(/^\s*\[?\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\s*(?:[ap]m)?\]?\s*(?:-\s*)?[^:\n]{1,40}:\s*/i, '') // WhatsApp "[31/10/2026, 12:03] Louise:"
      .trim();
    if (!t) continue;
    let done = false;
    if (/^(?:[✓✔☑✅]|\[[xX]\])/.test(t)) done = true;
    t = t.replace(/^(?:[-*•·◦▪●○◯□☐✓✔☑✅]|\[[ xX]?\]|\d+[.)])\s*/, '').trim();
    if (!t || /^(completed|done|to do|tasks)\s*:?$/i.test(t)) continue;
    out.push({ text: t.slice(0, 300), done });
  }
  return out;
}
/* ---------- Spreadsheet import (e.g. the weekly meeting actions) ---------- */
function loadSheetJS() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((ok, bad) => {
    const sc = document.createElement('script');
    sc.src = 'vendor/xlsx.full.min.js';
    sc.onload = () => ok(window.XLSX); sc.onerror = () => bad(new Error('Couldn’t load the spreadsheet reader — check the connection'));
    document.head.appendChild(sc);
  });
}
const MON3 = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
// "ASAP", "Overdue (12 Nov)", "Fri 13 Nov", "w/c 16 Nov", "Before Mar '27", "Ongoing" → a date and a priority
function readDue(raw, ref = new Date()) {
  const t0 = ymd(ref);
  if (raw instanceof Date) { const d = ymd(raw); return { due: d, pri: d <= ymd(addDays(ref, 2)) ? 2 : d <= ymd(addDays(ref, 7)) ? 1 : 0 }; }
  const t = String(raw || '').toLowerCase().replace(/[’']/g, "'").trim();
  if (!t) return { due: null, pri: 0 };
  if (/overdue/.test(t)) return { due: t0, pri: 3 };
  if (/asap|urgent|immediately|today|tonight/.test(t)) return { due: t0, pri: 2 };
  if (/tomorrow/.test(t)) return { due: ymd(addDays(ref, 1)), pri: 2 };
  if (/next week/.test(t)) return { due: nextFriday(addDays(ref, 7)), pri: 1 };
  if (/this week|end of (the )?week|by friday/.test(t)) return { due: nextFriday(ref), pri: 1 };
  // day + month, e.g. "13 nov", "12–13 nov" (uses the last day), "16th november"
  const all = [...t.matchAll(/(\d{1,2})(?:st|nd|rd|th)?\s*(?:[–-]\s*(\d{1,2})(?:st|nd|rd|th)?\s*)?([a-z]{3})[a-z]*\.?(?:\s*'?(\d{2,4}))?/g)].filter((m) => MON3.includes(m[3]));
  let due = null;
  if (all.length) {
    const m = all[all.length - 1];
    let y = m[4] ? +m[4] : ref.getFullYear(); if (y < 100) y += 2000;
    let d = new Date(y, MON3.indexOf(m[3]), +(m[2] || m[1]), 12);
    if (!m[4] && d < addDays(ref, -60)) d = new Date(y + 1, d.getMonth(), d.getDate(), 12);
    due = ymd(d);
  } else {
    const mo = t.match(/\b([a-z]{3})[a-z]*\s*'?(\d{2,4})\b/);
    if (mo && MON3.includes(mo[1])) { let y = +mo[2]; if (y < 100) y += 2000; due = ymd(new Date(y, MON3.indexOf(mo[1]), 1, 12)); }
  }
  if (!due) return { due: null, pri: 0 };
  // "Before Mon 16 Nov" → the working day before (Fri 13 Nov)
  if (/before/.test(t)) { const d = new Date(due + 'T12:00'); do { d.setDate(d.getDate() - 1); } while ([0, 6].includes(d.getDay())); due = ymd(d) < t0 ? t0 : ymd(d); }
  const pri = due <= ymd(addDays(ref, 2)) ? 2 : due <= ymd(addDays(ref, 7)) ? 1 : 0;
  return { due, pri };
}
async function xlRead(s, file) {
  s.xlBusy = true; s.xlError = ''; renderSheets(true);
  try {
    const X = await loadSheetJS();
    const wb = X.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const grid = X.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null, blankrows: false });
    const txt = (v) => (v == null ? '' : v instanceof Date ? v : String(v).trim());
    // Header row: the one with an "Action" column
    const hi = grid.findIndex((r) => r.some((c) => /^actions?$|^task/i.test(String(c || '').trim())));
    if (hi < 0) throw new Error('Couldn’t find an “Action” column in that sheet');
    const H = grid[hi].map((c) => String(c || '').toLowerCase());
    const col = (re, not) => H.findIndex((h) => re.test(h) && !(not && not.test(h)));
    const cA = col(/^actions?$|task/), cW = col(/member|name|who|owner|person/), cD = col(/due|when|deadline|date/), cS = col(/status/);
    let meeting = null, title = '';
    for (const r of grid.slice(0, hi)) {
      const i = r.findIndex((c) => /date of meeting|meeting date|^date:?$/i.test(String(c || '')));
      if (i >= 0) { const v = r.slice(i + 1).find((c) => c); if (v instanceof Date) meeting = ymd(v); else if (v) meeting = readDue(v).due; }
      const tt = r.find((c) => typeof c === 'string' && /meeting|actions/i.test(c) && !/date of/i.test(c));
      if (tt && !title) title = tt.replace(/\s*actions?\s*$/i, '').trim();
    }
    let who = '';
    const rows = [];
    for (const r of grid.slice(hi + 1)) {
      if (cW >= 0 && txt(r[cW])) who = String(r[cW]).trim();
      const text = String(txt(r[cA]) || '');
      if (!text || /^no actions/i.test(text)) continue;
      if (cS >= 0 && /done|closed|complete|cancel/i.test(String(r[cS] || ''))) continue;
      const dueRaw = cD >= 0 ? r[cD] : null;
      const { due, pri } = readDue(dueRaw);
      rows.push({ who: who || 'Unassigned', text, dueText: dueRaw instanceof Date ? fmtDue(ymd(dueRaw)) : String(dueRaw || ''), due, pri, key: `${meeting || ''}|${who}|${text}`.toLowerCase(), pick: true });
    }
    if (!rows.length) throw new Error('No actions found in that sheet');
    const people = [...new Set(rows.map((r) => r.who))];
    const me = member(S.me);
    const mine = people.find((p) => xnorm(p) === xnorm(`${me?.name || ''} mcgaw`)) || people.find((p) => xnorm(p).split(' ').includes(xnorm(me?.name || '')) && /mcgaw/i.test(p)) || people.find((p) => xnorm(p).split(' ')[0] === xnorm(me?.name || '')) || people[0];
    s.xl = { rows, people, who: mine, withAll: true, meeting, title: title || 'the meeting', file: file.name };
    xlFilter(s);
  } catch (e) { s.xlError = e.message; }
  s.xlBusy = false; renderSheets(true);
}
const xnorm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const xlVisible = (s) => (s.xl ? s.xl.rows.filter((r) => r.who === s.xl.who || (s.xl.withAll && /^(all|everyone|whole team|all team)/i.test(r.who))) : []);
function xlFilter(s) {
  const seen = new Set(S.data.items.filter((i) => i.list_id === s.xlTarget && i.data?.source === 'meeting').map((i) => i.data.key));
  for (const r of s.xl.rows) { r.dupe = seen.has(r.key); if (r.dupe) r.pick = false; }
}
function sheetImportBody(s, targets) {
  if (!s.xlTarget) s.xlTarget = (outlookTarget() || targets.find((l) => l.type === 'work') || targets[0] || {}).id;
  const target = `<div class="group"><div class="field"><label>Add to</label><select data-change="xlTarget">${targets.map((l) => `<option value="${l.id}" ${s.xlTarget === l.id ? 'selected' : ''}>${esc(l.title)}</option>`).join('')}</select></div></div>`;
  const pickFile = `<input type="file" id="xl-file" accept=".xlsx,.xls,.csv" data-change="xlFile" style="display:none">
    <button class="btn ${s.xl ? 'secondary' : ''}" style="margin-top:12px" data-a="xlChoose" ${s.xlBusy ? 'disabled' : ''}>${s.xlBusy ? 'Reading…' : s.xl ? `Choose a different file` : 'Choose a spreadsheet'}</button>`;
  if (!s.xl) return target + pickFile + `${s.xlError ? `<p class="hint" style="color:var(--red)">${esc(s.xlError)}</p>` : ''}<p class="hint">Excel or CSV with a column called <b>Action</b> — and optionally who it’s for, <b>Due</b> and <b>Status</b>. Like your weekly Commercial Meeting actions sheet. Words like “ASAP”, “Overdue”, “This week” or “Fri 13 Nov” become due dates and priorities.</p>`;
  const rows = xlVisible(s);
  const n = rows.filter((r) => r.pick).length;
  const hasAll = s.xl.people.some((p) => /^(all|everyone|whole team|all team)/i.test(p));
  const when = s.xl.meeting ? new Date(s.xl.meeting + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  return target + `<p class="hint" style="margin:10px 4px 0"><b>${esc(s.xl.file)}</b>${when ? ` · meeting on ${when}` : ''}</p>
    <div class="group" style="margin-top:10px"><div class="field"><label>Whose actions</label><select data-change="xlWho">${s.xl.people.filter((p) => !/^(all|everyone|whole team|all team)/i.test(p)).map((p) => `<option ${p === s.xl.who ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></div>
      ${hasAll ? `<div class="field tap" data-a="xlAll"><label>Include whole-team actions</label><span style="flex:1"></span><span class="switch ${s.xl.withAll ? 'on' : ''}"></span></div>` : ''}</div>
    <div class="group" style="margin-top:12px">${rows.map((r, i) => `<div class="row ob-item ${r.pick ? '' : 'off'}">
      <button class="check ${r.pick ? 'on' : ''}" data-a="xlPick" data-i="${s.xl.rows.indexOf(r)}" aria-label="Include"></button>
      <div class="row-main" style="cursor:default"><div class="row-title">${esc(r.text)}</div><div class="row-sub">${r.dueText ? `Due: ${esc(r.dueText)}` : 'No due date given'}${r.who !== s.xl.who ? ` · ${esc(r.who)}` : ''}${r.dupe ? ' · already added' : ''}</div>
        <div class="ob-meta"><select data-change="xlPri" data-i="${i}" aria-label="Priority">${[3, 2, 1, 0].map((v) => `<option value="${v}" ${v === r.pri ? 'selected' : ''}>${PRI_BANDS.find((b) => b[0] === v)[1]}</option>`).join('')}</select>
        <input type="date" value="${r.due || ''}" data-change="xlDue" data-i="${i}" aria-label="Due date"></div></div></div>`).join('') || '<div class="empty">No actions for this person.</div>'}</div>
    <button class="btn" style="margin-top:16px" data-a="xlAdd" ${n ? '' : 'disabled'}>${n ? `Add ${n} action${n === 1 ? '' : 's'} to ${esc(getList(s.xlTarget)?.title || 'list')}` : 'Tick an action to add it'}</button>
    ${pickFile}`;
}
function importSheet(s) {
  const targets = S.data.lists.filter((l) => IMPORTABLE.includes(l.type));
  const tabs = `<div class="seg" style="margin:4px 0 14px">${[['todo', 'Microsoft To Do'], ['paste', 'Paste a list'], ['sheet', 'Spreadsheet']].map(([k, v]) => `<button class="${s.tab === k ? 'on' : ''}" data-a="importTab" data-v="${k}">${v}</button>`).join('')}</div>`;
  let html = head('Import', '<span></span>') + tabs;
  if (s.tab === 'sheet') return html + sheetImportBody(s, targets);
  if (s.tab === 'paste') {
    const n = parsePasted(s.text || '').length;
    html += `<div class="group"><div class="field"><label>Add to</label><select data-input="importField" data-f="target">${targets.map((l) => `<option value="${l.id}" ${s.target === l.id ? 'selected' : ''}>${esc(l.title)}</option>`).join('')}</select></div></div>
      <div class="group" style="margin-top:10px"><textarea class="textarea" id="imp-text" style="min-height:200px" placeholder="Paste here — one item per line, or a comma-separated list.&#10;&#10;WhatsApp names and times, bullets and tick boxes are removed for you." data-input="importText">${esc(s.text || '')}</textarea></div>
      <p class="hint" id="imp-count">${n ? `${n} item${n === 1 ? '' : 's'} ready to add` : 'Long-press a message in WhatsApp → Copy, then paste it here.'}</p>
      <div style="margin-top:14px"><button class="btn" data-a="importPaste" ${targets.length ? '' : 'disabled'}>Add items</button></div>
      ${targets.length ? '' : '<p class="hint">Make a list first, then come back to paste into it.</p>'}`;
    return html;
  }
  // Microsoft To Do
  if (!s.lists) {
    html += `<div class="group"><ol class="steps">
        <li>Open <a href="${GRAPH_EXPLORER}" target="_blank" rel="noopener" style="color:var(--accent)">Microsoft Graph Explorer ↗</a>. It’s easiest on a computer.</li>
        <li>Tap <b>Sign in</b> (top right) and use the Microsoft account your To Do lists are in.</li>
        <li>Open the <b>Modify permissions</b> tab, find <b>Tasks.Read</b> and tap <b>Consent</b>, then <b>Accept</b>.</li>
        <li>Tap <b>Run query</b> once, then open the <b>Access token</b> tab and tap the copy button.</li>
        <li>Paste it below. It works for about an hour and isn’t saved anywhere.</li>
      </ol></div>
      <div class="group" style="margin-top:12px"><textarea class="textarea" id="imp-token" style="min-height:90px;font-size:13px;font-family:ui-monospace,Menlo,monospace" placeholder="Paste the access token here" data-input="importField" data-f="token" autocapitalize="off" autocorrect="off" spellcheck="false">${esc(s.token || '')}</textarea></div>
      <div style="margin-top:14px"><button class="btn" data-a="todoConnect" ${s.busy ? 'disabled' : ''}>${s.busy ? 'Connecting…' : 'Show my To Do lists'}</button></div>
      <p class="hint">Tip: open McGaw Lists on the same computer (same web address) and sign in there, so you can copy and paste easily.</p>`;
    return html;
  }
  const opt = (L) => `<option value="new" ${L.target === 'new' ? 'selected' : ''}>New list: “${esc(L.displayName)}”</option>${targets.map((l) => `<option value="${l.id}" ${L.target === l.id ? 'selected' : ''}>Add to ${esc(l.title)}</option>`).join('')}`;
  const picked = s.lists.filter((L) => L.pick).length;
  html += `<p class="hint" style="margin:0 4px 10px">Tick the lists to bring across and choose where each one goes.</p>
    <div class="group">${s.lists.map((L, i) => `<div class="imp-row ${L.pick ? 'on' : ''}">
      <div class="row tap" data-a="todoPick" data-i="${i}"><button class="check ${L.pick ? 'on' : ''}" style="--c:var(--accent)" tabindex="-1"></button><div class="row-main"><div class="row-title">${esc(L.displayName)}</div>${L.wellknownListName === 'defaultList' ? '<div class="row-sub">Your main Tasks list</div>' : ''}</div></div>
      ${L.pick ? `<div class="imp-opts"><select data-change="todoTarget" data-i="${i}">${opt(L)}</select>${L.target === 'new' ? `<select data-change="todoType" data-i="${i}">${IMPORTABLE.map((t) => `<option value="${t}" ${L.type === t ? 'selected' : ''}>As a ${TYPES[t].name.toLowerCase()} list</option>`).join('')}</select>` : ''}</div>` : ''}
    </div>`).join('')}</div>
    <div class="group" style="margin-top:12px"><div class="field tap" data-a="todoDone"><label>Include completed tasks</label><span style="flex:1"></span><span class="switch ${s.includeDone ? 'on' : ''}"></span></div></div>
    <div style="margin-top:14px"><button class="btn" data-a="todoImport" ${picked && !s.busy ? '' : 'disabled'}>${s.busy ? esc(s.busy) : `Import ${picked || ''} list${picked === 1 ? '' : 's'}`}</button></div>
    <p class="hint">New lists start as just yours. Use Sharing afterwards to choose who else sees them.</p>`;
  return html;
}
async function graph(token, url) {
  const r = await fetch(url.startsWith('http') ? url : 'https://graph.microsoft.com/v1.0' + url, { headers: { Authorization: 'Bearer ' + token, Prefer: 'outlook.timezone="Europe/London"' } });
  if (r.status === 401 || r.status === 403) throw new Error('That token has expired or doesn’t have Tasks.Read — copy a fresh one from Graph Explorer.');
  if (!r.ok) throw new Error('Microsoft returned an error (' + r.status + '). Try again in a minute.');
  return r.json();
}
async function graphAll(token, url) {
  const out = [];
  for (let next = url; next;) { const j = await graph(token, next); out.push(...(j.value || [])); next = j['@odata.nextLink']; }
  return out;
}
const stripHtml = (h) => { const d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\n{3,}/g, '\n\n').trim(); };
function guessType(name) {
  const n = name.toLowerCase();
  if (/shop|grocer|tesco|sainsbury|asda|aldi|lidl|waitrose|morrisons|food/.test(n)) return 'shopping';
  if (/work|job|office|cloudbass|project/.test(n)) return 'work';
  if (/christmas|xmas|gift|present|birthday|wedding|christening|baby shower|wish ?list/.test(n)) return 'christmas';
  if (/pack|holiday|trip|travel/.test(n)) return 'packing';
  return 'todo';
}
function rowsFromTask(t, l, pos, includeDone) {
  const done = t.status === 'completed';
  if (done && !includeDone) return [];
  const notesRaw = t.body?.content ? (t.body.contentType === 'html' ? stripHtml(t.body.content) : t.body.content.trim()) : '';
  const extra = { done, done_by: done ? S.me : null, done_at: done ? (t.completedDateTime?.dateTime ? t.completedDateTime.dateTime.slice(0, 19) + 'Z' : new Date().toISOString()) : null, due: t.dueDateTime?.dateTime ? t.dueDateTime.dateTime.slice(0, 10) : null, priority: t.importance === 'high' ? 1 : 0, notes: notesRaw || null, position: pos };
  let text = (t.title || '').trim() || 'Untitled';
  if (l.type === 'shopping') { const p = parseQty(text); text = p.text; extra.quantity = p.qty || null; extra.category = guessAisle(p.text); }
  if (l.type === 'work') extra.status = done ? 'done' : 'todo';
  if (l.type === 'packing') extra.data = { bag: 'shared' };
  if (l.type === 'christmas') { extra.data = {}; extra.done = false; extra.done_by = null; extra.done_at = null; }
  const steps = t.checklistItems || [];
  if (steps.length && !TYPES[l.type].sub) extra.notes = [notesRaw, steps.map((c) => (c.isChecked ? '✓ ' : '• ') + c.displayName).join('\n')].filter(Boolean).join('\n\n');
  const parent = newItem(l, text, extra);
  const rows = [parent];
  if (steps.length && TYPES[l.type].sub) steps.forEach((c, i) => rows.push(newItem(l, c.displayName, { parent_id: parent.id, done: !!c.isChecked, done_by: c.isChecked ? S.me : null, position: pos + (i + 1) / 1000 })));
  return rows;
}
/* ---------- Outlook → Work list ---------- */
// Tasks go to Mike's main daily list, "Ongoing Work To-Do List", when it exists; otherwise any Work list
const outlookKey = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const outlookTarget = () => S.data.lists.find((x) => outlookKey(x.title) === 'ongoingworktodolist') || S.data.lists.find((x) => outlookKey(x.title).includes('ongoingwork')) || null;
const outlookShowsOn = (l) => { const t = outlookTarget(); return t ? t.id === l.id : l.type === 'work'; };
async function loadOutlook() {
  if (DEMO || !S.me) return;
  try { S.outlook = await store.outlook('overview'); } catch (e) { console.warn('Outlook', e.message); S.outlook = null; }
  render(); renderSheets(true);
}
function outlookBar(l) {
  const O = S.outlook;
  if (DEMO || !O || !O.configured || !outlookShowsOn(l)) return '';
  if (!O.connected) return `<div class="ob-bar"><span class="ob-ico">O</span><div class="ob-txt"><b>Outlook</b><span>Turn work emails that need action into tasks here.</span></div><button class="ob-go" data-a="outlookConnect">Connect</button></div>`;
  const a = O.account || {};
  const sub = S.outlookBusy ? esc(S.outlookBusy) : a.last_error ? `<span style="color:var(--red)">${esc(a.last_error)}</span>` : a.last_pull ? `Last checked ${timeAgo(a.last_pull)}` : '“Act now” and “Needs a reply” emails become tasks.';
  return `<div class="ob-bar"><span class="ob-ico">O</span><div class="ob-txt"><b>Outlook</b><span>${sub}</span></div><button class="ob-go" data-a="outlookPull" data-id="${l.id}" ${S.outlookBusy ? 'disabled' : ''}>${S.outlookBusy ? 'Working…' : 'Pull from inbox'}</button></div>`;
}
function outlookRow() {
  const O = S.outlook;
  if (DEMO || !O || !O.configured) return '';
  const tile = `<span class="tile-icon sm" style="--c:#0F6CBD">${icon('inbox', 18)}</span>`;
  if (!O.connected) return `<div class="row tap" data-a="outlookConnect">${tile}<div class="row-main"><div class="row-title">Connect work Outlook</div><div class="row-sub">Emails that need action become Work tasks</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`;
  const a = O.account || {};
  return `<div class="row">${tile}<div class="row-main" style="cursor:default"><div class="row-title">Outlook</div><div class="row-sub">${esc(a.ms_email || 'Connected')}${O.ai ? '' : ' · <span style="color:var(--red)">Claude API key missing</span>'}</div></div><button class="link-btn danger" style="margin:0" data-a="outlookDisconnect">Disconnect</button></div>`;
}
function outlookSheet(s) {
  const l = getList(s.listId);
  const P = s.tasks || [];
  const n = P.filter((p) => p.pick).length;
  const days = `<div class="seg small" style="margin:0 0 12px">${[1, 3, 7].map((d) => `<button class="${s.days === d ? 'on' : ''}" data-a="outlookDays" data-v="${d}">${d === 1 ? 'Last day' : `Last ${d} days`}</button>`).join('')}</div>`;
  let body;
  if (s.busy) body = `<div class="empty"><div class="spinner"></div>${esc(s.busy)}</div>`;
  else if (s.error) body = `<div class="empty" style="color:var(--red)">${esc(s.error)}</div>`;
  else if (!P.length) body = `<div class="empty"><div class="big">Inbox clear</div>Nothing from the last ${s.days === 1 ? 'day' : s.days + ' days'} needs a new task.${s.read === 0 ? '' : ` (${s.read} emails checked.)`}</div>`;
  else body = `<p class="hint" style="margin-top:0">${P.length} suggestion${P.length === 1 ? '' : 's'} from ${s.read} email${s.read === 1 ? '' : 's'}. Untick anything you don’t want, change the priority or date, then add.</p>
    <div class="group">${P.map((p, i) => `<div class="row ob-item ${p.pick ? '' : 'off'}">
      <button class="check ${p.pick ? 'on' : ''}" data-a="outlookPick" data-i="${i}" aria-label="Include"></button>
      <div class="row-main" style="cursor:default"><div class="row-title">${esc(p.text)}</div><div class="row-sub">${esc(p.why)}</div>
        <div class="ob-meta"><select data-change="outlookPri" data-i="${i}" aria-label="Priority">${[3, 2, 1, 0].map((v) => `<option value="${v}" ${v === p.pri ? 'selected' : ''}>${PRI_BANDS.find((b) => b[0] === v)[1]}</option>`).join('')}</select>
        <input type="date" value="${p.due}" data-change="outlookDue" data-i="${i}" aria-label="Due date"><span>${esc(p.from)}${p.ids.length > 1 ? ` · ${p.ids.length} emails` : ''}</span></div></div></div>`).join('')}</div>`;
  return head('From your inbox', '<span></span>') + days + body +
    (P.length && !s.busy ? `<button class="btn" style="margin-top:16px" data-a="outlookAdd" ${n ? '' : 'disabled'}>${n ? `Add ${n} task${n === 1 ? '' : 's'} to ${esc(l ? l.title : 'your list')}` : 'Tick a task to add it'}</button>` : '');
}
async function outlookRun(s) {
  s.busy = `Reading your inbox and sorting it…`; s.error = ''; renderSheets(true);
  S.outlookBusy = 'Checking your inbox…'; render();
  const known = S.data.items.filter((i) => i.list_id === s.listId && Array.isArray(i.data?.email_ids)).flatMap((i) => i.data.email_ids);
  try {
    const r = await store.outlook('pull', { days: s.days, known });
    s.tasks = (r.tasks || []).map((t) => ({ ...t, pick: true })); s.read = r.read;
  } catch (e) { s.error = e.message; }
  s.busy = false; S.outlookBusy = null;
  renderSheets(true); loadOutlook();
}

/* ---------- Microsoft To Do sync ---------- */
function todoRow() {
  const T = S.todo;
  const tile = `<span class="tile-icon sm" style="--c:#2564CF">${icon('check', 18)}</span>`;
  if (DEMO || !T || !T.configured) {
    return `<div class="row tap" data-a="openImport" data-tab="todo">${tile}<div class="row-main"><div class="row-title">Import from Microsoft To Do</div><div class="row-sub">Whole lists, with dates and steps</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`;
  }
  if (!T.connected) {
    return `<div class="row tap" data-a="todoAuth">${tile}<div class="row-main"><div class="row-title">Connect Microsoft To Do</div><div class="row-sub">Sign in once, then link lists or use #tags</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`;
  }
  const a = T.account || {};
  const sub = a.last_error ? `<span style="color:var(--red)">${esc(a.last_error)}</span>` : a.last_sync ? `Synced ${timeAgo(a.last_sync)} · ${T.links.length} link${T.links.length === 1 ? '' : 's'}` : 'Connected';
  return `<div class="row tap" data-a="todoOpen">${tile}<div class="row-main"><div class="row-title">Microsoft To Do</div><div class="row-sub">${sub}</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`;
}
const SYNCABLE = ['todo', 'work', 'shopping', 'packing'];
function todoTargetOptions(s, nameForNew) {
  const lists = S.data.lists.filter((l) => SYNCABLE.includes(l.type));
  return `<option value="new" ${s.target === 'new' ? 'selected' : ''}>${nameForNew ? `New list – ${esc(nameForNew)}` : 'New list'}</option>${lists.map((l) => `<option value="${l.id}" ${s.target === l.id ? 'selected' : ''}>${esc(l.title)}</option>`).join('')}`;
}
function todoTargetFields(s, nameForNew) {
  return `<div class="group"><div class="field"><label>Put into</label><select data-change="todoField" data-f="target">${todoTargetOptions(s, nameForNew)}</select></div>
    ${s.target === 'new' ? `<div class="field"><label>List type</label><select data-change="todoField" data-f="newType">${SYNCABLE.map((t) => `<option value="${t}" ${s.newType === t ? 'selected' : ''}>${TYPES[t].name}</option>`).join('')}</select></div>` : ''}</div>`;
}
const modeSeg = (s) => `<div class="group" style="margin-top:12px"><div class="field col"><label>How it stays in step</label><div class="seg">${[['0', 'Import only'], ['1', 'Two-way']].map(([v, l]) => `<button class="${(s.twoWay ? '1' : '0') === v ? 'on' : ''}" data-a="todoMode" data-v="${v}">${l}</button>`).join('')}</div></div></div>
  <p class="hint">${s.twoWay ? 'Changes in either app show up in both — ticks, edits, new items and deletions.' : 'New and changed tasks come across from To Do. Changes here don’t go back to To Do.'}</p>`;
/* ---------- Alexa ---------- */
const ALEXA_SAYS = [
  ['Add milk and bread', 'goes on the shared shopping list'],
  ['Add book the MOT to my to do list', ''],
  ['What’s on the shopping list?', 'shows it on the Echo Show — tap to tick'],
  ['Tick off eggs', ''],
  ['What’s for dinner tomorrow?', ''],
  ['We’re having lasagne for dinner on Friday', ''],
  ['I’m out for dinner on Thursday', 'needs your voice linked'],
  ['What have I got to do?', 'your tasks due this week'],
  ['How long until Center Parcs?', 'a live countdown on the Show'],
  ['What’s on today?', 'dinner, tasks, shopping and countdown at a glance'],
];
/* ---------- Theme page ---------- */
const THEME_KEYS = [['accent', 'Accent', 'Buttons, ticks and highlights'], ['bgL', 'Background', 'Light mode'], ['cardL', 'Cards', 'Light mode'], ['bgD', 'Background', 'Dark mode'], ['cardD', 'Cards', 'Dark mode']];
function themePreview(t, darkMode) {
  const bg = darkMode ? t.bgD : t.bgL, card = darkMode ? t.cardD : (t.cardL || '#FFFFFF');
  const fg = isLight(card) || card.toLowerCase() === '#ffffff' ? '#111' : '#fff';
  const sub = fg === '#111' ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.5)';
  return `<div class="tprev" style="background:${bg}">
    <div class="tp-h" style="color:${fg === '#111' && !isLight(bg) ? '#fff' : isLight(bg) ? '#111' : '#fff'}">Lists</div>
    <div class="tp-card" style="background:${card};color:${fg}">
      <div class="tp-row"><i style="border-color:${t.accent};background:${t.accent}"></i><span>Milk</span></div>
      <div class="tp-row"><i style="border-color:${sub}"></i><span>Book the MOT</span><b style="color:${sub}">Fri</b></div>
    </div>
    <div class="tp-btn" style="background:${t.accent};color:${ink(t.accent)}">Add</div>
    <div class="tp-mode" style="color:${isLight(bg) ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.5)'}">${darkMode ? 'Dark' : 'Light'}</div>
  </div>`;
}
function themesSheet() {
  const cur = pref('theme', 'classic'), t = currentTheme(), c = customTheme();
  const tiles = Object.entries(THEMES).map(([k, x]) => `<button class="ttile ${cur === k ? 'on' : ''}" data-a="setTheme" data-v="${k}">
      <span class="tt-sw"><i style="background:${x.bgL}"></i><i style="background:${x.bgD}"></i><b style="background:${x.accent}"></b></span>${x.name}</button>`).join('');
  const own = `<button class="ttile ${cur === 'custom' ? 'on' : ''}" data-a="setTheme" data-v="custom"><span class="tt-sw"><i style="background:${c.bgL}"></i><i style="background:${c.bgD}"></i><b style="background:${c.accent}"></b></span>Your own</button>`;
  const pickers = THEME_KEYS.map(([k, label, hint]) => `<label class="field tcol"><span class="tc-l"><b>${label}</b><small>${hint}</small></span><span class="tc-sw" style="--c:${c[k]}"><input type="color" value="${c[k]}" data-change="themeColour" data-k="${k}" aria-label="${label} — ${hint}"></span></label>`).join('');
  return head('Theme', '<span></span>') + `
    <div class="tprevs">${themePreview(t, false)}${themePreview(t, true)}</div>
    <div class="section-label">Presets</div>
    <div class="ttiles">${tiles}${own}</div>
    <div class="section-label"><span>Your own colours</span>${pref('custom', null) ? '<button data-a="themeReset">Reset</button>' : ''}</div>
    <div class="group">${pickers}</div>
    <p class="hint">Tap a colour to change it — the app updates as you go. Text switches between black and white to suit the background, and a card colour that clashes is softened so it stays readable. ${cur !== 'custom' ? '<button class="link-btn" style="display:inline;margin:0;padding:0" data-a="themeCustomFrom">Start from the current theme</button>' : ''}</p>
    <p class="hint">Saved on this phone, so everyone in the family can have their own.</p>`;
}
function alexaSheet(s) {
  const left = s.expires ? Math.max(0, Math.round((s.expires - Date.now()) / 60000)) : 0;
  const linked = s.linked === undefined ? '' : s.linked
    ? `<div class="row"><span class="tile-icon sm" style="--c:#30D158">${icon('check', 18)}</span><div class="row-main" style="cursor:default"><div class="row-title">Alexa knows your voice</div><div class="row-sub">Your own lists and tasks work by voice</div></div><button class="link-btn danger" style="margin:0" data-a="alexaForget">Forget</button></div>`
    : `<div class="row"><span class="tile-icon sm" style="--c:#8E8E93">${icon('person', 18)}</span><div class="row-main" style="cursor:default"><div class="row-title">Not linked yet</div><div class="row-sub">Until then Alexa only uses lists the whole family shares</div></div></div>`;
  return head('Alexa', '<span></span>') + `
    <p class="hint" style="margin-top:0">Start with <b>“Alexa, ask family lists…”</b> then say what you want.</p>
    ${s.missing ? '<p class="hint" style="color:var(--red)">Alexa isn’t set up in Supabase yet — run <b>supabase/alexa.sql</b> first.</p>' : ''}
    <div class="section-label">Your voice</div>
    <div class="group">${linked}
      ${s.code ? `<div class="alexa-code"><div class="code">${s.code.split('').join(' ')}</div><p>Say <b>“Alexa, ask family lists, my code is ${s.code}”</b>.<br>Works once, for ${left} more minute${left === 1 ? '' : 's'}.</p></div>`
        : `<div class="row tap" data-a="alexaCode"><span class="tile-icon sm" style="--c:#1AA3D9">${icon('voice', 18, 2.2)}</span><div class="row-main"><div class="row-title">${s.linked ? 'Link again' : 'Link my voice'}</div><div class="row-sub">Get a 4-digit code to say to Alexa</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`}
    </div>
    <p class="hint">First, in the Alexa app on your phone, set up <b>Voice ID</b> for yourself and turn on <b>Personalise skills</b>. Then get a code and say it to any Echo.</p>
    <a class="btn secondary" style="display:block;text-align:center;margin-top:18px;text-decoration:none" href="alexa-guide.html">Open the full Alexa guide</a>
    <div class="section-label">Things to say</div>
    <div class="group">${ALEXA_SAYS.map(([t, sub]) => `<div class="row"><div class="row-main" style="cursor:default"><div class="row-title">“${t}”</div>${sub ? `<div class="row-sub">${sub}</div>` : ''}</div></div>`).join('')}</div>
    <p class="hint">Gift lists and the budget are never available through Alexa — so no surprises get spoiled.</p>`;
}
async function loadAlexa() {
  const s = topSheet();
  if (DEMO) { s.linked = false; return renderSheets(); }
  const { data, error } = await store.sb.from('alexa_voices').select('person_id');
  if (error) s.missing = true; else s.linked = data.length > 0;
  renderSheets();
}
function todoSheet(s) {
  const T = S.todo || {};
  const busyBtn = (label, a, disabled = false) => `<div style="margin-top:16px"><button class="btn" data-a="${a}" ${s.busy || disabled ? 'disabled' : ''}>${s.busy ? esc(s.busy) : label}</button></div>`;
  if (s.mode === 'home') {
    const a = T.account || {};
    const groups = [];
    for (const k of T.links || []) {
      const l = getList(k.list_id);
      const to = l ? esc(l.title) : 'a list';
      if (k.kind === 'task') {
        const g = groups.find((x) => x.kind === 'task' && x.list_id === k.list_id);
        if (g) { g.ids.push(k.id); continue; }
        groups.push({ kind: 'task', list_id: k.list_id, ids: [k.id], title: `Picked tasks → ${to}`, sub: 'Two-way' });
      } else if (k.kind === 'tag') groups.push({ kind: 'tag', ids: [k.id], title: `#${esc(k.tag)} → ${to}`, sub: k.two_way ? 'Two-way' : 'Import only' });
      else groups.push({ kind: 'list', ids: [k.id], title: `${esc(k.todo_list_name || 'To Do list')} → ${to}`, sub: k.two_way ? 'Two-way' : 'Import only' });
    }
    groups.forEach((g) => { if (g.kind === 'task') g.title = `${g.ids.length} picked task${g.ids.length === 1 ? '' : 's'} → ${esc(getList(g.list_id)?.title || 'a list')}`; });
    return head('Microsoft To Do', '<span></span>') + `
      <div class="group"><div class="row"><span class="tile-icon" style="--c:#2564CF">${icon('check', 22)}</span><div class="row-main" style="cursor:default"><div class="row-title">${esc(a.ms_name || 'Connected')}</div><div class="row-sub">${esc(a.ms_email || '')}</div></div></div>
        <div class="row"><div class="row-main" style="cursor:default"><div class="row-sub" style="margin:0">${a.last_error ? `<span style="color:var(--red)">${esc(a.last_error)}</span>` : a.last_sync ? `Last synced ${timeAgo(a.last_sync)}. Syncs every 10 minutes and when you open the app.` : 'Not synced yet.'}</div></div>
        ${a.last_error ? '<button class="link-btn" data-a="todoAuth">Reconnect</button>' : `<button class="link-btn" data-a="todoSync" ${s.busy ? 'disabled' : ''}>${s.busy ? 'Syncing…' : 'Sync now'}</button>`}</div></div>
      <div class="section-label">Linked</div>
      <div class="group">${groups.length ? groups.map((g) => `<div class="row tap" data-a="todoUnlink" data-ids="${g.ids.join(',')}"><div class="row-main"><div class="row-title" style="font-size:16px">${g.title}</div><div class="row-sub">${g.sub}</div></div><span class="link-btn" style="color:var(--red);padding:0">Unlink</span></div>`).join('') : '<div class="row"><div class="row-main muted" style="cursor:default">Nothing linked yet</div></div>'}</div>
      <div class="stack-gap" style="margin-top:16px">
        <button class="btn secondary" data-a="todoMode2" data-v="link">${icon('list', 20)} Link a whole To Do list</button>
        <button class="btn secondary" data-a="todoMode2" data-v="pick">${icon('check', 20)} Pick tasks to bring across</button>
        <button class="btn secondary" data-a="todoMode2" data-v="tag"># Use a tag</button>
        <button class="btn danger" data-a="todoDisconnect">Disconnect Microsoft To Do</button>
      </div>
      <p class="hint">Unlinking or disconnecting stops syncing. Anything already brought across stays in McGaw Lists.</p>`;
  }
  const backBtn = '<button class="txt" data-a="todoMode2" data-v="home">Back</button>';
  if (s.mode === 'link' || s.mode === 'pick') {
    if (!s.msLists) return head(s.mode === 'link' ? 'Link a list' : 'Pick tasks', backBtn) + '<div class="empty">Loading your To Do lists…</div>';
    const cur = s.msLists.find((L) => L.id === s.msList);
    let html = head(s.mode === 'link' ? 'Link a list' : 'Pick tasks', backBtn) + `
      <div class="section-label" style="margin-top:4px">From To Do</div>
      <div class="group">${s.msLists.map((L) => `<div class="row tap" data-a="todoChooseList" data-id="${esc(L.id)}"><button class="check ${s.msList === L.id ? 'on' : ''}" style="--c:var(--accent)" tabindex="-1"></button><div class="row-main"><div class="row-title">${esc(L.name)}</div>${L.main ? '<div class="row-sub">Your main Tasks list</div>' : ''}</div></div>`).join('')}</div>`;
    if (!cur) return html;
    if (s.mode === 'pick') {
      if (!s.tasks) return html + '<div class="empty">Loading tasks…</div>';
      const all = s.tasks.length && s.tasks.every((t) => s.picked.includes(t.id));
      html += `<div class="section-label"><span>Tasks (${s.tasks.length})</span>${s.tasks.length ? `<button data-a="todoPickAll">${all ? 'Clear' : 'Select all'}</button>` : ''}</div>
        <div class="group">${s.tasks.length ? s.tasks.map((t) => `<div class="row tap" data-a="todoPickTask" data-id="${esc(t.id)}"><button class="check ${s.picked.includes(t.id) ? 'on' : ''}" style="--c:var(--accent)" tabindex="-1"></button><div class="row-main"><div class="row-title" style="font-size:16px">${esc(t.title)}</div>${t.due || t.important ? `<div class="row-meta">${t.important ? `<span class="flag">${icon('flag', 13, 2.4)}</span>` : ''}${t.due ? `<span class="pill">${fmtDue(t.due)}</span>` : ''}</div>` : ''}</div></div>`).join('') : '<div class="row"><div class="row-main muted">No open tasks in this list</div></div>'}</div>
        <div class="section-label">Where to</div>${todoTargetFields(s, cur.name)}
        <div class="group" style="margin-top:12px"><div class="field tap" data-a="todoKeep"><label>Keep them linked</label><span style="flex:1"></span><span class="switch ${s.keepLinked ? 'on' : ''}"></span></div></div>
        <p class="hint">${s.keepLinked ? 'Ticks and edits stay in step both ways for these tasks.' : 'A one-off copy. To Do won’t change afterwards.'}</p>
        ${busyBtn(`Bring across ${s.picked.length || ''} task${s.picked.length === 1 ? '' : 's'}`, 'todoDoPick', !s.picked.length)}`;
      return html;
    }
    html += `<div class="section-label">Where to</div>${todoTargetFields(s, cur.name)}${modeSeg(s)}${busyBtn('Link list', 'todoDoLink')}`;
    return html;
  }
  if (s.mode === 'tag') {
    return head('Use a tag', backBtn) + `
      <p class="hint" style="margin:0 4px 12px">Add a tag to any task in To Do, from any list, and it appears here automatically. Siri works too: “Add ‘fix the gate #jobs’ to my To Do”.</p>
      <div class="group"><div class="field"><label>Tag</label><input id="todo-tag" value="${esc(s.tag || '')}" placeholder="#family" autocapitalize="off" autocorrect="off" data-input="todoTag"></div></div>
      <div class="section-label">Where to</div>${todoTargetFields(s, s.tag ? s.tag.replace(/^#/, '') : '')}${modeSeg(s)}${busyBtn('Save tag', 'todoDoTag')}`;
  }
  return head('Microsoft To Do', '<span></span>');
}
let todoLoading = null, lastTodoSync = 0;
async function loadTodo(runSync) {
  if (DEMO || !S.me) return;
  if (todoLoading) return todoLoading;
  todoLoading = (async () => {
    try {
      S.todo = await store.todo('overview');
      render();
      const stale = S.todo.connected && S.todo.links.length && Date.now() - lastTodoSync > 3 * 60 * 1000;
      if (runSync && stale) {
        lastTodoSync = Date.now();
        const r = await store.todo('sync').catch((e) => { console.warn(e); return null; });
        S.todo = await store.todo('overview');
        if (r && r.changes) await reload(); else render();
      }
    } catch (e) { console.warn('To Do', e.message); S.todo = S.todo || null; }
    todoLoading = null;
  })();
  return todoLoading;
}
async function todoRun(label, fn) {
  const s = topSheet();
  if (s) { s.busy = label; renderSheets(true); }
  try { return await fn(); }
  catch (e) { toast(e.message); return null; }
  finally { if (s) { s.busy = false; renderSheets(true); } }
}
function todoTargetPayload(s, name) {
  return s.target === 'new' ? { listId: 'new', newTitle: name, newType: s.newType } : { listId: s.target };
}

function installSheet() {
  return head('Add to Home Screen', '<span></span>') + `
    <div class="group" style="margin-top:6px"><ol class="steps">
      <li>Open this page in <b>Safari</b> on your iPhone.</li>
      <li>Tap the <b>Share</b> button (square with an arrow).</li>
      <li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>
      <li>Open <b>McGaw Lists</b> from your Home Screen and sign in.</li>
      <li>Go to <b>Family → Notifications</b> and tap <b>Allow</b>.</li>
    </ol></div>
    <p class="hint">iPhones only allow notifications for web apps that have been added to the Home Screen (iOS 16.4 or later).</p>`;
}
function passwordSheet() {
  return head('Set a new password', '<span></span>', '<span></span>') + `
    <div class="login" style="min-height:0;padding:10px 0"><div class="group">${pwRow('pw-new', 'New password (8+ characters)', 'new-password')}</div>
    <div style="margin-top:14px"><button class="btn" data-a="savePassword">Save password</button></div></div>`;
}

/* ============================================================
   Actions
   ============================================================ */
const A = {
  wxRefresh: () => wxFetch(true),
  go: (el) => { if (S.sheets.length) { S.sheets = []; } go(el.dataset.h); },
  filter: (el) => { S.filter = el.dataset.k; render(); },
  toggleUi: (el) => { S.ui[el.dataset.k] = !ui(el.dataset.k, el.dataset.k.startsWith('showDone') ? getList(el.dataset.k.slice(9))?.type === 'shopping' : el.dataset.k.startsWith('showPast')); render(); },
  setWorkSort: (el) => { setPref('workSort', el.dataset.v); render(); },
  setWorkView: (el) => { setPref('workView', el.dataset.v); render(); },
  setMineView: (el) => { setPref('mineView', el.dataset.v); render(); },
  setWorkDue: (el) => { const k = 'wdue-' + el.dataset.id; S.ui[k] = el.dataset.v && ui(k, '') === el.dataset.v ? '' : el.dataset.v; qaRedraw(el.dataset.id); },
  qaWho: (el) => { const l = getList(el.dataset.id), m = el.dataset.m, w = qaWho(l); S.ui['qbuyer-' + l.id] = ''; S.ui['qwho-' + l.id] = w.includes(m) ? w.filter((x) => x !== m) : l.type === 'christmas' ? [m] : [...w, m]; qaRedraw(l.id); },
  setMineScope: (el) => { setPref('mineScope', el.dataset.v); render(); },
  setEach: async (el) => { const it = getItem(el.dataset.id); await upd('items', { id: it.id }, { data: { ...(it.data || {}), each: el.dataset.v === '1' } }); renderSheets(true); },
  tickFor: async (el) => { const it = getItem(el.dataset.id); await tickPart(it, getList(it.list_id), el.dataset.m); renderSheets(true); },
  finishAll: async (el) => { const it = getItem(el.dataset.id); await finishAll(it, getList(it.list_id), !it.done); renderSheets(true); },
  qaAddBtn: (el) => { const q = document.getElementById('qa-' + el.dataset.id); if (q && q.value.trim()) ENTER.quickAdd(q); else if (q) q.focus(); },
  // Open the date picker (laptops don't open it from a hidden field, so ask for it directly)
  qaPickDate: (el) => {
    const inp = el.querySelector('input[type=date]');
    if (!inp) return;
    try { inp.showPicker(); } catch { inp.style.pointerEvents = 'auto'; inp.focus(); inp.click(); }
  },
  qaPri: (el) => { S.ui['qpri-' + el.dataset.id] = +el.dataset.v; qaRedraw(el.dataset.id); },
  qaStatus: (el) => { S.ui['qst-' + el.dataset.id] = el.dataset.v; qaRedraw(el.dataset.id); },
  qaWhoNone: (el) => { S.ui['qwho-' + el.dataset.id] = []; S.ui['qbuyer-' + el.dataset.id] = ''; qaRedraw(el.dataset.id); },
  qaBuyerName: (el) => { const k = 'qbuyer-' + el.dataset.id; S.ui[k] = ui(k, '') === el.dataset.n ? '' : el.dataset.n; S.ui['qwho-' + el.dataset.id] = []; qaRedraw(el.dataset.id); },
  setUi: (el) => { const v = el.dataset.v; S.ui[el.dataset.k] = v === '1' ? true : v === '0' ? false : v; render(); const q = document.querySelector('.quick input'); if (q && el.dataset.k.match(/^(for|bag)-/)) q.focus(); },
  closeSheet: () => closeSheet(),
  restorePast: async (el) => {
    const i = S.data.items.find((x) => x.id === el.dataset.id);
    if (!i) return;
    const q = document.getElementById('qa-' + i.list_id);
    const typed = q && q.value.trim() ? parseQty(q.value.trim()).qty : null;
    if (q) q.value = '';
    await restorePast(i, typed || null);
  },
  forgetPast: (el) => del('items', { id: el.dataset.id }),
  noticeTile: () => { const l = S.data.lists.find((x) => x.type === 'notice'); l ? go('#/list/' + l.id) : A.newList({ dataset: { type: 'notice' } }); },

  newList: (el) => {
    const type = el.dataset?.type || 'shopping';
    openSheet({ kind: 'newList', draft: { type, title: TYPES[type].title, colour: TYPES[type].colour, share: {}, touched: false } });
  },
  nlOccasion: (el) => { const d = topSheet().draft; d.title = el.dataset.v === 'Birthday' ? '’s birthday' : el.dataset.v; d.touched = true; renderSheets(true); if (el.dataset.v === 'Birthday') setTimeout(() => { const i = $('#nl-title'); if (i) { i.focus(); i.setSelectionRange(0, 0); } }, 50); },
  pickType: (el) => { const d = topSheet().draft; d.type = el.dataset.t; if (!d.touched) d.title = TYPES[d.type].title; d.colour = TYPES[d.type].colour; renderSheets(true); },
  nlColour: (el) => { topSheet().draft.colour = el.dataset.c; renderSheets(true); },
  nlShare: (el) => { const d = topSheet().draft; if (el.dataset.v === 'off') delete d.share[el.dataset.m]; else d.share[el.dataset.m] = el.dataset.v; renderSheets(true); },
  nlAllAdmin: () => { const d = topSheet().draft; const others = membersSorted().filter((m) => m.id !== S.me); const all = others.every((m) => d.share[m.id] === 'admin'); others.forEach((m) => { if (all) d.share[m.id] = 'member'; else d.share[m.id] = 'admin'; }); renderSheets(true); },
  createList: async () => {
    const d = topSheet().draft;
    if (!d.title.trim()) return;
    const id = uid();
    const settings = d.type === 'meals' ? { slots: ['dinner'] } : d.type === 'watch' ? { have: [...DEFAULT_HAVE] } : {};
    if (d.type === 'sleep') d.share = {};
    if (d.type === 'watch' || d.type === 'diary') d.share = Object.fromEntries(membersSorted().filter((m) => m.id !== S.me).map((m) => [m.id, 'admin']));
    S.sheets = [];
    await ins('lists', { id, type: d.type, title: d.title.trim(), colour: d.colour, owner: S.me, settings, created_at: new Date().toISOString() });
    const rows = Object.entries(d.share).map(([member, role]) => ({ list_id: id, member, role, added_by: S.me, added_at: new Date().toISOString() }));
    if (rows.length) await ins('list_access', rows);
    go('#/list/' + id);
  },

  share: (el) => { if (topSheet()?.kind === 'listMenu') S.sheets.pop(); openSheet({ kind: 'share', id: el.dataset.id }); },
  shareSet: async (el) => {
    const l = getList(topSheet().id), m = el.dataset.m, v = el.dataset.v;
    const cur = accessOf(l.id).find((a) => a.member === m);
    if (v === 'off') { if (cur) await del('list_access', { list_id: l.id, member: m }); }
    else if (!cur) await ins('list_access', { list_id: l.id, member: m, role: v, added_by: S.me, added_at: new Date().toISOString() });
    else if (cur.role !== v) await upd('list_access', { list_id: l.id, member: m }, { role: v });
    renderSheets(true);
  },
  shareAllAdmin: async (el) => {
    const l = getList(el.dataset.id);
    for (const m of membersSorted().filter((x) => x.id !== l.owner)) {
      const cur = accessOf(l.id).find((a) => a.member === m.id);
      if (!cur) await ins('list_access', { list_id: l.id, member: m.id, role: 'admin', added_by: S.me, added_at: new Date().toISOString() });
      else if (cur.role !== 'admin') await upd('list_access', { list_id: l.id, member: m.id }, { role: 'admin' });
    }
    renderSheets(true);
  },
  leaveList: async (el) => {
    const l = getList(el.dataset.id);
    if (!await ask(`Leave “${l.title}”? You won’t see it any more unless ${memberName(l.owner)} adds you back.`, 'Leave', true)) return;
    S.sheets = []; go('#/');
    await del('list_access', { list_id: l.id, member: S.me });
  },
  listMenu: (el) => openSheet({ kind: 'listMenu', id: el.dataset.id }),
  exportList: (el) => openSheet({ kind: 'export', listId: el.dataset.id, mode: 'open', sel: {}, prices: true, links: true }),
  exMode: (el) => { const s = topSheet(); s.mode = el.dataset.v; if (s.mode === 'pick' && !Object.keys(s.sel).length) { const l = getList(s.listId); exportPool(l).forEach((i) => { s.sel[i.id] = exportOpen(l, i); }); } renderSheets(true); },
  exOpt: (el) => { const s = topSheet(); s[el.dataset.k] = !s[el.dataset.k]; renderSheets(true); },
  exSel: (el) => { const s = topSheet(); s.sel[el.dataset.id] = !s.sel[el.dataset.id]; renderSheets(true); },
  exPickAll: () => { const s = topSheet(), pool = exportPool(getList(s.listId)); const on = !pool.every((i) => s.sel[i.id]); pool.forEach((i) => { s.sel[i.id] = on; }); renderSheets(true); },
  exPickOpen: () => { const s = topSheet(), l = getList(s.listId); exportPool(l).forEach((i) => { s.sel[i.id] = exportOpen(l, i); }); renderSheets(true); },
  exCopy: async () => { const s = topSheet(); try { await navigator.clipboard.writeText(exportText(getList(s.listId), s)); toast('Copied — paste it anywhere'); } catch { toast('Couldn’t copy'); } },
  exWhatsApp: () => { const s = topSheet(); window.open(`https://wa.me/?text=${encodeURIComponent(exportText(getList(s.listId), s))}`, '_blank', 'noopener'); },
  exShare: async () => { const s = topSheet(), l = getList(s.listId); try { await navigator.share({ title: l.title, text: exportText(l, s) }); } catch { /* cancelled */ } },
  listColour: (el) => upd('lists', { id: el.dataset.id }, { colour: el.dataset.c }),
  slotToggle: (el) => {
    const l = getList(el.dataset.id);
    const cur = l.settings?.slots?.length ? l.settings.slots : ['dinner'];
    let next = cur.includes(el.dataset.s) ? cur.filter((x) => x !== el.dataset.s) : [...cur, el.dataset.s];
    next = Object.keys(SLOTS).filter((k) => next.includes(k));
    if (!next.length) return toast('Keep at least one meal');
    upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), slots: next } });
  },
  deleteList: async (el) => {
    const l = getList(el.dataset.id);
    if (!await ask(`Delete “${l.title}” for everyone? This can’t be undone.`, 'Delete', true)) return;
    S.sheets = []; go('#/');
    await del('lists', { id: l.id });
  },
  clearDone: async (el) => {
    const l = getList(el.dataset.id);
    const done = itemsOf(l.id).filter((i) => i.done && (isAdmin(l) || i.created_by === S.me));
    if (!done.length) return toast('Nothing to clear');
    if (!await ask(`Remove ${done.length} completed item${done.length === 1 ? '' : 's'}?`, 'Remove', true)) return;
    if (topSheet()?.kind === 'listMenu') S.sheets.pop();
    if (l.type === 'shopping') return clearShopping(l, done);
    await binItems(done);
  },
  unpack: async (el) => {
    const l = getList(el.dataset.id);
    if (!await ask('Untick everything so you can pack again?', 'Unpack')) return;
    S.sheets = [];
    for (const i of itemsOf(l.id).filter((x) => x.done)) await upd('items', { id: i.id }, { done: false, done_by: null, done_at: null });
  },

  toggle: async (el) => {
    const it = getItem(el.dataset.id), l = getList(it.list_id);
    if (l.type === 'christmas' && !it.parent_id) {
      if (isMyWish(it)) return toast('That’s on your list — no peeking!');
      const order = ['idea', 'bought', 'wrapped'];
      if (navigator.vibrate) navigator.vibrate(8);
      return setGift(it, { status: order[(order.indexOf(giftState(it.id)) + 1) % 3] });
    }
    if (isEach(it, l)) {
      if (it.assignees.includes(S.me)) return tickPart(it, l, S.me);
      if (!await ask(it.done ? 'Mark this as not done for everyone?' : 'You’re not on this one. Mark it done for everyone?', it.done ? 'Not done' : 'Done for everyone')) return;
      return finishAll(it, l, !it.done);
    }
    const done = !it.done;
    const patch = ['todo', 'work'].includes(l.type) && !it.parent_id ? donePatch(it, l, done) : { done, done_by: done ? S.me : null, done_at: done ? new Date().toISOString() : null };
    if (l.type === 'work' && !it.parent_id) patch.status = done ? 'done' : 'todo';
    if (navigator.vibrate) navigator.vibrate(8);
    await upd('items', { id: it.id }, patch);
    if (done && it.data?.repeat) toast(`Done — back ${fmtDue(patch.data.next)}`);
    if (done) for (const c of childrenOf(it.id).filter((c) => !c.done)) await upd('items', { id: c.id }, patch.status ? { done, done_by: S.me, done_at: patch.done_at } : patch);
  },
  openItem: (el) => {
    const it = getItem(el.dataset.id);
    if (!it) return;
    const t = topSheet();
    if (t && t.kind === 'item') { t.id = it.id; t.fresh = false; renderSheets(true); return; }
    openSheet({ kind: 'item', id: it.id });
  },
  openBin: (el) => { purgeBin(); openSheet({ kind: 'bin', listId: el.dataset.id }); },
  binRestore: async (el) => { const b = (S.data.deleted_items || []).find((x) => x.id === el.dataset.id); if (b) await restoreBinned([b]); renderSheets(true); },
  binEmpty: async (el) => { const bin = binOf(el.dataset.id); if (!bin.length || !await ask(`Delete ${bin.length} item${bin.length === 1 ? '' : 's'} for good? This can’t be undone.`, 'Delete for good', true)) return; for (const b of bin) await del('deleted_items', { id: b.id }); renderSheets(true); },
  deleteItem: async (el) => {
    const it = getItem(el.dataset.id);
    const parent = it.parent_id;
    if (childrenOf(it.id).length && !await ask('Delete this and its sub-tasks?', 'Delete', true)) return;
    if (parent) topSheet().id = parent; else S.sheets.pop();
    renderSheets(true);
    await binItems([it]);
    renderSheets(true);
  },
  assign: (el) => {
    const it = getItem(el.dataset.id), m = el.dataset.m;
    const a = it.assignees.includes(m) ? it.assignees.filter((x) => x !== m) : [...it.assignees, m];
    upd('items', { id: it.id }, { assignees: a });
    renderSheets(true);
  },
  assignAll: (el) => {
    const it = getItem(el.dataset.id), l = getList(it.list_id);
    const ids = listMembers(l).map((m) => m.id);
    upd('items', { id: it.id }, { assignees: ids.every((x) => it.assignees.includes(x)) ? [] : ids });
    renderSheets(true);
  },
  setDue: async (el) => { await setItemDue(getItem(el.dataset.id), el.dataset.v || null); renderSheets(true); },
  taskCountdown: (el) => {
    const it = getItem(el.dataset.id);
    if (!it || !it.due) return;
    openSheet({ kind: 'countdown', itemId: it.id, focus: null, draft: { title: it.text, date: it.due, time: '17:00', colour: null, list_id: it.list_id, members: [], kind: 'general', style: 'flip' } });
  },
  setPriority: (el) => { upd('items', { id: el.dataset.id }, { priority: +el.dataset.v }); renderSheets(true); },
  giftBuyerName: (el) => { const it = getItem(el.dataset.id), g = giftOf(it.id) || {}; setGift(it, g.buyer_name === el.dataset.n ? { buyer: null, buyer_name: null } : { buyer_name: el.dataset.n }); renderSheets(true); },
  buyerOther: (el) => openSheet({ kind: 'buyerName', itemId: el.dataset.id || null, listId: el.dataset.l || getItem(el.dataset.id)?.list_id, focus: el.dataset.manage ? null : 'bn-name', manage: !!el.dataset.manage }),
  buyerSave: async () => {
    const s = topSheet(), name = ($('#bn-name')?.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!name) return;
    const l = getList(s.listId);
    S.sheets.pop(); renderSheets(true);
    if (s.itemId) {
      try { await setGift(getItem(s.itemId), { buyer_name: name }); }
      catch { return toast('One setup step first: run supabase/gift-buyers.sql'); }
    } else S.ui['qbuyer-' + s.listId] = name;
    if (l) await rememberBuyer(l, name);
    render(); renderSheets(true);
  },
  buyerManage: () => { const s = topSheet(); s.manage = !s.manage; s.edit = null; renderSheets(true); },
  buyerEdit: (el) => { const s = topSheet(); s.edit = el.dataset.n; renderSheets(true); setTimeout(() => $('#bn-edit')?.focus(), 50); },
  buyerRename: async () => {
    const s = topSheet(), to = ($('#bn-edit')?.value || '').trim().replace(/\s+/g, ' ').slice(0, 40), from = s.edit;
    if (!to || !from) return;
    s.edit = null;
    if (to !== from) { await renameBuyer(from, to); toast(`Renamed to ${to}`); }
    renderSheets(true); render();
  },
  buyerHide: async (el) => { await hideBuyer(el.dataset.n); toast(`${el.dataset.n} removed from suggestions`); renderSheets(true); render(); },
  buyerPick: (el) => { const s = topSheet(); const i = $('#bn-name'); if (i) i.value = el.dataset.n; A.buyerSave(); },
  giftBuyer: (el) => { const it = getItem(el.dataset.id), g = giftOf(it.id) || {}; setGift(it, { buyer: g.buyer === el.dataset.m ? null : el.dataset.m }); renderSheets(true); },
  workStatus: (el) => { const v = el.dataset.v; upd('items', { id: el.dataset.id }, { status: v, done: v === 'done', done_by: v === 'done' ? S.me : null, done_at: v === 'done' ? new Date().toISOString() : null }); renderSheets(true); },
  giftStatus: (el) => { setGift(getItem(el.dataset.id), { status: el.dataset.v }); renderSheets(true); },
  secret: (el) => {
    const it = getItem(el.dataset.id), m = el.dataset.m;
    const h = (it.hidden_from || []).includes(m) ? it.hidden_from.filter((x) => x !== m) : [...(it.hidden_from || []), m];
    upd('items', { id: it.id }, { hidden_from: h, assignees: it.assignees.filter((x) => !h.includes(x)) });
    renderSheets(true);
  },
  forOther: async (el) => {
    const n = await askText('Who is the gift for?', 'e.g. Grandma');
    if (n && n.trim()) { S.ui['for-' + el.dataset.id] = n.trim(); render(); }
  },

  essentials: (el) => openSheet({ kind: 'essentials', id: el.dataset.id, pick: [ui('bag-' + el.dataset.id, S.me)] }),
  pickBag: (el) => { const s = topSheet(), b = el.dataset.b; s.pick = s.pick.includes(b) ? s.pick.filter((x) => x !== b) : [...s.pick, b]; renderSheets(true); },
  addEssentials: async () => {
    const s = topSheet(), l = getList(s.id);
    const existing = itemsOf(l.id);
    const rows = [];
    let pos = Date.now() / 1000;
    for (const b of s.pick) {
      for (const t of b === 'shared' ? PACK_SHARED : PACK_ESSENTIALS) {
        if (existing.some((i) => (i.data?.bag || 'shared') === b && i.text.toLowerCase() === t.toLowerCase())) continue;
        rows.push(newItem(l, t, { data: { bag: b }, position: (pos += 0.001), assignees: b === 'shared' ? [] : [b] }));
      }
    }
    S.sheets.pop();
    if (rows.length) await ins('items', rows);
    toast(rows.length ? `Added ${rows.length} items` : 'Those bags already have everything');
  },

  week: (el) => { const k = 'week-' + el.dataset.id; S.ui[k] = ui(k, 0) + +el.dataset.d; render(); },
  presence: (el) => {
    const { id, day, slot, m } = el.dataset;
    const cur = S.data.meal_presence.find((p) => p.list_id === id && p.day === day && p.slot === slot && p.member === m)?.status;
    const next = { undefined: 'home', home: 'out', out: 'late', late: undefined }[cur];
    if (navigator.vibrate) navigator.vibrate(6);
    if (next) ups('meal_presence', { list_id: id, day, slot, member: m, status: next }, 'list_id,day,slot,member');
    else del('meal_presence', { list_id: id, day, slot, member: m });
  },
  meal: (el) => {
    const { id, day, slot } = el.dataset;
    const s = S.data.meal_slots.find((m) => m.list_id === id && m.day === day && m.slot === slot) || {};
    const presence = {};
    S.data.meal_presence.filter((p) => p.list_id === id && p.day === day && p.slot === slot).forEach((p) => { presence[p.member] = p.status; });
    const shop = S.data.lists.find((x) => x.type === 'shopping');
    openSheet({ kind: 'meal', id, day, slot, focus: s.meal ? null : 'ml-meal', draft: { meal: s.meal || '', cook: s.cook || null, notes: s.notes || '', ingredients: s.ingredients || '', presence, shopList: shop?.id } });
  },
  mealCook: (el) => { const d = topSheet().draft; d.cook = d.cook === el.dataset.m ? null : el.dataset.m; renderSheets(true); },
  mealPres: (el) => { const d = topSheet().draft, m = el.dataset.m; d.presence[m] = { undefined: 'home', home: 'out', out: 'late', late: undefined }[d.presence[m]]; renderSheets(true); },
  saveMeal: async () => {
    const s = topSheet(), d = s.draft;
    S.sheets.pop();
    await ups('meal_slots', { list_id: s.id, day: s.day, slot: s.slot, meal: d.meal.trim() || null, cook: d.cook, notes: d.notes || null, ingredients: d.ingredients || null, updated_by: S.me }, 'list_id,day,slot');
    const l = getList(s.id);
    for (const m of listMembers(l)) {
      const cur = S.data.meal_presence.find((p) => p.list_id === s.id && p.day === s.day && p.slot === s.slot && p.member === m.id)?.status;
      const want = d.presence[m.id];
      if (cur === want) continue;
      if (want) await ups('meal_presence', { list_id: s.id, day: s.day, slot: s.slot, member: m.id, status: want }, 'list_id,day,slot,member');
      else await del('meal_presence', { list_id: s.id, day: s.day, slot: s.slot, member: m.id });
    }
  },
  clearMeal: async () => {
    const s = topSheet();
    S.sheets.pop();
    await del('meal_slots', { list_id: s.id, day: s.day, slot: s.slot });
  },
  mealToShop: async () => {
    const s = topSheet(), d = s.draft;
    const lines = d.ingredients.split('\n').map((x) => x.trim()).filter(Boolean);
    const shop = getList(d.shopList);
    if (!lines.length) return toast('Add some ingredients first (one per line)');
    if (!shop) return toast('Pick a shopping list');
    const open = itemsOf(shop.id).filter((i) => !i.done).map((i) => i.text.toLowerCase());
    let pos = Date.now() / 1000;
    const rows = lines.map(parseQty).filter((p) => !open.includes(p.text.toLowerCase())).map((p) => newItem(shop, p.text, { quantity: p.qty || null, category: guessAisle(p.text), notes: `For ${d.meal || SLOTS[s.slot].toLowerCase()} on ${fmtDay(parseYmd(s.day))}`, position: (pos += 0.001) }));
    if (rows.length) await ins('items', rows);
    toast(rows.length ? `Added ${rows.length} to ${shop.title}` : 'They’re already on the list');
  },

  newNotice: (el) => openSheet({ kind: 'notice', listId: el.dataset.id, focus: 'nt-text', draft: { text: '', notes: '', colour: COLOURS[0], pinned: false, until: '' } }),
  openNotice: (el, e) => {
    if (e.target.closest('[data-a="seen"]')) return;
    const it = getItem(el.dataset.id);
    openSheet({ kind: 'notice', listId: it.list_id, id: it.id, draft: { text: it.text, notes: it.notes || '', colour: it.data?.colour || COLOURS[0], pinned: !!it.data?.pinned, until: it.data?.until || '' } });
  },
  noticeColour: (el) => { topSheet().draft.colour = el.dataset.c; renderSheets(true); },
  noticePin: () => { const d = topSheet().draft; d.pinned = !d.pinned; renderSheets(true); },
  saveNotice: async () => {
    const s = topSheet(), d = s.draft;
    if (!d.text.trim()) return;
    S.sheets.pop();
    if (s.id) {
      const it = getItem(s.id);
      await upd('items', { id: s.id }, { text: d.text.trim(), notes: d.notes || null, data: { ...it.data, colour: d.colour, pinned: d.pinned, until: d.until || null } });
    } else {
      await ins('items', newItem(getList(s.listId), d.text.trim(), { notes: d.notes || null, data: { colour: d.colour, pinned: d.pinned, until: d.until || null, seen: [] } }));
    }
  },
  deleteNotice: async () => {
    const s = topSheet();
    S.sheets.pop(); renderSheets(true);
    await binItems([getItem(s.id)]);
  },
  seen: async (el) => {
    const it = getItem(el.dataset.id);
    const seen = [...new Set([...(it.data?.seen || []), S.me])];
    if (topSheet()?.kind === 'notice') S.sheets.pop();
    await upd('items', { id: it.id }, { data: { ...it.data, seen } });
  },

  openNote: async (el) => {
    const n = S.data.notifications.find((x) => String(x.id) === el.dataset.id);
    if (!n) return;
    if (!n.read) upd('notifications', { id: n.id }, { read: true });
    if (n.list_id && getList(n.list_id)) {
      go('#/list/' + n.list_id);
      if (n.item_id && getItem(n.item_id)) setTimeout(() => openSheet({ kind: 'item', id: n.item_id }), 50);
    } else if (n.kind === 'bins') { go('#/'); setTimeout(() => openSheet({ kind: 'bins' }), 50); }
    else toast('That list isn’t available any more');
  },
  binsOpen: () => openSheet({ kind: 'bins' }),
  readAll: async () => {
    const unread = S.data.notifications.filter((n) => !n.read);
    unread.forEach((n) => { n.read = true; });
    render();
    try {
      if (DEMO) { for (const n of unread) await store.update('notifications', { id: n.id }, { read: true }); }
      else await store.sb.from('notifications').update({ read: true }).eq('read', false);
    } catch (e) { console.error(e); }
    scheduleReload();
  },

  push: enablePush,
  todoAuth: async () => {
    const r = await todoRun('Opening Microsoft…', () => store.todo('start'));
    if (r && r.url) location.href = r.url;
  },
  outlookConnect: async () => {
    try { const r = await store.outlook('start'); location.href = r.url; } catch (e) { toast(e.message); }
  },
  outlookDisconnect: async () => {
    if (!await ask('Disconnect Outlook? Tasks you’ve already added stay on your list.', 'Disconnect', true)) return;
    try { await store.outlook('disconnect'); } catch (e) { toast(e.message); }
    loadOutlook();
  },
  outlookPull: (el) => {
    const t = outlookTarget() || getList(el.dataset.id);
    const s = { kind: 'outlook', listId: t.id, days: 3, tasks: [] };
    openSheet(s); outlookRun(topSheet());
  },
  outlookDays: (el) => { const s = topSheet(); s.days = +el.dataset.v; outlookRun(s); },
  outlookPick: (el) => { const s = topSheet(); const p = s.tasks[+el.dataset.i]; p.pick = !p.pick; renderSheets(true); },
  outlookAdd: async () => {
    const s = topSheet(), l = getList(s.listId);
    const picked = (s.tasks || []).filter((p) => p.pick);
    if (!l || !picked.length) return;
    const base = Date.now() / 1000;
    const rows = picked.map((p, i) => newItem(l, p.text, {
      priority: p.pri, due: p.due, ...(l.type === 'work' ? { status: 'todo' } : {}), assignees: [S.me],
      notes: [p.why, `From ${p.from}: “${p.subject}”`, p.link ? `Open in Outlook: ${p.link}` : ''].filter(Boolean).join('\n'),
      data: { source: 'outlook', email_ids: p.ids, email_link: p.link }, position: base + i / 1000,
    }));
    closeSheet();
    await ins('items', rows);
    toast(`Added ${rows.length} task${rows.length === 1 ? '' : 's'} to ${l.title}`);
    if (route().name !== 'list' || route().id !== l.id) location.hash = '#/list/' + l.id;
  },
  alexaOpen: () => { openSheet({ kind: 'alexa' }); loadAlexa(); },
  alexaCode: async () => {
    const s = topSheet();
    for (let tries = 0; tries < 5; tries++) {
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, '0');
      if (!DEMO) {
        const { error } = await store.sb.from('alexa_codes').insert({ code, member: S.me });
        if (error && error.code === '23505') continue;
        if (error) { s.missing = true; renderSheets(); return toast('Couldn’t make a code — is alexa.sql set up?'); }
      }
      s.code = code; s.expires = Date.now() + 10 * 60000;
      clearInterval(s.tick); s.tick = setInterval(() => { if (topSheet() !== s) return clearInterval(s.tick); if (Date.now() > s.expires) { s.code = null; clearInterval(s.tick); loadAlexa(); } else renderSheets(); }, 30000);
      return renderSheets();
    }
  },
  alexaForget: async () => {
    if (!await ask('Forget your voice? Alexa will treat you as an unknown voice until you link it again.', 'Forget', true)) return;
    if (!DEMO) await store.sb.from('alexa_voices').delete().eq('member', S.me);
    loadAlexa();
  },
  todoOpen: () => { openSheet({ kind: 'todo', mode: 'home' }); loadTodo(false); },
  todoMode: (el) => { topSheet().twoWay = el.dataset.v === '1'; renderSheets(true); },
  todoMode2: async (el) => {
    const s = topSheet();
    Object.assign(s, { mode: el.dataset.v, msList: null, tasks: null, picked: [], target: 'new', newType: 'todo', twoWay: el.dataset.v === 'tag', keepLinked: true, tag: '' });
    renderSheets(true);
    if (s.mode === 'link' || s.mode === 'pick') {
      const r = await todoRun(null, () => store.todo('lists'));
      s.msLists = r ? r.lists : [];
      renderSheets(true);
    }
    if (s.mode === 'tag') setTimeout(() => document.getElementById('todo-tag')?.focus(), 60);
  },
  todoChooseList: async (el) => {
    const s = topSheet();
    s.msList = el.dataset.id;
    const L = s.msLists.find((x) => x.id === s.msList);
    const match = S.data.lists.find((l) => SYNCABLE.includes(l.type) && l.title.toLowerCase() === L.name.toLowerCase());
    s.target = match ? match.id : 'new';
    s.newType = SYNCABLE.includes(guessType(L.name)) ? guessType(L.name) : 'todo';
    s.tasks = null; s.picked = [];
    renderSheets(true);
    if (s.mode === 'pick') {
      const r = await todoRun(null, () => store.todo('tasks', { todoListId: s.msList }));
      s.tasks = r ? r.tasks : [];
      renderSheets(true);
    }
  },
  todoPickTask: (el) => { const s = topSheet(), id = el.dataset.id; s.picked = s.picked.includes(id) ? s.picked.filter((x) => x !== id) : [...s.picked, id]; renderSheets(true); },
  todoPickAll: () => { const s = topSheet(); s.picked = s.tasks.every((t) => s.picked.includes(t.id)) ? [] : s.tasks.map((t) => t.id); renderSheets(true); },
  todoKeep: () => { const s = topSheet(); s.keepLinked = !s.keepLinked; renderSheets(true); },
  todoDoLink: async () => {
    const s = topSheet(), L = s.msLists.find((x) => x.id === s.msList);
    const r = await todoRun(`Bringing across ${L.name}…`, () => store.todo('link', { todoListId: L.id, todoListName: L.name, twoWay: !!s.twoWay, ...todoTargetPayload(s, L.name) }));
    if (!r) return;
    await reload(); S.sheets = []; await loadTodo(false);
    toast(`Linked ${L.name}`); go('#/list/' + r.listId);
  },
  todoDoPick: async () => {
    const s = topSheet(), L = s.msLists.find((x) => x.id === s.msList);
    const r = await todoRun('Bringing tasks across…', () => store.todo('import', { todoListId: L.id, todoListName: L.name, taskIds: s.picked, keepLinked: !!s.keepLinked, ...todoTargetPayload(s, L.name) }));
    if (!r) return;
    await reload(); S.sheets = []; await loadTodo(false);
    toast(`Brought across ${s.picked.length} task${s.picked.length === 1 ? '' : 's'}`); go('#/list/' + r.listId);
  },
  todoDoTag: async () => {
    const s = topSheet(), tag = (s.tag || '').trim().replace(/^#/, '').replace(/\s+/g, '');
    if (!tag) return toast('Type a tag first, e.g. family');
    const r = await todoRun('Looking for #' + tag + '…', () => store.todo('tag', { tag, twoWay: !!s.twoWay, ...todoTargetPayload(s, tag.charAt(0).toUpperCase() + tag.slice(1)) }));
    if (!r) return;
    await reload(); S.sheets = []; await loadTodo(false);
    toast(r.changes ? `Found ${r.changes} #${tag} task${r.changes === 1 ? '' : 's'}` : `Saved — tag tasks with #${tag} in To Do`); go('#/list/' + r.listId);
  },
  todoSync: async () => {
    const r = await todoRun('Syncing…', () => store.todo('sync'));
    lastTodoSync = Date.now();
    if (r) { await reload(); await loadTodo(false); renderSheets(true); toast(r.changes ? `Synced ${r.changes} change${r.changes === 1 ? '' : 's'}` : 'Everything’s up to date'); }
  },
  todoUnlink: async (el) => {
    if (!await ask('Stop syncing this? Anything already brought across stays.', 'Unlink', true)) return;
    for (const id of el.dataset.ids.split(',')) await todoRun('Unlinking…', () => store.todo('unlink', { linkId: id }));
    await loadTodo(false); renderSheets(true);
  },
  todoDisconnect: async () => {
    if (!await ask('Disconnect Microsoft To Do? Syncing stops. Lists already brought across stay.', 'Disconnect', true)) return;
    await todoRun('Disconnecting…', () => store.todo('disconnect'));
    S.sheets = []; await loadTodo(false); render();
  },
  openImport: (el) => {
    const targets = S.data.lists.filter((l) => IMPORTABLE.includes(l.type));
    if (topSheet()?.kind === 'listMenu') S.sheets.pop();
    if (DEMO && el.dataset.tab === 'todo') { /* allowed: shows the steps */ }
    openSheet({ kind: 'import', tab: el.dataset.tab || 'todo', target: el.dataset.id || targets[0]?.id, text: '', token: '', focus: el.dataset.tab === 'paste' ? 'imp-text' : null });
  },
  importTab: (el) => { topSheet().tab = el.dataset.v; renderSheets(true); },
  xlChoose: () => document.getElementById('xl-file')?.click(),
  xlPick: (el) => { const s = topSheet(); const r = s.xl.rows[+el.dataset.i]; r.pick = !r.pick; renderSheets(true); },
  xlAll: () => { const s = topSheet(); s.xl.withAll = !s.xl.withAll; xlFilter(s); renderSheets(true); },
  xlAdd: async () => {
    const s = topSheet(), l = getList(s.xlTarget);
    const rows = xlVisible(s).filter((r) => r.pick);
    if (!l || !rows.length) return;
    const base = Date.now() / 1000;
    const when = s.xl.meeting ? new Date(s.xl.meeting + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
    const items = rows.map((r, i) => newItem(l, r.text, {
      priority: r.pri, due: r.due, ...(l.type === 'work' ? { status: 'todo' } : {}), assignees: [S.me],
      notes: [`From ${s.xl.title || 'the meeting'}${when ? ' · ' + when : ''}`, r.dueText ? `Due: ${r.dueText}` : '', r.who === 'All team' ? 'Whole-team action' : ''].filter(Boolean).join('\n'),
      data: { source: 'meeting', key: r.key }, position: base + i / 1000,
    }));
    closeSheet();
    await ins('items', items);
    toast(`Added ${items.length} action${items.length === 1 ? '' : 's'} to ${l.title}`);
    location.hash = '#/list/' + l.id;
  },
  importPaste: async () => {
    const s = topSheet(), l = getList(s.target);
    if (!l) return toast('Choose a list to add to');
    const parsed = parsePasted(s.text || '');
    if (!parsed.length) return toast('Paste some items first');
    const existing = new Set(itemsOf(l.id).filter((i) => !i.done).map((i) => i.text.toLowerCase()));
    let pos = Date.now() / 1000;
    const rows = [];
    for (const p of parsed) {
      let text = p.text, extra = { done: p.done, done_by: p.done ? S.me : null, position: (pos += 0.001) };
      if (l.type === 'shopping') { const q = parseQty(text); text = q.text; extra.quantity = q.qty || null; extra.category = guessAisle(q.text); }
      if (l.type === 'work') extra.status = p.done ? 'done' : 'todo';
      if (l.type === 'packing') extra.data = { bag: ui('bag-' + l.id, S.me) };
      if (l.type === 'christmas') extra.data = { for: ui('for-' + l.id, null) };
      if (l.type === 'packing') { const q = parsePackQty(text); text = q.text; extra.quantity = q.qty || null; }
      if (existing.has(text.toLowerCase())) continue;
      existing.add(text.toLowerCase());
      rows.push(newItem(l, text, extra));
    }
    S.sheets = [];
    if (rows.length) await ins('items', rows);
    toast(rows.length ? `Added ${rows.length} item${rows.length === 1 ? '' : 's'} to ${l.title}` : 'Those are already on the list');
    go('#/list/' + l.id);
  },
  todoConnect: async () => {
    const s = topSheet();
    s.token = (s.token || '').trim().replace(/^bearer\s+/i, '').replace(/^"|"$/g, '');
    if (s.token.length < 50) return toast('Paste the access token from Graph Explorer first');
    s.busy = true; renderSheets(true);
    try {
      const lists = await graphAll(s.token, '/me/todo/lists');
      const names = new Map(S.data.lists.filter((l) => IMPORTABLE.includes(l.type)).map((l) => [l.title.toLowerCase(), l.id]));
      s.lists = lists.filter((L) => L.wellknownListName !== 'flaggedEmails').map((L) => ({ ...L, pick: false, target: names.get(L.displayName.toLowerCase()) || 'new', type: guessType(L.displayName) }));
      if (!s.lists.length) toast('No To Do lists found on that account');
    } catch (e) { toast(e.message); }
    s.busy = false; renderSheets(true);
  },
  todoPick: (el) => { const L = topSheet().lists[+el.dataset.i]; L.pick = !L.pick; renderSheets(true); },
  todoDone: () => { const s = topSheet(); s.includeDone = !s.includeDone; renderSheets(true); },
  todoImport: async () => {
    const s = topSheet();
    const chosen = s.lists.filter((L) => L.pick);
    let lists = 0, tasks = 0;
    try {
      for (const L of chosen) {
        s.busy = `Importing ${L.displayName}…`; renderSheets(true);
        const todo = await graphAll(s.token, `/me/todo/lists/${encodeURIComponent(L.id)}/tasks?$expand=checklistItems&$top=100`);
        let l = L.target === 'new' ? null : getList(L.target);
        if (!l) {
          l = { id: uid(), type: L.type, title: L.displayName, colour: TYPES[L.type].colour, owner: S.me, settings: {}, created_at: new Date().toISOString() };
          await ins('lists', l);
        }
        const existing = new Set(itemsOf(l.id).map((i) => i.text.toLowerCase()));
        let pos = Date.now() / 1000;
        const rows = [];
        todo.sort((a, b) => (a.createdDateTime || '').localeCompare(b.createdDateTime || ''));
        for (const t of todo) {
          if (existing.has((t.title || '').trim().toLowerCase())) continue;
          rows.push(...rowsFromTask(t, l, (pos += 0.01), s.includeDone));
        }
        for (let i = 0; i < rows.length; i += 200) await ins('items', rows.slice(i, i + 200));
        tasks += rows.filter((r) => !r.parent_id).length; lists++;
      }
      S.sheets = []; renderSheets(true);
      toast(`Imported ${tasks} task${tasks === 1 ? '' : 's'} from ${lists} list${lists === 1 ? '' : 's'}`);
      go('#/');
    } catch (e) { s.busy = false; renderSheets(true); toast(e.message); }
  },
  setMode: (el) => { setPref('mode', el.dataset.v); applyAppearance(); render(); },
  setTheme: (el) => { setPref('theme', el.dataset.v); applyAppearance(); render(); renderSheets(true); },
  openThemes: () => openSheet({ kind: 'themes' }),
  busRefresh: () => { BUS.missing = false; busFetch(true); },
  changePassword: () => openSheet({ kind: 'password' }),
  themeCustomFrom: () => {
    const t = currentTheme();
    setPref('custom', JSON.stringify({ accent: t.accent, bgL: t.bgL, cardL: t.cardL || '#FFFFFF', bgD: t.bgD, cardD: t.cardD }));
    setPref('theme', 'custom'); applyAppearance(); render(); renderSheets(true);
  },
  themeReset: () => { setPref('custom', null); if (pref('theme', 'classic') === 'custom') applyAppearance(); render(); renderSheets(true); },
  bgRemove: () => { setPref('bg', null); applyAppearance(); render(); toast('Background removed'); },
  install: () => openSheet({ kind: 'install' }),
  resetDemo: async () => { if (await ask('Put the demo data back to how it started?', 'Reset')) { store.reset(); reload(); toast('Demo reset'); } },
  signOut: async () => { if (!DEMO && !await ask('Sign out of McGaw Lists?', 'Sign out', true)) return; await store.signOut(); S.me = null; S.ready = false; S.sheets = []; showLogin(); },
  savePassword: async () => {
    const pw = $('#pw-new').value;
    if (pw.length < 8) return toast('Use at least 8 characters');
    try { await store.setPassword(pw); S.sheets = []; renderSheets(true); toast('Password saved'); } catch (e) { toast(e.message); }
  },
};

/* Typing / changes */
async function clearShopping(l, done) {
  const past = pastOf(l.id);
  for (const i of done) {
    const same = past.filter((p) => p.text.toLowerCase() === i.text.toLowerCase());
    const uses = (i.data?.uses || 0) + same.reduce((n, p) => n + (p.data.uses || 1), 0) + 1;
    for (const p of same) await del('items', { id: p.id });
    // Sub-items aren't needed in the history
    for (const c of childrenOf(i.id)) await del('items', { id: c.id });
    await upd('items', { id: i.id }, { data: { ...(i.data || {}), cleared: true, uses }, notes: null, assignees: [] });
  }
  toast(`Cleared ${done.length} — they’ll be suggested next time`);
}
async function restorePast(i, qty) {
  const data = { ...(i.data || {}) }; delete data.cleared;
  // Back onto the list as the same item — never a new line. A trolley item keeps its quantity unless you typed one.
  await upd('items', { id: i.id }, { data, done: false, done_by: null, done_at: null, quantity: qty || (i.data?.cleared ? null : i.quantity), position: Date.now() / 1000 });
  toast(`${i.text} is back on the list`);
}
const ENTER = {
  quickAdd: async (el) => {
    const l = getList(el.dataset.id);
    const raw = el.value.trim();
    if (!raw) return;
    el.value = '';
    if (l.type === 'shopping') {
      const p = parseQty(raw);
      const dup = itemsOf(l.id).find((i) => i.text.toLowerCase() === p.text.toLowerCase());
      if (dup && !dup.done) return toast(`${dup.text} is already on the list`);
      if (dup && dup.done) return upd('items', { id: dup.id }, { done: false, done_by: null, done_at: null, quantity: p.qty || dup.quantity });
      const old = pastOf(l.id).find((i) => i.text.toLowerCase() === p.text.toLowerCase());
      if (old) return restorePast(old, p.qty || null);
      return ins('items', newItem(l, p.text, { quantity: p.qty || null, category: guessAisle(p.text) }));
    }
    if (l.type === 'christmas') {
      const f = ui('for-' + l.id, null);
      const hide = f && member(f) && f !== S.me && listMembers(l).some((m) => m.id === f) ? [f] : [];
      const buyer = qaWho(l)[0] || null, due = null, bname = ui('qbuyer-' + l.id, '');
      delete S.ui['qwho-' + l.id]; S.ui['wdue-' + l.id] = ''; S.ui['qbuyer-' + l.id] = '';
      const row = newItem(l, raw, { data: { for: f }, hidden_from: hide, due });
      await ins('items', row);
      if (buyer && buyer !== f && !missing('gift_status')) await setGift(row, { buyer });
      else if (bname && !missing('gift_status')) { try { await setGift(row, { buyer_name: bname }); } catch { toast('One setup step first: run supabase/gift-buyers.sql'); } }
      return qaRedraw(l.id);
    }
    if (l.type === 'packing') {
      const b = ui('bag-' + l.id, S.me);
      const p = parsePackQty(raw);
      return ins('items', newItem(l, p.text, { quantity: p.qty || null, data: { bag: b }, assignees: b === 'shared' ? [] : [b] }));
    }
    if (l.type === 'notice') return;
    if (l.type === 'work' || l.type === 'todo') {
      const rp = ui('qrep-' + l.id, '');
      const extra = { assignees: [...qaWho(l)], due: qaDue(l), priority: +ui('qpri-' + l.id, 0), ...(l.type === 'work' ? { status: ui('qst-' + l.id, 'todo') } : {}), ...(rp ? { data: { repeat: rp } } : {}) };
      // Start fresh for the next one so nothing is assigned, dated, prioritised or repeated by accident
      delete S.ui['qwho-' + l.id]; S.ui['wdue-' + l.id] = ''; S.ui['qrep-' + l.id] = ''; S.ui['qpri-' + l.id] = 0; S.ui['qst-' + l.id] = 'todo';
      await ins('items', newItem(l, raw, extra));
      return qaRedraw(l.id);
    }
    const solo = listMembers(l).length === 1;
    return ins('items', newItem(l, raw, { assignees: solo ? [S.me] : [] }));
  },
  addSub: async (el) => {
    const parent = getItem(el.dataset.id);
    const raw = el.value.trim();
    if (!raw) return;
    el.value = '';
    await ins('items', newItem(getList(parent.list_id), raw, { parent_id: parent.id, assignees: parent.assignees.length === 1 ? [...parent.assignees] : [] }));
    renderSheets(true);
    setTimeout(() => document.getElementById('sub-' + parent.id)?.focus(), 30);
  },
};
const CHANGE = {
  xlFile: (el) => { const f = el.files && el.files[0]; if (f) xlRead(topSheet(), f); },
  xlWho: (el) => { const s = topSheet(); s.xl.who = el.value; xlFilter(s); renderSheets(true); },
  xlTarget: (el) => { const s = topSheet(); s.xlTarget = el.value; xlFilter(s); renderSheets(true); },
  xlPri: (el) => { xlVisible(topSheet())[+el.dataset.i].pri = +el.value; },
  xlDue: (el) => { if (/^\d{4}-\d{2}-\d{2}$/.test(el.value) || !el.value) xlVisible(topSheet())[+el.dataset.i].due = el.value || null; },
  themeColour: (el) => {
    const c = customTheme(); c[el.dataset.k] = el.value;
    setPref('custom', JSON.stringify(c)); setPref('theme', 'custom'); applyAppearance(); render(); renderSheets(true);
  },
  outlookPri: (el) => { const s = topSheet(); s.tasks[+el.dataset.i].pri = +el.value; },
  outlookDue: (el) => { const s = topSheet(); if (/^\d{4}-\d{2}-\d{2}$/.test(el.value)) s.tasks[+el.dataset.i].due = el.value; },
  itemText: (el) => { const v = el.value.trim(); if (v) upd('items', { id: el.dataset.id }, { text: v }); },
  itemField: (el) => el.dataset.f === 'due' ? setItemDue(getItem(el.dataset.id), el.value || null) : upd('items', { id: el.dataset.id }, { [el.dataset.f]: el.value || null }),
  giftFor: async (el) => {
    const it = getItem(el.dataset.id);
    if (isMyWish(it)) { renderSheets(true); return; }
    let v = el.value;
    if (v === '__other') { v = ((await askText('Who is the gift for?', 'e.g. Grandma')) || '').trim(); if (!v) { renderSheets(true); return; } }
    const l = getList(it.list_id);
    let hidden = it.hidden_from || [];
    if (member(v) && v !== S.me && v !== it.created_by && listMembers(l).some((m) => m.id === v) && !hidden.includes(v)) hidden = [...hidden, v];
    upd('items', { id: it.id }, { data: { ...it.data, for: v || null }, hidden_from: hidden });
    renderSheets(true);
  },
  giftNote: (el) => setGift(getItem(el.dataset.id), { note: el.value.trim() || null }),
  giftPrice: (el) => { const it = getItem(el.dataset.id); const n = parseFloat(el.value.replace(/[£,]/g, '')); upd('items', { id: it.id }, { data: { ...it.data, price: isNaN(n) ? null : n } }); },
  giftLink: (el) => { const it = getItem(el.dataset.id); let v = el.value.trim(); if (v && !/^https?:\/\//i.test(v)) v = 'https://' + v; upd('items', { id: it.id }, { data: { ...it.data, link: v || null } }); renderSheets(true); },
  packBag: (el) => { const it = getItem(el.dataset.id); const b = el.value; upd('items', { id: it.id }, { data: { ...it.data, bag: b }, assignees: b === 'shared' ? it.assignees : [b] }); renderSheets(true); },
  bgFile: (el) => { const f = el.files && el.files[0]; if (f) setBackground(f); el.value = ''; },
  todoTarget: (el) => { topSheet().lists[+el.dataset.i].target = el.value; renderSheets(true); },
  todoType: (el) => { topSheet().lists[+el.dataset.i].type = el.value; },
  todoField: (el) => { topSheet()[el.dataset.f] = el.value; renderSheets(true); },
  renameList: (el) => { const v = el.value.trim(); if (v) upd('lists', { id: el.dataset.id }, { title: v }); },
};
const INPUT = {
  shopSuggest: (el) => { const box = document.getElementById('sg-' + el.dataset.id); if (box) box.innerHTML = suggestChips(getList(el.dataset.id), el.value); },
  nlTitle: (el) => { const d = topSheet().draft; d.title = el.value; d.touched = true; const b = $('[data-a="createList"]'); if (b) { b.disabled = !d.title.trim(); b.style.opacity = d.title.trim() ? 1 : 0.4; } },
  importText: (el) => {
    topSheet().text = el.value;
    const n = parsePasted(el.value).length, c = document.getElementById('imp-count');
    if (c) c.textContent = n ? `${n} item${n === 1 ? '' : 's'} ready to add` : 'Long-press a message in WhatsApp → Copy, then paste it here.';
  },
  todoTag: (el) => { topSheet().tag = el.value; },
  importField: (el) => { topSheet()[el.dataset.f] = el.value; },
  bgDim: (el) => { setPref('dim', el.value); const bg = document.getElementById('bg'); if (bg) bg.style.setProperty('--dim', String(el.value / 100)); },
  mealField: (el) => { topSheet().draft[el.dataset.f] = el.value; },
  noticeField: (el) => { const d = topSheet().draft; d[el.dataset.f] = el.value; const b = $('[data-a="saveNotice"]'); if (b) { b.disabled = !d.text.trim(); b.style.opacity = d.text.trim() ? 1 : 0.4; } },
};

/* ============================================================
   Christmas — private gift status
   ============================================================ */
async function setGift(it, patch) {
  if (!it || isMyWish(it)) return;
  const cur = giftOf(it.id) || { item_id: it.id, status: 'idea', buyer: null, note: null };
  const row = { ...cur, ...patch, item_id: it.id, updated_by: S.me, updated_at: new Date().toISOString() };
  if (patch.buyer) row.buyer_name = null;
  if (patch.buyer_name) row.buyer = null;
  if (!row.buyer_name) delete row.buyer_name; // works before the buyer_name column exists
  if (patch.status && patch.status !== 'idea' && !row.buyer && !row.buyer_name) row.buyer = S.me;
  if (row.status === 'idea' && !row.buyer && !row.buyer_name && !row.note) {
    if (giftOf(it.id)) return del('gift_status', { item_id: it.id });
    return;
  }
  return ups('gift_status', row, 'item_id');
}

/* ============================================================
   Press and hold to move items
   ============================================================ */
const DRAG = { timer: null, start: null, row: null, group: null, active: false, lastY: 0, until: 0, raf: 0, pending: false, before: '', lastTouch: 0 };
function dragRowFrom(t) {
  if (!t || !t.closest) return null;
  if (t.closest('.check, .seen-btn, input, textarea, select, a, .wish, .switch')) return null;
  const row = t.closest('[data-iid]');
  if (!row || !row.parentElement || !(row.parentElement.hasAttribute('data-reorder') || row.parentElement.hasAttribute('data-cell'))) return null;
  return row;
}
function pressStart(t, x, y) {
  cancelPress();
  const row = dragRowFrom(t);
  if (!row) return;
  DRAG.row = row; DRAG.iid = row.dataset.iid; DRAG.start = { x, y }; DRAG.lastY = y; DRAG.lastX = x;
  DRAG.timer = setTimeout(liftRow, 400);
}
function cancelPress() { clearTimeout(DRAG.timer); DRAG.timer = null; }
function liftRow() {
  DRAG.timer = null;
  if (DRAG.row && !DRAG.row.isConnected) DRAG.row = document.querySelector(`[data-iid="${DRAG.iid}"]`);
  if (DRAG.row?.parentElement?.hasAttribute('data-cell')) return liftCard();
  if (!DRAG.row || !DRAG.row.parentElement?.hasAttribute('data-reorder')) return;
  DRAG.active = true;
  DRAG.group = DRAG.row.parentElement;
  DRAG.before = [...DRAG.group.querySelectorAll(':scope > [data-iid]')].map((e) => e.dataset.iid).join();
  DRAG.row.classList.add('lifted');
  document.body.classList.add('dragging');
  if (navigator.vibrate) navigator.vibrate(12);
  const step = () => {
    if (!DRAG.active) return;
    const sc = DRAG.row.closest('.sheet');
    const top = sc ? sc.getBoundingClientRect().top : 0;
    const bottom = sc ? sc.getBoundingClientRect().bottom : innerHeight;
    const v = DRAG.lastY < top + 80 ? -9 : DRAG.lastY > bottom - 80 ? 9 : 0;
    if (v) { (sc || $('#view')).scrollTop += v; placeRow(DRAG.lastY); }
    DRAG.raf = requestAnimationFrame(step);
  };
  DRAG.raf = requestAnimationFrame(step);
}
// Calendar: lift a card and drop it on another day / priority
function liftCard() {
  const r = DRAG.row.getBoundingClientRect();
  DRAG.active = true; DRAG.cal = true; DRAG.from = DRAG.row.parentElement; DRAG.target = null;
  DRAG.off = { x: DRAG.start.x - r.left, y: DRAG.start.y - r.top };
  const g = DRAG.row.cloneNode(true);
  g.className += ' cal-ghost';
  g.style.width = r.width + 'px';
  document.body.appendChild(g);
  DRAG.ghost = g;
  DRAG.row.classList.add('cal-src');
  document.body.classList.add('dragging');
  if (navigator.vibrate) navigator.vibrate(12);
  moveCard(DRAG.lastX, DRAG.lastY);
  const step = () => {
    if (!DRAG.active) return;
    const sc = DRAG.from.closest('.cal-scroll'), v = $('#view');
    const sr = sc ? sc.getBoundingClientRect() : null;
    const hx = sr ? (DRAG.lastX < sr.left + 40 ? -10 : DRAG.lastX > sr.right - 40 ? 10 : 0) : 0;
    const vy = DRAG.lastY < 110 ? -9 : DRAG.lastY > innerHeight - 90 ? 9 : 0;
    if (hx && sc) sc.scrollLeft += hx;
    if (vy) v.scrollTop += vy;
    if (hx || vy) moveCard(DRAG.lastX, DRAG.lastY);
    DRAG.raf = requestAnimationFrame(step);
  };
  DRAG.raf = requestAnimationFrame(step);
}
function moveCard(x, y) {
  DRAG.ghost.style.transform = `translate(${x - DRAG.off.x}px, ${y - DRAG.off.y}px) rotate(2deg)`;
  const cell = document.elementFromPoint(x, y)?.closest('[data-cell]') || null;
  if (cell !== DRAG.target) {
    DRAG.target?.classList.remove('drop');
    DRAG.target = cell;
    if (cell && cell !== DRAG.from) cell.classList.add('drop');
  }
}
async function dropCard() {
  DRAG.ghost?.remove(); DRAG.ghost = null;
  DRAG.row.classList.remove('cal-src');
  const cell = DRAG.target; DRAG.target?.classList.remove('drop');
  DRAG.cal = false;
  if (!cell || cell === DRAG.from) return;
  const it = getItem(DRAG.iid);
  if (!it) return;
  const pri = +cell.dataset.pri;
  let due = cell.dataset.due || null;
  if (!due) {
    // "Later": keep a date that's already beyond the view, otherwise no date
    const lastDay = [...cell.parentElement.querySelectorAll('[data-cell]')].map((c) => c.dataset.due).filter(Boolean).pop();
    due = it.due && lastDay && it.due > lastDay ? it.due : null;
  }
  const patch = { priority: pri, due };
  if (it.due === due && priOf(it) === pri) return;
  await upd('items', { id: it.id }, patch);
  const label = PRI_BANDS.find((b) => b[0] === pri)[1];
  toast(`${due ? fmtDue(due) : 'No date'} · ${label}`);
}
function placeRow(y) {
  const sibs = [...DRAG.group.children].filter((c) => c !== DRAG.row && c.hasAttribute('data-iid'));
  let before = null;
  for (const s of sibs) { const r = s.getBoundingClientRect(); if (y < r.top + r.height / 2) { before = s; break; } }
  if (before) { if (DRAG.row.nextElementSibling !== before) DRAG.group.insertBefore(DRAG.row, before); }
  else { const last = sibs[sibs.length - 1]; if (last && last.nextElementSibling !== DRAG.row) last.after(DRAG.row); }
}
function pressMove(x, y, e) {
  if (DRAG.active) { if (e.cancelable) e.preventDefault(); DRAG.lastY = y; DRAG.lastX = x; if (DRAG.cal) moveCard(x, y); else placeRow(y); return; }
  if (DRAG.timer && Math.hypot(x - DRAG.start.x, y - DRAG.start.y) > 8) cancelPress();
}
function pressEnd() {
  cancelPress();
  if (!DRAG.active) return;
  cancelAnimationFrame(DRAG.raf);
  DRAG.active = false;
  DRAG.until = Date.now() + 450;
  document.body.classList.remove('dragging');
  if (DRAG.cal) {
    const pend = DRAG.pending;
    dropCard().finally(() => { DRAG.row = null; DRAG.from = null; DRAG.pending = false; if (pend) { render(); renderSheets(true); } });
    return;
  }
  DRAG.row.classList.remove('lifted');
  const ids = [...DRAG.group.querySelectorAll(':scope > [data-iid]')].map((e) => e.dataset.iid);
  if (ids.join() !== DRAG.before) {
    if (DRAG.group.dataset.reorder === 'home') saveHomeOrder(ids);
    else if (DRAG.group.dataset.reorder === 'today') saveTodayOrder(ids);
    else if (DRAG.group.dataset.reorder === 'lists') saveListOrder(ids);
    else savePositions(ids, DRAG.group.dataset.order === 'desc');
  }
  const pending = DRAG.pending;
  DRAG.pending = false; DRAG.row = null; DRAG.group = null;
  if (pending) { render(); renderSheets(true); }
}
async function savePositions(ids, desc) {
  const pos = ids.map((id) => +(getItem(id)?.position) || 0).sort((a, b) => a - b);
  if (desc) pos.reverse();
  for (let i = 1; i < pos.length; i++) {
    if (desc ? pos[i] >= pos[i - 1] : pos[i] <= pos[i - 1]) pos[i] = pos[i - 1] + (desc ? -0.001 : 0.001);
  }
  const changes = ids.map((id, i) => ({ id, position: pos[i] })).filter((c) => getItem(c.id) && getItem(c.id).position !== c.position);
  changes.forEach((c) => applyLocal('items', 'update', { id: c.id }, { position: c.position }));
  render(); renderSheets(true);
  try {
    await Promise.all(changes.map((c) => store.update('items', { id: c.id }, { position: c.position })));
    if (DEMO) await reload();
  } catch (e) { console.error(e); toast('Couldn’t save the new order'); reload(); }
}
document.addEventListener('touchstart', (e) => { DRAG.lastTouch = Date.now(); if (e.touches.length === 1) pressStart(e.target, e.touches[0].clientX, e.touches[0].clientY); else { cancelPress(); } }, { passive: true });
document.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) pressMove(t.clientX, t.clientY, e); }, { passive: false });
document.addEventListener('touchend', () => pressEnd());
document.addEventListener('touchcancel', () => pressEnd());
document.addEventListener('mousedown', (e) => { if (Date.now() - DRAG.lastTouch < 900 || e.button !== 0) return; pressStart(e.target, e.clientX, e.clientY); });
document.addEventListener('mousemove', (e) => { if (Date.now() - DRAG.lastTouch < 900) return; if (DRAG.active || DRAG.timer) pressMove(e.clientX, e.clientY, e); });
document.addEventListener('mouseup', () => { if (Date.now() - DRAG.lastTouch < 900) return; pressEnd(); });
document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('[data-iid]')) e.preventDefault(); });

/* ============================================================
   Countdowns
   ============================================================ */
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const CD_STYLES = [
  { id: 'standard', name: 'Standard' },
  { id: 'flip', name: 'Flip clock' },
  { id: 'station', name: 'Train station' },
  { id: 'futuristic', name: 'Futuristic' },
  { id: 'scoreboard', name: 'Scoreboard' },
  { id: 'onair', name: 'On Air' },
  { id: 'neon', name: 'Neon' },
  { id: 'calendar', name: 'Tear-off calendar' },
];
const CD_HEAD = { station: 'Departs in', scoreboard: 'Kick-off in', onair: 'Going live in', futuristic: 'T-minus' };
const CD_SEP = { station: ':', futuristic: ':', onair: ':', flip: '' };
const pad2 = (n) => String(n).padStart(2, '0');
const cdStyleOf = (id) => (CD_STYLES.some((x) => x.id === id) ? id : 'standard');
function cdParts(target) {
  const t = new Date(target), now = new Date();
  const ms = t - now, past = ms < 0, abs = Math.abs(ms);
  const days = Math.floor(abs / 864e5), hrs = Math.floor((abs % 864e5) / 36e5), mins = Math.floor((abs % 36e5) / 6e4), secs = Math.floor((abs % 6e4) / 1e3);
  let a = past ? t : now, b = past ? now : t;
  let months = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  const plus = (n) => { const x = new Date(a); x.setMonth(x.getMonth() + n); return x; };
  if (plus(months) > b) months--;
  const remDays = Math.floor((b - plus(Math.max(0, months))) / 864e5);
  const sameDay = ymd(t) === ymd(now);
  return { past, days, hrs, mins, secs, months: Math.max(0, months), remDays, sameDay };
}
const monthLineOf = (p) => (p.months ? `${plural(p.months, 'month')}${p.remDays ? ', ' + plural(p.remDays, 'day') : ''}` : '');
function cdInner(target, v, style = 'standard') {
  const p = cdParts(target);
  style = cdStyleOf(style);
  const themed = style !== 'standard' && v !== 'chip';
  if (p.past) {
    const ago = p.sameDay ? 'Today!' : `${plural(p.days, 'day')} ago`;
    if (themed) return `<div class="cd-face ${v === 'small' ? 'sm ' : ''}t-${style} done"><div class="face-done">🎉 ${ago}</div></div>`;
    return v === 'big' ? `<div class="cd-num">🎉</div><div class="cd-hm">${ago}</div>` : `<span class="cd-small-num">${p.sameDay ? '🎉' : ago}</span>`;
  }
  const monthLine = monthLineOf(p);
  if (themed && v === 'small') {
    return `<div class="cd-face sm t-${style}"><b data-u="d">${p.days}</b><i>${p.days === 1 ? 'day' : 'days'}</i><span class="sm-hm"><span data-u="h">${pad2(p.hrs)}</span>:<span data-u="m">${pad2(p.mins)}</span>:<span data-u="s">${pad2(p.secs)}</span></span></div>`;
  }
  if (themed && style === 'calendar') {
    return `<div class="cd-face t-calendar"><div class="cal-rings"><i></i><i></i><i></i><i></i></div><div class="cal-head">${p.days === 1 ? 'Day' : 'Days'} to go</div><div class="cal-num" data-u="d">${p.days}</div><div class="cal-sub"><span data-u="h">${p.hrs}</span> hrs <span data-u="m">${pad2(p.mins)}</span> mins <span data-u="s">${pad2(p.secs)}</span> secs</div>${monthLine ? `<div class="cal-mo" data-u="mo">${monthLine}</div>` : ''}</div>`;
  }
  if (themed) {
    const units = [['d', p.days, 'days'], ['h', pad2(p.hrs), 'hrs'], ['m', pad2(p.mins), 'mins'], ['s', pad2(p.secs), 'secs']];
    const sep = CD_SEP[style] ? `<span class="sep">${CD_SEP[style]}</span>` : '';
    return `<div class="cd-face t-${style}">${CD_HEAD[style] ? `<div class="face-head">${style === 'onair' ? '<span class="lamp">ON AIR</span>' : ''}${CD_HEAD[style]}</div>` : ''}
      <div class="units">${units.map(([k, val, lbl]) => `<div class="u"><b data-u="${k}">${val}</b><i>${lbl}</i></div>`).join(sep)}</div>
      ${monthLine ? `<div class="face-mo" data-u="mo">${monthLine}</div>` : ''}</div>`;
  }
  if (v === 'big') {
    const lead = p.days ? `<div class="cd-num">${p.days.toLocaleString('en-GB')}</div><div class="cd-unit">${p.days === 1 ? 'day' : 'days'}</div><div class="cd-hm">${plural(p.hrs, 'hr')} ${plural(p.mins, 'min')}</div>`
      : `<div class="cd-num">${p.hrs}</div><div class="cd-unit">${p.hrs === 1 ? 'hour' : 'hours'}</div><div class="cd-hm">${plural(p.mins, 'min')}</div>`;
    return lead + (monthLine ? `<div class="cd-mo">${monthLine}</div>` : '');
  }
  if (v === 'small') {
    return p.days ? `<span class="cd-small-num">${p.days.toLocaleString('en-GB')}</span><span class="cd-small-unit">${p.days === 1 ? 'day' : 'days'}</span><span class="cd-small-hm">${p.hrs}h ${p.mins}m</span>`
      : `<span class="cd-small-num">${p.hrs}</span><span class="cd-small-unit">hrs</span><span class="cd-small-hm">${p.mins}m</span>`;
  }
  return p.days ? `${plural(p.days, 'day')} ${plural(p.hrs, 'hr')}` : `${plural(p.hrs, 'hr')} ${plural(p.mins, 'min')}`;
}
const cdBox = (c, v) => `<span class="cd-live" data-cd="${esc(c.target)}" data-v="${v}" data-st="${cdStyleOf(c.style)}">${cdInner(c.target, v, c.style)}</span>`;
function tickCountdowns() {
  document.querySelectorAll('[data-cd]').forEach((el) => {
    const st = el.dataset.st || 'standard', v = el.dataset.v;
    const p = cdParts(el.dataset.cd);
    const units = el.querySelectorAll('[data-u]');
    if (st === 'standard' || v === 'chip' || p.past || !units.length) {
      const html = cdInner(el.dataset.cd, v, st);
      if (el._h !== html) { el.innerHTML = html; el._h = html; }
      return;
    }
    const vals = { d: p.days, h: st === 'calendar' ? p.hrs : pad2(p.hrs), m: pad2(p.mins), s: pad2(p.secs), mo: monthLineOf(p) };
    units.forEach((u) => {
      const nv = String(vals[u.dataset.u]);
      if (u.textContent !== nv) { u.textContent = nv; if (u.dataset.u !== 'mo') { u.classList.remove('tick'); void u.offsetWidth; u.classList.add('tick'); } }
    });
  });
}
setInterval(tickCountdowns, 1000);
const cdColour = (c) => c.colour || (c.list_id && getList(c.list_id) ? listColour(getList(c.list_id)) : '#5E5CE6');
function fmtWhen(target) {
  const d = new Date(target);
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return `${fmtDay(d)} ${d.getFullYear()}${hm !== '00:00' ? ' · ' + hm : ''}`;
}
const cdSorted = (list) => [...list].sort((a, b) => new Date(a.target) - new Date(b.target));
const upcoming = (c) => new Date(c.target) > Date.now() - 864e5;

/* ---------- Departure boards (personal setting) ---------- */
const BOARD_MODES = [['cards', 'Cards'], ['train', 'Train station'], ['airport', 'Airport']];
const boardMode = () => { const m = pref('cdBoard', 'cards'); return ['train', 'airport'].includes(m) ? m : 'cards'; };
function boardDue(target, kind) {
  const p = cdParts(target);
  if (p.past) return kind === 'airport' ? 'GONE' : '—';
  if (kind === 'airport') return p.days ? `${p.days}D ${pad2(p.hrs)}:${pad2(p.mins)}` : `${pad2(p.hrs)}:${pad2(p.mins)}:${pad2(p.secs)}`;
  return `${p.days ? p.days + 'd ' : ''}${pad2(p.hrs)}:${pad2(p.mins)}:${pad2(p.secs)}`;
}
function boardStatus(target, kind) {
  const h = (new Date(target) - Date.now()) / 36e5;
  if (h < 0) return kind === 'airport' ? ['Departed', 'gone'] : ['Departed', 'gone'];
  if (kind === 'airport') return h <= 2 ? ['Final call', 'red'] : h <= 24 ? ['Boarding', 'green'] : h <= 168 ? ['Check-in open', 'yellow'] : ['Scheduled', ''];
  return h <= 1 ? ['Departing', 'red'] : h <= 24 ? ['Due', 'green'] : ['On time', 'green'];
}
const flaps = (txt, n) => `<span class="flaps" data-flaps="${esc(txt)}">${[...String(txt).toUpperCase().padEnd(n || 0).slice(0, n || 99)].map((ch) => `<i>${ch === ' ' ? '&nbsp;' : esc(ch)}</i>`).join('')}</span>`;
const clockNow = () => { const d = new Date(); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
function cdBoardHtml(list, kind, opts = {}) {
  const rows = list.map((c) => {
    const l = c.list_id && getList(c.list_id);
    const d = new Date(c.target);
    const date = `${d.getDate()} ${MONTHS[d.getMonth()]}`;
    const [st, cls] = boardStatus(c.target, kind);
    const gone = new Date(c.target) < Date.now();
    if (kind === 'airport') {
      return `<div class="board-row ${gone ? 'gone' : ''}" data-a="editCd" data-id="${c.id}">
        <span class="br-dest">${flaps(c.title.length > 17 ? c.title.slice(0, 16) + '…' : c.title, 17)}</span>
        <span class="br-date">${esc(date)}</span>
        <span class="br-due" data-bd="${esc(c.target)}" data-k="airport">${flaps(boardDue(c.target, 'airport'))}</span>
        <span class="br-st st-${cls}" data-bs="${esc(c.target)}" data-k="airport">${st}</span></div>`;
    }
    return `<div class="board-row ${gone ? 'gone' : ''}" data-a="editCd" data-id="${c.id}">
      <span class="br-date">${esc(date)}</span>
      <span class="br-dest">${esc(c.title)}</span>
      <span class="br-sub">${l ? `Plat. ${esc(l.title)} · ` : ''}<b class="st-${cls}" data-bs="${esc(c.target)}" data-k="train">${st}</b></span>
      <span class="br-due" data-bd="${esc(c.target)}" data-k="train">${boardDue(c.target, 'train')}</span></div>`;
  }).join('');
  const empty = `<div class="board-empty">${kind === 'airport' ? 'No flights scheduled' : 'No departures'}</div>`;
  return `<div class="board b-${kind}">
    <div class="board-head"><span>${kind === 'airport' ? '✈ Departures' : 'Departures'}</span><span class="board-clock" data-clock>${clockNow()}</span></div>
    ${kind === 'train' ? '<div class="board-cols"><span>Date</span><span>Destination</span><span>Due in</span></div>' : ''}
    ${rows || empty}
    ${opts.more ? `<div class="board-foot">${opts.more}</div>` : ''}</div>`;
}
const SPUN = new Set();
function spinFlaps(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('.b-airport .br-dest .flaps').forEach((f) => {
    const key = f.dataset.flaps;
    if (SPUN.has(key)) return;
    SPUN.add(key);
    const tiles = [...f.children];
    const finals = tiles.map((t) => t.innerHTML);
    const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let n = 0;
    const timer = setInterval(() => {
      n++;
      tiles.forEach((t, i) => {
        if (n >= 4 + i) t.innerHTML = finals[i];
        else { t.textContent = ABC[Math.floor(Math.random() * ABC.length)]; t.classList.remove('flip'); void t.offsetWidth; t.classList.add('flip'); }
      });
      if (n >= 4 + tiles.length) clearInterval(timer);
    }, 55);
  });
}
function tickBoards() {
  document.querySelectorAll('[data-clock]').forEach((el) => { const v = clockNow(); if (el.textContent !== v) el.textContent = v; });
  document.querySelectorAll('[data-bd]').forEach((el) => {
    const v = boardDue(el.dataset.bd, el.dataset.k);
    if (el.dataset.k === 'train') { if (el.textContent !== v) el.textContent = v; return; }
    const f = el.querySelector('.flaps'); if (!f) return;
    const chars = [...v.toUpperCase()];
    if (f.children.length !== chars.length) { el.innerHTML = flaps(v); return; }
    chars.forEach((ch, i) => { const t = f.children[i], nv = ch === ' ' ? ' ' : ch; if (t.textContent !== nv) { t.textContent = nv; t.classList.remove('flip'); void t.offsetWidth; t.classList.add('flip'); } });
  });
  document.querySelectorAll('[data-bs]').forEach((el) => { const [st, cls] = boardStatus(el.dataset.bs, el.dataset.k); if (el.textContent !== st) { el.textContent = st; el.className = (el.classList.contains('br-st') ? 'br-st ' : '') + 'st-' + cls; } });
}
setInterval(tickBoards, 1000);
const boardSeg = () => `<div class="seg board-seg">${BOARD_MODES.map(([k, v]) => `<button class="${boardMode() === k ? 'on' : ''}" data-a="setBoard" data-v="${k}">${v}</button>`).join('')}</div>`;

function homeCountdowns() {
  if (missing('countdowns')) return '';
  if (boardMode() !== 'cards') {
    const cds = cdSorted(S.data.countdowns.filter(upcoming)).slice(0, 5);
    return `<div class="section-label"><span>Countdowns</span><button data-a="go" data-h="#/countdowns">See all</button></div>
      ${cdBoardHtml(cds, boardMode(), { more: `<button data-a="newCd">+ New countdown</button>` })}`;
  }
  const cds = cdSorted(S.data.countdowns.filter(upcoming)).slice(0, 8);
  const cards = cds.map((c) => `<button class="cd-mini ${cdStyleOf(c.style) !== 'standard' ? 'themed' : ''}" style="--c:${cdColour(c)}" data-a="editCd" data-id="${c.id}"><span class="cd-mini-title">${esc(c.title)}</span>${cdBox(c, 'small')}</button>`).join('');
  return `<div class="section-label"><span>Countdowns</span><button data-a="go" data-h="#/countdowns">See all</button></div>
    <div class="cd-strip">${cards}<button class="cd-mini add" data-a="newCd">${icon('plus', 22, 2.4)}<span class="cd-mini-title">New</span></button></div>`;
}
function listCountdowns(l) {
  if (missing('countdowns')) return '';
  const cds = cdSorted(S.data.countdowns.filter((c) => c.list_id === l.id && upcoming(c)));
  if (!cds.length) return '';
  return `<div class="cd-chips">${cds.map((c) => `<button class="cd-chip" style="--c:${cdColour(c)}" data-a="editCd" data-id="${c.id}">${icon('cal', 15, 2.2)}<b>${esc(c.title)}</b>${cdBox(c, 'chip')}</button>`).join('')}</div>`;
}
function departureCards(l) {
  if (missing('countdowns')) return '';
  const cds = cdSorted(S.data.countdowns.filter((c) => c.list_id === l.id && upcoming(c)));
  if (boardMode() !== 'cards' && cds.length) return `<div class="cd-hero-wrap">${cdBoardHtml(cds, boardMode())}<button class="link-btn" data-a="newCd" data-list="${l.id}" data-kind="departure" style="padding-top:6px">+ Add another countdown</button></div>`;
  const cards = cds.map((c) => `<div class="cd-card hero" style="--c:${cdColour(c)}" data-a="editCd" data-id="${c.id}">
      <div class="cd-top"><span class="cd-title">✈️ ${esc(c.title)}</span><span class="cd-date">${fmtWhen(c.target)}</span></div>
      <div class="cd-body">${cdBox(c, 'big')}</div></div>`).join('');
  return `<div class="cd-hero-wrap">${cards}<button class="link-btn" data-a="newCd" data-list="${l.id}" data-kind="departure" style="padding-top:${cds.length ? 6 : 0}px">${cds.length ? '+ Add another countdown' : '✈️ Add departure date'}</button></div>`;
}
function countdownsView() {
  const back = `<div class="nav"><button class="back" data-a="go" data-h="#/">${icon('chevL', 22, 2.4)}Lists</button><div class="actions"><button class="icon-btn solid" data-a="newCd" aria-label="New countdown">${icon('plus', 20, 2.4)}</button></div></div><h1 class="large">Countdowns</h1>`;
  if (missing('countdowns')) return back + '<div class="empty"><div class="big">One more setup step</div>Run the November update in Supabase to switch on countdowns.</div>';
  const all = cdSorted(S.data.countdowns);
  const next = all.filter(upcoming), old = all.filter((c) => !upcoming(c)).reverse();
  if (boardMode() !== 'cards') {
    return back + boardSeg() + cdBoardHtml(next, boardMode(), { more: '<button data-a="newCd">+ New countdown</button>' })
      + (old.length ? `<div class="section-label">Passed</div>${cdBoardHtml(old.slice(0, 8), boardMode())}` : '');
  }
  const card = (c) => {
    const l = c.list_id && getList(c.list_id);
    return `<div class="cd-card" style="--c:${cdColour(c)}" data-a="editCd" data-id="${c.id}">
      <div class="cd-top"><span class="cd-title">${esc(c.title)}</span>${l ? `<span class="pill">${icon(TYPES[l.type].icon, 12, 2.2)} ${esc(l.title)}</span>` : ''}</div>
      <div class="cd-body">${cdBox(c, 'big')}</div>
      <div class="cd-date">${fmtWhen(c.target)}</div></div>`;
  };
  return back + boardSeg() + (next.length ? `<div class="cd-grid">${next.map(card).join('')}</div>` : '<div class="empty"><div class="big">Nothing to count down to</div>Add a trip, a birthday, a match or a deadline. You can link it to a list too.</div>')
    + (old.length ? `<div class="section-label">Passed</div><div class="cd-grid past">${old.slice(0, 10).map(card).join('')}</div>` : '');
}
function countdownSheet(s) {
  const d = s.draft;
  const c = s.id ? S.data.countdowns.find((x) => x.id === s.id) : null;
  const l = d.list_id && getList(d.list_id);
  const canDel = c && (c.owner === S.me || (c.list_id && getList(c.list_id) && isAdmin(getList(c.list_id))));
  const others = membersSorted().filter((m) => m.id !== (c ? c.owner : S.me));
  const ok = d.title.trim() && d.date;
  return head(c ? 'Countdown' : 'New countdown', '<button class="txt back" data-a="closeSheet" aria-label="Back without saving">‹ Back</button>', `<button class="txt r" data-a="saveCd" ${ok ? '' : 'disabled style="opacity:.4"'}>${c ? 'Save' : 'Add'}</button>`) + `
    <div class="section-label" style="margin-top:4px">Name</div>
    <input class="big-input" id="cd-title" value="${esc(d.title)}" placeholder="e.g. Lapland trip, Esme’s birthday" data-input="cdField" data-f="title" autocomplete="off">
    <div class="group" style="margin-top:12px">
      <div class="field"><label>Date</label><input type="date" value="${d.date}" data-input="cdField" data-f="date"></div>
      <div class="field"><label>Time</label><input type="time" value="${d.time}" data-input="cdField" data-f="time"></div>
      <div class="field"><label>Link to a list</label><select data-change="cdList"><option value="">No list</option>${S.data.lists.map((x) => `<option value="${x.id}" ${d.list_id === x.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select></div>
    </div>
    ${d.date ? `<div class="cd-preview" style="--c:${d.colour || (l ? listColour(l) : '#5E5CE6')}"><span class="cd-live" data-cd="${new Date(`${d.date}T${d.time || '00:00'}`).toISOString()}" data-v="big" data-st="${cdStyleOf(d.style)}">${cdInner(new Date(`${d.date}T${d.time || '00:00'}`).toISOString(), 'big', d.style)}</span></div>` : ''}
    <div class="section-label">Style</div>
    <div class="style-grid">${CD_STYLES.map((st) => `<button class="style-tile ${cdStyleOf(d.style) === st.id ? 'on' : ''}" data-a="cdStyle" data-v="${st.id}"><span class="style-sample" style="--c:${d.colour || (l ? listColour(l) : '#5E5CE6')}"><div class="cd-face sm t-${st.id}"><b>12</b><i>days</i><span class="sm-hm">${st.id === 'standard' ? '4h 20m' : '04:20:09'}</span></div></span><span class="style-name">${st.name}</span></button>`).join('')}</div>
    <div class="section-label">Colour</div>${swatchHtml(d.colour, 'data-a="cdColour"')}
    <div class="section-label">Who can see it</div>
    ${l ? `<p class="hint" style="margin:0 4px 8px">Everyone on “${esc(l.title)}” can see it. Add anyone else below.</p>` : ''}
    <div class="group" style="padding:12px 10px"><div class="who">${others.map((m) => `<button class="${d.members.includes(m.id) ? 'on' : ''}" data-a="cdMember" data-m="${m.id}">${avatar(m.id, 46)}${esc(m.name)}</button>`).join('')}</div></div>
    <p class="hint">Shows on the home screen${l ? ' and at the top of the list' : ''} for everyone who can see it.</p>
    ${c && canDel ? '<button class="btn danger" style="margin-top:18px" data-a="deleteCd">Delete countdown</button>' : ''}`;
}
Object.assign(A, {
  newCd: (el) => {
    const listId = el.dataset?.list || null, kind = el.dataset?.kind || 'general';
    if (topSheet()?.kind === 'listMenu') S.sheets.pop();
    const d = new Date(); d.setDate(d.getDate() + 7);
    openSheet({ kind: 'countdown', focus: 'cd-title', draft: { title: kind === 'departure' ? 'Departure' : '', date: kind === 'departure' ? '' : ymd(d), time: kind === 'departure' ? '09:00' : '', colour: null, list_id: listId, members: [], kind, style: kind === 'departure' ? 'station' : 'flip' } });
  },
  editCd: (el) => {
    const c = S.data.countdowns.find((x) => x.id === el.dataset.id);
    if (!c) return;
    const t = new Date(c.target);
    const time = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
    openSheet({ kind: 'countdown', id: c.id, draft: { title: c.title, date: ymd(t), time: time === '00:00' ? '' : time, colour: c.colour, list_id: c.list_id, members: [...(c.members || [])], kind: c.kind, style: cdStyleOf(c.style) } });
  },
  cdStyle: (el) => { topSheet().draft.style = el.dataset.v; renderSheets(true); },
  cdColour: (el) => { const d = topSheet().draft; d.colour = d.colour === el.dataset.c ? null : el.dataset.c; renderSheets(true); },
  cdMember: (el) => { const d = topSheet().draft, m = el.dataset.m; d.members = d.members.includes(m) ? d.members.filter((x) => x !== m) : [...d.members, m]; renderSheets(true); },
  saveCd: async () => {
    const s = topSheet(), d = s.draft;
    if (!d.title.trim() || !d.date) return;
    const row = { title: d.title.trim(), target: new Date(`${d.date}T${d.time || '00:00'}`).toISOString(), colour: d.colour, list_id: d.list_id || null, members: d.members, kind: d.kind || 'general', style: cdStyleOf(d.style) };
    S.sheets.pop();
    if (s.id) await upd('countdowns', { id: s.id }, row);
    else {
      const id = uid();
      await ins('countdowns', { id, owner: S.me, created_at: new Date().toISOString(), ...row });
      // Made from a task: remember it, so changing the task's date moves the countdown too
      const it = s.itemId && getItem(s.itemId);
      if (it) await upd('items', { id: it.id }, { data: { ...(it.data || {}), cd: id } });
    }
    toast(s.id ? 'Countdown saved' : 'Countdown added');
  },
  deleteCd: async () => {
    const s = topSheet();
    if (!await ask('Delete this countdown for everyone?', 'Delete', true)) return;
    S.sheets.pop();
    await del('countdowns', { id: s.id });
  },
});
Object.assign(CHANGE, { cdList: (el) => { topSheet().draft.list_id = el.value || null; renderSheets(true); } });
Object.assign(INPUT, {
  cdField: (el) => {
    const s = topSheet(), d = s.draft;
    d[el.dataset.f] = el.value;
    const b = $('[data-a="saveCd"]'); const ok = d.title.trim() && d.date;
    if (b) { b.disabled = !ok; b.style.opacity = ok ? 1 : 0.4; }
    const pv = document.querySelector('.cd-preview');
    if (pv && d.date) { const iso = new Date(`${d.date}T${d.time || '00:00'}`).toISOString(); pv.innerHTML = `<span class="cd-live" data-cd="${iso}" data-v="big" data-st="${cdStyleOf(d.style)}">${cdInner(iso, 'big', d.style)}</span>`; }
    else if (!pv && d.date && el.dataset.f !== 'title') renderSheets(true);
  },
});

/* ============================================================
   Monthly budget (Mike & Louise)
   Regular payments are set up once (budget_recurring) and appear in
   every month they apply to. One-offs and per-month changes live in
   budget_entries (rule_id set = a change to a regular payment).
   ============================================================ */
const B_KINDS = { in: 'Money in', out: 'Bills & spending', save: 'Savings', transfer: 'Transfers' };
const B_KIND_SHORT = { in: 'In', out: 'Out', save: 'Saving', transfer: 'Transfer' };
const B_CATS = ['Mortgage / rent', 'Council tax', 'Energy', 'Water', 'Phone & broadband', 'Insurance', 'Car', 'Fuel', 'Food shopping', 'Kids', 'Pocket money', 'Clubs & activities', 'Subscriptions', 'Eating out', 'Holidays', 'Gifts', 'Other'];
const FREQS = [['once', 'Just this month'], ['weekly', 'Every week'], ['fortnightly', 'Every 2 weeks'], ['4weekly', 'Every 4 weeks'], ['monthly', 'Every month'], ['yearly', 'Every year']];
const STEP = { weekly: 7, fortnightly: 14, '4weekly': 28 };
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WD_ORDER = [1, 2, 3, 4, 5, 6, 0];
const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
const curMonth = () => monthKey(new Date());
const addMonths = (k, n) => { const [y, m] = k.split('-').map(Number); return monthKey(new Date(y, m - 1 + n, 1)); };
const monthLabel = (k, short) => { const [y, m] = k.split('-').map(Number); return short ? `${MONTHS[m - 1]} ${String(y).slice(2)}` : `${FULL_MONTHS[m - 1]} ${y}`; };
const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 >> 3 ^ 1 && n % 10) || 0] || 'th');
const n2 = (v) => Math.round((+v || 0) * 100) / 100;
const gbp = (v) => { const x = n2(v); return (x < 0 ? '−' : '') + '£' + Math.abs(x).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
const bAccounts = () => [...S.data.budget_accounts].sort((a, b) => a.sort - b.sort);
const bPots = () => [...S.data.budget_pots].sort((a, b) => a.sort - b.sort);
const bAccount = (id) => S.data.budget_accounts.find((a) => a.id === id);
const bPot = (id) => S.data.budget_pots.find((p) => p.id === id);
const bRules = () => S.data.budget_recurring || [];
const bRule = (id) => bRules().find((r) => r.id === id);
const bMonth = () => ui('bMonth', curMonth());
const dayDiff = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);

// Every date a regular payment falls on within a month
function ruleDates(r, month) {
  const [y, m] = month.split('-').map(Number);
  const first = new Date(y, m - 1, 1), last = new Date(y, m, 0);
  const start = parseYmd(r.start_date), end = r.end_date ? parseYmd(r.end_date) : null;
  if (start > last || (end && end < first)) return [];
  const ok = (d) => d >= start && (!end || d <= end);
  const out = [];
  if (r.freq === 'monthly') {
    const dd = !r.day || r.day > last.getDate() ? last.getDate() : r.day;
    const d = new Date(y, m - 1, dd); if (ok(d)) out.push(d);
  } else if (r.freq === 'yearly') {
    if (start.getMonth() === m - 1) { const d = new Date(y, m - 1, Math.min(start.getDate(), last.getDate())); if (ok(d)) out.push(d); }
  } else {
    const step = STEP[r.freq] || 7;
    const wd = r.weekday ?? start.getDay();
    const anchor = new Date(start.getFullYear(), start.getMonth(), start.getDate() + ((wd - start.getDay() + 7) % 7));
    let k = Math.max(0, Math.ceil(dayDiff(anchor, first) / step));
    for (let d = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() + k * step); d <= last; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + step)) if (ok(d)) out.push(d);
  }
  return out;
}
function nextOccurrence(r, fromDate) {
  for (let k = 0; k < 24; k++) {
    const mk = addMonths(monthKey(fromDate), k);
    const d = ruleDates(r, mk).find((x) => x >= fromDate);
    if (d) return d;
  }
  return null;
}
function freqText(r) {
  if (r.freq === 'monthly') return `Monthly · ${!r.day ? 'last day' : ordinal(r.day)}`;
  if (r.freq === 'yearly') { const s = parseYmd(r.start_date); return `Yearly · ${s.getDate()} ${MONTHS[s.getMonth()]}`; }
  const wd = WEEKDAYS[r.weekday ?? parseYmd(r.start_date).getDay()];
  return { weekly: `Every ${wd}`, fortnightly: `Every other ${wd}`, '4weekly': `Every 4th ${wd}` }[r.freq];
}

// Everything that counts in a month: regular payments + one-offs
function bRows(month) {
  const rows = [];
  for (const r of bRules()) {
    const dates = ruleDates(r, month);
    if (!dates.length) continue;
    const ov = S.data.budget_entries.find((e) => e.rule_id === r.id && e.month === month);
    const auto = n2(r.amount * dates.length);
    rows.push({ key: 'r:' + r.id, rule: r, ov, kind: r.kind, name: r.name, amount: ov && ov.custom_amount ? n2(ov.amount) : auto, auto, each: n2(r.amount), count: dates.length, day: dates[0].getDate(), account_id: r.account_id, to_account_id: r.to_account_id, pot_id: r.pot_id, category: r.category, note: (ov && ov.note) || r.note, included: ov ? ov.included : true });
  }
  for (const e of S.data.budget_entries.filter((x) => x.month === month && !x.rule_id)) {
    rows.push({ key: 'e:' + e.id, entry: e, kind: e.kind, name: e.name, amount: n2(e.amount), day: e.day, account_id: e.account_id, to_account_id: e.to_account_id, pot_id: e.pot_id, category: e.category, note: e.note, included: e.included });
  }
  return rows;
}
function bTotals(month, acc, onlyIncluded = true) {
  const rs = bRows(month).filter((e) => !onlyIncluded || e.included);
  const sum = (f) => n2(rs.filter(f).reduce((s, e) => s + e.amount, 0));
  let tIn, tOut, tSave;
  if (!acc) { tIn = sum((e) => e.kind === 'in'); tOut = sum((e) => e.kind === 'out'); tSave = sum((e) => e.kind === 'save'); }
  else {
    tIn = sum((e) => (e.kind === 'in' && e.account_id === acc) || ((e.kind === 'transfer' || e.kind === 'save') && e.to_account_id === acc));
    tOut = sum((e) => (e.kind === 'out' && e.account_id === acc) || (e.kind === 'transfer' && e.account_id === acc));
    tSave = sum((e) => e.kind === 'save' && e.account_id === acc);
  }
  return { in: tIn, out: tOut, save: tSave, left: n2(tIn - tOut - tSave) };
}
// "Everyday extras": a budget item for the usual spending that isn't planned item by item.
// Statement spending that isn't in the budget uses it up first, so it's never counted twice.
const EXTRAS_CAT = 'Everyday extras';
const isExtrasRule = (r) => r && r.category === EXTRAS_CAT && r.kind === 'out';
function extrasAllowance(month, acc) {
  return n2(bRows(month).filter((e) => e.included && e.rule && isExtrasRule(e.rule) && (!acc || e.account_id === acc)).reduce((s, e) => s + e.amount, 0));
}
// Average spending not in the budget over the last few complete months that have statements
function avgExtra(month, acc) {
  const cur = monthKey(new Date());
  const months = [...new Set(bTxns().filter((t) => !acc || t.account_id === acc).map(txMonth))].filter((m) => m < month && m < cur).sort().slice(-6);
  if (!months.length) return null;
  const tot = months.reduce((s, m) => s + actualFor(m, acc).unplannedTotal, 0);
  return { avg: n2(tot / months.length), n: months.length };
}
// What a planned item will really come to this month, once statements show what's been paid
function bExpected(e, month) {
  if (!e.rule && !e.entry) return e.amount;
  const ts = e.rule ? bTxns().filter((t) => t.matched_rule === e.rule.id && !t.ignored && txMonth(t) === month && (t.amount < 0 ? t.account_id === e.rule.account_id : true))
    : bTxns().filter((t) => t.matched_entry === e.entry.id && !t.ignored);
  if (!ts.length) return e.amount;
  const paid = n2(ts.reduce((s, t) => s + Math.abs(t.amount), 0));
  return (e.count || 1) <= 1 ? paid : Math.max(paid, e.amount); // weekly ones may still have payments to come
}
// End-of-month position: the budget, corrected by what the statements show (actual amounts, extra spending, extra income)
function bForecast(month, acc) {
  const ts = bTxns().filter((t) => txMonth(t) === month && !t.ignored && (!acc || t.account_id === acc));
  if (!ts.length) return null;
  const rs = bRows(month).filter((e) => e.included).map((e) => ({ ...e, amount: bExpected(e, month) }));
  const sum = (f) => n2(rs.filter(f).reduce((s, e) => s + e.amount, 0));
  let tIn, tOut, tSave;
  if (!acc) { tIn = sum((e) => e.kind === 'in'); tOut = sum((e) => e.kind === 'out'); tSave = sum((e) => e.kind === 'save'); }
  else {
    tIn = sum((e) => (e.kind === 'in' && e.account_id === acc) || ((e.kind === 'transfer' || e.kind === 'save') && e.to_account_id === acc));
    tOut = sum((e) => (e.kind === 'out' && e.account_id === acc) || (e.kind === 'transfer' && e.account_id === acc));
    tSave = sum((e) => e.kind === 'save' && e.account_id === acc);
  }
  const a = actualFor(month, acc);
  const extraIn = n2(a.ts.filter((t) => t.amount > 0 && !inBudget(t) && !isInternal(t)).reduce((s, t) => s + t.amount, 0));
  const allowance = extrasAllowance(month, acc);
  const over = n2(Math.max(0, a.unplannedTotal - allowance));
  const out = n2(tOut + over), inn = n2(tIn + extraIn);
  return { in: inn, out, save: tSave, extra: over, allowance, extraIn, left: n2(inn - out - tSave), nowIn: a.inn, nowOut: a.out, now: n2(a.inn - a.out) };
}
function bFirstMonth() {
  const ks = [...bRules().map((r) => monthKey(parseYmd(r.start_date))), ...S.data.budget_entries.map((e) => e.month)];
  return ks.length ? ks.sort()[0] : null;
}
function bMonths() {
  const first = bFirstMonth();
  if (!first) return [];
  const lastEntry = S.data.budget_entries.map((e) => e.month).sort().pop() || first;
  const last = [curMonth(), lastEntry].sort().pop();
  const out = [];
  for (let k = first; k <= last && out.length < 120; k = addMonths(k, 1)) out.push(k);
  return out.reverse();
}
function potBalance(pot, upTo) {
  let bal = +pot.opening || 0;
  const first = bFirstMonth();
  if (first) for (let k = first; k <= upTo; k = addMonths(k, 1)) bal += bRows(k).filter((e) => e.kind === 'save' && e.included && e.pot_id === pot.id).reduce((s, e) => s + e.amount, 0);
  return n2(bal);
}
function budgetTile() {
  const m = curMonth();
  const has = !missing('budget_entries') && bRows(m).length;
  const t = has ? (bForecast(m, null) || bTotals(m)) : null; // same end-of-month figure as the Budget page
  return `<button class="budget-tile" data-a="go" data-h="#/budget">
    <span class="tile-icon sm" style="--c:#248A3D">£</span>
    <span class="bt-main"><span class="bt-title">Budget · ${FULL_MONTHS[new Date().getMonth()]}</span><span class="bt-sub">${missing('budget_entries') ? 'Finish setting up' : has ? `In ${gbp(t.in)} · Out ${gbp(t.out + t.save)}` : 'Add your regular payments'}</span></span>
    ${has ? `<span class="bt-left ${t.left < 0 ? 'neg' : ''}">${gbp(t.left)}<small>by month end</small></span>` : ''}
    <span class="chev">${icon('chevR', 16, 2.4)}</span></button>`;
}
function budgetRow(e, acc) {
  const a = bAccount(e.account_id), to = bAccount(e.to_account_id), pot = bPot(e.pot_id);
  const meta = [];
  if (e.rule) meta.push(`<span class="pill">${icon('cal', 11, 2.4)} ${esc(freqText(e.rule))}${e.count > 1 ? ` ×${e.count}` : ''}</span>`);
  else meta.push(`<span class="pill">One-off${e.day ? ' · ' + ordinal(e.day) : ''}</span>`);
  if (e.rule && e.rule.end_date) meta.push(`<span>until ${fmtDay(parseYmd(e.rule.end_date))} ${parseYmd(e.rule.end_date).getFullYear()}</span>`);
  const moves = e.kind === 'transfer' || (e.kind === 'save' && to);
  if (!acc && a && !moves) meta.push(`<span class="acc-dot" style="--c:${a.colour || '#8E8E93'}">${esc(a.name)}</span>`);
  if (moves) meta.push(`<span>${esc(a?.name || '?')} → ${esc(to?.name || '?')}</span>`);
  if (e.kind === 'save' && pot) meta.push(`<span>→ ${esc(pot.name)}</span>`);
  if (e.category) meta.push(`<span>${esc(e.category)}</span>`);
  if (e.ov && e.ov.custom_amount) meta.push('<span class="pill orange">Changed this month</span>');
  const st = e.included ? ruleStatus(e, bMonth()) : null;
  if (st) meta.unshift(st);
  const sign = e.kind === 'in' || (acc && (e.kind === 'transfer' || e.kind === 'save') && e.to_account_id === acc) ? 'in' : '';
  return `<div class="row b-row ${e.included ? '' : 'off'}" style="--indent:50px">
    <button class="check ${e.included ? 'on' : ''}" style="--c:var(--accent)" data-a="bToggle" data-k="${e.key}" aria-label="Count this month"></button>
    <div class="row-main" data-a="bEdit" data-k="${e.key}"><div class="row-title">${esc(e.name)}</div><div class="row-meta">${meta.join('')}</div></div>
    <span class="b-amt-wrap"><span class="b-amt ${sign}">${sign ? '+' : ''}${gbp(e.amount)}</span>${e.rule && e.count > 1 && !(e.ov && e.ov.custom_amount) ? `<small>${gbp(e.each)} × ${e.count}</small>` : ''}</span></div>`;
}
function budgetView() {
  const nav = `<div class="nav"><button class="back" data-a="go" data-h="#/">${icon('chevL', 22, 2.4)}Lists</button><div class="actions">${canBudget() && !missing('budget_entries') && bAccounts().length ? `<button class="icon-btn" data-a="bAccounts" aria-label="Accounts and pots">${icon('more', 20, 2.6)}</button><button class="icon-btn solid" data-a="bNew" aria-label="Add">${icon('plus', 20, 2.4)}</button>` : ''}</div></div><h1 class="large">Budget</h1>`;
  if (!canBudget()) return nav + '<div class="empty"><div class="big">Private</div>Only Mike and Louise can see the budget.</div>';
  if (missing('budget_entries') || missing('budget_recurring')) return nav + '<div class="empty"><div class="big">One more setup step</div>Run the latest November update in Supabase to switch on the budget.</div>';
  if (!bAccounts().length) {
    return nav + `<div class="card-pad"><div class="big-q">Which accounts do you want to track?</div>
      <p class="hint" style="margin:6px 0 14px">Tap to add. You can rename or add more later.</p>
      <div class="chips wrap">${['Joint account', 'Mike’s account', 'Louise’s account', 'Credit card'].map((n) => `<button class="chip" data-a="bQuickAcc" data-n="${esc(n)}">${icon('plus', 14, 2.6)} ${esc(n)}</button>`).join('')}</div>
      <div style="margin-top:16px"><button class="btn secondary" data-a="bAccounts">Add a different account</button></div></div>
      <p class="hint" style="margin-top:14px">Only Mike and Louise can see anything on this page.</p>`;
  }
  const m = bMonth(), acc = ui('bAcc', null);
  const accs = bAccounts();
  const monthNav = `<div class="week-nav"><button class="icon-btn" data-a="bMonth" data-d="-1">${icon('chevL', 18, 2.6)}</button><div class="label">${monthLabel(m)}<small>${m === curMonth() ? 'This month' : m < curMonth() ? 'Past month' : 'Coming up'}</small></div><button class="icon-btn" data-a="bMonth" data-d="1">${icon('chevR', 18, 2.6)}</button></div>`;
  const chips = `<div class="chips" style="margin-top:12px">${[[null, 'All accounts'], ...accs.map((a) => [a.id, a.name])].map(([id, n]) => `<button class="chip ${acc === id ? 'on' : ''}" data-a="bAcc" data-v="${id || ''}">${id ? `<span class="dot" style="--c:${bAccount(id).colour || '#8E8E93'}"></span>` : ''}${esc(n)}</button>`).join('')}</div>`;
  const all = bRows(m);
  if (!all.length) {
    return nav + monthNav + `<div class="empty"><div class="big">Nothing in ${monthLabel(m)}</div>Add your wages, bills, savings and transfers once — choose how often they repeat and they’ll fill every month for you.<br><br>
      <button class="btn" data-a="bNew">${icon('plus', 20, 2.4)} Add a regular payment</button></div>` + statementSection(m, acc) + (bPots().length ? potsSection(m) : '') + budgetLog(m);
  }
  const t = bTotals(m, acc), full = bTotals(m, acc, false);
  const diff = n2(full.out + full.save - t.out - t.save - (full.in - t.in));
  const shown = all.filter((e) => !acc || e.account_id === acc || e.to_account_id === acc);
  const sortMode = pref('bSort', 'date');
  const byDate = (a, b) => (a.day || 99) - (b.day || 99) || a.name.localeCompare(b.name);
  const sortE = { date: byDate, late: (a, b) => (b.day || 0) - (a.day || 0) || a.name.localeCompare(b.name), low: (a, b) => a.amount - b.amount || byDate(a, b), high: (a, b) => b.amount - a.amount || byDate(a, b) }[sortMode] || byDate;
  const sortBar = `<div class="b-sort"><span>Sort</span><div class="seg">${[['date', 'Date ↑'], ['late', 'Date ↓'], ['low', '£ ↑'], ['high', '£ ↓']].map(([k, v]) => `<button class="${sortMode === k ? 'on' : ''}" data-a="bSort" data-v="${k}" aria-label="${{ date: 'Earliest payment day first', late: 'Latest payment day first', low: 'Smallest amount first', high: 'Largest amount first' }[k]}">${v}</button>`).join('')}</div></div>`;
  let sections = '';
  for (const k of ['in', 'out', 'save', 'transfer']) {
    const rows = shown.filter((e) => e.kind === k).sort(sortE);
    if (!rows.length && k === 'transfer') continue;
    const tot = n2(rows.filter((e) => e.included).reduce((s, e) => s + e.amount, 0));
    sections += `<div class="section-label"><span>${B_KINDS[k]}${rows.length ? ` · ${gbp(tot)}` : ''}</span><button data-a="bNew" data-kind="${k}">+ Add</button></div>
      ${rows.length ? `<div class="group">${rows.map((e) => budgetRow(e, acc)).join('')}</div>` : ''}`;
  }
  const f = bForecast(m, acc);
  const end = f || t;
  const summary = `<div class="b-summary">
      <div class="b-left ${end.left < 0 ? 'neg' : ''}"><span>${acc ? esc(bAccount(acc).name) + ' · ' : ''}Left at the end of the month</span><b>${gbp(end.left)}</b></div>
      ${f ? `<div class="b-now"><span>So far: in <b>${gbp(f.nowIn)}</b> · out <b>${gbp(f.nowOut)}</b> · <b class="${f.now < 0 ? 'neg' : ''}">${f.now < 0 ? '−' : ''}${gbp(Math.abs(f.now))}</b> ${f.now < 0 ? 'down' : 'up'}</span><span>${Math.abs(f.left - t.left) >= 0.01 ? `Budget said ${gbp(t.left)} · ${f.left > t.left ? `${gbp(f.left - t.left)} better` : `${gbp(t.left - f.left)} worse`} after real amounts${f.extra ? ` and ${gbp(f.extra)} extra spending` : ''}` : 'On track with the budget'}</span></div>` : ''}
      <div class="b-grid"><div><span>In</span><b class="in">${gbp(end.in)}</b></div><div><span>Out</span><b>${gbp(end.out)}</b></div><div><span>Savings</span><b>${gbp(end.save)}</b></div></div>
      ${f ? '<div class="b-diff" style="margin-top:4px">After everything still to come this month, using real amounts where they’ve been paid</div>' : ''}
      ${diff ? `<div class="b-diff">Unticked this month: ${diff > 0 ? `you’d save ${gbp(diff)}` : `${gbp(-diff)} less coming in`}</div>` : '<div class="b-diff">Untick anything to see the difference this month</div>'}
    </div>`;
  const perAcc = !acc && accs.length > 1 ? `<div class="section-label">By account</div><div class="group">${accs.map((a) => { const x = bTotals(m, a.id); return `<div class="row tap" data-a="bAcc" data-v="${a.id}"><span class="acc-swatch" style="--c:${a.colour || '#8E8E93'}"></span><div class="row-main"><div class="row-title">${esc(a.name)}</div><div class="row-sub">In ${gbp(x.in)} · Out ${gbp(x.out)}${x.save ? ` · Saved ${gbp(x.save)}` : ''}</div></div><span class="b-amt ${x.left < 0 ? 'neg' : ''}">${gbp(x.left)}</span></div>`; }).join('')}</div>` : '';
  return nav + monthNav + chips + summary + statementSection(m, acc) + perAcc + sortBar + sections + (bPots().length ? potsSection(m) : '') + budgetLog(m);
}
function potsSection(m) {
  const pots = bPots();
  const rows = pots.map((p) => {
    const bal = potBalance(p, m);
    const added = n2(bRows(m).filter((e) => e.kind === 'save' && e.included && e.pot_id === p.id).reduce((s, e) => s + e.amount, 0));
    const pct = p.target ? Math.min(100, (bal / p.target) * 100) : 0;
    return `<div class="pot" style="--c:${p.colour || '#30B05A'}" data-a="bPot" data-id="${p.id}">
      <div class="pot-top"><b>${esc(p.name)}</b><span>${gbp(bal)}</span></div>
      ${p.target ? `<div class="bar"><i style="width:${pct}%"></i></div><div class="pot-sub">${Math.round(pct)}% of ${gbp(p.target)}${added ? ` · +${gbp(added)} this month` : ''}</div>` : `<div class="pot-sub">${added ? `+${gbp(added)} this month` : 'Nothing added this month'}</div>`}
    </div>`;
  }).join('');
  const total = n2(pots.reduce((s, p) => s + potBalance(p, m), 0));
  return `<div class="section-label"><span>Savings pots${pots.length ? ` · ${gbp(total)}` : ''}</span><button data-a="bPot">+ New pot</button></div>
    ${pots.length ? `<div class="pots">${rows}</div>` : '<p class="hint" style="margin-top:0">Make a pot for each thing you save for — holidays, Christmas, a rainy day.</p>'}`;
}
function budgetLog(cur) {
  const months = bMonths();
  if (!months.length) return '';
  const rows = months.slice(0, 36).map((k) => { const t = bTotals(k); return `<tr class="${k === cur ? 'on' : ''}" data-a="bGoMonth" data-m="${k}"><td>${monthLabel(k, true)}</td><td class="in">${gbp(t.in)}</td><td>${gbp(t.out)}</td><td>${gbp(t.save)}</td><td class="${t.left < 0 ? 'neg' : ''}"><b>${gbp(t.left)}</b></td></tr>`; }).join('');
  const tot = months.reduce((s, k) => { const t = bTotals(k); return { in: s.in + t.in, out: s.out + t.out, save: s.save + t.save, left: s.left + t.left }; }, { in: 0, out: 0, save: 0, left: 0 });
  return `<div class="section-label">Monthly log</div>
    <div class="group b-log-wrap"><table class="b-log"><thead><tr><th>Month</th><th>In</th><th>Out</th><th>Saved</th><th>Left</th></tr></thead><tbody>${rows}</tbody>
    ${months.length > 1 ? `<tfoot><tr><td>Total</td><td class="in">${gbp(tot.in)}</td><td>${gbp(tot.out)}</td><td>${gbp(tot.save)}</td><td><b>${gbp(tot.left)}</b></td></tr></tfoot>` : ''}</table></div>
    <p class="hint">All accounts, ticked items only. Tap a month to open it.</p>`;
}

/* ---------- Add / edit sheet ---------- */
function budgetEntrySheet(s) {
  const d = s.draft;
  const accs = bAccounts(), pots = bPots();
  const ok = d.name.trim() && d.amount !== '' && !isNaN(parseAmt(d.amount));
  const accSel = (f, label) => `<div class="field"><label>${label}</label><select data-change="bField" data-f="${f}">${f === 'to_account_id' ? '<option value="">Choose…</option>' : ''}${accs.map((a) => `<option value="${a.id}" ${d[f] === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div>`;
  const rep = d.freq !== 'once';
  const weekly = !!STEP[d.freq];
  const r = s.ruleId && bRule(s.ruleId);
  const count = rep ? ruleDates(draftRule(d), d.month).length : 1;
  const amt = parseAmt(d.amount);
  let html = head(s.ruleId || s.entryId ? 'Edit' : 'Add', s.ruleId || s.entryId ? '<span></span>' : undefined, `<button class="txt r" data-a="bSave" ${ok ? '' : 'disabled style="opacity:.4"'}>Save</button>`) + `
    <div class="seg" style="margin:4px 0 12px">${Object.entries(B_KIND_SHORT).map(([k, v]) => `<button class="${d.kind === k ? 'on' : ''}" data-a="bKind" data-v="${k}">${v}</button>`).join('')}</div>
    <input class="big-input" id="b-name" value="${esc(d.name)}" placeholder="${{ in: 'e.g. Salary', out: 'e.g. Mortgage', save: 'e.g. Holiday fund', transfer: 'e.g. Weekly spending money' }[d.kind]}" data-input="bText" data-f="name" autocomplete="off">
    <div class="group" style="margin-top:12px">
      <div class="field"><label>${rep ? 'Each payment (£)' : 'Amount (£)'}</label><input id="b-amount" inputmode="decimal" value="${esc(d.amount)}" placeholder="0.00" data-input="bText" data-f="amount"></div>
      ${accSel('account_id', d.kind === 'transfer' || d.kind === 'save' ? 'From' : d.kind === 'in' ? 'Into' : 'From account')}
      ${d.kind === 'transfer' || d.kind === 'save' ? accSel('to_account_id', d.kind === 'save' ? 'Into savings account' : 'To') : ''}
      ${d.kind === 'save' ? `<div class="field"><label>Pot (optional)</label><select data-change="bField" data-f="pot_id"><option value="">No pot</option>${pots.map((p) => `<option value="${p.id}" ${d.pot_id === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}<option value="__new">+ New pot…</option></select></div>` : ''}
      ${d.kind === 'out' ? `<div class="field"><label>Category</label><input list="b-cats" value="${esc(d.category || '')}" placeholder="Optional" data-input="bText" data-f="category"></div><datalist id="b-cats">${[...new Set([...B_CATS, ...bRules().map((x) => x.category), ...S.data.budget_entries.map((e) => e.category)].filter(Boolean))].map((c) => `<option value="${esc(c)}">`).join('')}</datalist>` : ''}
    </div>
    <div class="section-label">How often</div>
    <div class="group">
      <div class="field"><label>Repeats</label><select data-change="bField" data-f="freq">${FREQS.map(([k, v]) => `<option value="${k}" ${d.freq === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
      ${weekly ? `<div class="field col"><label>On</label><div class="wd-row">${WD_ORDER.map((w) => `<button class="${+d.weekday === w ? 'on' : ''}" data-a="bWeekday" data-v="${w}">${WEEKDAYS[w].slice(0, 3)}</button>`).join('')}</div></div>` : ''}
      ${d.freq === 'monthly' || d.freq === 'once' ? `<div class="field"><label>Day of month</label><select data-change="bField" data-f="day">${d.freq === 'once' ? '<option value="">Not set</option>' : ''}${Array.from({ length: 31 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${+d.day === n ? 'selected' : ''}>${ordinal(n)}</option>`).join('')}${d.freq === 'monthly' ? `<option value="0" ${+d.day === 0 && d.day !== '' ? 'selected' : ''}>Last day</option>` : ''}</select></div>` : ''}
      ${rep ? `<div class="field"><label>${d.freq === 'yearly' ? 'Date' : 'Starting'}</label><input type="date" value="${d.start_date}" data-change="bField" data-f="start_date"></div>
      <div class="field"><label>Ends</label><div class="seg" style="flex:1"><button class="${d.ends ? '' : 'on'}" data-a="bEnds" data-v="0">Never</button><button class="${d.ends ? 'on' : ''}" data-a="bEnds" data-v="1">On a date</button></div></div>
      ${d.ends ? `<div class="field"><label>Last payment by</label><input type="date" value="${d.end_date || ''}" data-change="bField" data-f="end_date"></div>` : ''}` : ''}
    </div>
    ${rep && !isNaN(amt) ? `<p class="hint">${monthLabel(d.month)}: ${count} payment${count === 1 ? '' : 's'} = <b>${gbp(amt * count)}</b>. ${d.ends && d.end_date ? `Stops after ${fmtDay(parseYmd(d.end_date))} ${parseYmd(d.end_date).getFullYear()}.` : 'Carries on every month until you stop it.'}</p>` : ''}
    ${!rep ? `<p class="hint">Only counts in ${monthLabel(d.month)}.</p>` : ''}
    ${d.kind === 'save' ? '<p class="hint">Savings work like transfers: choose where the money comes from and which savings account it goes into. A pot is optional. To take money back out, use a minus amount, e.g. −200.</p>' : ''}`;
  if (r) {
    const ov = S.data.budget_entries.find((e) => e.rule_id === r.id && e.month === d.month);
    const auto = n2(r.amount * ruleDates(r, d.month).length);
    html += `<div class="section-label">Just for ${monthLabel(d.month)}</div>
      <div class="group">
        <div class="field tap" data-a="bOvIncluded"><label>Counted this month</label><span style="flex:1"></span><span class="switch ${ov ? (ov.included ? 'on' : '') : 'on'}"></span></div>
        <div class="field"><label>This month’s total</label><input inputmode="decimal" value="${ov && ov.custom_amount ? n2(ov.amount) : ''}" placeholder="${n2(auto).toFixed(2)}" data-change="bOvAmount"></div>
      </div>
      <p class="hint">Use these if one month is different. Leave the total blank to use the usual amount.</p>`;
  }
  html += `<div class="section-label">Note</div><div class="group"><textarea class="textarea" style="min-height:64px" placeholder="Optional" data-input="bText" data-f="note">${esc(d.note || '')}</textarea></div>`;
  if (r) {
    const started = monthKey(parseYmd(r.start_date)) < d.month;
    html += `<div class="stack-gap" style="margin-top:20px">
      ${started ? `<button class="btn secondary" data-a="bStop">Stop it from ${monthLabel(d.month)}</button>` : ''}
      <button class="btn danger" data-a="bDeleteRule">Delete from every month</button></div>
      <p class="hint">${started ? 'Stopping keeps it in earlier months’ totals, so your log stays right. ' : ''}Changing the amount, account or timing starts from ${monthLabel(d.month)} — earlier months keep the old figures.</p>`;
  } else if (s.entryId) {
    html += `<div style="margin-top:20px"><button class="btn danger" data-a="bDeleteEntry">Delete</button></div>`;
  }
  return html;
}
const parseAmt = (v) => parseFloat(String(v).replace(/[£,\s]/g, '').replace('−', '-'));
function draftRule(d) {
  return { freq: d.freq, amount: parseAmt(d.amount) || 0, day: d.day === '' ? 1 : +d.day, weekday: +d.weekday, start_date: d.start_date, end_date: d.ends ? d.end_date || null : null };
}
function budgetPotSheet(s) {
  const d = s.draft;
  const p = s.id ? bPot(s.id) : null;
  const hist = p ? bMonths().map((k) => bRows(k).filter((e) => e.kind === 'save' && e.included && e.pot_id === p.id).map((e) => ({ k, e }))).flat().slice(0, 30) : [];
  return head(p ? 'Savings pot' : 'New pot', p ? '<button class="txt danger" data-a="bPotDelete">Delete</button>' : undefined, `<button class="txt r" data-a="bPotSave" ${d.name.trim() ? '' : 'disabled style="opacity:.4"'}>Save</button>`) + `
    <input class="big-input" id="pot-name" value="${esc(d.name)}" placeholder="e.g. Holiday" data-input="bPotText" data-f="name" autocomplete="off" style="margin-top:6px">
    <div class="group" style="margin-top:12px">
      <div class="field"><label>Already in it (£)</label><input inputmode="decimal" value="${esc(d.opening)}" placeholder="0.00" data-input="bPotText" data-f="opening"></div>
      <div class="field"><label>Target (£)</label><input inputmode="decimal" value="${esc(d.target)}" placeholder="Optional" data-input="bPotText" data-f="target"></div>
    </div>
    <div class="section-label">Colour</div>${swatchHtml(d.colour, 'data-a="bPotColour"')}
    ${p ? `<div class="section-label">Paid in</div><div class="group">${hist.map(({ k, e }) => `<div class="row"><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${monthLabel(k, true)} · ${esc(e.name)}</div></div><span class="b-amt ${e.amount >= 0 ? 'in' : ''}">${e.amount >= 0 ? '+' : ''}${gbp(e.amount)}</span></div>`).join('') || '<div class="row"><div class="row-main muted">Nothing paid in yet</div></div>'}</div>` : ''}
    <p class="hint">The pot total is what was already in it plus every ticked saving into it, month by month.</p>`;
}
function budgetAccountsSheet() {
  const accs = bAccounts();
  return head('Accounts', '<span></span>') + `
    <div class="group">${accs.map((a) => `<div class="row"><span class="acc-swatch" style="--c:${a.colour || '#8E8E93'}"></span><input class="acc-name" value="${esc(a.name)}" data-change="bAccName" data-id="${a.id}"><button class="link-btn" style="color:var(--red)" data-a="bAccDelete" data-id="${a.id}">Delete</button></div>`).join('')}
      <div class="row"><span class="plus" style="width:20px">${icon('plus', 20, 2.4)}</span><input id="acc-new" class="acc-name" placeholder="Add an account" enterkeyhint="done" data-enter="bAccAdd" autocomplete="off"></div></div>
    <p class="hint">Deleting an account removes its payments from every month.</p>
    ${missing('budget_transactions') ? '' : statementsList() + (bTxns().some((t) => !inBudget(t)) ? '<div style="margin-top:10px"><button class="btn secondary" data-a="bRematch">Check unmatched transactions again</button></div>' : '')}
    <div class="section-label">Regular payments</div>
    <div class="group">${bRules().filter((r) => !r.end_date || r.end_date >= today()).sort((a, b) => a.name.localeCompare(b.name)).map((r) => `<div class="row tap" data-a="bEditRule" data-id="${r.id}"><div class="row-main"><div class="row-title">${esc(r.name)}</div><div class="row-sub">${esc(freqText(r))} · ${gbp(r.amount)}${r.end_date ? ` · until ${fmtDay(parseYmd(r.end_date))}` : ''}</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`).join('') || '<div class="row"><div class="row-main muted">None yet</div></div>'}</div>
    <div class="section-label">Savings pots</div>
    <div class="group">${bPots().map((p) => `<div class="row tap" data-a="bPot" data-id="${p.id}"><span class="acc-swatch" style="--c:${p.colour || '#30B05A'}"></span><div class="row-main"><div class="row-title">${esc(p.name)}</div><div class="row-sub">${gbp(potBalance(p, curMonth()))}</div></div><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`).join('')}
      <div class="row tap" data-a="bPot"><span class="plus" style="width:20px">${icon('plus', 20, 2.4)}</span><div class="row-main"><div class="row-title" style="color:var(--accent)">New pot</div></div></div></div>`;
}
const ACC_COLOURS = ['#0A84FF', '#FF375F', '#5E5CE6', '#30B05A', '#FF9500', '#00A5A8', '#BF5AF2', '#8E8E93'];
const firstOf = (k) => k;
const lastOf = (k) => { const [y, m] = k.split('-').map(Number); return ymd(new Date(y, m, 0)); };
const dayBefore = (s) => { const d = parseYmd(s); d.setDate(d.getDate() - 1); return ymd(d); };
function draftFromRule(r, month) {
  return { kind: r.kind, name: r.name, amount: String(n2(r.amount)), account_id: r.account_id, to_account_id: r.to_account_id || '', pot_id: r.pot_id || '', category: r.category || '', note: r.note || '', freq: r.freq, day: r.day ?? 1, weekday: r.weekday ?? parseYmd(r.start_date).getDay(), start_date: r.start_date, ends: !!r.end_date, end_date: r.end_date || '', month };
}
function draftFromEntry(e) {
  return { kind: e.kind, name: e.name, amount: String(n2(e.amount)), account_id: e.account_id, to_account_id: e.to_account_id || '', pot_id: e.pot_id || '', category: e.category || '', note: e.note || '', freq: 'once', day: e.day || '', weekday: 5, start_date: e.month, ends: false, end_date: '', month: e.month };
}
async function setOverride(rule, month, patch) {
  const ov = S.data.budget_entries.find((e) => e.rule_id === rule.id && e.month === month);
  const next = { included: ov ? ov.included : true, custom_amount: ov ? ov.custom_amount : false, amount: ov ? ov.amount : 0, ...patch };
  if (!next.custom_amount && next.included && !(ov && ov.note)) { if (ov) await del('budget_entries', { id: ov.id }); return; }
  if (ov) await upd('budget_entries', { id: ov.id }, next);
  else await ins('budget_entries', { id: uid(), rule_id: rule.id, month, kind: rule.kind, name: rule.name, account_id: rule.account_id, created_by: S.me, created_at: new Date().toISOString(), ...next });
}
Object.assign(A, {
  bMonth: (el) => { S.ui.bMonth = addMonths(bMonth(), +el.dataset.d); render(); },
  bGoMonth: (el) => { S.ui.bMonth = el.dataset.m; render(); $('#view').scrollTop = 0; },
  bAcc: (el) => { S.ui.bAcc = el.dataset.v || null; render(); },
  bSort: (el) => { setPref('bSort', el.dataset.v); render(); },
  bQuickAcc: (el) => ins('budget_accounts', { id: uid(), name: el.dataset.n, colour: ACC_COLOURS[bAccounts().length % ACC_COLOURS.length], sort: Date.now() / 1000, created_at: new Date().toISOString() }),
  bAccounts: () => openSheet({ kind: 'bAccounts' }),
  bAccDelete: async (el) => {
    const a = bAccount(el.dataset.id);
    if (!await ask(`Delete “${a.name}” and its payments from every month?`, 'Delete', true)) return;
    applyLocal('budget_entries', 'remove', { account_id: a.id });
    applyLocal('budget_recurring', 'remove', { account_id: a.id });
    await del('budget_accounts', { id: a.id });
    if (S.ui.bAcc === a.id) S.ui.bAcc = null;
    renderSheets(true);
  },
  bNew: (el) => {
    if (!bAccounts().length) return toast('Add an account first');
    const m = bMonth();
    const acc = ui('bAcc', null) || bAccounts()[0].id;
    const start = m;
    openSheet({ kind: 'bEntry', focus: 'b-name', draft: { kind: el.dataset?.kind || 'out', name: '', amount: '', account_id: acc, to_account_id: '', pot_id: '', category: '', note: '', freq: 'monthly', day: 1, weekday: 5, start_date: start, ends: false, end_date: '', month: m } });
  },
  bEdit: (el) => {
    const [t, id] = el.dataset.k.split(':');
    if (t === 'r') { const r = bRule(id); if (r) openSheet({ kind: 'bEntry', ruleId: r.id, draft: draftFromRule(r, bMonth()) }); }
    else { const e = S.data.budget_entries.find((x) => x.id === id); if (e) openSheet({ kind: 'bEntry', entryId: e.id, draft: draftFromEntry(e) }); }
  },
  bEditRule: (el) => { const r = bRule(el.dataset.id); if (r) openSheet({ kind: 'bEntry', ruleId: r.id, draft: draftFromRule(r, bMonth()) }); },
  bKind: (el) => { topSheet().draft.kind = el.dataset.v; renderSheets(true); },
  bWeekday: (el) => { topSheet().draft.weekday = +el.dataset.v; renderSheets(true); },
  bEnds: (el) => { const d = topSheet().draft; d.ends = el.dataset.v === '1'; if (d.ends && !d.end_date) { const x = new Date(); x.setFullYear(x.getFullYear() + 1); d.end_date = ymd(x); } renderSheets(true); },
  bToggle: (el) => {
    const [t, id] = el.dataset.k.split(':');
    if (navigator.vibrate) navigator.vibrate(6);
    if (t === 'e') { const e = S.data.budget_entries.find((x) => x.id === id); upd('budget_entries', { id: e.id }, { included: !e.included }); return; }
    const r = bRule(id), m = bMonth();
    const ov = S.data.budget_entries.find((e) => e.rule_id === r.id && e.month === m);
    setOverride(r, m, { included: ov ? !ov.included : false });
  },
  bOvIncluded: async () => {
    const s = topSheet(), r = bRule(s.ruleId), m = s.draft.month;
    const ov = S.data.budget_entries.find((e) => e.rule_id === r.id && e.month === m);
    await setOverride(r, m, { included: ov ? !ov.included : false });
    renderSheets(true);
  },
  bSave: async () => {
    const s = topSheet(), d = s.draft;
    const amount = parseAmt(d.amount);
    if (!d.name.trim() || isNaN(amount)) return;
    if (d.kind === 'transfer' && (!d.to_account_id || d.to_account_id === d.account_id)) return toast('Choose a different account to transfer to');
    if (d.kind === 'save' && d.to_account_id && d.to_account_id === d.account_id) return toast('Choose a different savings account');
    if (d.freq !== 'once' && d.ends && d.end_date && d.end_date < d.start_date) return toast('The end date is before it starts');
    const base = { kind: d.kind, name: d.name.trim(), amount: n2(amount), account_id: d.account_id || null, to_account_id: d.kind === 'transfer' || d.kind === 'save' ? d.to_account_id || null : null, pot_id: d.kind === 'save' ? d.pot_id || null : null, category: d.kind === 'out' ? d.category?.trim() || null : null, note: d.note?.trim() || null };
    const ruleFields = { freq: d.freq, day: d.freq === 'monthly' ? (d.day === '' ? 1 : +d.day) : null, weekday: STEP[d.freq] ? +d.weekday : null, start_date: d.start_date, end_date: d.ends ? d.end_date || null : null };
    S.sheets.pop();
    const month = d.month;
    // --- one-off ---
    if (d.freq === 'once') {
      const row = { ...base, day: d.day === '' ? null : +d.day };
      if (s.entryId) return upd('budget_entries', { id: s.entryId }, row);
      if (s.ruleId) { const r = bRule(s.ruleId); await endRuleBefore(r, month); }
      return ins('budget_entries', { id: uid(), month, included: true, created_by: S.me, created_at: new Date().toISOString(), ...row });
    }
    // --- regular payment ---
    if (s.entryId) await del('budget_entries', { id: s.entryId });
    if (!s.ruleId) {
      const nid = uid();
      await ins('budget_recurring', { id: nid, created_by: S.me, created_at: new Date().toISOString(), ...base, ...ruleFields });
      if (s.fromTxn) { await upd('budget_transactions', { id: s.fromTxn }, { matched_rule: nid }); await A.bRematch(); }
      return;
    }
    const r = bRule(s.ruleId);
    const money = ['amount', 'account_id', 'to_account_id', 'pot_id'].some((k) => (r[k] ?? null) !== (base[k] ?? null)) || ['freq', 'day', 'weekday'].some((k) => (r[k] ?? null) !== (ruleFields[k] ?? null)) || r.start_date !== ruleFields.start_date;
    const startedEarlier = monthKey(parseYmd(r.start_date)) < month;
    if (money && startedEarlier && r.start_date === ruleFields.start_date) {
      // keep history: old version ends before this month, new version starts here
      const from = nextOccurrence({ ...r, ...ruleFields }, parseYmd(month)) || parseYmd(month);
      const newId = uid();
      await upd('budget_recurring', { id: r.id }, { end_date: dayBefore(month) });
      await ins('budget_recurring', { id: newId, created_by: S.me, created_at: new Date().toISOString(), ...base, ...ruleFields, start_date: ymd(from) });
      for (const e of S.data.budget_entries.filter((x) => x.rule_id === r.id && x.month >= month)) await upd('budget_entries', { id: e.id }, { rule_id: newId });
      toast(`Changed from ${monthLabel(month)} on`);
    } else {
      await upd('budget_recurring', { id: r.id }, { ...base, ...ruleFields });
    }
  },
  bStop: async () => {
    const s = topSheet(), r = bRule(s.ruleId);
    if (!await ask(`Stop “${r.name}” from ${monthLabel(s.draft.month)}? It stays in earlier months.`, 'Stop')) return;
    S.sheets.pop();
    await endRuleBefore(r, s.draft.month);
  },
  bDeleteRule: async () => {
    const s = topSheet(), r = bRule(s.ruleId);
    if (!await ask(`Delete “${r.name}” from every month, including past ones?`, 'Delete', true)) return;
    S.sheets.pop();
    applyLocal('budget_entries', 'remove', { rule_id: r.id });
    await del('budget_recurring', { id: r.id });
  },
  bDeleteEntry: async () => {
    const s = topSheet();
    if (!await ask(`Delete “${s.draft.name}” from ${monthLabel(s.draft.month)}?`, 'Delete', true)) return;
    S.sheets.pop();
    await del('budget_entries', { id: s.entryId });
  },
  bPot: (el) => {
    const p = el.dataset?.id ? bPot(el.dataset.id) : null;
    openSheet({ kind: 'bPot', id: p?.id, focus: p ? null : 'pot-name', draft: p ? { name: p.name, opening: p.opening != null ? String(n2(p.opening)) : '', target: p.target != null ? String(n2(p.target)) : '', colour: p.colour } : { name: '', opening: '', target: '', colour: '#30B05A' } });
  },
  bPotColour: (el) => { topSheet().draft.colour = el.dataset.c; renderSheets(true); },
  bPotSave: async () => {
    const s = topSheet(), d = s.draft;
    if (!d.name.trim()) return;
    const num = (v) => { const x = parseAmt(v); return isNaN(x) ? null : n2(x); };
    const row = { name: d.name.trim(), opening: num(d.opening) || 0, target: num(d.target), colour: d.colour };
    S.sheets.pop();
    if (s.id) await upd('budget_pots', { id: s.id }, row);
    else {
      const id = uid();
      await ins('budget_pots', { id, sort: Date.now() / 1000, created_at: new Date().toISOString(), ...row });
      const t = topSheet();
      if (t?.kind === 'bEntry' && t.draft.pickingPot) { t.draft.pot_id = id; t.draft.pickingPot = false; renderSheets(true); }
    }
  },
  bPotDelete: async () => {
    const s = topSheet();
    if (!await ask('Delete this pot? Savings stay but won’t be linked to a pot.', 'Delete', true)) return;
    S.sheets.pop();
    await del('budget_pots', { id: s.id });
  },
});
async function endRuleBefore(r, month) {
  if (monthKey(parseYmd(r.start_date)) >= month) {
    applyLocal('budget_entries', 'remove', { rule_id: r.id });
    return del('budget_recurring', { id: r.id });
  }
  for (const e of S.data.budget_entries.filter((x) => x.rule_id === r.id && x.month >= month)) await del('budget_entries', { id: e.id });
  return upd('budget_recurring', { id: r.id }, { end_date: dayBefore(month) });
}
Object.assign(CHANGE, {
  bField: (el) => {
    const d = topSheet().draft;
    if (el.dataset.f === 'pot_id' && el.value === '__new') { d.pickingPot = true; renderSheets(true); A.bPot({ dataset: {} }); return; }
    d[el.dataset.f] = el.value;
    if (el.dataset.f === 'freq' && d.freq === 'monthly' && (d.day === '' || d.day == null)) d.day = 1;
    renderSheets(true);
  },
  bOvAmount: async (el) => {
    const s = topSheet(), r = bRule(s.ruleId);
    const v = parseAmt(el.value);
    await setOverride(r, s.draft.month, isNaN(v) || el.value.trim() === '' ? { custom_amount: false, amount: 0 } : { custom_amount: true, amount: n2(v) });
    renderSheets(true);
  },
  bAccName: (el) => { const v = el.value.trim(); if (v) upd('budget_accounts', { id: el.dataset.id }, { name: v }); },
});
Object.assign(INPUT, {
  bText: (el) => {
    const d = topSheet().draft; d[el.dataset.f] = el.value;
    const ok = d.name.trim() && d.amount !== '' && !isNaN(parseAmt(d.amount));
    const b = $('[data-a="bSave"]'); if (b) { b.disabled = !ok; b.style.opacity = ok ? 1 : 0.4; }
  },
  bPotText: (el) => {
    const d = topSheet().draft; d[el.dataset.f] = el.value;
    const b = $('[data-a="bPotSave"]'); if (b) { b.disabled = !d.name.trim(); b.style.opacity = d.name.trim() ? 1 : 0.4; }
  },
});
Object.assign(ENTER, {
  bAccAdd: async (el) => {
    const v = el.value.trim(); if (!v) return; el.value = '';
    await ins('budget_accounts', { id: uid(), name: v, colour: ACC_COLOURS[bAccounts().length % ACC_COLOURS.length], sort: Date.now() / 1000, created_at: new Date().toISOString() });
    renderSheets(true); setTimeout(() => document.getElementById('acc-new')?.focus(), 30);
  },
});

/* ============================================================
   Bank statement import (CSV / OFX / QIF / Santander text)
   Files are read on the phone; only the transactions are saved.
   ============================================================ */
const bTxns = () => S.data.budget_transactions || [];
const ymdOf = (y, m, d) => (m >= 1 && m <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2100 ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null);
function parseDateAny(raw) {
  const s = String(raw || '').trim().replace(/^"|"$/g, '').replace(/'/g, '/');
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return ymdOf(+m[1], +m[2], +m[3]);
  m = s.match(/^((?:19|20)\d{2})(\d{2})(\d{2})/); if (m) return ymdOf(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{2,4})/); if (m) { let y = +m[3]; if (y < 100) y += 2000; return ymdOf(y, +m[2], +m[1]); }
  m = s.match(/^(\d{1,2})[\s\-]+([A-Za-z]{3,9})[\s\-,]+(\d{2,4})/);
  if (m) { const mi = MONTHS.findIndex((x) => m[2].toLowerCase().startsWith(x.toLowerCase())); let y = +m[3]; if (y < 100) y += 2000; if (mi >= 0) return ymdOf(y, mi + 1, +m[1]); }
  return null;
}
function parseMoney(raw) {
  if (raw == null) return null;
  let t = String(raw).trim().replace(/ /g, ' ');
  if (!t) return null;
  let neg = false;
  if (/^\(.*\)$/.test(t)) { neg = true; t = t.slice(1, -1); }
  if (/\bDR\b/i.test(t)) neg = true;
  t = t.replace(/\b(CR|DR|GBP)\b/gi, '').replace(/[£$€,\s]|\uFFFD/g, '').replace('−', '-');
  if (!/^[-+]?\d*\.?\d+$/.test(t)) return null;
  const v = parseFloat(t);
  return neg ? -Math.abs(v) : v;
}
function parseCsvText(text) {
  const first = text.split('\n').slice(0, 5).join('\n');
  const delim = (first.match(/\t/g) || []).length > (first.match(/,/g) || []).length ? '\t' : (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === delim) { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some((x) => x));
}
function readCsvRows(rows) {
  const hi = rows.slice(0, 15).findIndex((r) => r.some((c) => /date/i.test(c)) && r.some((c) => /amount|debit|credit|paid|value|money/i.test(c)));
  let cols, data, amex = false;
  if (hi >= 0) {
    const h = rows[hi].map((x) => x.toLowerCase());
    const pick = (res, not) => { for (const re of res) { const i = h.findIndex((x) => re.test(x) && !(not && not.test(x))); if (i >= 0) return i; } return -1; };
    cols = {
      date: pick([/transaction date/, /^date$/, /posting date|posted/, /date/]),
      desc: pick([/^description$/, /transaction description/, /description/, /details/, /^memo$/, /memo/, /narrative/, /payee|merchant/, /^name$/, /reference/], /date|type|amount|balance|number|sort code|account/),
      amount: pick([/^amount$/, /^amount\b/, /^value$/, /transaction amount/], /balance/),
      debit: pick([/debit/, /paid out/, /money out/, /withdraw/, /^out$/]),
      credit: pick([/credit/, /paid in/, /money in/, /deposit/, /^in$/]),
    };
    amex = h.some((x) => /extended details|appears on your statement/.test(x));
    data = rows.slice(hi + 1);
  } else {
    const sample = rows.slice(0, 30), n = Math.max(...sample.map((r) => r.length));
    const share = (i, f) => sample.filter((r) => f(r[i])).length / sample.length;
    const idx = [...Array(n).keys()];
    const date = idx.sort((a, b) => share(b, parseDateAny) - share(a, parseDateAny))[0];
    const nums = [...Array(n).keys()].filter((i) => i !== date && share(i, (v) => parseMoney(v) != null) > 0.7);
    const texts = [...Array(n).keys()].filter((i) => i !== date && !nums.includes(i));
    const avgLen = (i) => sample.reduce((s, r) => s + (r[i] || '').length, 0);
    cols = { date, amount: nums[0] ?? -1, debit: -1, credit: -1, desc: texts.sort((a, b) => avgLen(b) - avgLen(a))[0] ?? -1 };
    data = rows;
  }
  const out = [];
  for (const r of data) {
    const date = parseDateAny(r[cols.date]);
    let amt = cols.amount >= 0 ? parseMoney(r[cols.amount]) : null;
    if (amt == null && (cols.debit >= 0 || cols.credit >= 0)) {
      const d = cols.debit >= 0 ? parseMoney(r[cols.debit]) : null, c = cols.credit >= 0 ? parseMoney(r[cols.credit]) : null;
      if (d) amt = -Math.abs(d); else if (c) amt = Math.abs(c); else if (d === 0 || c === 0) amt = 0;
    }
    if (!date || amt == null || amt === 0) continue;
    const desc = cols.desc >= 0 ? r[cols.desc] : r.filter((_, i) => i !== cols.date && i !== cols.amount).join(' ');
    out.push({ date, amount: n2(amt), description: (desc || '').replace(/\s+/g, ' ').trim() });
  }
  return { rows: out, amex };
}
function parseStatement(text) {
  text = text.replace(/^﻿/, '').replace(/ /g, ' ');
  if (/<STMTTRN>/i.test(text)) {
    const rows = [];
    for (const block of text.split(/<STMTTRN>/i).slice(1)) {
      const tag = (t) => { const m = block.match(new RegExp(`<${t}>([^<\\r\\n]*)`, 'i')); return m ? m[1].trim() : ''; };
      const date = parseDateAny(tag('DTPOSTED')), amt = parseMoney(tag('TRNAMT'));
      if (date && amt) rows.push({ date, amount: n2(amt), description: [tag('NAME'), tag('MEMO')].filter(Boolean).join(' ').replace(/\s+/g, ' ') });
    }
    return { rows, format: 'OFX', amex: false };
  }
  if (/^!Type:/im.test(text)) {
    const rows = [];
    for (const block of text.split(/^\^/m)) {
      const get = (c) => { const m = block.match(new RegExp(`^${c}(.*)$`, 'm')); return m ? m[1].trim() : ''; };
      const date = parseDateAny(get('D')), amt = parseMoney(get('T') || get('U'));
      if (date && amt) rows.push({ date, amount: n2(amt), description: [get('P'), get('M')].filter(Boolean).join(' ') });
    }
    return { rows, format: 'QIF', amex: false };
  }
  if (/^\s*Date:\s*\S/im.test(text) && /^\s*Description:/im.test(text)) {
    const rows = [];
    const re = /Date:\s*([^\n]+?)\s*\n\s*Description:\s*([^\n]*?)\s*\n\s*Amount:\s*([^\n]+?)\s*(?:\n|$)/gi;
    let m;
    while ((m = re.exec(text))) { const date = parseDateAny(m[1]), amt = parseMoney(m[3]); if (date && amt) rows.push({ date, amount: n2(amt), description: m[2].replace(/\s+/g, ' ') }); }
    return { rows, format: 'Santander text', amex: false };
  }
  const r = readCsvRows(parseCsvText(text));
  return { ...r, format: 'CSV' };
}
function readFileText(file) {
  const read = (enc) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsText(file, enc); });
  return read('utf-8').then((t) => (t.includes('\uFFFD') ? read('windows-1252') : t));
}

/* ---------- matching ---------- */
const STOP = new Set(['payment', 'monthly', 'account', 'transfer', 'direct', 'debit', 'standing', 'order', 'card', 'bill', 'joint', 'from', 'into', 'with', 'money', 'fund', 'saving', 'savings']);
const tokensOf = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !STOP.has(w));
// Every planned item (regular payment or one-off) a transaction could be, with a score.
// 1.2 and over is a confident match; below that it's only offered as a suggestion.
function planCands(t) {
  const d = parseYmd(t.date), mk = monthKey(d), desc = t.description.toLowerCase();
  const out = [];
  const sides = (x) => (t.amount < 0 ? x.account_id === t.account_id && ['out', 'save', 'transfer'].includes(x.kind) : (x.kind === 'in' && x.account_id === t.account_id) || (['save', 'transfer'].includes(x.kind) && x.to_account_id === t.account_id));
  for (const r of bRules()) {
    if (!sides(r) || isExtrasRule(r)) continue;
    const dates = [...ruleDates(r, addMonths(mk, -1)), ...ruleDates(r, mk), ...ruleDates(r, addMonths(mk, 1))];
    if (!dates.length) continue;
    const near = Math.min(...dates.map((x) => Math.abs(dayDiff(x, d))));
    const diff = Math.abs(Math.abs(t.amount) - r.amount), rel = r.amount ? diff / r.amount : 1;
    const nameHit = tokensOf(r.name).some((w) => desc.includes(w));
    const alias = (r.aliases || []).includes(normDesc(t.description));
    let score = 0;
    if (alias && near <= 12 && rel <= 0.6) score = 2.8;
    else if (diff < 0.01 && near <= 5) score = 3;
    else if (nameHit && near <= 7 && rel <= 0.3) score = 2.5;
    else if (nameHit && near <= 10) score = 1.5;
    else if (rel <= 0.02 && near <= 3) score = 1.2;
    else if (rel <= 0.15 && near <= 10) score = 0.6;
    else if (nameHit) score = 0.5;
    if (score) out.push({ key: 'r:' + r.id, name: r.name, amount: n2(r.amount), score, near, regular: true });
  }
  for (const e of S.data.budget_entries || []) {
    if (e.rule_id || !e.included || !sides(e)) continue;
    if (![addMonths(mk, -1), mk, addMonths(mk, 1)].includes(e.month)) continue;
    const [y, m] = e.month.split('-').map(Number);
    const near = e.day ? Math.abs(dayDiff(new Date(y, m - 1, Math.min(e.day, 28)), d)) : e.month === mk ? 0 : 20;
    const diff = Math.abs(Math.abs(t.amount) - n2(e.amount)), rel = +e.amount ? diff / e.amount : 1;
    const nameHit = tokensOf(e.name).some((w) => desc.includes(w));
    let score = 0;
    if (diff < 0.01 && near <= 6) score = 3;
    else if (nameHit && near <= 10 && rel <= 0.3) score = 2.5;
    else if (nameHit && e.month === mk) score = 1.5;
    else if (rel <= 0.02 && near <= 4) score = 1.2;
    else if (rel <= 0.15 && near <= 12) score = 0.6;
    else if (nameHit) score = 0.5;
    if (score) out.push({ key: 'e:' + e.id, name: e.name, amount: n2(e.amount), score, near, month: e.month });
  }
  return out.sort((a, b) => b.score - a.score || a.near - b.near);
}
const txKey = (t) => (t.matched_rule ? 'r:' + t.matched_rule : t.matched_entry ? 'e:' + t.matched_entry : '');
const inBudget = (t) => !!(t.matched_rule || t.matched_entry);
const keyPatch = (k) => ({ matched_rule: k.startsWith('r:') ? k.slice(2) : null, matched_entry: k.startsWith('e:') ? k.slice(2) : null });
// A one-off is only paid once, so each one-off is matched to one transaction at most
function autoMatch(rows) {
  const used = new Set(bTxns().filter((t) => t.matched_entry).map((t) => 'e:' + t.matched_entry));
  const res = rows.map(() => '');
  rows.map((t, i) => ({ t, i, c: planCands(t).filter((c) => c.score >= 1.2) })).sort((a, b) => (b.c[0]?.score || 0) - (a.c[0]?.score || 0)).forEach(({ i, c }) => {
    const pick = c.find((x) => x.regular || !used.has(x.key));
    if (pick) { res[i] = pick.key; if (!pick.regular) used.add(pick.key); }
  });
  return res;
}
function matchTxn(t) { const k = autoMatch([t])[0]; return k.startsWith('r:') ? k.slice(2) : null; }
const txMonth = (t) => t.date.slice(0, 7) + '-01';
const normDesc = (s) => String(s).toUpperCase().replace(/[*#/\\.,:;'"()-]/g, ' ').replace(/\S*\d\S*/g, ' ').replace(/\b(CD|CARD|POS|DD|SO|BGC|FPI|FPO|TFR|VIS|ON|GBR|GB|UK|LTD)\b/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24);
function ruleStatus(row, month) {
  if (!row.rule && !row.entry) return null;
  if (row.rule && isExtrasRule(row.rule)) {
    if (!bTxns().some((t) => txMonth(t) === month && t.account_id === row.account_id)) return null;
    const used = actualFor(month, row.account_id).unplannedTotal;
    return `<span class="pill ${used > row.amount + 0.005 ? 'red' : 'green'}">${gbp(used)} used${used > row.amount + 0.005 ? ` · ${gbp(used - row.amount)} over` : ''}</span>`;
  }
  const ts = row.rule ? bTxns().filter((t) => t.matched_rule === row.rule.id && !t.ignored && txMonth(t) === month && (t.amount < 0 ? t.account_id === row.rule.account_id : true))
    : bTxns().filter((t) => t.matched_entry === row.entry.id && !t.ignored);
  const acc = (row.rule || row.entry).account_id;
  if (ts.length) {
    const sum = n2(ts.reduce((s, t) => s + Math.abs(t.amount), 0));
    const last = ts.map((t) => t.date).sort().pop();
    if (Math.abs(sum - row.amount) < 0.01) return `<span class="pill green">✓ Paid ${ts.length > 1 ? '×' + ts.length : parseYmd(last).getDate() + ' ' + MONTHS[parseYmd(last).getMonth()]}</span>`;
    return `<span class="pill orange">Paid ${gbp(sum)}</span>`;
  }
  const accTx = bTxns().filter((t) => t.account_id === acc);
  if (!accTx.length) return null;
  const covered = accTx.map((t) => t.date).sort().pop();
  const due = row.rule ? ruleDates(row.rule, month)[0] : row.entry.day ? new Date(+month.slice(0, 4), +month.slice(5, 7) - 1, row.entry.day) : null;
  if (due && ymd(new Date(due.getFullYear(), due.getMonth(), due.getDate() + 3)) <= covered) return '<span class="pill red">Not seen</span>';
  return null;
}
function actualFor(month, acc) {
  const ts = bTxns().filter((t) => txMonth(t) === month && !t.ignored && (!acc || t.account_id === acc));
  const own = new Set(ts.filter(isInternal).map((t) => t.id));
  const out = n2(-ts.filter((t) => t.amount < 0 && !own.has(t.id)).reduce((s, t) => s + t.amount, 0));
  const inn = n2(ts.filter((t) => t.amount > 0 && !own.has(t.id)).reduce((s, t) => s + t.amount, 0));
  const moved = n2(ts.filter((t) => own.has(t.id) && t.amount < 0).reduce((s, t) => s - t.amount, 0));
  const unplanned = ts.filter((t) => t.amount < 0 && !inBudget(t) && !own.has(t.id)).sort((a, b) => a.amount - b.amount);
  const leftOut = bTxns().filter((t) => txMonth(t) === month && t.ignored && t.amount < 0 && !inBudget(t) && (!acc || t.account_id === acc)).sort((a, b) => a.amount - b.amount);
  const maybe = unplanned.filter((t) => !isChecked(t) && planCands(t).some((c) => c.score >= 0.5));
  return { ts, out, inn, moved, maybe, unknown: unknownRefs(ts), unplanned, leftOut, unplannedTotal: n2(-unplanned.reduce((s, t) => s + t.amount, 0)) };
}
/* ---------- Budget you can trust: own-account transfers, unknown accounts, linking ---------- */
const bRefs = () => S.data.budget_refs || [];
// Lines someone has confirmed are extra spending (so they stop being flagged)
const CHECKED_LOCAL = (() => { try { return new Set(JSON.parse(localStorage.getItem('mcgaw-checked') || '[]')); } catch { return new Set(); } })();
const isChecked = (t) => !!t.checked || CHECKED_LOCAL.has(t.id);
async function markChecked(t, on = true) {
  try { await upd('budget_transactions', { id: t.id }, { checked: on }); }
  catch { if (on) CHECKED_LOCAL.add(t.id); else CHECKED_LOCAL.delete(t.id); try { localStorage.setItem('mcgaw-checked', JSON.stringify([...CHECKED_LOCAL])); } catch { /* */ } }
}
const TRANSFER_RE = /\b(TFR|TRF|TRANSFER|TRANS|FPO|FPI|FASTER PAYMENT|FASTER PYMT|STANDING ORDER|S\/O|BILL PAYMENT|BP|MOBILE PYMT|ONLINE PAYMENT|INTERNAL)\b/i;
// The bit of a description that identifies the other account: a sort code + account number, or the name after a transfer word
function refOf(desc) {
  const s = String(desc || '').toUpperCase();
  const sc = s.match(/\b(\d{2})[- ]?(\d{2})[- ]?(\d{2})\s*[,/ ]?\s*(\d{8})\b/);
  if (sc) return `${sc[1]}-${sc[2]}-${sc[3]} ${sc[4]}`;
  if (!TRANSFER_RE.test(s)) return null;
  const rest = s.replace(TRANSFER_RE, ' ').replace(/\b(TO|FROM|REF|REFERENCE|VIA|MOBILE|APP|ONLINE|BANKING|PAYMENT|PYMT)\b/g, ' ').replace(/[^A-Z0-9 ]/g, ' ').replace(/\b\d{1,6}\b/g, ' ').replace(/\s+/g, ' ').trim();
  return rest.length >= 3 ? rest.slice(0, 30) : null;
}
const refRow = (ref) => bRefs().find((r) => r.ref === ref);
// The other account, if this transaction moves money between our own accounts
function ownCounterpart(t) {
  const r = (t.matched_rule && bRule(t.matched_rule)) || (t.matched_entry && (S.data.budget_entries || []).find((e) => e.id === t.matched_entry));
  if (r && (r.kind === 'transfer' || r.kind === 'save')) return r.kind === 'save' ? 'pot' : (t.amount < 0 ? r.to_account_id : r.account_id) || 'own';
  const ref = refOf(t.description), known = ref && refRow(ref);
  if (known?.kind === 'own') return known.account_id || 'own';
  if (known?.kind === 'external') return null;
  const up = String(t.description || '').toUpperCase();
  const named = bAccounts().find((a) => a.id !== t.account_id && a.name.length >= 4 && up.includes(a.name.toUpperCase().replace(/’/g, "'")));
  if (named && TRANSFER_RE.test(up)) return named.id;
  // The same amount going out of one of our accounts and into another within 3 days
  const d = parseYmd(t.date);
  const pair = bTxns().find((x) => x.id !== t.id && x.account_id !== t.account_id && Math.abs(x.amount + t.amount) < 0.005 && Math.abs(dayDiff(parseYmd(x.date), d)) <= 3);
  return pair ? pair.account_id : null;
}
var OWN_MEMO = new Map();
const isInternal = (t) => { if (!OWN_MEMO.has(t.id) || !t.id) { const v = !!ownCounterpart(t); if (!t.id || String(t.id).startsWith('n')) return v; OWN_MEMO.set(t.id, v); } return OWN_MEMO.get(t.id); };
// References that look like another account we haven't been told about
function unknownRefs(ts) {
  const m = new Map();
  for (const t of ts) {
    if (inBudget(t) || t.ignored) continue;
    const ref = refOf(t.description);
    if (!ref || refRow(ref) || isInternal(t)) continue;
    const g = m.get(ref) || { ref, n: 0, out: 0, in: 0, sample: t.description, ids: [] };
    g.n++; g.ids.push(t.id); if (t.amount < 0) g.out -= t.amount; else g.in += t.amount;
    m.set(ref, g);
  }
  return [...m.values()].sort((a, b) => b.out + b.in - (a.out + a.in));
}
async function setRef(ref, kind, account_id) {
  const row = { ref, kind, account_id: account_id || null, created_at: new Date().toISOString() };
  if (refRow(ref)) await upd('budget_refs', { ref }, row); else await ins('budget_refs', row);
}
function refPicker(g, i, cur, change = 'bRefPick') {
  return `<select class="imp-sel ${cur ? 'on' : ''}" data-change="${change}" data-ref="${esc(g.ref)}" data-i="${i}">
    <option value="">Not sure yet</option>
    <optgroup label="It’s one of ours">${bAccounts().map((a) => `<option value="own:${a.id}" ${cur === 'own:' + a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}<option value="new" ${cur === 'new' ? 'selected' : ''}>+ Add it as a new account</option></optgroup>
    <option value="external" ${cur === 'external' ? 'selected' : ''}>Not ours — a person or business</option></select>`;
}
function refCard(g, i, cur, change) {
  return `<div class="row imp-row"><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${esc(g.ref)}</div>
    <div class="row-meta"><span>${g.n} payment${g.n === 1 ? '' : 's'}</span>${g.out ? `<span>out ${gbp(g.out)}</span>` : ''}${g.in ? `<span style="color:var(--ok-green)">in ${gbp(g.in)}</span>` : ''}</div>
    <div class="hint" style="margin:2px 0 0;padding:0">e.g. “${esc(g.sample)}”</div>${refPicker(g, i, cur, change)}</div></div>`;
}
async function applyRefChoice(g, v) {
  if (!v) return;
  if (v === 'external') return setRef(g.ref, 'external');
  let acc = v.startsWith('own:') ? v.slice(4) : null;
  if (v === 'new') {
    const name = g.ref.replace(/\b\w/g, (c) => c).slice(0, 40);
    acc = uid();
    await ins('budget_accounts', { id: acc, name: name.charAt(0) + name.slice(1).toLowerCase(), colour: ACC_COLOURS[bAccounts().length % ACC_COLOURS.length], sort: Date.now() / 1000, created_at: new Date().toISOString() });
    toast('Account added — rename it in Accounts & pots if you like');
  }
  return setRef(g.ref, 'own', acc);
}

/* Linking a statement line to the budget, and keeping the budget honest */
const linkLabel = (k) => { if (k.startsWith('r:')) { const r = bRule(k.slice(2)); return r ? `${r.name} · ${gbp(r.amount)} ${freqText(r).toLowerCase()}` : ''; } const e = (S.data.budget_entries || []).find((x) => x.id === k.slice(2)); return e ? `${e.name} · ${gbp(e.amount)} one-off (${monthLabel(e.month, true)})` : ''; };
function linkOptions(t) {
  const mk = txMonth(t);
  const sideOk = (x) => (t.amount < 0 ? x.account_id === t.account_id && x.kind !== 'in' : (x.kind === 'in' && x.account_id === t.account_id) || x.to_account_id === t.account_id);
  const rules = bRules().filter((r) => sideOk(r) && (!r.end_date || r.end_date >= mk)).map((r) => 'r:' + r.id);
  const ones = (S.data.budget_entries || []).filter((e) => !e.rule_id && sideOk(e) && [addMonths(mk, -1), mk, addMonths(mk, 1)].includes(e.month)).map((e) => 'e:' + e.id);
  return [...rules, ...ones];
}
function linkSheet(s) {
  const t = bTxns().find((x) => x.id === s.id);
  if (!t) return head('Link', '<span></span>');
  const d = parseYmd(t.date), cur = txKey(t);
  const sug = planCands(t).slice(0, 4);
  const rest = linkOptions(t).filter((k) => !sug.some((c) => c.key === k));
  let html = head('Which budget item is this?', '<button class="txt" data-a="closeSheet">Done</button>', '<span></span>') + `
    <div class="card-pad"><div class="big-q" style="font-size:17px">${esc(t.description || 'No description')}</div>
      <div class="row-meta" style="margin-top:4px"><span>${d.getDate()} ${MONTHS[d.getMonth()]}</span><span>${esc(bAccount(t.account_id)?.name || '')}</span><b style="margin-left:auto">${t.amount > 0 ? '+' : '−'}${gbp(Math.abs(t.amount))}</b></div></div>`;
  if (sug.length) html += `<div class="section-label">Best guesses</div><div class="group">${sug.map((c) => `<div class="row tap" data-a="bLinkTo" data-k="${c.key}"><span class="check ${cur === c.key ? 'on' : ''}" style="--c:#30B05A;pointer-events:none"></span><div class="row-main"><div class="row-title">${esc(c.name)}</div><div class="row-sub">${gbp(c.amount)} · ${c.regular ? 'regular' : 'one-off'}${Math.abs(c.amount - Math.abs(t.amount)) >= 0.01 ? ` · ${gbp(Math.abs(Math.abs(t.amount) - c.amount))} ${Math.abs(t.amount) > c.amount ? 'more' : 'less'} than budgeted` : ' · same amount'}</div></div></div>`).join('')}</div>`;
  html += `<div class="group" style="margin-top:12px"><div class="field"><label>Something else</label><select data-change="bLinkSel"><option value="">${cur && !sug.some((c) => c.key === cur) ? '' : 'Choose…'}</option>${rest.map((k) => `<option value="${k}" ${cur === k ? 'selected' : ''}>${esc(linkLabel(k))}</option>`).join('')}</select></div>
    ${cur ? '<div class="field tap" data-a="bLinkTo" data-k=""><label style="color:var(--red)">Unlink — not in the budget</label></div>' : `<div class="field tap" data-a="bExtra"><label>${isChecked(t) ? '✓ Marked as extra spending' : 'It’s extra spending — not in the budget'}</label></div>`}</div>`;
  if (cur) {
    const plan = cur.startsWith('r:') ? bRule(cur.slice(2)) : (S.data.budget_entries || []).find((e) => e.id === cur.slice(2));
    const paid = Math.abs(t.amount), budg = plan ? n2(plan.amount) : 0;
    const diff = n2(paid - budg);
    html += `<p class="hint">✓ Linked to <b>${esc(plan?.name || '')}</b> — it counts as paid against it, not as extra spending.${cur.startsWith('r:') ? ' Next time this name turns up on a statement it’ll be matched automatically.' : ''}</p>`;
    if (plan && Math.abs(diff) >= 0.5 && Math.abs(diff) / (budg || 1) >= 0.01 && !s.noSuggest) {
      const next = monthLabel(addMonths(txMonth(t), 1));
      html += `<div class="b-suggest"><b>The budget says ${gbp(budg)}, the statement says ${gbp(paid)}.</b> Update the budget?
        <div class="b-sug-btns">${cur.startsWith('r:') ? `
          <button class="btn secondary" data-a="bBudgetFix" data-how="month">Just ${monthLabel(txMonth(t))}</button>
          <button class="btn" data-a="bBudgetFix" data-how="future">From ${next} on</button>
          <button class="btn secondary" data-a="bBudgetFix" data-how="both">Both</button>` : '<button class="btn" data-a="bBudgetFix" data-how="entry">Change this one-off to ' + gbp(paid) + '</button>'}
          <button class="link-btn" data-a="bNoSuggest">Leave it</button></div></div>`;
    }
  }
  return html;
}
async function linkTxn(t, k) {
  try { await upd('budget_transactions', { id: t.id }, keyPatch(k)); }
  catch (e) { if (k.startsWith('e:')) return toast('Run supabase/budget-trust.sql to link one-offs'); throw e; }
  // Remember the statement's name for this regular payment, so future statements match by themselves
  if (k.startsWith('r:')) {
    const r = bRule(k.slice(2)), key = normDesc(t.description);
    if (r && key.length >= 3 && !(r.aliases || []).includes(key) && !tokensOf(r.name).some((w) => t.description.toLowerCase().includes(w))) {
      try { await upd('budget_recurring', { id: r.id }, { aliases: [...(r.aliases || []), key].slice(-10) }); } catch { /* older database: fine */ }
    }
  }
}
// From next month, a regular payment's amount changes: end this one and carry on with a copy at the new amount
async function changeRuleFrom(r, month, amount) {
  const first = month.slice(0, 7) + "-01";
  if (r.start_date >= first) return upd('budget_recurring', { id: r.id }, { amount });
  const last = ymd(addDays(parseYmd(first), -1));
  const nextDate = ruleDates(r, month)[0] || ruleDates(r, addMonths(month, 1))[0];
  const copy = { ...r, id: uid(), amount, start_date: nextDate ? ymd(nextDate) : first, created_by: S.me, created_at: new Date().toISOString() };
  await ins('budget_recurring', copy);
  await upd('budget_recurring', { id: r.id }, { end_date: last });
}
function reviewSheet(s) {
  const month = bMonth(), acc = ui('bAcc', null);
  const a = actualFor(month, acc);
  let html = head('Check the statements', '<button class="txt" data-a="closeSheet">Done</button>', '<span></span>');
  if (!a.unknown.length && !a.maybe.length) return html + '<div class="empty"><div class="big">All accounted for ✓</div>Every statement line is either in the budget, extra spending, or money moved between your own accounts.</div>';
  if (a.unknown.length) html += `<div class="section-label">Accounts we don’t recognise · ${a.unknown.length}</div><p class="hint" style="margin-top:0">These look like transfers. If it’s one of your own accounts, the money isn’t counted as spending or income.</p><div class="group">${a.unknown.map((g, i) => refCard(g, i, '', 'bRefNow')).join('')}</div>`;
  if (a.maybe.length) html += `<div class="section-label">Might already be in the budget · ${a.maybe.length}</div><p class="hint" style="margin-top:0">A similar name or amount to something planned. Tap to link it, or leave it as extra spending.</p><div class="group">${a.maybe.map((t) => { const c = planCands(t)[0], d = parseYmd(t.date); return `<div class="row tap" data-a="bLink" data-id="${t.id}"><div class="row-main"><div class="row-title" style="font-size:15px">${esc(t.description)}</div><div class="row-meta"><span>${d.getDate()} ${MONTHS[d.getMonth()]}</span><span>could be ${esc(c.name)} (${gbp(c.amount)})</span></div></div><span class="b-amt">${gbp(Math.abs(t.amount))}</span><span class="chev">${icon('chevR', 16, 2.4)}</span></div>`; }).join('')}</div>`;
  return html;
}
function looksRegular(t) {
  const k = normDesc(t.description);
  if (k.length < 3) return false;
  const months = new Set(bTxns().filter((x) => x.account_id === t.account_id && x.amount < 0 && !inBudget(x) && normDesc(x.description) === k).map(txMonth));
  return months.size >= 2;
}
function statementSection(month, acc) {
  const has = bTxns().some((t) => !acc || t.account_id === acc);
  const btn = `<button class="btn secondary b-import" data-a="bImport">${icon('list', 18)} Import a statement</button>`;
  if (!has) return `<div style="margin-top:14px">${btn}</div><p class="hint">Download a statement file from online banking and import it to see what’s actually been paid.</p>`;
  const a = actualFor(month, acc);
  if (!a.ts.length) return `<div style="margin-top:14px">${btn}</div><p class="hint">No statement transactions for ${monthLabel(month)} yet.</p>`;
  const showAll = ui('unplannedAll', false);
  const all = [...a.unplanned, ...a.leftOut];
  const list = all.slice(0, showAll ? 999 : 10);
  const planned = bTotals(month, acc).out;
  const over = n2(a.out - planned);
  return `<div class="section-label">From your statements</div>
    <div class="b-actual">
      <div><span>Budgeted spend</span><b>${gbp(planned)}</b></div>
      <div><span>Real spend</span><b class="${over > 0.005 ? 'warn' : ''}">${gbp(a.out)}</b></div>
      <div><span>Additional spend</span><b class="${a.unplannedTotal > extrasAllowance(month, acc) + 0.005 ? 'warn' : ''}">${gbp(a.unplannedTotal)}</b>${extrasAllowance(month, acc) ? `<small class="muted">of ${gbp(extrasAllowance(month, acc))} extras</small>` : ''}</div>
    </div>
    ${(() => {
      const av = avgExtra(month, acc), al = extrasAllowance(month, acc);
      if (!av || av.avg < 5) return '';
      const rule = bRules().find((r) => isExtrasRule(r) && (!acc || r.account_id === acc) && (!r.end_date || r.end_date >= today()));
      if (!rule) return `<div class="b-suggest" style="margin:8px 0 4px"><b>On average ${gbp(av.avg)} a month goes on things not in the budget</b> (last ${av.n} month${av.n === 1 ? '' : 's'}). Add it as a budget item so the end-of-month figure allows for it?<div class="b-sug-btns"><button class="btn" data-a="bAddExtras" data-v="${Math.round(av.avg)}">Add “Everyday extras” · ${gbp(Math.round(av.avg))} a month</button></div></div>`;
      if (Math.abs(av.avg - rule.amount) / (rule.amount || 1) > 0.1) return `<div class="b-suggest" style="margin:8px 0 4px">Your average extra spending is now <b>${gbp(av.avg)}</b> a month (last ${av.n}); “${esc(rule.name)}” is ${gbp(rule.amount)}.<div class="b-sug-btns"><button class="btn secondary" data-a="bFixExtras" data-id="${rule.id}" data-v="${Math.round(av.avg)}">Change it to ${gbp(Math.round(av.avg))} from ${monthLabel(addMonths(monthKey(new Date()), 1))}</button></div></div>`;
      return al ? `<p class="hint" style="margin-top:2px">Average extra spending ${gbp(av.avg)} a month — your extras budget covers it.</p>` : '';
    })()}
    <p class="hint">${over > 0.005 ? `${gbp(over)} more than budgeted` : over < -0.005 ? `${gbp(-over)} under budget so far` : 'Right on budget'} · money in ${gbp(a.inn)} (from outside only). ${a.moved ? `${gbp(a.moved)} moved between your own accounts isn’t counted as spending or income.` : 'Money moved between your own accounts isn’t counted.'}</p>
    ${a.unknown.length || a.maybe.length ? `<button class="b-check" data-a="bReview"><span>⚠️</span><div><b>${[a.unknown.length ? `${a.unknown.length} account${a.unknown.length === 1 ? '' : 's'} to confirm` : '', a.maybe.length ? `${a.maybe.length} payment${a.maybe.length === 1 ? '' : 's'} that might already be in the budget` : ''].filter(Boolean).join(' · ')}</b><small>Check these so the totals are right</small></div>${icon('chevR', 16, 2.4)}</button>` : '<p class="hint" style="margin-top:0">✓ Everything on the statements is accounted for.</p>'}
    ${all.length ? `<div class="section-label"><span>Not in your budget · ${a.unplanned.length} · ${gbp(a.unplannedTotal)}</span>${all.length > 10 ? `<button data-a="toggleUi" data-k="unplannedAll">${showAll ? 'Show fewer' : `Show all ${all.length}`}</button>` : ''}</div>
      <div class="group">${list.map((t) => txRow(t, acc, true)).join('')}</div>
      <p class="hint" style="margin-top:6px">Switch one off to leave it out of the totals (for example moving money between your accounts).${a.leftOut.length ? ` ${a.leftOut.length} left out (${gbp(-a.leftOut.reduce((s, t) => s + t.amount, 0))}).` : ''}</p>` : ''}
    <div style="margin-top:14px">${btn}</div>`;
}
function txRow(t, acc, withSwitch) {
  const a = bAccount(t.account_id);
  const d = parseYmd(t.date);
  const lk = withSwitch ? `<button class="b-link" data-a="bLink" data-id="${t.id}" aria-label="Link to a budget item">${icon('link', 16, 2.4)}</button>` : '';
  const sw = withSwitch ? `<span class="switch sm ${t.ignored ? '' : 'on'}" data-a="bTxnCount" data-id="${t.id}" role="switch" aria-checked="${!t.ignored}" aria-label="Count in totals"></span>` : '';
  return `<div class="row tap ${t.ignored ? 'tx-out' : ''}" data-a="bTxn" data-id="${t.id}"><div class="row-main"><div class="row-title" style="font-size:15px">${esc(t.description || 'No description')}</div>
    <div class="row-meta"><span>${d.getDate()} ${MONTHS[d.getMonth()]}</span>${!acc && a ? `<span class="acc-dot" style="--c:${a.colour || '#8E8E93'}">${esc(a.name)}</span>` : ''}${looksRegular(t) ? '<span class="pill blue">Looks regular</span>' : ''}</div></div>
    <span class="b-amt ${t.amount > 0 ? 'in' : ''}">${t.amount > 0 ? '+' : ''}${gbp(Math.abs(t.amount))}</span>${lk}${sw}</div>`;
}

/* ---------- sheets ---------- */
const BANK_HELP = [
  ['HSBC', 'Online banking (website) → account → Download transactions → CSV'],
  ['Barclays', 'Online banking (website) → account → Export → CSV'],
  ['Santander', 'Online banking → Download transactions → Text file or Excel (CSV)'],
  ['Lloyds / Halifax', 'Online banking → account → Export → CSV'],
  ['Atom', 'App → account → Statements / Export → CSV'],
  ['Amex', 'americanexpress.co.uk → Statements & Activity → Download → CSV'],
];
function importSheetB(s) {
  const accs = bAccounts();
  let html = head('Import a statement', '<span></span>', s.parsed ? `<button class="txt r" data-a="bImportGo" ${s.busy || !s.newRows.length ? 'disabled style="opacity:.4"' : ''}>Import</button>` : '<span></span>');
  html += `<div class="group"><div class="field"><label>Account</label><select data-change="bImpAcc">${accs.map((a) => `<option value="${a.id}" ${s.account === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></div></div>
    <div style="margin-top:12px"><label class="btn ${s.parsed ? 'secondary' : ''}" for="b-file">${s.parsed ? 'Choose a different file' : 'Choose statement file'}</label>
    <input type="file" id="b-file" accept=".csv,.txt,.ofx,.qfx,.qif,text/csv,text/plain" hidden data-change="bImpFile"></div>`;
  if (s.error) html += `<p class="hint" style="color:var(--red)">${esc(s.error)}</p>`;
  if (s.parsed) {
    const rows = s.rows;
    const out = n2(-rows.filter((r) => r.amount < 0).reduce((x, r) => x + r.amount, 0)), inn = n2(rows.filter((r) => r.amount > 0).reduce((x, r) => x + r.amount, 0));
    const dates = rows.map((r) => r.date).sort();
    const fd = (x) => { const d = parseYmd(x); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
    html += `<div class="section-label">${esc(s.fileName)} · ${s.format}</div>
      <div class="b-actual"><div><span>Transactions</span><b>${rows.length}</b></div><div><span>Money out</span><b>${gbp(out)}</b></div><div><span>Money in</span><b class="in">${gbp(inn)}</b></div></div>
      <p class="hint">${rows.length ? `${fd(dates[0])} – ${fd(dates[dates.length - 1])}. ` : ''}${s.dupes ? `${s.dupes} already imported, so they’ll be skipped.` : ''}</p>
      <div class="group" style="margin-top:10px"><div class="field tap" data-a="bImpFlip"><label>Spending shows as positive<br><small class="muted">Usually credit cards, e.g. Amex</small></label><span style="flex:1"></span><span class="switch ${s.flip ? 'on' : ''}"></span></div></div>
      <div class="section-label">First few — check money out shows as out</div>
      <div class="group">${rows.slice(0, 6).map((r) => `<div class="row"><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${esc(r.description || '—')}</div><div class="row-meta"><span>${fd(r.date)}</span></div></div><span class="b-amt ${r.amount > 0 ? 'in' : ''}">${r.amount > 0 ? '+' : '−'}${gbp(Math.abs(r.amount))}</span></div>`).join('')}</div>
      ${(() => {
        const idx = s.newRows.map((r, i) => i);
        const matched = idx.filter((i) => s.match[i]);
        const maybe = idx.filter((i) => !s.match[i] && s.cands[i]?.length);
        const fresh = idx.filter((i) => !s.match[i]).length;
        let h = `<div class="section-label">Checking against your budget</div>
          <div class="b-actual"><div><span>Already planned</span><b class="in">${matched.length}</b></div><div><span>Worth a look</span><b class="${maybe.length ? 'warn' : ''}">${maybe.length}</b></div><div><span>New spending</span><b>${fresh}</b></div></div>
          <p class="hint">Anything linked to a planned item counts as <b>paid</b> against it, not as extra spending — so nothing is counted twice. Change any link below.</p>`;
        if (matched.length) h += `<div class="section-label"><span>Already in your budget · ${matched.length}</span>${matched.length > 8 ? `<button data-a="toggleUi" data-k="impAllM">${ui('impAllM', false) ? 'Show fewer' : 'Show all'}</button>` : ''}</div><div class="group">${matched.slice(0, ui('impAllM', false) ? 999 : 8).map((i) => impMatchRow(s, s.newRows[i], i)).join('')}</div>`;
        if (maybe.length) h += `<div class="section-label"><span>Could already be in your budget · ${maybe.length}</span>${maybe.length > 8 ? `<button data-a="toggleUi" data-k="impAllQ">${ui('impAllQ', false) ? 'Show fewer' : 'Show all'}</button>` : ''}</div><p class="hint" style="margin-top:0">A similar amount or name to something planned, but not a sure match. Link it if it’s the same thing.</p><div class="group">${maybe.slice(0, ui('impAllQ', false) ? 999 : 8).map((i) => impMatchRow(s, s.newRows[i], i)).join('')}</div>`;
        const fake = s.newRows.map((r, i) => ({ id: 'n' + i, account_id: s.account, date: r.date, amount: r.amount, description: r.description, matched_rule: s.match[i]?.startsWith('r:') ? 1 : null, matched_entry: s.match[i]?.startsWith('e:') ? 1 : null }));
        s.unknown = unknownRefs(fake);
        if (s.unknown.length) h += `<div class="section-label">Accounts we don’t recognise · ${s.unknown.length}</div><p class="hint" style="margin-top:0">These look like transfers to or from another account. Tell us which it is so the totals are right — you can also do this later.</p><div class="group">${s.unknown.map((g, i) => refCard(g, i, s.refChoice?.[g.ref] || '', 'bRefPick')).join('')}</div>`;
        return h;
      })()}
      <div style="margin-top:16px"><button class="btn" data-a="bImportGo" ${s.busy || !s.newRows.length ? 'disabled' : ''}>${s.busy ? 'Importing…' : s.newRows.length ? `Import ${s.newRows.length} transaction${s.newRows.length === 1 ? '' : 's'}` : 'Nothing new to import'}</button></div>`;
  } else {
    html += `<div class="section-label">Getting the file</div><div class="group">${BANK_HELP.map(([b, h]) => `<div class="row"><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${b}</div><div class="row-sub">${h}</div></div></div>`).join('')}</div>
      <p class="hint">Most banks only offer downloads on their website, not in the app. Save the file to your iPhone’s Files, then choose it here. CSV, OFX, QIF and Santander text files all work.</p>
      <p class="hint">The file is read on your phone. Only the date, description and amount of each transaction are saved, and only you and Louise can see them.</p>`;
  }
  return html;
}
function txnSheet(s) {
  const t = bTxns().find((x) => x.id === s.id);
  if (!t) return head('Transaction', '<span></span>');
  const a = bAccount(t.account_id), d = parseYmd(t.date);
  const rules = bRules().filter((r) => (t.amount < 0 ? r.account_id === t.account_id && ['out', 'save', 'transfer'].includes(r.kind) : (r.kind === 'in' && r.account_id === t.account_id) || r.to_account_id === t.account_id));
  const mk = txMonth(t);
  const ones = (S.data.budget_entries || []).filter((e) => !e.rule_id && [addMonths(mk, -1), mk, addMonths(mk, 1)].includes(e.month) && (t.amount < 0 ? e.account_id === t.account_id && e.kind !== 'in' : (e.kind === 'in' && e.account_id === t.account_id) || e.to_account_id === t.account_id));
  const cur = txKey(t);
  return head('Transaction', '<button class="txt danger" data-a="bTxnDelete">Delete</button>') + `
    <div class="card-pad" style="margin-top:4px"><div class="big-q" style="font-size:18px">${esc(t.description || 'No description')}</div>
      <div class="row-meta" style="margin-top:6px"><span>${WEEKDAYS[d.getDay()].slice(0, 3)} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}</span>${a ? `<span class="acc-dot" style="--c:${a.colour || '#8E8E93'}">${esc(a.name)}</span>` : ''}</div>
      <div class="b-left" style="margin-top:8px"><b style="color:${t.amount > 0 ? 'var(--ok-green)' : 'var(--label)'}">${t.amount > 0 ? '+' : '−'}${gbp(Math.abs(t.amount))}</b></div></div>
    <div class="section-label">Which regular payment is this?</div>
    <div class="group"><div class="field"><label>Matches</label><select data-change="bTxnRule"><option value="">Not in the budget</option>${rules.length ? `<optgroup label="Regular payments">${rules.map((r) => `<option value="r:${r.id}" ${cur === 'r:' + r.id ? 'selected' : ''}>${esc(r.name)} (${gbp(r.amount)})</option>`).join('')}</optgroup>` : ''}${ones.length ? `<optgroup label="One-offs">${ones.map((e) => `<option value="e:${e.id}" ${cur === 'e:' + e.id ? 'selected' : ''}>${esc(e.name)} (${gbp(e.amount)}, ${monthLabel(e.month, true)})</option>`).join('')}</optgroup>` : ''}</select></div>
      <div class="field tap" data-a="bTxnIgnore"><label>Leave out of totals<br><small class="muted">e.g. moving money between our accounts</small></label><span style="flex:1"></span><span class="switch ${t.ignored ? 'on' : ''}"></span></div></div>
    ${!inBudget(t) && t.amount < 0 ? `<div style="margin-top:14px"><button class="btn secondary" data-a="bTxnAdd">${icon('plus', 18, 2.4)} Add as a regular payment</button></div>${looksRegular(t) ? '<p class="hint">This shows up in more than one month, so it may be a regular payment.</p>' : ''}` : ''}`;
}
function statementsList() {
  const batches = {};
  for (const t of bTxns()) { const k = t.batch_id || 'none'; (batches[k] = batches[k] || { id: k, account: t.account_id, n: 0, from: t.date, to: t.date, at: t.created_at }); const b = batches[k]; b.n++; if (t.date < b.from) b.from = t.date; if (t.date > b.to) b.to = t.date; }
  const list = Object.values(batches).sort((a, b) => (b.at || '').localeCompare(a.at || ''));
  const fd = (x) => { const d = parseYmd(x); return `${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  return `<div class="section-label"><span>Imported statements</span><button data-a="bImport">+ Import</button></div>
    <div class="group">${list.map((b) => `<div class="row"><span class="acc-swatch" style="--c:${bAccount(b.account)?.colour || '#8E8E93'}"></span><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${esc(bAccount(b.account)?.name || 'Account')}</div><div class="row-sub">${b.n} transactions · ${fd(b.from)} – ${fd(b.to)}</div></div>${b.id !== 'none' ? `<button class="link-btn" style="color:var(--red)" data-a="bBatchDelete" data-id="${b.id}">Remove</button>` : ''}</div>`).join('') || '<div class="row"><div class="row-main muted">None yet</div></div>'}</div>`;
}
async function runImport(s) {
  s.busy = true; renderSheets(true);
  const batch = uid();
  const rows = s.newRows.map((r) => {
    const t = { id: uid(), account_id: s.account, date: r.date, amount: r.amount, description: r.description, fingerprint: r.fp, batch_id: batch, ignored: false, created_by: S.me, created_at: new Date().toISOString() };
    return t;
  });
  rows.forEach((t, i) => Object.assign(t, keyPatch(s.match?.[i] ?? '')));
  try {
    try {
      for (let i = 0; i < rows.length; i += 300) await store.insertIgnore('budget_transactions', rows.slice(i, i + 300), 'fingerprint');
    } catch (e) {
      // Older database without one-off matching: import anyway, keeping matches to regular payments
      if (!/matched_entry/.test(e.message || '')) throw e;
      rows.forEach((r) => delete r.matched_entry);
      for (let i = 0; i < rows.length; i += 300) await store.insertIgnore('budget_transactions', rows.slice(i, i + 300), 'fingerprint');
      setTimeout(() => toast('Run supabase/budget-matching.sql to match one-off items too'), 2500);
    }
    for (const g of s.unknown || []) { const v = s.refChoice?.[g.ref]; if (v) { try { await applyRefChoice(g, v); } catch { /* budget-trust.sql not run yet */ } } }
    await reload();
    S.sheets = []; renderSheets(true);
    const matched = rows.filter(inBudget).length;
    toast(`Imported ${rows.length} · ${matched} already in your budget`);
    const months = [...new Set(rows.map(txMonth))].sort();
    if (months.length) { S.ui.bMonth = months[months.length - 1]; render(); }
  } catch (e) { console.error(e); s.busy = false; s.error = e.message; renderSheets(true); }
}
function prepImport(s) {
  const sign = s.flip ? -1 : 1;
  const have = new Set(bTxns().map((t) => t.fingerprint));
  const seen = {};
  s.rows = s.raw.map((r) => ({ ...r, amount: n2(r.amount * sign) }));
  s.newRows = [];
  s.dupes = 0;
  for (const r of s.rows) {
    const base = `${s.account}|${r.date}|${r.amount.toFixed(2)}|${normDesc(r.description)}`;
    seen[base] = (seen[base] || 0) + 1;
    r.fp = `${base}|${seen[base]}`;
    if (have.has(r.fp)) s.dupes++; else s.newRows.push(r);
  }
  // Which new transactions are already planned for (so they're not counted twice)
  const tx = s.newRows.map((r) => ({ account_id: s.account, date: r.date, amount: r.amount, description: r.description }));
  s.match = autoMatch(tx);
  s.cands = tx.map((t) => planCands(t).slice(0, 6));
}
function impMatchRow(s, r, i) {
  const opts = s.cands[i] || [], cur = s.match[i] || '';
  const d = parseYmd(r.date);
  return `<div class="row imp-row"><div class="row-main" style="cursor:default"><div class="row-title" style="font-size:15px">${esc(r.description || '—')}</div>
    <div class="row-meta"><span>${d.getDate()} ${MONTHS[d.getMonth()]}</span><span class="b-amt ${r.amount > 0 ? 'in' : ''}" style="font-size:14px">${r.amount > 0 ? '+' : '−'}${gbp(Math.abs(r.amount))}</span></div>
    <select class="imp-sel ${cur ? 'on' : ''}" data-change="bImpMatch" data-i="${i}"><option value="">Not in the budget — new spending</option>${opts.map((c) => `<option value="${c.key}" ${c.key === cur ? 'selected' : ''}>= ${esc(c.name)} (${gbp(c.amount)}${c.regular ? ', regular' : ', one-off'})</option>`).join('')}</select></div></div>`;
}
Object.assign(A, {
  bImport: () => {
    if (!bAccounts().length) return toast('Add an account first');
    if (missing('budget_transactions')) return toast('Run the latest update in Supabase to switch on statement import');
    const acc = ui('bAcc', null) || bAccounts()[0].id;
    openSheet({ kind: 'bImport', account: acc });
  },
  bImpFlip: () => { const s = topSheet(); s.flip = !s.flip; prepImport(s); renderSheets(true); },
  bImportGo: () => { const s = topSheet(); if (s.newRows?.length && !s.busy) runImport(s); },
  bTxn: (el) => openSheet({ kind: 'bTxn', id: el.dataset.id }),
  bTxnIgnore: () => { const t = bTxns().find((x) => x.id === topSheet().id); upd('budget_transactions', { id: t.id }, { ignored: !t.ignored }); renderSheets(true); },
  bTxnDelete: async () => { const id = topSheet().id; if (!await ask('Delete this transaction?', 'Delete', true)) return; S.sheets.pop(); await del('budget_transactions', { id }); },
  bTxnAdd: () => {
    const t = bTxns().find((x) => x.id === topSheet().id);
    const name = normDesc(t.description).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) || 'Payment';
    const firstSeen = bTxns().filter((x) => x.account_id === t.account_id && normDesc(x.description) === normDesc(t.description)).map((x) => x.date).sort()[0] || t.date;
    S.sheets.pop();
    openSheet({ kind: 'bEntry', fromTxn: t.id, draft: { kind: 'out', name, amount: String(Math.abs(t.amount)), account_id: t.account_id, to_account_id: '', pot_id: '', category: '', note: '', freq: 'monthly', day: parseYmd(t.date).getDate(), weekday: parseYmd(t.date).getDay(), start_date: firstSeen.slice(0, 7) + '-01', ends: false, end_date: '', month: txMonth(t) } });
  },
  bBatchDelete: async (el) => {
    const n = bTxns().filter((t) => t.batch_id === el.dataset.id).length;
    if (!await ask(`Remove these ${n} imported transactions?`, 'Remove', true)) return;
    await del('budget_transactions', { batch_id: el.dataset.id });
    renderSheets(true);
  },
  bLink: (el) => openSheet({ kind: 'bLink', id: el.dataset.id }),
  bAddExtras: async (el) => {
    const acc = ui('bAcc', null) || (() => { const c = {}; bTxns().filter((t) => t.amount < 0 && !inBudget(t)).forEach((t) => { c[t.account_id] = (c[t.account_id] || 0) - t.amount; }); return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] || bAccounts()[0]?.id; })();
    const start = monthKey(new Date());
    await ins('budget_recurring', { id: uid(), kind: 'out', name: 'Everyday extras', amount: +el.dataset.v, account_id: acc, category: EXTRAS_CAT, freq: 'monthly', day: 28, start_date: start, note: 'Spending that isn’t planned item by item. Statement spending not in the budget uses this up first.', created_by: S.me, created_at: new Date().toISOString() });
    render(); toast('Added “Everyday extras” to the budget');
  },
  bFixExtras: async (el) => { const r = bRule(el.dataset.id); await changeRuleFrom(r, addMonths(monthKey(new Date()), 1), +el.dataset.v); render(); toast('Extras budget updated'); },
  bReview: () => openSheet({ kind: 'bReview' }),
  bLinkTo: async (el) => { const s = topSheet(), t = bTxns().find((x) => x.id === s.id); s.noSuggest = false; await linkTxn(t, el.dataset.k); renderSheets(true); render(); },
  bExtra: async () => { const s = topSheet(), t = bTxns().find((x) => x.id === s.id); await markChecked(t, !isChecked(t)); S.sheets.pop(); renderSheets(true); render(); toast(isChecked(t) ? 'Marked as extra spending' : 'Unmarked'); },
  bNoSuggest: () => { topSheet().noSuggest = true; renderSheets(true); },
  bBudgetFix: async (el) => {
    const s = topSheet(), t = bTxns().find((x) => x.id === s.id), k = txKey(t), paid = n2(Math.abs(t.amount)), m = txMonth(t), how = el.dataset.how;
    if (how === 'entry') await upd('budget_entries', { id: k.slice(2) }, { amount: paid });
    else {
      const r = bRule(k.slice(2));
      if (how === 'month' || how === 'both') await setOverride(r, m, { custom_amount: true, amount: paid });
      if (how === 'future' || how === 'both') await changeRuleFrom(r, addMonths(m, 1), paid);
    }
    s.noSuggest = true; renderSheets(true); render();
    toast(how === 'future' ? `${gbp(paid)} from ${monthLabel(addMonths(m, 1))}` : how === 'both' ? `${gbp(paid)} this month and from next month` : 'Budget updated');
  },
  bTxnCount: (el) => { const t = bTxns().find((x) => x.id === el.dataset.id); if (t) upd('budget_transactions', { id: t.id }, { ignored: !t.ignored }); },
  bRematch: async () => {
    const un = bTxns().filter((t) => !inBudget(t) && !t.ignored);
    let n = 0;
    const keys = autoMatch(un);
    for (const [i, t] of un.entries()) { if (keys[i]) { n++; try { await store.update('budget_transactions', { id: t.id }, keyPatch(keys[i])); } catch { if (keys[i].startsWith('r:')) await store.update('budget_transactions', { id: t.id }, { matched_rule: keys[i].slice(2) }); } } }
    await reload();
    toast(n ? `Matched ${n} more` : 'No new matches');
  },
});
Object.assign(CHANGE, {
  bImpAcc: (el) => { const s = topSheet(); s.account = el.value; const a = bAccount(s.account); if (s.raw) { s.flip = s.amex || /amex|american express|credit card/i.test(a?.name || ''); prepImport(s); } renderSheets(true); },
  bImpFile: async (el) => {
    const s = topSheet(), f = el.files && el.files[0];
    el.value = '';
    if (!f) return;
    s.error = null;
    try {
      const text = await readFileText(f);
      const p = parseStatement(text);
      if (!p.rows.length) { s.parsed = false; s.error = 'Couldn’t find any transactions in that file. Try the CSV download from online banking.'; renderSheets(true); return; }
      const a = bAccount(s.account);
      Object.assign(s, { parsed: true, raw: p.rows, format: p.format, amex: p.amex, fileName: f.name, flip: p.amex || /amex|american express|credit card/i.test(a?.name || '') });
      prepImport(s);
    } catch (e) { console.error(e); s.error = 'Couldn’t read that file.'; }
    renderSheets(true);
  },
  bLinkSel: async (el) => { if (!el.value) return; const s = topSheet(); s.noSuggest = false; await linkTxn(bTxns().find((x) => x.id === s.id), el.value); renderSheets(true); render(); },
  bRefPick: (el) => { const s = topSheet(); s.refChoice = { ...(s.refChoice || {}), [el.dataset.ref]: el.value }; el.classList.toggle('on', !!el.value); },
  bRefNow: async (el) => { const g = (actualFor(bMonth(), ui('bAcc', null)).unknown || []).find((x) => x.ref === el.dataset.ref); if (!g || !el.value) return; try { await applyRefChoice(g, el.value); toast(el.value === 'external' ? 'Got it — a person or business' : 'Got it — one of your accounts'); } catch { toast('Run supabase/budget-trust.sql first'); } renderSheets(true); render(); },
  bImpMatch: (el) => { const s = topSheet(); s.match[+el.dataset.i] = el.value; el.classList.toggle('on', !!el.value); },
  bTxnRule: (el) => { upd('budget_transactions', { id: topSheet().id }, keyPatch(el.value)).catch(() => {}); renderSheets(true); },
});

/* Demo-only example budget (never used with the real database) */
function seedBudget() {
  const d = new Date();
  const start = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`.replace(/^(\d+)-(\d+)/, (_, y, m) => { const x = new Date(+y, +m - 3, 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; });
  const id = () => uid();
  const joint = id(), mike = id(), lou = id(), sav = id(), isa = id();
  const accounts = [
    { id: joint, name: 'Joint account', colour: '#0A84FF', sort: 1 },
    { id: mike, name: 'Mike’s account', colour: '#5E5CE6', sort: 2 },
    { id: lou, name: 'Louise’s account', colour: '#FF375F', sort: 3 },
    { id: sav, name: 'Holiday saver', colour: '#FF9500', sort: 4 },
    { id: isa, name: 'Family ISA', colour: '#00A5A8', sort: 5 },
  ];
  const pots = [];
  const endNext = (() => { const x = new Date(d.getFullYear(), d.getMonth() + 7, 0); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; })();
  const R = (kind, name, amount, account_id, extra) => ({ id: uid(), kind, name, amount, account_id, to_account_id: null, pot_id: null, category: null, freq: 'monthly', day: 1, weekday: null, start_date: start, end_date: null, note: null, created_by: 'mike', ...extra });
  const rules = [
    R('in', 'Mike salary', 2900, mike, { day: 28 }),
    R('in', 'Louise salary', 2100, lou, { day: 25 }),
    R('in', 'Child benefit', 44, joint, { freq: 'weekly', day: null, weekday: 1 }),
    R('transfer', 'Mike → joint', 1700, mike, { to_account_id: joint, day: 28 }),
    R('transfer', 'Louise → joint', 1300, lou, { to_account_id: joint, day: 25 }),
    R('transfer', 'Spending money', 75, joint, { to_account_id: lou, freq: 'weekly', day: null, weekday: 5 }),
    R('out', 'Mortgage', 1150, joint, { category: 'Mortgage / rent' }),
    R('out', 'Council tax', 210, joint, { category: 'Council tax' }),
    R('out', 'Energy', 165, joint, { category: 'Energy', day: 5 }),
    R('out', 'Broadband & TV', 72, joint, { category: 'Phone & broadband', day: 12 }),
    R('out', 'Car finance', 245, joint, { category: 'Car', day: 15, end_date: endNext }),
    R('out', 'Big shop', 120, joint, { category: 'Food shopping', freq: 'weekly', day: null, weekday: 6 }),
    R('out', 'Pocket money', 10, joint, { category: 'Pocket money', freq: 'weekly', day: null, weekday: 5 }),
    R('out', 'Streaming', 28, joint, { category: 'Subscriptions', day: 9 }),
    R('out', 'Football club', 35, joint, { category: 'Clubs & activities', day: 3 }),
    R('out', 'Car insurance', 540, joint, { category: 'Insurance', freq: 'yearly', day: null, start_date: `${start.slice(0, 7)}-20` }),
    R('save', 'Holiday fund', 250, joint, { to_account_id: sav, day: 2 }),
    R('save', 'Rainy day', 150, joint, { to_account_id: isa, day: 2 }),
    R('save', 'Christmas', 25, joint, { to_account_id: sav, freq: 'weekly', day: null, weekday: 5 }),
  ];
  const cur = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
  const entries = [
    { id: uid(), rule_id: null, month: cur, kind: 'out', name: 'School trip', amount: 45, account_id: joint, category: 'Kids', day: 18, included: true, custom_amount: false },
    { id: uid(), rule_id: rules.find((r) => r.name === 'Streaming').id, month: cur, kind: 'out', name: 'Streaming', amount: 0, account_id: joint, included: false, custom_amount: false },
  ];
  const T = (day, amount, description, mOff = 0, account_id = joint) => { const x = new Date(d.getFullYear(), d.getMonth() + mOff, day); return { id: uid(), account_id, date: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`, amount, description, fingerprint: uid(), batch_id: 'demo', ignored: false, created_at: new Date().toISOString() }; };
  const byName = (n) => rules.find((r) => r.name === n).id;
  const txns = [
    { ...T(1, -1150, 'NATIONWIDE BS MORTGAGE DD'), matched_rule: byName('Mortgage') },
    { ...T(1, -210, 'COUNCIL TAX DD'), matched_rule: byName('Council tax') },
    { ...T(3, -35, 'FC JUNIORS SO'), matched_rule: byName('Football club') },
    { ...T(5, -172.4, 'OCTOPUS ENERGY DD'), matched_rule: byName('Energy') },
    { ...T(2, -250, 'TFR HOLIDAY SAVER'), matched_rule: byName('Holiday fund') },
    T(2, -84.12, 'TESCO STORES 2231'), T(4, -23.99, 'AMAZON MKTPLACE'), T(4, -61.2, 'SHELL HARROGATE'), T(3, -11.99, 'SPOTIFY P1A2B3'), T(3, -11.99, 'SPOTIFY P9X8Y7', -1),
  ];
  return { budget_accounts: accounts, budget_pots: pots, budget_recurring: rules, budget_entries: entries, budget_transactions: txns };
}

Object.assign(A, {
  editHome: () => openSheet({ kind: 'homeEdit' }),
  editToday: () => openSheet({ kind: 'todayEdit' }),
  todayToggle: (el) => { const lay = todayLayout(), id = el.dataset.id; lay.hidden = lay.hidden.includes(id) ? lay.hidden.filter((x) => x !== id) : [...lay.hidden, id]; saveTodayLayout(lay); },
  todayReset: async () => { if (!await ask('Put the Today page back to how it started?', 'Reset')) return; setPref('today', null); render(); renderSheets(true); },
  setBoard: (el) => { setPref('cdBoard', el.dataset.v); SPUN.clear(); render(); },
  homeToggle: (el) => { const lay = homeLayout(), id = el.dataset.id; lay.hidden = lay.hidden.includes(id) ? lay.hidden.filter((x) => x !== id) : [...lay.hidden, id]; saveHomeLayout(lay); },
  homeReset: async () => { if (!await ask('Put the home screen back to how it started?', 'Reset')) return; setPref('home', null); render(); renderSheets(true); },
});

document.addEventListener('click', (e) => {
  if (Date.now() < DRAG.until) { e.preventDefault(); e.stopPropagation(); return; }
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  const fn = A[el.dataset.a];
  if (fn) { e.preventDefault(); fn(el, e); }
});
document.addEventListener('keydown', (e) => {
  const el = e.target;
  if (e.key === 'Enter' && el.dataset?.enter) { e.preventDefault(); ENTER[el.dataset.enter](el); }
  if (e.key === 'Enter' && el.id === 'it-text') { e.preventDefault(); el.blur(); }
});
document.addEventListener('change', (e) => { const el = e.target; if (el.dataset?.change) CHANGE[el.dataset.change](el); });
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset?.input) INPUT[el.dataset.input](el);
  if (el.tagName === 'TEXTAREA' && el.classList.contains('big-input')) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; }
});

/* ============================================================
   Push notifications
   ============================================================ */
function b64ToU8(s) {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
async function enablePush() {
  const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || typeof Notification === 'undefined') {
    toast(standalone ? 'This iPhone needs iOS 16.4 or later for notifications' : 'Add McGaw Lists to your Home Screen first');
    if (!standalone) openSheet({ kind: 'install' });
    return;
  }
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return toast('Notifications are off — you can change this in iPhone Settings → Notifications');
    const reg = await navigator.serviceWorker.ready;
    if (!DEMO && CFG.vapidPublicKey) {
      const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(CFG.vapidPublicKey) }));
      await store.savePush(sub, S.me);
    }
    toast('Notifications are on for this iPhone');
    render();
  } catch (e) {
    console.error(e);
    toast('Couldn’t turn on notifications: ' + (e.message || e));
  }
}

/* ============================================================
   Alerts (iOS style, in-app)
   ============================================================ */
function ask(message, ok = 'OK', danger = false, withInput = false, placeholder = '') {
  return new Promise((resolve) => {
    const host = document.createElement('div');
    host.className = 'alert-host';
    host.innerHTML = `<div class="alert" role="alertdialog" aria-modal="true"><p>${esc(message)}</p>${withInput ? `<input id="alert-input" placeholder="${esc(placeholder)}" autocomplete="off">` : ''}<div class="alert-btns"><button data-r="0">Cancel</button><button data-r="1" class="${danger ? 'danger' : 'strong'}">${esc(ok)}</button></div></div>`;
    document.body.appendChild(host);
    const input = host.querySelector('input');
    const done = (r) => { host.remove(); resolve(withInput ? (r ? input.value : null) : r); };
    host.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) { e.stopPropagation(); done(b.dataset.r === '1'); } });
    if (input) { setTimeout(() => input.focus(), 30); input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(true); } }); }
  });
}
const askText = (title, placeholder) => ask(title, 'OK', false, true, placeholder);

/* ============================================================
   Toast
   ============================================================ */
let toastTimer;
function toast(msg, action) {
  const t = $('#toast');
  t.textContent = msg;
  if (action) {
    const b = document.createElement('button');
    b.className = 'toast-act'; b.textContent = action.label;
    b.onclick = (e) => { e.stopPropagation(); t.classList.remove('show'); action.fn(); };
    t.appendChild(b);
  }
  t.classList.toggle('has-act', !!action);
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), action ? 6000 : 2800);
}

/* ============================================================
   Login
   ============================================================ */
function showLogin() {
  $('#tabbar').className = 'hide';
  $('#view').innerHTML = `<div class="login">
    <img class="logo" src="icons/icon-192.png" alt="">
    <h1>McGaw Lists</h1>
    <p class="sub">Shopping, jobs, meals and notices<br>for Mike, Louise, Esme &amp; Oscar</p>
    ${DEMO ? `
      <div class="section-label" style="margin:0 4px 8px">Demo — who are you?</div>
      <div class="demo-who">${FAMILY.map((m) => `<button data-login="${m.id}">${`<span class="av" style="--c:${m.colour};--s:44px">${m.name[0]}</span>`}${m.name}</button>`).join('')}</div>
      <p class="hint" style="text-align:center;margin-top:18px">Demo mode: nothing is shared yet and everything stays on this device. Connect Supabase (see the setup guide) to sync between your iPhones.</p>`
    : `
      <form id="login-form" novalidate><div class="group"><label class="login-row" for="email"><input id="email" type="email" inputmode="email" placeholder="Email" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" required></label>${pwRow('password', 'Password', 'current-password')}</div>
      <div style="margin-top:16px"><button class="btn" type="submit" id="login-btn">Sign in</button></div></form>
      <div class="err" id="login-err"></div>
      <button class="link-btn" style="display:block;margin:6px auto 0" id="forgot">Forgotten password?</button>`}
  </div>`;
  if (DEMO) {
    document.querySelectorAll('[data-login]').forEach((b) => b.addEventListener('click', async () => { await store.signInAs(b.dataset.login); start(); }));
  } else {
    wireEyes();
    $('#login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = $('#login-btn'); btn.disabled = true; btn.textContent = 'Signing in…';
      try { await store.signIn($('#email').value.trim(), $('#password').value); await start(); }
      catch (err) { $('#login-err').textContent = /invalid/i.test(err.message) ? 'That email or password isn’t right' : err.message; btn.disabled = false; btn.textContent = 'Sign in'; }
    });
    $('#forgot').addEventListener('click', async () => {
      const email = $('#email').value.trim();
      if (!email) { $('#login-err').textContent = 'Type your email first, then tap this again'; return; }
      try { await store.resetPassword(email); $('#login-err').textContent = ''; toast('Check your email for a reset link'); } catch (err) { $('#login-err').textContent = err.message; }
    });
  }
}

/* ---------- Fire TV app: move between buttons with the remote's arrows ---------- */
const TV_APP = /McGawListsTV/.test(navigator.userAgent);
if (TV_APP) {
  document.documentElement.classList.add('tv-app');
  const focusables = () => [...document.querySelectorAll('#sheets .sheet:last-child button, #sheets .sheet:last-child input, #sheets .sheet:last-child select, #sheets .sheet:last-child [data-a]')].length
    ? [...document.querySelectorAll('#sheets .sheet:last-child button, #sheets .sheet:last-child input, #sheets .sheet:last-child select, #sheets .sheet:last-child [data-a]')]
    : [...document.querySelectorAll('#view button, #view input, #view select, #view [data-a], #tabbar button')];
  document.addEventListener('keydown', (e) => {
    const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!dir) return;
    const cur = document.activeElement;
    if (cur && cur.tagName === 'INPUT' && dir[0] && cur.type !== 'checkbox') return; // let left/right move the text cursor
    const items = focusables().filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.disabled; });
    if (!items.length) return;
    e.preventDefault();
    if (!cur || cur === document.body || !items.includes(cur)) { items[0].focus(); return; }
    const c = cur.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of items) {
      if (el === cur || cur.contains(el) || el.contains(cur)) continue;
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      const dx = x - cx, dy = y - cy;
      const along = dx * dir[0] + dy * dir[1];
      if (along <= 4) continue;
      const across = Math.abs(dx * dir[1]) + Math.abs(dy * dir[0]);
      const score = along + across * 2.2;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) { if (!best.matches('button, input, select, a')) best.tabIndex = 0; best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  });
  // Select on a non-button tile acts like a tap
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const el = document.activeElement;
    if (el && el.hasAttribute('data-a') && !el.matches('button, input, select, a')) { e.preventDefault(); el.click(); }
  });
}
function askNewPassword() {
  window.PW_RECOVERY = false;
  if (!S.sheets.some((x) => x.kind === 'password')) openSheet({ kind: 'password', recovery: true });
}
/* ---------- Watchlist & sleep actions ---------- */
const watchRowFromDraft = (d) => ({
  text: d.text.trim(), due: d.date || null, notes: d.notes.trim() || null, assignees: d.assignees,
  data: { kind: d.kind, time: d.time || null, rating: ['sport', 'event'].includes(d.kind) ? null : d.rating || null, where: d.where, poster: d.poster, year: d.year || null, tmdb: d.tmdb, overview: d.overview || null, link: d.link, comp: d.comp || null, highlights: d.highlights || [], emoji: d.emoji || null,
    ...(isRead(d.kind) ? { by: d.by?.trim() || null, explicit: !!d.explicit, episodes: d.episodes || null, pages: d.pages || null, genre: d.genre || null, src: d.src || null, time: null, rating: null } : {}) },
});
async function saveWatchDraft(s) {
  const d = s.draft;
  if (!d.text.trim()) return null;
  const row = watchRowFromDraft(d);
  if (s.id) {
    const it = getItem(s.id);
    row.data = { ...(it.data || {}), ...row.data };
    const rm = { ...(it.data?.remind || {}) };
    if (d.remind === undefined) delete rm[S.me]; else rm[S.me] = d.remind;
    row.data.remind = rm;
    await upd('items', { id: s.id }, row);
    // Moving the date or time moves its countdown too
    const cd = it.data?.cd && (S.data.countdowns || []).find((c) => c.id === it.data.cd);
    if (cd && row.due) { const t = new Date(`${row.due}T${row.data.time || hm(new Date(cd.target))}`).toISOString(); if (t !== cd.target) await upd('countdowns', { id: cd.id }, { target: t }); }
    return s.id;
  }
  if (d.remind !== undefined) row.data.remind = { [S.me]: d.remind };
  const it = newItem(getList(s.listId), row.text, row);
  await ins('items', it);
  return it.id;
}
async function sleepStopNow(l) {
  const a = sleepActive(l);
  if (!a) return;
  const now = new Date();
  const mins = (now - new Date(a.data.start)) / 60000;
  if (mins > 16 * 60) { // probably forgot to stop it
    openSheet({ kind: 'sleep', id: a.id, listId: l.id, draft: { start: toLocalInput(new Date(a.data.start)), end: toLocalInput(now), notes: a.notes || '' } });
    return toast('That’s a long one — check the times');
  }
  if (mins < 2) { await del('items', { id: a.id }); return toast('Cancelled'); }
  await upd('items', { id: a.id }, { data: { ...a.data, end: now.toISOString() }, done: true, done_at: now.toISOString(), done_by: S.me });
  // Any other timer left running (a double tap at bedtime) is a copy — remove it
  for (const x of sleepEntries(l).filter((i) => !i.data.end && i.id !== a.id)) await del('items', { id: x.id });
  toast(`Morning! ${dur(mins)} asleep`);
}
async function addSleep(l, start, end, notes) {
  const it = newItem(l, 'Sleep', { data: { start, end: end || null }, done: !!end, done_at: end || null, done_by: end ? S.me : null, notes: notes || null });
  await ins('items', it);
}
Object.assign(A, {
  openWatch: (el) => { const it = getItem(el.dataset.id); if (it) openSheet({ kind: 'watch', id: it.id, listId: it.list_id, draft: watchDraftFrom(it) }); },
  newWatch: (el) => openSheet({ kind: 'watch', listId: el.dataset.id, draft: blankWatch(), focus: 'ws-q' }),
  newRead: (el) => openSheet({ kind: 'watch', listId: el.dataset.id, draft: blankWatch(null, 'book'), focus: 'ws-q' }),
  readKind: (el) => { const s = topSheet(); if (s.draft.kind === el.dataset.v) return; s.draft.kind = el.dataset.v; s.draft.where = s.draft.where.filter((w) => READ_SVCS[el.dataset.v].includes(w.name)); if (!s.id) { s.results = null; s.err = ''; } renderSheets(true); if (!s.id) setTimeout(() => $('#ws-q')?.focus(), 30); },
  readSearch: async () => {
    const s = topSheet(); const q = ($('#ws-q')?.value || s.q || '').trim();
    if (!q) return;
    s.q = q; s.busy = 'search'; s.err = ''; renderSheets(true);
    try { s.results = (await store.watch('reads', { type: s.draft.kind, q })).results || []; } catch (e) { s.err = e.message; s.results = null; }
    s.busy = null; if (topSheet() === s) renderSheets(true);
  },
  readPick: async (el) => {
    const s = topSheet(), r = s.results?.[+el.dataset.i];
    if (!r) return;
    const where = r.type === 'audio' ? [{ name: 'Apple Books', how: 'get' }] : r.type === 'podcast' ? [{ name: 'Apple Podcasts', how: 'get' }] : [];
    Object.assign(s.draft, { text: r.title, by: r.by || '', year: r.year || '', poster: r.poster, overview: r.overview || '', link: r.link, explicit: !!r.explicit, episodes: r.episodes || null, pages: r.pages || null, genre: r.genre || '', src: { type: r.type, id: r.id }, where: [...where, ...s.draft.where.filter((w) => !where.some((x) => x.name === w.name))] });
    s.results = null; renderSheets(true);
    if (r.type === 'book' && !r.overview) {
      try { const b = await store.watch('book', { id: r.id }); if (b.overview && s.draft.src?.id === r.id) { s.draft.overview = b.overview; if (topSheet() === s) renderSheets(true); } } catch { /* description is optional */ }
    }
  },
  watchKind: (el) => { topSheet().draft.kind = el.dataset.v; renderSheets(true); },
  watchRating: (el) => { const d = topSheet().draft; d.rating = d.rating === el.dataset.v ? '' : el.dataset.v; renderSheets(true); },
  watchWith: (el) => { const d = topSheet().draft, m = el.dataset.m; d.assignees = d.assignees.includes(m) ? d.assignees.filter((x) => x !== m) : [...d.assignees, m]; renderSheets(true); },
  watchAll: () => { const s = topSheet(), l = getList(s.listId); s.draft.assignees = watchEveryone(l, s.draft.assignees) ? [S.me] : membersSorted().map((m) => m.id); renderSheets(true); },
  watchSvcPick: () => { topSheet().pick = true; renderSheets(true); },
  watchSvcAdd: (el) => { const s = topSheet(), n = el.dataset.v; if (!s.draft.where.some((w) => lc(w.name) === lc(n))) s.draft.where.push({ name: n, how: ['sport', 'event'].includes(s.draft.kind) ? 'tv' : isRead(s.draft.kind) ? 'get' : 'stream' }); s.pick = false; renderSheets(true); },
  watchSvcType: () => { const v = $('#ws-svc')?.value.trim(); if (v) A.watchSvcAdd({ dataset: { v } }); },
  watchSvcDel: (el) => { topSheet().draft.where.splice(+el.dataset.i, 1); renderSheets(true); },
  watchSearch: async () => {
    const s = topSheet(); const q = ($('#ws-q')?.value || s.q || '').trim();
    if (!q) return;
    s.q = q; s.busy = 'search'; s.err = ''; renderSheets(true);
    try { s.results = (await store.watch('search', { q })).results || []; } catch (e) { s.err = e.message; s.results = null; }
    s.busy = null; if (topSheet() === s) renderSheets(true);
    if (!s.draft.text) s.draft.text = q;
  },
  watchPick: async (el) => {
    const s = topSheet();
    s.busy = 'details'; s.results = null; renderSheets(true);
    try {
      const r = await store.watch('details', { id: +el.dataset.tid, type: el.dataset.type });
      Object.assign(s.draft, { text: r.title, kind: r.kind, rating: r.rating || '', where: r.where || [], poster: r.poster, year: r.year, tmdb: { id: r.id, type: r.type }, overview: r.overview, link: r.link,
        date: r.kind === 'film' && r.released && r.released > today() ? r.released : s.draft.date });
      if (!r.where?.length) s.err = 'No UK streaming found for this yet — add where to watch yourself.';
    } catch (e) { s.err = e.message; }
    s.busy = null; if (topSheet() === s) renderSheets(true);
  },
  watchCountdown: async () => {
    const s = topSheet(), d = s.draft;
    if (!d.text.trim() || !d.date) return;
    const id = await saveWatchDraft(s);
    S.sheets.pop();
    const it = getItem(id);
    openSheet({ kind: 'countdown', itemId: id, focus: null, draft: { title: d.text.trim(), date: d.date, time: d.time || '19:00', colour: null, list_id: s.listId, members: [...d.assignees], kind: 'general', style: 'flip' } });
    if (!it) toast('Saved');
  },
  watchRecheck: async () => {
    const s = topSheet(), d = s.draft;
    s.busy = 'channel'; renderSheets(true);
    try {
      const r = await store.watch('channel', { title: d.text, date: d.date });
      const e = r.event;
      if (e && e.channels.length) {
        d.where = e.channels.map((c) => ({ name: c, how: 'tv' }));
        d.highlights = e.highlights || [];
        if (e.date) d.date = e.date;
        if (e.time) d.time = e.time;
        toast(`Showing on ${e.channels.join(', ')}`);
      } else toast('Not announced yet — try again nearer the time');
    } catch (e) { toast(e.message); }
    s.busy = null; if (topSheet() === s) renderSheets(true);
  },
  saveWatch: async () => {
    const s = topSheet();
    if (!s.draft.text.trim()) return;
    S.sheets.pop();
    await saveWatchDraft(s);
    renderSheets(true);
    toast(s.id ? 'Saved' : isRead(s.draft.kind) ? 'Added to Reads & listens' : 'Added to the watchlist');
  },
  deleteWatch: async () => {
    const s = topSheet();
    S.sheets.pop(); renderSheets(true);
    await binItems([getItem(s.id)]);
  },
  clearPastEvents: async (el) => {
    const l = getList(el.dataset.id);
    const gone = itemsOf(l.id).filter((i) => !i.done && i.due && i.due < today() && !['film', 'series'].includes(i.data?.kind || 'film'));
    if (!gone.length || !await ask(`Remove ${gone.length} past event${gone.length === 1 ? '' : 's'}?`, 'Remove', true)) return;
    await binItems(gone);
  },
  fixtures: (el) => openSheet({ kind: 'fixtures', listId: el.dataset.id, months: 3, sel: {}, with: [S.me], preset: null, custom: '' }),
  fixPreset: (el) => { const s = topSheet(); s.preset = s.preset === el.dataset.v ? null : el.dataset.v; s.custom = ''; s.events = null; s.months = el.dataset.v === 'Formula 1' ? 12 : s.months; renderSheets(true); },
  fixMonths: (el) => { const s = topSheet(); s.months = +el.dataset.v; s.events = null; renderSheets(true); },
  fixFind: async () => {
    const s = topSheet();
    const custom = ($('#fx-q')?.value || s.custom || '').trim();
    if (custom) { s.custom = custom; s.preset = null; }
    const p = FIX_PRESETS.find((x) => x.n === s.preset);
    const query = p ? p.q : s.custom;
    if (!query) return;
    s.busy = true; s.err = ''; s.events = null; renderSheets(true);
    try {
      const r = await store.watch('fixtures', { query, months: s.months });
      s.events = r.events || [];
      const existing = new Set(itemsOf(s.listId).map((i) => `${i.due}|${lc(i.text)}`));
      s.sel = {}; s.events.forEach((e, i) => { s.sel[i] = !existing.has(`${e.date}|${lc(e.title)}`); });
    } catch (e) { s.err = e.message; }
    s.busy = false; if (topSheet() === s) renderSheets(true);
  },
  fixSel: (el) => { const s = topSheet(), i = +el.dataset.i; s.sel[i] = !s.sel[i]; renderSheets(true); },
  fixAll: () => { const s = topSheet(); const on = !s.events.every((e, i) => s.sel[i]); s.events.forEach((e, i) => { s.sel[i] = on; }); renderSheets(true); },
  fixWith: (el) => { const s = topSheet(), m = el.dataset.m; s.with = s.with.includes(m) ? s.with.filter((x) => x !== m) : [...s.with, m]; renderSheets(true); },
  fixWithAll: () => { const s = topSheet(), l = getList(s.listId); s.with = watchEveryone(l, s.with) ? [S.me] : membersSorted().map((m) => m.id); renderSheets(true); },
  fixAdd: async () => {
    const s = topSheet(), l = getList(s.listId);
    const p = FIX_PRESETS.find((x) => x.n === s.preset);
    const pick = s.events.filter((e, i) => s.sel[i]);
    if (!pick.length) return;
    S.sheets.pop(); renderSheets(true);
    const rows = pick.map((e, i) => newItem(l, e.title, {
      due: e.date, assignees: [...s.with], position: Date.now() / 1000 + i / 1000,
      data: { kind: 'sport', time: e.time || null, where: e.channels.map((c) => ({ name: c, how: 'tv' })), highlights: e.highlights || [], comp: [p?.n, e.note].filter(Boolean).join(' · ') || null, emoji: p?.e || null, checked: new Date().toISOString() },
    }));
    await ins('items', rows);
    toast(`Added ${rows.length} event${rows.length === 1 ? '' : 's'}`);
  },
  ourTv: (el) => openSheet({ kind: 'ourTv', listId: el.dataset.id }),
  watchRemind: (el) => { topSheet().draft.remind = el.dataset.v === '' ? undefined : +el.dataset.v; renderSheets(true); },
  watchRemindToggle: () => {
    const s = topSheet(), d = s.draft, l = getList(s.listId);
    const on = d.remind === undefined ? myLead(l) > 0 && d.assignees.includes(S.me) : d.remind > 0;
    d.remind = on ? 0 : 30;
    if (!on && !d.assignees.includes(S.me)) d.assignees = [...d.assignees, S.me];
    renderSheets(true);
  },
  watchBell: async (el) => { const it = getItem(el.dataset.id), l = getList(it.list_id), on = !remindOn(it, l); await setRemind(it, on); toast(on ? '🔔 Reminder on — 30 minutes before and when it starts' : 'Reminder off'); },
  remindSet: (el) => openSheet({ kind: 'remindSet', listId: el.dataset.id }),
  remindPick: async (el) => {
    const l = getList(topSheet().listId);
    await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), remind: { ...(l.settings?.remind || {}), [S.me]: +el.dataset.v } } });
    renderSheets(true); render();
  },
  ourTvToggle: async (el) => {
    const l = getList(topSheet().listId), v = el.dataset.v;
    const have = haveList(l);
    const next = have.includes(v) ? have.filter((x) => x !== v) : [...have, v];
    await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), have: next } });
    renderSheets(true);
  },
  sleepNudge: async (el) => { const l = getList(el.dataset.id); await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), nudge: (l.settings || {}).nudge === false } }); render(); },
  sleepStart: async (el) => {
    const l = getList(el.dataset.id);
    if (S.sleepBusy || sleepActive(l)) return;
    S.sleepBusy = true;
    try {
      if (navigator.vibrate) navigator.vibrate(8);
      await addSleep(l, new Date().toISOString(), null);
      toast('Sleep well 🌙');
    } finally { setTimeout(() => { S.sleepBusy = false; }, 1500); }
  },
  sleepStop: async (el) => {
    if (S.sleepBusy) return;
    S.sleepBusy = true;
    try { await sleepStopNow(getList(el.dataset.id)); } finally { setTimeout(() => { S.sleepBusy = false; }, 1500); }
  },
  sleepAdd: (el) => {
    const y = addDays(new Date(), -1);
    openSheet({ kind: 'sleep', listId: el.dataset.id, draft: { start: `${ymd(y)}T23:00`, end: `${today()}T07:00`, notes: '' } });
  },
  sleepEdit: (el) => {
    const it = getItem(el.dataset.id); if (!it) return;
    openSheet({ kind: 'sleep', id: it.id, listId: it.list_id, draft: { start: toLocalInput(new Date(it.data.start)), end: it.data.end ? toLocalInput(new Date(it.data.end)) : '', notes: it.notes || '' } });
  },
  sleepSave: async () => {
    const s = topSheet(), d = s.draft;
    const st = new Date(d.start), en = new Date(d.end);
    if (!(en > st)) return;
    S.sheets.pop(); renderSheets(true);
    if (s.id) { const it = getItem(s.id); await upd('items', { id: s.id }, { data: { ...it.data, start: st.toISOString(), end: en.toISOString() }, done: true, done_at: en.toISOString(), notes: d.notes.trim() || null }); }
    else await addSleep(getList(s.listId), st.toISOString(), en.toISOString(), d.notes.trim());
    toast('Saved');
  },
  sleepDel: async () => {
    const s = topSheet();
    if (!await ask('Delete this night?', 'Delete', true)) return;
    S.sheets.pop(); renderSheets(true);
    await del('items', { id: s.id });
  },
});
Object.assign(INPUT, {
  watchQ: (el) => { topSheet().q = el.value; },
  watchField: (el) => { const d = topSheet().draft; d[el.dataset.f] = el.value; const b = $('[data-a="saveWatch"]'); if (b) { b.disabled = !d.text.trim(); b.style.opacity = d.text.trim() ? 1 : 0.4; } },
  fixQ: (el) => { const s = topSheet(); s.custom = el.value; if (el.value.trim() && s.preset) { s.preset = null; document.querySelectorAll('[data-a="fixPreset"]').forEach((b) => b.classList.remove('on')); } const b = $('[data-a="fixFind"]'); if (b) b.disabled = !el.value.trim() && !s.preset; },
  sleepField: (el) => {
    const s = topSheet(), d = s.draft; d[el.dataset.f] = el.value;
    if (el.dataset.f === 'notes') return;
    const ok = d.start && d.end && new Date(d.end) > new Date(d.start);
    const p = $('.sl-preview'); if (p) p.textContent = ok ? dur((new Date(d.end) - new Date(d.start)) / 60000) : d.start && d.end ? 'Waking up must be after going to sleep' : '';
    const b = $('[data-a="sleepSave"]'); if (b) { b.disabled = !ok; b.style.opacity = ok ? 1 : 0.4; }
  },
});
Object.assign(ENTER, {
  watchSearch: () => A.watchSearch(),
  readSearch: () => A.readSearch(),
  buyerSave: () => A.buyerSave(),
  buyerRename: () => A.buyerRename(),
  watchSvcType: () => A.watchSvcType(),
  fixFind: () => A.fixFind(),
});

Object.assign(CHANGE, { watchDate: (el) => { topSheet().draft.date = el.value; renderSheets(true); }, watchTime: (el) => { topSheet().draft.time = el.value; renderSheets(true); } });

Object.assign(A, {
  scan: (el) => openSheet({ kind: 'scan', stage: 'pick', target: scanDefaultTarget(el?.dataset?.id), items: [], text: '' }),
  scanCam: () => $('#scan-cam')?.click(),
  scanPickFile: () => $('#scan-file')?.click(),
  scanAgain: () => { const s = topSheet(); Object.assign(s, { stage: 'pick', thumb: null, items: [], text: '', title: '', err: '' }); renderSheets(true); },
  scanCopy: async () => { try { await navigator.clipboard.writeText(topSheet().text); toast('Copied'); } catch { toast('Select the text and copy it'); } },
  scanTick: (el) => { const s = topSheet(), i = s.items[+el.dataset.i]; i.on = !i.on; renderSheets(true); },
  scanAll: () => { const s = topSheet(); const on = !s.items.every((i) => i.on); s.items.forEach((i) => { i.on = on; }); renderSheets(true); },
  scanAdd: async () => {
    const s = topSheet(), l = getList(s.target);
    const pick = s.items.filter((i) => i.on && i.text.trim());
    if (!l || !pick.length) return;
    S.sheets.pop(); renderSheets(true);
    for (const it of pick) { try { await addScanned(l, it); } catch { /* keep going */ } }
    toast(`Added ${pick.length} to ${l.title}`);
    if (route().name !== 'list' || route().id !== l.id) go(`#/list/${l.id}`);
  },
  scanNotice: async () => {
    const s = topSheet(), l = getList(s.target);
    const text = s.text.trim(); if (!l || !text) return;
    const [first, ...rest] = text.split('\n');
    S.sheets.pop(); renderSheets(true);
    await ins('items', newItem(l, (s.title || first).slice(0, 140), { notes: s.title ? text : rest.join('\n').trim() || null, data: { colour: '#FFD60A', pinned: false, until: null, seen: [] } }));
    toast('Pinned to the notice board');
  },
});
Object.assign(CHANGE, {
  itemRepeat: async (el) => {
    const it = getItem(el.dataset.id), data = { ...(it.data || {}) };
    if (el.value) data.repeat = el.value; else { delete data.repeat; delete data.next; }
    if (it.done && data.repeat) data.next = nextDue({ ...it, data });
    await upd('items', { id: it.id }, { data }); renderSheets(true);
  },
  sleepBedtime: async (el) => { const l = getList(el.dataset.id); if (!el.value) return; await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), bedtime: el.value } }); render(); toast(`Bedtime notification at ${el.value}`); },
  qaRepeat: (el) => { S.ui['qrep-' + el.dataset.id] = el.value; qaRedraw(el.dataset.id); },
  qaDate: (el) => { S.ui['wdue-' + el.dataset.id] = el.value ? 'date:' + el.value : ''; qaRedraw(el.dataset.id); },
  scanFile: (el) => { const f = el.files?.[0]; el.value = ''; if (f) scanProcess(topSheet(), f); },
  scanTarget: (el) => { topSheet().target = el.value; renderSheets(true); },
});
Object.assign(INPUT, {
  scanText: (el) => { topSheet().text = el.value; },
  scanItem: (el) => { topSheet().items[+el.dataset.i].text = el.value; },
});

async function start() {
  try {
    const sess = await store.session();
    if (!sess) return showLogin();
    const me = await store.whoAmI();
    if (!me) {
      await store.signOut();
      showLogin();
      $('#login-err') && ($('#login-err').textContent = 'That email isn’t on the family list. Ask Mike to add it in Supabase.');
      return;
    }
    S.me = me;
    render();
    await reload();
    store.subscribe(scheduleReload);
    setTimeout(rollRepeats, 2000);
    setTimeout(sleepDeepLink, 300);
    if (window.PW_RECOVERY) askNewPassword();
    loadTodo(true);
    loadOutlook();
  } catch (e) {
    console.error(e);
    showLogin();
    if ($('#login-err')) $('#login-err').textContent = 'Couldn’t connect. Check your signal and try again.';
  }
}

window.addEventListener('hashchange', () => { S.sheets = []; render(); $('#view').scrollTop = 0; });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.me) { reload(); loadTodo(true); } });
(() => {
  const q = new URLSearchParams(location.search).get('outlook');
  if (!q) return;
  history.replaceState(null, '', location.pathname + (location.hash || '#/family'));
  const msg = { connected: 'Outlook connected — open your Work list and tap Pull from inbox', denied: 'Outlook access wasn’t allowed', cancelled: 'Microsoft sign-in was cancelled', expired: 'That took too long — try connecting again', error: 'Couldn’t connect to Outlook — try again' }[q];
  if (msg) setTimeout(() => toast(msg), 900);
})();
(() => {
  const q = new URLSearchParams(location.search).get('todo');
  if (!q) return;
  history.replaceState(null, '', location.pathname + (location.hash || '#/family'));
  const msg = { connected: 'Microsoft To Do connected — now link a list', cancelled: 'Microsoft sign-in was cancelled', expired: 'That took too long — try connecting again', error: 'Couldn’t connect to Microsoft — try again' }[q];
  if (msg) setTimeout(() => { toast(msg); if (q === 'connected') setTimeout(() => A.todoOpen(), 900); }, 900);
})();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('SW', e));
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data?.url) location.hash = e.data.url.replace(/^.*#/, '#'); });
}
applyAppearance();
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyAppearance);
start();

/* Family dates: actions */
async function saveDateDraft(s) {
  const d = s.draft, l = getList(s.listId);
  const data = { ...(d.src ? { src: d.src } : {}), cat: d.cat, time: d.time || null, endTime: d.time && d.endTime ? d.endTime : null, endDate: !d.yearly && d.endDate && d.endDate > d.date ? d.endDate : null, where: d.where.trim() || null, yearly: d.yearly || null };
  const row = { text: d.text.trim(), due: d.date, assignees: d.assignees, notes: d.notes.trim() || null };
  if (s.id) {
    const it = getItem(s.id), old = it.data || {};
    const moved = it.due !== d.date || (old.time || null) !== data.time || (old.endTime || null) !== data.endTime || (old.endDate || null) !== data.endDate || !!old.yearly !== !!d.yearly;
    row.data = { ...old, ...data };
    // A new day or time: everyone needs to update their diary, and the calendar file gets a newer version
    if (moved) { row.data.added = {}; row.data.seq = (old.seq || 0) + 1; }
    await upd('items', { id: s.id }, row);
    return;
  }
  await ins('items', newItem(l, row.text, { ...row, data }));
}
Object.assign(A, {
  newDate: (el) => openSheet({ kind: 'date', listId: el.dataset.id, draft: blankDate(el.dataset.v), focus: 'd-title' }),
  openDate: (el) => { const it = getItem(el.dataset.id); if (it) openSheet({ kind: 'date', id: it.id, listId: it.list_id, draft: dateDraftFrom(it) }); },
  dateCat: (el) => { const d = topSheet().draft; d.cat = el.dataset.v; if (d.cat === 'birthday' && !topSheet().id) d.yearly = true; renderSheets(true); },
  dateYearly: () => { const d = topSheet().draft; d.yearly = !d.yearly; renderSheets(true); },
  dateWho: (el) => { const d = topSheet().draft, m = el.dataset.m; d.assignees = d.assignees.includes(m) ? d.assignees.filter((x) => x !== m) : [...d.assignees, m]; renderSheets(true); },
  dateAll: () => { const d = topSheet().draft, ids = membersSorted().map((m) => m.id); d.assignees = ids.every((m) => d.assignees.includes(m)) ? [] : ids; renderSheets(true); },
  saveDate: async () => {
    const s = topSheet();
    if (!s.draft.text.trim() || !s.draft.date) return;
    S.sheets.pop();
    await saveDateDraft(s);
    renderSheets(true);
    const others = s.draft.assignees.filter((m) => m !== S.me).length;
    toast(s.id ? 'Saved' : others ? `Added — ${others === 1 ? memberName(s.draft.assignees.find((m) => m !== S.me)) + ' gets' : 'the others get'} a nudge to put it in their diary` : 'Added');
  },
  deleteDate: async () => {
    const s = topSheet();
    S.sheets.pop(); renderSheets(true);
    await binItems([getItem(s.id)]);
  },
  dateAdd: (el) => { const it = getItem(el.dataset.id); if (!it) return; if (topSheet()?.kind === 'date') { S.sheets.pop(); renderSheets(true); } dateDo(getList(it.list_id), [it]); },
  dateUnmark: async (el) => { const it = getItem(el.dataset.id); if (!it) return; await markAdded([it], false); if (topSheet()?.kind === 'date') renderSheets(true); toast('Marked as not in your diary yet'); },
  dateAddAll: (el) => { const l = getList(el.dataset.id); const todo = datesToAdd(l); if (todo.length) dateDo(l, todo); },
  dateIcs: (el) => { const it = getItem(el.dataset.id); if (it) openIcs([it]); },
  dateDay: (el) => { const k = 'dsel-' + el.dataset.id; S.ui[k] = S.ui[k] === el.dataset.v ? null : el.dataset.v; render(); },
  dateMonth: (el) => { const k = 'dmon-' + el.dataset.id; S.ui[k] = ymAdd(ui(k, today().slice(0, 7)), +el.dataset.v); S.ui['dsel-' + el.dataset.id] = null; render(); },
  diaryHowOpen: (el) => { ensureCalToken().then(() => { if (topSheet()?.kind === 'diaryHow') renderSheets(true); }); openSheet({ kind: 'diaryHow', listId: el.dataset.id }); },
  diaryHowSet: async (el) => {
    const s = topSheet(), l = getList(s.listId), v = el.dataset.v;
    const settings = { ...(l.settings || {}), how: { ...(l.settings?.how || {}), [S.me]: v } };
    await upd('lists', { id: l.id }, { settings });
    if (s.then?.length) { S.sheets.pop(); renderSheets(true); const items = s.then.map(getItem).filter(Boolean); if (items.length && v !== 'feed') dateDo(getList(l.id), items); return; }
    renderSheets(true);
  },
  dateImportPick: () => $('#d-import')?.click(),
  outlookCalOpen: (el) => { openSheet({ kind: 'outlookCal', listId: el.dataset.id, days: 60, hideRepeats: true, pick: {}, events: null }); outlookCalLoad(topSheet()); },
  outlookCalDays: (el) => { const s = topSheet(); s.days = +el.dataset.v; outlookCalLoad(s); },
  outlookCalRepeats: () => { const s = topSheet(); s.hideRepeats = !s.hideRepeats; renderSheets(true); },
  outlookCalTick: (el) => { const s = topSheet(); s.pick[el.dataset.v] = !s.pick[el.dataset.v]; renderSheets(true); },
  outlookCalAdd: async () => {
    const s = topSheet(), l = getList(s.listId), chosen = (s.events || []).filter((e) => s.pick[e.id]);
    if (!chosen.length) return;
    S.sheets.pop(); renderSheets(true);
    for (const e of chosen) await saveDateDraft({ listId: l.id, draft: { ...blankDate(e.date), text: e.subject, time: e.time, endTime: e.endTime, endDate: e.endDate, where: e.where, notes: e.notes, cat: 'work', src: { outlook: e.id } } });
    toast(`Added ${chosen.length} date${chosen.length === 1 ? '' : 's'} from Outlook`);
  },
  dateImportTick: (el) => { const s = topSheet(); s.pick[+el.dataset.i] = !s.pick[+el.dataset.i]; renderSheets(true); },
  dateImportAdd: async () => {
    const s = topSheet(), l = getList(s.listId), chosen = s.evs.filter((_, i) => s.pick[i]);
    S.sheets.pop(); renderSheets(true);
    for (const e of chosen) await saveDateDraft({ listId: l.id, draft: { ...blankDate(e.date), ...e, cat: 'other' } });
    toast(`Added ${chosen.length} date${chosen.length === 1 ? '' : 's'}`);
  },
  iphoneCalDone: async () => {
    const s = topSheet(), l = getList(s.listId);
    await upd('lists', { id: l.id }, { settings: { ...(l.settings || {}), how: { ...(l.settings?.how || {}), [S.me]: 'feed' } } });
    S.sheets.pop(); renderSheets(true);
    toast('Subscribed — your family dates will appear in Calendar');
  },
  iphoneCalMark: async () => {
    const s = topSheet(), items = s.ids.map(getItem).filter(Boolean);
    S.sheets.pop(); renderSheets(true);
    await markAdded(items, true);
    toast(items.length === 1 ? 'Ticked as in your diary' : `Ticked ${items.length} as in your diary`, { label: 'Undo', fn: () => markAdded(items.map((i) => getItem(i.id) || i), false) });
  },
  diaryCopyFeed: async () => { const u = calFeedUrl(); if (!u) return; try { await navigator.clipboard.writeText(u); toast('Link copied — paste it into Outlook'); } catch { toast('Couldn’t copy'); } },
});
Object.assign(INPUT, {
  outlookCalQ: (el) => { const s = topSheet(); s.q = el.value; clearTimeout(s.qt); s.qt = setTimeout(() => { renderSheets(true); const i = $('[data-input=outlookCalQ]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); },
  dateField: (el) => { const d = topSheet().draft; d[el.dataset.f] = el.value; const ok = d.text.trim() && d.date; const b = $('[data-a="saveDate"]'); if (b) { b.disabled = !ok; b.style.opacity = ok ? 1 : 0.4; } },
});
Object.assign(CHANGE, {
  dateImportFile: (el) => { const l = getList(el.dataset.id); const files = [...el.files]; el.value = ''; if (l) dateImport(l, files); },
  dateF: (el) => { const d = topSheet().draft; d[el.dataset.f] = el.value; if (el.dataset.f === 'date' && d.endDate && d.endDate < d.date) d.endDate = ''; const ok = d.text.trim() && d.date, b = $('[data-a="saveDate"]'); if (b) { b.disabled = !ok; b.style.opacity = ok ? 1 : 0.4; } renderSheets(true); },
});
