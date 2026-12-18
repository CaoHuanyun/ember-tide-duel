# Ember Tide Duel

An original, complete card game that plays offline in a desktop browser from
its own static files. Built for the make.fun bounty "Make the best card game"
($100 USD, 50 places paid).

## Play

Open `game/index.html` in desktop Chrome. No network, no build step.

- Click **Start the Duel** on the title screen.
- You and Captain Brine each start at 24 life with a 5-card hand.
- Each round you have 3 energy. Click a card (or press `1`–`9`) to play it:
  attacks damage through shield, shields block, lanterns heal, compasses draw.
- **End Turn** (or `Space`) hands over to Captain Brine's AI. `R` restarts.
- First captain reduced to 0 life loses; win and loss screens close the duel.

## Layout (per the official brief)

- `main.ts` — hand-in program (Node 22): copies `game/` and `screenshots/`
  to `$MAKEFUN_OUTPUT_DIR` (default `./out`) and writes `dossier.json`.
  Run: `node main.ts`
- `game/index.html` — the playable game, all inline, zero network requests.
- `screenshots/` — 3–4 real renders of the game (title, table, win/loss).
- `vendor/makefun-game.ts` — must be copied unchanged from the official kit
  before submission (not yet fetched; do not hand-write it).

All names, text, art direction and mechanics are original. MIT licensed.
