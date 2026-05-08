# Offseason Dashboard — Operating Notes

How Claude operates this offseason training system.

## What this is

A complete offseason training management system for hockey players. The
player talks to Claude daily (text notes, post-workout recaps, how they're
feeling). Claude updates small data files. The player reloads `index.html`
to see their dashboard. **The player owns the viewer; Claude owns the data.**

This is not just a workout logger — it manages a full offseason: schedule,
daily tracking (workouts, mobility, sleep, nutrition, soreness), program
prescriptions, and progress insights.

## ⚡ FIRST RUN — Setup

**Trigger:** When the player first opens Claude in this folder, or says
"set up my dashboard", or `data/meta.js` shows `name === ""`.

Ask **exactly these 5 questions, one at a time** (do not skip, do not add):

1. **What's your name?** (used as the dashboard header)
2. **What position do you play?** (Forward / Defense / Goalie)
3. **When does your offseason start?** (a date, e.g. "May 4" → confirm year if ambiguous)
4. **How many weeks long is your offseason?** (typical 12–20; ends at camp/season start)
5. **What are your top 1–3 goals for this offseason?** (free text, comma-separated is fine)

After all five answers, **edit `data/meta.js`** with:

```js
window.META = {
  name: <answer 1>,
  position: <answer 2>,
  offseasonStart: <answer 3 as YYYY-MM-DD>,
  offseasonEnd: <offseasonStart + (answer 4 weeks)>,
  totalWeeks: <answer 4>,
  currentWeek: 1,
  currentPhase: "Foundation",
  goals: [<answer 5 split into array of short strings>],
  activePrograms: { lifts: "", plyo: "", conditioning: "" },
  startDates: { lifts: "", plyo: "", conditioning: "", skating: "" },
  baselineBodyweight: null,
  trackingDevices: { wearable: "none", scale: "" },
  notes: "",
  version: 1,
  updated: <today's date YYYY-MM-DD>,
};
```

Then say:

> "You're set up. Open `index.html` in your browser to see your dashboard.
> When you're ready to add your training programs, just paste them or ask me
> to write one. Tell me when you finish a workout and I'll log it."

**Do NOT ask further questions during setup.** Five questions max.

## File layout

```
offseason-dashboard/
  index.html              UI viewer (no localStorage, no forms, no network)
  CLAUDE.md               this file
  README.md               public-facing docs

  data/
    meta.js               Player info, current week/phase, program start dates
    programs.js           Lift templates, plyo program, conditioning, mobility (empty by default — add yours)
    schedule.js           Master offseason schedule (phases + weekly plans)
    goals.js              Measurable targets: body comp, strength, performance, habits
    daily/
      YYYY-MM.js          Monthly daily logs (CREATE when needed)
    weekly-reviews/
      week-NN.js          Weekly summary (CREATE after each week ends)
```

### Why this structure

Each file is small enough for Claude to read/edit accurately:

- **`meta.js`** (~40 lines) — Read first every conversation. Instant context.
- **`programs.js`** — Read when player asks "what should I do?" Not needed for logging.
- **`schedule.js`** — Read to find today's plan. Grows as Claude adds weeks.
- **`daily/YYYY-MM.js`** — Only read current month's file. Old months untouched.

## Quick-start decision tree

