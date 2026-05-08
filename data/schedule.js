// data/schedule.js — Master off-season plan. Claude reads to know what's
// prescribed today / this week. Filled in progressively as you go.
//
// Set up by the setup flow (offseasonStart, totalWeeks → phases skeleton),
// then Claude adds detail per week as you progress.

window.SCHEDULE = {
  // Phase blocks across the off-season.
  // Each: { id, name, startWeek, endWeek, focus, notes? }
  phases: [],

  // Default weekly template — what a typical week looks like.
  // Claude adjusts based on how things are going.
  weeklyTemplate: {
    Mon: [],
    Tue: [],
    Wed: [],
    Thu: [],
    Fri: [],
    Sat: [],
    Sun: [],
  },

  // Per-week plan (filled in week by week).
  // Each: { week, phase, days: { Mon: [...], Tue: [...], ... }, notes? }
  weeklyPlans: [],

  // Plyo session prescriptions per week (if your plyo program is week-indexed).
  // Each: { week, sessionA: [...], sessionB?: [...] }
  plyoSessions: [],
};
