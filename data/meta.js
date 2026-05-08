// data/meta.js — Player context. Claude reads this FIRST every conversation.
// First time? Run setup: open Claude in this folder and say "set up my dashboard".
// Otherwise: edit fields manually.

window.META = {
  // === Filled by setup ===
  name: "",                   // e.g. "Alex Carter"
  position: "",               // "Forward" | "Defense" | "Goalie"
  offseasonStart: "",         // "YYYY-MM-DD"
  offseasonEnd: "",           // "YYYY-MM-DD"
  totalWeeks: 0,              // e.g. 17

  // === Tracked by Claude as you go ===
  currentWeek: 1,
  currentPhase: "",           // e.g. "Foundation" | "Build" | "Peak" | "Pre-Camp"

  goals: [],                  // top 1–3 short strings, set during setup

  activePrograms: {
    lifts: "",
    plyo: "",
    conditioning: "",
  },

  startDates: {
    lifts: "",
    plyo: "",
    conditioning: "",
    skating: "",
  },

  baselineBodyweight: null,   // optional, in lb

  trackingDevices: {
    wearable: "none",
    scale: "",
  },

  notes: "",

  version: 1,
  updated: "",
};
