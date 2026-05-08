// data/programs.js — Program prescriptions. Claude reads when you ask "what
// should I do today?" or when logging a workout against a template.
//
// Empty by default. Bring your own programs:
//   - Paste your team's lifting plan and tell Claude to format it as a template.
//   - Or ask Claude to write one: "give me a 3-day off-season lifting program".
//
// Schema reference for each section is below — leave the arrays empty until
// you have content to add.

window.PROGRAMS = {

  // ===== LIFT TEMPLATES =====
  // Each: {
  //   id, program, cycle, day, focus, active: bool,
  //   sections: [
  //     { name, items: [{ name, prescription, notes? }] }
  //   ],
  //   source?, notes?
  // }
  liftTemplates: [],

  // ===== PLYO PROGRAM =====
  // Schema: { name, totalWeeks, sessionsPerWeek, weeks: [{ week, phase, exercises: [...] }] }
  plyoProgram: null,

  // ===== CONDITIONING PROGRAM =====
  // Schema: { name, totalWeeks, sessionsPerWeek, weeks: [{ week, sessions: [...] }] }
  conditioningProgram: null,

  // ===== MOBILITY LIBRARY =====
  // Schema: { upper: [{ name, focus, link? }], lower: [...] }
  mobilityLibrary: null,
};
