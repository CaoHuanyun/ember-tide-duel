# Ember Tide Duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
![rank](https://make.fun/badge/best-card-game-20261218-0000/CaoHuanyun/ember-tide-duel/rank.svg)
![reward](https://make.fun/badge/best-card-game-20261218-0000/CaoHuanyun/ember-tide-duel/reward.svg)

An original, complete card game that plays offline in a desktop browser from
its own static files. Built for the make.fun bounty "Make the best card game"
($100 USD, 50 places paid).

Captain Brine has stolen the Ember Compass. You are the Keeper, and you have
one card duel to win it back before first light — while the harbour tide
itself keeps re-pricing every card either of you plays.

## The four signature systems

- **🌊 Tide Meter** — an eight-round cycle (+1, +2, +1, 0, −1, −2, −1, 0)
  both duelists can read in advance. Flood rounds boost every attack;
  ebb rounds boost shield and healing. The banner shows the level, its
  effect, and next round's level. Time your Magma Slam for high water.
- **🔗 Combo Chain** — each extra card in a turn is worth more: the 2nd
  card gets +1, the 3rd +2, the 4th and beyond +3. Cheap cards build the
  chain, the big card lands last. Brine chains under the same rule.
- **👁️ Intent** — Brine telegraphs the exact card he will lead with next
  turn, and what it will be worth under the current tide. The promise is
  honest: he really plays it first. Shield the slam or race the heal.
- **⚱️ Relic Draft** — when either captain first falls to half life (15),
  and again near a quarter (8), both duelists draft a relic. You choose
  1 of 3 face-up relics; Brine's pick appears in his tray. Eight relics,
  each bending a different system: Ember Heart, Brine Armour, Keeper's
  Flask, Tide Pearl, Combo Ember, Compass Rose, Shell Charm, Second Wind.

Every card face shows the amount it will actually produce right now, with
the tide, combo, and relic bonuses broken out under the big number, and
the action log prints the same breakdown for every card played.

## Play

Open `game/index.html` in desktop Chrome. No network, no build step.

- Click **Start the Duel** on the title screen.
- You and Captain Brine each start at 30 life with a 5-card hand.
- Each round you have 3 energy. Click a card (or press `1`–`9`) to play
  it: attacks are stopped by shield first (shield caps at 12), lanterns
  heal, compasses draw. Card colours tell the kinds apart: ember-red
  attacks, tide-blue shields, lantern-green heals, compass-purple draws.
- Two synergy cards read the signature systems directly: **Riptide Surge**
  doubles its tide bonus, **Chain Spark** doubles its combo bonus.
- When a relic draft opens, click a relic or press `1`–`3` to claim it.
- **End Turn** (or `Space`) hands over to Captain Brine's AI, which leads
  with its telegraphed Intent card. `R` restarts.
- From round 18 the squall bites both captains each round, so no duel
  stalls. First captain reduced to 0 life loses; win and loss screens
  report rounds, best combo, cards played, and relics claimed.

Balance was simulation-checked: a reasonable player policy against the AI
over 500 duels wins about 56%, median length 9 rounds, zero stalled games.

## Layout (per the official brief)

- `main.ts` — hand-in program (Node 22): copies `game/` and `screenshots/`
  to `$MAKEFUN_OUTPUT_DIR` (default `/output`, as the scorer expects) and
  writes `dossier.json` with the vendored official library.
  Run locally: `MAKEFUN_OUTPUT_DIR=out node main.ts`
- `game/` — the playable game, one file per system so the structure reads
  at a glance: `index.html` (the table), `style.css` (the look),
  `cards.js` (the original twelve-card pool), `tide.js` (Tide Meter),
  `combo.js` (Combo Chain), `intent.js` (Brine's telegraph),
  `relics.js` (relic drafts), `ai.js` (Captain Brine), `render.js`
  (drawing the table), `game.js` (core rules and turn flow).
  Zero network requests; every file is local.
- `screenshots/` — 4 real renders of the game (title, table, win, loss),
  captured from the game's own `?shot=play|win|lose` states. The play
  state freezes a round-10 table with flood tide, a live combo chain,
  Brine's intent, both relic trays, and an open relic draft.
- `GAME_DESIGN.md` — the full design: premise, the four signature
  systems, the twelve cards, the eight relics, balance intent, and AI.
- `vendor/makefun-game.ts` — copied unchanged from the official kit
  (sha256 verified against kit.json).

All names, text, art direction and mechanics are original. MIT licensed.
