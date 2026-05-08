// data/goals.js — Measurable off-season targets.
// Add goals here as you go, or ask Claude: "add a goal to deadlift 405 by Sept 1".

window.GOALS = {
  targetDate: "",            // e.g. "2026-09-01" (camp / end of off-season)
  notes: "",

  // Each entry: { id, label, baseline, baselineDate, current, currentDate,
  //              target, unit, direction: "up"|"down", note? }
  bodyComposition: [],

  // Strength goals (e.g. squat, deadlift, bench, chinup)
  strength: [],

  // Performance goals (e.g. broad jump, vertical, mile time)
  performance: [],

  // Weekly habit targets — used by the Habits card on the Goals page.
  habits: {
    weeklyLifts: 0,
    weeklyMobility: 0,
    weeklyPlyo: 0,
    weeklyConditioning: 0,
    nightlySleepHours: 0,
    dailyHydrationL: 0,
    dailyCreatine: false,
    bodyweightCheckinsPerWeek: 0,
  },
};
