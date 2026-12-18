# Ember Tide Duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
![rank](https://make.fun/badge/best-card-game-20261218-0000/CaoHuanyun/ember-tide-duel/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/CaoHuanyun/ember-tide-duel/reward.svg)

An original, complete card game that plays offline in a desktop browser from
its own static files. Built for the make.fun bounty "Make the best card game"
($100 USD, 50 places paid).

## Play

Open `game/index.html` in desktop Chrome. No network, no build step.

- Click **Start the Duel** on the title screen.
- You and Captain Brine each start at 24 life with a 5-card hand.
- Each round you have 3 energy. Click a card (or press `1`–`9`) to play it:
  attacks are stopped by shield first, shields block (up to 12),
  lanterns heal, compasses draw. Card colours tell the kinds apart:
  ember-red attacks, tide-blue shields, lantern-green heals, compass-purple draws.
- **End Turn** (or `Space`) hands over to Captain Brine's AI. `R` restarts.
- First captain reduced to 0 life loses; win and loss screens close the duel.

## Layout (per the official brief)

- `main.ts` — hand-in program (Node 22): copies `game/` and `screenshots/`
  to `$MAKEFUN_OUTPUT_DIR` (default `/output`, as the scorer expects) and
  writes `dossier.json` with the vendored official library.
  Run locally: `MAKEFUN_OUTPUT_DIR=out node main.ts`
- `game/` — the playable game: `index.html` (table), `style.css` (look),
  `cards.js` (the original card pool), `game.js` (rules and Captain Brine's
  AI). Zero network requests; every file is local.
- `screenshots/` — 4 real renders of the game (title, table, win, loss),
  captured from the game's own `?shot=play|win|lose` states.
- `vendor/makefun-game.ts` — copied unchanged from the official kit
  (sha256 verified against kit.json).

All names, text, art direction and mechanics are original. MIT licensed.
