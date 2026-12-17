# McGaw Lists

A private lists app for Mike, Louise, Esme and Oscar. It runs in Safari and installs on each iPhone's Home Screen like a normal app — no App Store or Apple Developer account needed.

Same building blocks as Vouch: **GitHub Pages** hosts the app, **Supabase** stores the lists, handles logins and sends notifications. Both free.

---

## What's in it

| List type | How it works |
|---|---|
| **Shopping** | Type “2 milk” or “500g mince” — it works out the quantity and sorts by aisle. Tick into “In the trolley”, then Clear. Cleared items are remembered: they’re suggested as you type and listed under “Used before” (most-bought first) — tap to put one back. |
| **To do** | Overdue / Today / Coming up / Any time. Due dates, “Important” flag, sub-tasks, assign to 1, 2 or everyone. “Just mine” filter. |
| **Work** | A calendar: priority rows (Urgent & important, Urgent, Important, everything else) across day columns — Today, 3 days or Week — plus a Later column (after that, or no date). Overdue tasks sit in Today. Press and hold a task to drag it to another day or priority. Quick dates when adding: Today, Tomorrow, This week (the coming Friday). A List view is still there. |
| **Gift list** | For Christmas, birthdays, weddings, christenings. Gifts grouped by who they're for, with price, link and Idea → Bought → Wrapped. Total planned and spent. **Keep secret from** hides a gift from someone even on a shared list (done automatically when you add a gift for someone on the list). |
| **Travel packing** | A bag per person plus a Shared bag, progress bars, one-tap “essentials” starter list, “Unpack everything” to reuse next trip. |
| **Meal planner** | Dinner each night by default (breakfast and lunch can be shown with one tap at the bottom, or in list options), who's cooking, and tap each face for **home → out → late → not sure** with a head-count. Ingredients go straight to a shopping list. |
| **Notice board** | Coloured notes, pin to top, “show until” date, and “seen by” ticks. |