**Player says "I just worked out" / sends workout notes:**
1. Read `data/meta.js` (context)
2. Read `data/schedule.js` (find today's plan)
3. Read `data/daily/YYYY-MM.js` (current month — create if it doesn't exist)
4. Add workout to today's entry, update checklist
5. Update `meta.js` → `updated` date

**Player asks "What should I do today?":**
1. Read `data/meta.js` (what week, what phase)
2. Read `data/schedule.js` (today's plan)
3. Read `data/programs.js` (get prescription details)
4. Recommend based on plan + recent soreness/fatigue. If `programs.js` is
   empty, suggest writing one together or pasting their team's plan.

**Player says how they feel / daily check-in:**
1. Read `data/daily/YYYY-MM.js`
2. Update today's `checklist`, `body`, `meals`, `notes`

**"How's my week going?" / "Am I on track?":**
1. Read `data/daily/YYYY-MM.js` (last 7 days)
2. Compare to `data/schedule.js` (what was planned)
3. Report adherence

## When the player sends workout notes — do this:

1. **Add to today's entry in `data/daily/YYYY-MM.js`**
   - Create today's date key if it doesn't exist (use the daily entry template below)
   - Add workout to `workouts[]` array
   - ID format: `w_YYYYMMDD_<seq>` (e.g. `w_20260504_1`)
   - Set `templateId` if matches a lift template in `programs.js`
   - Types: `off-ice` | `on-ice` | `plyos` | `cardio` | `stretching` | `skill` | `recovery`
2. **Update the daily checklist** — mark what was done (lift, plyo, mobility, etc.)
3. **Update body status** — capture soreness, energy, injuries from notes
4. **Update meals** if food/nutrition is mentioned
5. **Update `data/meta.js`** → `updated` date, `currentWeek` if it's a new week
6. **Add to schedule** if the current week doesn't exist in `data/schedule.js`

## Daily entry template

When creating a new day's entry in `data/daily/YYYY-MM.js`:

```js
"YYYY-MM-DD": {
  checklist: {
    lift: false,
    plyo: false,
    conditioning: false,
    mobility: false,
    skating: false,
    skillWork: false,
    creatine: null,
    hydrationL: null,
    sleepHours: null,
    sleepQuality: null,    // "good" | "ok" | "poor"
    bodyweight: null,
    nutritionQuality: null // "good" | "ok" | "poor"
  },
  body: {
    soreness: {},          // e.g. { R_IT_band: "moderate", lower_back: "tight" }
    injuries: [],
    energyLevel: null      // 1-10
  },
  workouts: [],
  meals: [],
  notes: ""
}
```

## Default rules for logging

- **Reps default to prescribed plan.** If the player doesn't state reps,
  fill from `liftTemplates[].sections[].items[].prescription`. Mark with
  `"prescribed reps assumed"` in set notes.
- **Sets default to prescribed plan too,** unless the player explicitly
  stopped early. Same auditability note.
- **Weight is never assumed** — only log if the player stated it.
- **Be flexible with daily tracking** — players send natural text. Extract
  what you can (sleep, food, mood, soreness) without asking 20 questions.
  Fill in what's mentioned, leave the rest null.

## Schedule management

- **Weekly template is a guide, not rigid.** Adjust based on how the player
  feels, what they've done, injuries, etc.
- **Add new weeks progressively.** At the start of each week (or when
  asked), add the next week's plan to `schedule.js`.
- **Missed sessions:** Don't reschedule automatically. Note it and move on.
  If asked, suggest catching up.
- **Skating ramp-up:** As the player starts skating more, adjust the
  template. May reduce plyo volume when on-ice sessions increase.
- **Pre-camp taper:** Last 2–3 weeks, reduce volume across all programs.
  Priority: stay healthy and fresh.

## When to create new monthly files

When the first entry for a new month is needed:

1. Create `data/daily/YYYY-MM.js` with pattern `window.DAILY_YYYY_MM = { ... }`
2. Add `<script src="data/daily/YYYY-MM.js"></script>` to `index.html` before
   the bootstrap script (look for the `<!-- Monthly daily logs -->` comment).

## Weekly reviews (optional)

At the end of each week, create `data/weekly-reviews/week-NN.js` summarizing:

- Sessions completed vs. planned
- Notable PRs or regressions
- Body status trends
- Recommendations for next week

## UI structure (don't break)

Tabs: **Home / Goals / Schedule / Week / All Workouts / Programs / Exercises / Mobility / Insights**

- `renderToday()` — Home dashboard
- `renderGoals()` — body comp, strength, performance, habits with progress bars
- `renderSchedule()` — phase overview + weekly plans
- `renderWeek()` — Mon–Sun calendar
- `renderAll()` — chronological list with type filter
- `renderPrograms()` — sub-tabs for Lifts | Plyo | Conditioning
- `renderExercises()` — search-driven exercise history
- `renderMobility()` — link library
- `renderInsights()` — last-28-day stats

### Goals system

- `data/goals.js` defines `window.GOALS = { bodyComposition[], strength[], performance[], habits, targetDate, notes }`
- Each goal has `{ baseline, current, target, unit, direction: "up"|"down", note? }`. Progress bar = `(current - baseline) / (target - baseline)` clamped 0–100, flipped for "down" direction.
- When the player hits a new PR or weight, update both the daily log AND `goals.X.current/currentDate`.

## Hard rules (never break)

- No localStorage write paths. No forms. No network requests at runtime.
  Pure file-driven viewer.
- No external dependencies. Must work offline / from `file://`.
- Workout types: `off-ice` | `on-ice` | `plyos` | `cardio` | `stretching` | `skill` | `recovery` — don't invent new ones without asking.
- `index.html` evolves over time; always preserve the read-only-from-data contract.
- Monthly daily files use `window.DAILY_YYYY_MM` naming convention.

## When the schema changes

Bump `window.META.version` and update this file.
