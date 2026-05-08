# Offseason Dashboard

A dashboard for managing your hockey offseason — schedule, daily workouts,
mobility, sleep, soreness, weekly reviews. You own the viewer; Claude Code
owns the data.

Built originally for [Rider McCallum](https://ridermccallum.com), shared as
a public template for any player who wants the same setup.

## Why

Most workout apps make you tap through screens to log a set. This is the
opposite: you talk in plain text, Claude updates small data files, you
reload `index.html` to see your dashboard.

- No accounts. No cloud. No monthly fee.
- Works offline (pure HTML + JS, no network at runtime).
- Your data lives in your repo. Easy to back up, easy to take with you.

## Get it running

You'll need [Claude Code](https://claude.com/claude-code) installed.

```bash
git clone https://github.com/ridermcc/offseason-dashboard
cd offseason-dashboard
claude
```

Then say:

> set up my dashboard

Claude will ask 5 questions (name, position, offseason start, length, top
goals) and fill in your config. Open `index.html` in your browser — you're
done.

## Daily use

Once set up, just talk to Claude:

- **"Just finished lower lift, hit 315×5 on box squat"** → logged
- **"Slept 8h, feeling good, R IT band still tight"** → daily check-in updated
- **"What should I do today?"** → Claude reads your schedule and tells you
- **"How's my week going?"** → Claude pulls last 7 days vs plan and reports

## Adding your training programs

The repo ships with **no programs included** — you bring your own. Either:

- Paste your team's lifting plan into chat and ask Claude to format it as
  a template in `data/programs.js`
- Or ask Claude to write one for you based on your goals

## File layout

See [`CLAUDE.md`](./CLAUDE.md) for the full operating notes (this is what
Claude reads to understand how to work the dashboard).

## License

MIT — see [`LICENSE`](./LICENSE).