**Sharing:** whoever makes a list owns it and is the only one who decides who sees it. For each person: *Hidden*, *Can see* (add, tick, edit) or *Admin* (also rename, change settings, clear anyone's items). There's an “Everyone admin” button. People are notified when they're added, made admin, or assigned a task.

**Other screens:** My tasks (everything assigned to you across all lists), Activity (notifications), Family (notifications switch, install help, sign out).

---

## Try it now (demo mode)

With `config.js` left empty, the app runs in demo mode: pick who you are, and everything is stored on that one device only. Good for seeing how it feels before setting anything up.

---

## Set it up for the family (about 30 minutes, once)

### 1. Supabase project
1. Go to **supabase.com** → **New project**. Name it `mcgaw-lists`, region **London**, make a strong database password (save it somewhere).
2. When it's ready, open **SQL Editor** → **New query**.
3. Paste in everything from `supabase/schema.sql`. **Change the four example emails** near the top to your real ones. Click **Run**. You should see “Success”.

### 2. Make the four logins
1. **Authentication → Sign In / Providers → Email**: turn **off** “Allow new users to sign up” (so nobody else can join) and turn **off** “Confirm email”.
2. **Authentication → Users → Add user → Create new user** — do this four times, with the same emails you put in the SQL and a password for each.
3. **Authentication → URL Configuration**: set **Site URL** to your app address from step 4 (e.g. `https://quickdraw10.github.io/mcgaw-lists/`) so “Forgotten password” emails link back to the app.

### 3. Connect the app
1. **Project Settings → API** (or **Data API**). Copy the **Project URL** and the **anon / publishable key**.
2. Open `config.js` and paste them in:
   ```js
   supabaseUrl: 'https://xxxx.supabase.co',
   supabaseAnonKey: 'eyJ...',
   ```
   The anon key is safe to be public — the database rules only show each person the lists they're on.

### 4. Put it online with GitHub Pages
1. On GitHub, **New repository** → name `mcgaw-lists` → Public → Create.
2. **Add file → Upload files** → drag in everything from this folder **except `push-keys.txt`** → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main` / root → Save. After a minute your address appears, e.g. `https://quickdraw10.github.io/mcgaw-lists/`.

### 5. Install on each iPhone
1. Open the address in **Safari** → Share → **Add to Home Screen** → Add.
2. Open **Lists** from the Home Screen and sign in.
3. **Family → Notifications** → Allow.

### 6. Turn on iPhone notifications (Supabase side)
Notifications already appear inside the app (Activity tab, badge and a pop-up). This step makes them arrive on the lock screen too.
1. **Edge Functions → Deploy a new function → Via editor**. Name it `send-push`, paste in `supabase/functions/send-push/index.ts`, Deploy.
2. **Edge Functions → Secrets** → add:
   - `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY` — from `push-keys.txt`
   - `VAPID_CONTACT` — your email
3. **Database → Webhooks → Create a new hook**: name `push`, table `notifications`, events **Insert**, type **Supabase Edge Functions**, function `send-push`. Create.
4. Test: from your phone add Louise to a list — her iPhone should buzz within a few seconds.

If the webhook shows a 401 error: open the function's settings, turn off **Enforce JWT verification**, add a secret `PUSH_SECRET` with any random word, and add an HTTP header `x-push-secret` with the same word to the webhook.

---

## Good to know
- **Updates:** upload changed files to GitHub; phones pick them up next time the app opens.
- **Free tier:** Supabase pauses a free project after a week with no use at all. Daily family use keeps it awake; if it ever pauses, click *Restore* in the dashboard.
- **Adding/changing someone:** edit the `members` table in Supabase (Table Editor) and add their login under Authentication → Users.
- **Meal planner ↔ shopping:** each meal has an ingredients box and an “Add ingredients to shopping” button. Deeper linking (recipes, auto-building the week's shop) can come later.

## Files
- `index.html`, `styles.css`, `app.js` — the app
- `config.js` — your Supabase details
- `sw.js`, `manifest.webmanifest`, `icons/` — Home Screen install, offline, notifications
- `supabase/schema.sql` — database, sharing rules, notification triggers
- `supabase/functions/send-push/index.ts` — sends iPhone notifications
- `push-keys.txt` — private notification keys (**don't upload**)


## November 2026 update
Run `supabase/update-nov-2026.sql` once in Supabase → SQL Editor, then redeploy the `todo` Edge Function with the new code.

- **Gift list privacy:** bought / wrapped, who's buying and private notes live in a separate table the gift's recipient can't read. Their own wishes stay visible to them.
- **Priorities:** Standard, Urgent, Important, Urgent & important (shown in that order of importance, top to bottom: U&I, Urgent, Important, then everything else).
- **Travel packing:** item counts (“underwear x8”), departure countdowns (as many as you like).
- **Press and hold** any item to move it.
- **Countdowns:** stand-alone or linked to any list; days, hours, minutes and months.
- **Budget:** Mike & Louise only (enforced by the database). Accounts, money in/out, savings, transfers, untick to see the difference, savings pots, monthly log.

- **Budget — regular payments:** set up once (every week / 2 weeks / 4 weeks / month / year, on a weekday or day of the month, ongoing or until a date) and they fill every month. Change one month only, or change from a month onwards — earlier months keep their figures.
- **Work lists on the home screen** show how many urgent/important tasks are overdue, due today, tomorrow and later this week.
- **Statement import:** Budget → Import a statement. Reads CSV (HSBC, Barclays, Lloyds/Halifax, Atom, Amex and most others), OFX, QIF and Santander text files on the phone; saves date, description and amount only. Matches transactions to regular payments (✓ Paid / Paid £x / Not seen), shows actual in/out and anything not in the budget, and spots payments that look regular.


## Alexa & Echo Show
Say **“Alexa, ask family lists…”** then: *add milk and bread*, *what's on the shopping list*, *tick off eggs*, *what's for dinner tomorrow*, *we're having lasagne on Friday*, *I'm out for dinner Thursday*, *what have I got to do*, *how long until Center Parcs*, *what's on today*. On an Echo Show the list, the week's dinners, your tasks, a live countdown or a "today" dashboard appear on screen — tap an item to tick it.

- **Who's speaking:** each person sets up Voice ID in the Alexa app (with *Personalise skills* on), then in the app goes to **Family → Alexa → Link my voice** and says the 4-digit code. Unknown voices only get lists the whole family shares.
- **Never available by voice:** gift lists and the budget.

**Setup (once):**
1. Run `supabase/alexa.sql` in Supabase → SQL Editor.
2. Edge Functions → Deploy a new function → Via editor → name `alexa`, paste `supabase/functions/alexa/index.ts`, Deploy. In its settings turn **off** “Enforce JWT verification”.
3. developer.amazon.com → Alexa Developer Console (sign in with the Amazon account your Echos use) → Create Skill: name *McGaw Lists*, English (UK), Other → Custom → Provision your own → Start from scratch.
4. Build → Interaction Model → JSON Editor → paste `alexa/interaction-model-en-GB.json` → Save → Build skill.
5. Build → Interfaces → turn on **Alexa Presentation Language** (tick all the Hub sizes and **TV Fullscreen**) → Save. Build → Permissions → turn on **Skill Personalization**.
6. Build → Endpoint → HTTPS → Default region `https://YOUR-PROJECT.supabase.co/functions/v1/alexa?key=YOUR-SECRET-WORD`, certificate option “My development endpoint has a certificate from a trusted certificate authority” → Save. Copy the **Skill ID** shown there.
7. Supabase → Edge Functions → Secrets: `ALEXA_SKILL_ID` (the Skill ID) and `ALEXA_URL_KEY` (your secret word).
8. Distribution → Privacy Policy URL `https://quickdraw10.github.io/mcgaw-lists/privacy.html` → Save (don't submit). Test tab → set to **Development**. Then: “Alexa, open family lists”.

## TV dashboard (Fire TV or any big screen)
On the Fire TV open **Silk Browser**, go to `quickdraw10.github.io/mcgaw-lists/tv`, sign in once, and bookmark it. Shows the clock, tonight's dinner and the week, everyone's tasks for the week (or pick a person), notice board, live countdown and the shopping list — updating live. Only lists more than one person can see appear (nothing private, no gift lists, no budget). Set the Fire TV screensaver to *Never* if you want it to stay on.

## Outlook → Work list
A **Pull from inbox** button on your Work list (the “Ongoing Work To-Do List” if you have one). It reads the last 1/3/7 days of your work inbox (read-only), Claude picks out emails you need to act on or reply to, and you tick which become tasks — with priority and due date filled in, and a link back to the email. Nothing in Outlook is changed.

Setup: run `supabase/outlook.sql`; deploy `supabase/functions/outlook/index.ts` as an Edge Function called `outlook` (JWT verification off); in Azure, let the existing app sign in work accounts, add the redirect `https://YOUR-PROJECT.supabase.co/functions/v1/outlook` and the **Mail.Read** permission; add a Claude API key as the `ANTHROPIC_API_KEY` secret. Then Family → Connect work Outlook.

## Themes
Family → Appearance → **Theme** opens the theme page: a live light/dark preview, 16 preset themes, and **Your own colours** (accent, background and cards for light and dark mode, with colour pickers). Text automatically stays readable. Saved per phone.

## Fire TV app
`firetv/` is a small Android app that opens the TV dashboard full screen (keeps the screen awake, remote arrows move between buttons). GitHub builds it automatically (`.github/workflows/firetv.yml`) and publishes it at `quickdraw10.github.io/mcgaw-lists/tv.apk`. Install on the Fire TV with the free **Downloader** app.

## Big screens
On a laptop or desktop (1000px+ wide) the app switches to a sidebar, flows list sections into columns, fits the whole work week across the screen, and opens task screens as a centred panel. Phones are unchanged.

## Alexa guide
`alexa-guide.html` — every Alexa command, grouped, printable on one A4 sheet. Linked from Family → Alexa.

## Spreadsheet import
Family → **Import a spreadsheet** (or Import → Spreadsheet). Reads an Excel/CSV sheet with an **Action** column (plus optional person, **Due**, **Status**) — e.g. the weekly Commercial Meeting actions. Picks your rows (and whole-team ones), turns “ASAP / Overdue / This week / Fri 13 Nov / Before Mon 16 Nov / Ongoing” into dates and priorities, and lets you review before adding. Re-importing skips actions already added. The reader (`vendor/xlsx.full.min.js`, SheetJS, Apache-2.0) ships with the app.

## Today page
The **Today** tab is a family dashboard: weather for Lady Bay (Open-Meteo — free, no key), a "take a coat" line, the next 12 hours and 6 days, sunrise and sunset, the school-run weather for drop-off and pick-up, the live bus board, dinner and who's home, what's due for you, the next countdowns, the notice board and the shopping list. The TV dashboard also shows the temperature by the clock.

## Bus board (Green 11 / 11C, Lady Bay → City Centre)
Live departures from "Lady Bay, adj Primary School" (3300RU0481). Bus Open Data gives bus positions, not predictions, so the `bus` function works out how late each bus is against its timetable; when no bus is reporting it shows timetable times.
1. Register for a free API key at data.bus-data.dft.gov.uk (Account → API key).
2. Supabase → SQL editor → run `supabase/bus.sql`.
3. Edge Functions → new function `bus` → paste `supabase/functions/bus/index.ts` → deploy (leave **Verify JWT on**).
4. Edge Functions → Secrets → add `BODS_API_KEY`.
5. In the app: Edit home screen → switch on **Bus times** and move it where you want. It's always on the Today page.

## Watchlist
Films, series, sport and live events, with who added it, who's watching (or "All family"), the UK age rating and where to watch in the UK. A ✓ shows on services we have (set them with the TV button). Anything with a date can become a countdown, and today's events show on the Today page.
- Films & series search uses TMDB (free). Logos for streaming services come from TMDB too; sports channels show as name badges.
- **Add fixtures** finds F1, Hull City, England cricket and rugby (or anything you type) with UK times and channels, using Claude with web search. "Check again" on an event re-checks the channel nearer the time.

Setup:
1. Supabase → SQL editor → run `supabase/watch.sql` (adds the Watchlist and Sleep log list types).
2. Get a free TMDB key: themoviedb.org → sign up → Settings → API → request a key (personal use) → copy the **API Read Access Token**.
3. Edge Functions → new function `watch` → paste `supabase/functions/watch/index.ts` → deploy (leave **Verify JWT on**).
4. Edge Functions → Secrets → add `TMDB_TOKEN`. `ANTHROPIC_API_KEY` is already there from the Outlook set-up. Web search must be allowed for your key's organisation in the Claude Console.

## Sleep log
A private list: tap **Going to sleep** and **I'm awake** (also on the Today page). Shows last night, 7- and 30-night averages, a chart and a log you can edit. Needs `supabase/watch.sql` too.

## Watchlist reminders
Each upcoming programme with a time has a 🔔 on its row and a "Remind me" switch inside it. Switch it on and you get two phone notifications: 30 minutes before it starts, and another when it's starting. Reminders are off unless you switch them on; the 🔔 button at the top of the Watchlist can turn them on for everything you're watching.
Setup: Supabase → SQL editor → run `supabase/watch-reminders.sql` (needs `watch.sql` first), or just `supabase/watch-reminders-2.sql` on its own. It checks every 2 minutes using the database's built-in scheduler (pg_cron) and sends through the existing notification set-up.

## Scan text
Read the text in a photo, the camera or a PDF — shopping lists, school letters, recipes, receipts, handwriting — then copy it, add the items to a list (dates from letters become due dates on to-do lists), or pin it to the notice board. Camera button in the add bar of shopping, to-do, work, gift and packing lists; also Family → Tools → Scan text.
Setup: Edge Functions → new function `scan` → paste `supabase/functions/scan/index.ts` → deploy (leave **Verify JWT on**). Uses the `ANTHROPIC_API_KEY` secret you already have. Without it, the app falls back to reading printed text on the device.

## Shared tasks and repeating tasks
- A to-do or work task given to more than one person is ticked off **by each person** (the circle ticks just your part; the avatars show who's done it). When everyone has, it's done. Open the task to tick for someone else, mark it done for everyone, or switch it to "Once for everyone".
- **Repeat** (when adding, or in the task): every day, week, 2 weeks or month. When it's done it comes back the day before it's next due (daily ones on the day), with everyone's ticks cleared.
- Optional: run `supabase/repeats.sql` so repeats come back on time even if nobody opens the app.
- Gift lists: when adding, choose who's buying it and a buy-by date.

## Budget: statements you can trust
- **Link** (🔗) on any statement line: pick the budget item it really is. The statement's name is remembered, so it matches by itself next time. If the amount differs, update the budget for just that month, from next month on, or both. Or mark it "extra spending" so it stops being flagged.
- **Own-account transfers** aren't spending or income: anything linked to a transfer/saving, sent to an account you've confirmed is yours, naming one of your accounts, or matched by the same amount going into another of your accounts within 3 days.
- **Accounts we don't recognise**: transfers to a sort code/account number or name you haven't seen are listed on import and in "Check the statements" — say which account it is, add it, or mark it as a person/business.
Setup: run `supabase/budget-trust.sql`.

## Budget: end of the month
- The top figure is **Left at the end of the month**: the budget, corrected by the statements — real amounts for things already paid (a monthly bill that came in at £205 instead of £210 counts as £205), extra spending so far, and any extra money in. Underneath: what's come in and gone out so far, and how it compares with the plan.
- **Average extra spending**: once there are a couple of months of statements, the app works out the average spent on things not in the budget and offers to add it as an **Everyday extras** item. Spending that isn't in the budget then uses that up first, so it's never counted twice; only spending beyond it lowers the end-of-month figure. If the average drifts by more than 10%, it suggests updating it.

## Sleep log notifications
At bedtime (21:30 unless changed in the Sleep log) the phone gets "Going to sleep? Tap here" — tapping it starts the timer. Once it's running, "Asleep since 23:10 — tap here when you wake up" stays on the lock screen until tapped; tapping stops the timer. Still running at 10:30? One more nudge. Each new sleep notification replaces the last.
Setup: run `supabase/sleep-nudges.sql`, and redeploy `send-push` with the latest `supabase/functions/send-push/index.ts`.

## Deleting, undo and Recently deleted
Swipe an item to the left to delete it (or use Delete at the bottom of the item). A toast offers **Undo**, and deleted items wait in **Recently deleted** (at the bottom of the list, only shown when there's something in it) for 30 days. Gifts stay hidden from the person they're for. Setup: run `supabase/deleted-items.sql`.

## Family dates
A shared list of dates coming up (school, birthdays, holidays, appointments…). Everyone ticked under "Whose diary does it go in?" gets a notification to put it in their own diary, and a tick shows who has.
Each person picks how they keep their diary ("My diary"): Outlook or iPhone Calendar (the Add button downloads a calendar file on a laptop, or opens it in Calendar on an iPhone), Google Calendar, a paper diary (tick when written in), a subscribed calendar that updates itself, or just the app. Changing a date's day or time tells everyone so they can update their diary. There's a month calendar, the rest of this month and next month, and a "Dates coming up" card for the Today page.
Setup: Supabase → SQL editor → run `supabase/dates.sql`. Then Edge Functions → new function named `dates` with `supabase/functions/dates/index.ts`, and turn **Verify JWT off** (calendar apps fetch it without signing in; each person's link has a long private key). Then in the app: New list → Family dates.

## Bins
Home shows the next bin collection (which bins, weekday and date); tap it for the next ten. The dates come from Rushcliffe's Find My Bin Day for the house: the `bins` function reads it on the 1st of each month into the `bin_schedule` table and notifies Mike if anything changed (or if the check failed). Everyone gets a notification at 3pm the day before a collection.
Setup: Edge Functions → new function `bins` with `supabase/functions/bins/index.ts`, **Verify JWT off**. Then Supabase → SQL editor → run `supabase/bins.sql`.
