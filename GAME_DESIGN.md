# Ember Tide Duel — Game Design

## Premise
Captain Brine, a tide-worn pirate with a coat full of stolen starlight, has snatched the Ember Compass from the lighthouse vault.
Without it, every ship in the harbor will drift toward the reef by dawn, and the fog will close over the pier for good.
You are the Keeper, the last lantern-tender on the quay, with one card duel to win the Compass back before first light.
The stakes are small, personal, and clear: one thief, one keeper, one glowing prize between them.
What makes this duel different from every other harbor brawl is that the harbor itself fights:
the tide rises and falls under both captains, chained cards gather heat, Brine telegraphs his next
blow like the showman he is, and when blood is drawn the harbor coughs up relics for both sides.

## The Duel at a Glance
Ember Tide Duel is a short, readable card duel for one player against an AI opponent, with no deck building or collection.
Both duelists start with 30 health and draw from the same style of deck, so the contest is about timing, not ownership.
A match should finish in a few minutes — simulation puts the median duel at 9 rounds — and most turns
should offer two or three genuinely different lines of play.
Fire pressures, foam protects, and lantern cards bend the rules of tempo in your favour.
Four signature systems sit on top of that familiar frame, each one visible on the table at all times:
the Tide Meter, the Combo Chain, Brine's Intent, and the Relic Draft.

## Signature System 1: The Tide Meter
The harbour tide runs on a fixed eight-round cycle both duelists can read in advance:
+1, +2, +1, 0, −1, −2, −1, 0, then back to the start.
Positive rounds are flood rounds: every attack card deals that much extra damage.
Negative rounds are ebb rounds: every shield and healing card is worth that much more.
Slack rounds at 0 grant nothing, and are the honest baseline the cycle swings around.
The meter is shown as a banner with the current level, its effect, five pips from −2 to +2,
and a preview of next round's level, so planning one round ahead is always possible.
The skill it adds is timing: a Magma Slam is worth 11 on slack water and 13 at full flood,
while a Foam Wall is worth 7 normally and 9 at deep ebb.
Holding a card for one round to catch the right water is often correct, and holding it too
long while Brine chains attacks into you is often fatal — that tension is the point.
Brine reads the tide too: on flood rounds he leans into attacks, on ebb rounds into guarding.
One card, Riptide Surge, doubles whatever tide bonus it receives, so it is merely fair on
slack water and quietly devastating at full flood.

## Signature System 2: The Combo Chain
Every card played in a turn raises the chain for the next one.
The first card of a turn gets no bonus, the second gets +1 to its amount,
the third +2, and the fourth and beyond +3, where the bonus caps.
Attack, shield, and healing cards all receive the bonus; draw cards build the chain
without gaining from it, which makes Compass Insight a natural chain opener.
The chain resets when the turn passes, and Captain Brine chains under exactly the same rule.
The skill it adds is sequencing inside a turn: cheap cards want to go first as
chain-builders, and the expensive card wants to land last on top of the built bonus.
A free Spark Sprite into an Ember Jab into a Cinder Volley is 2, then 5, then 9 damage
for three energy — the same three cards in the wrong order are worth noticeably less.
The live chain is shown in its own banner, and every card face shows the amount it will
actually produce right now, with the bonus breakdown printed under the big number.
One card, Chain Spark, doubles whatever combo bonus it receives, so it begs to be
played third or fourth rather than first.

## Signature System 3: Intent
Captain Brine telegraphs his next move before your turn begins.
The Intent banner names the exact card he means to lead with on his turn,
and what it will be worth under the current tide: "Intent: Cinder Volley, 9 damage next."
The promise is honest. When his turn comes, he plays that card first if he still
holds it and can afford it; only his later cards in the turn stay hidden.
The skill it adds is answering a known threat: shielding into a telegraphed slam,
healing ahead of a telegraphed burst, or ignoring a telegraphed shield card and
racing him instead are all real decisions rather than guesses.
It also teaches the AI's character without a tutorial: you watch Brine choose to
mend when hurt and guard when bare, and you learn to punish both habits.
Intent is deliberately only the lead card, not the whole turn, so his combo chain
still holds surprises — you know the first blow, not the last.

## Signature System 4: The Relic Draft
When either captain first falls to half life (15), and again near a quarter (8),
the harbour coughs up its treasures and both duelists draft a relic.
You choose 1 of 3 face-up relics in a draft panel over the battlefield;
Brine takes one of his own three at random, and it appears in his relic tray
with a log line naming it, so nothing about his build is ever hidden.
Relics are permanent passives for the rest of the duel, and each one bends a
different part of the game, so the right pick depends on the duel you are in:
- Ember Heart — your attacks deal +1 damage. The straightforward racing pick.
- Brine Armour — your shield cards gain +2 shield. Answers a telegraphed burst plan.
- Keeper's Flask — your healing restores +2 life. Stretches a duel you are winning slowly.
- Tide Pearl — tide bonuses are +1 stronger for you, flood and ebb alike.
- Combo Ember — combo bonuses are +1 stronger for you, rewarding long chains.
- Compass Rose — draw cards draw 1 extra card, feeding bigger future turns.
- Shell Charm — gain 2 shield at the start of your turn, every turn.
- Second Wind — restore 1 life at the start of your turn, every turn.
Because both sides draft at the same thresholds, the relic is a comeback gift
that stays fair: the captain who is behind gets to choose with full information,
but the captain who is ahead gets a relic too, and the duel sharpens for both.
A typical duel sees both drafts, so most games end with two relics a side and
two visibly different builds facing each other across the table.

## Core Loop
Each turn you gain 3 energy, draw a card, and spend that energy on fire, foam, and lantern cards from your hand.
Fire deals direct damage, foam builds shield and heals, and lantern cards grant draw and tempo.
Every amount is the card's printed number plus tide, combo, and relic bonuses, and the
log prints the full breakdown so no bonus ever feels like it came from nowhere.
Ending your turn hands the initiative to Captain Brine, whose cards resolve under exactly the same rules as yours.
Damage removes shield before health, and when either duelist reaches zero health, the duel ends immediately.
From round 18 the squall closes in: both captains lose life at the start of each round,
one more than the round before, ignoring shield, so no duel can stall forever.
If the squall fells both captains in the same round, the Compass decides and the Keeper wins.

## Resources
- Health: 30 for both duelists; the only resource that decides the match.
- Energy: 3 each round, refilled in full; unspent energy does not carry over.
- Shield: temporary protection that absorbs damage first, capped at 12 so turtling cannot stall forever.
- Hand: five cards to start, one drawn each round, nine at most; a full hand forces choices about what to hold.
- Deck: 36 cards, three copies of each of the twelve; an empty deck reshuffles, so the duel never runs dry.
- Tide: the shared eight-round cycle that prices every attack, shield, and heal.
- Combo: the per-turn chain that prices the order you play your cards in.
- Relics: up to two permanent passives per side, drafted at half and quarter life.

## Controls
- Mouse: click a card to play it, click a relic to draft it, click End Turn to pass the initiative.
- Keys 1–9: play the card in that hand position, counted from left to right.
- Keys 1–3 during a draft: choose that relic.
- Space: end your turn without reaching for the mouse.
- R: restart the duel, from the result screen or in the middle of a match.
Every action works by mouse and keyboard, and each card shows its cost and its
current effective amount before you commit to playing it.

## Screens
- Title screen: the name, the premise, the four signature systems as readable chips, and one Start control.
- Duel screen: both portraits and relic trays, health and shield bars, energy, both hands,
  the tide, combo, and intent banners across the battlefield, and a short action log.
- Relic draft: three face-up relic cards over the battlefield, with Brine's pick named in the log.
- Victory / defeat screen: the result, rounds taken, best combo, cards played, relics claimed, and a rematch prompt.
Screens change state cleanly in place; restarting a duel never requires reloading the page.

## The Twelve Cards
1. Ember Jab — 1 energy, 4 damage; the reliable early poke that starts every argument.
2. Cinder Volley — 2 energy, 7 damage; the mid-priced workhorse of a flood round.
3. Magma Slam — 3 energy, 11 damage; expensive burst, best saved for high water and a built chain.
4. Tide Lash — 1 energy, 3 damage; splashy but sure, and a fine chain-builder.
5. Riptide Surge — 2 energy, 5 damage, tide bonus counts twice; the flood-round specialist.
6. Chain Spark — 1 energy, 3 damage, combo bonus counts twice; play it third, not first.
7. Shell Guard — 1 energy, 5 shield; buys a turn against a telegraphed heavy attack.
8. Foam Wall — 2 energy, 7 shield; at deep ebb it is worth 9 and walls off a whole turn.
9. Lantern Mend — 2 energy, restore 5 life; stronger on the ebb, like all mending.
10. Harbour Feast — 3 energy, restore 8 life; the big reset, priced so it cannot outpace damage.
11. Compass Insight — 1 energy, draw 2 cards; trades tempo now for a longer chain next turn.
12. Spark Sprite — 0 energy, 2 damage; free, and the perfect first link in a combo chain.

## Balance Intent
Cheap cards are efficient but capped, while expensive cards are swingy and telegraphed by their energy cost.
Healing is deliberately weaker than equivalent damage, so matches always move toward a conclusion.
Shield answers fire, card draw answers shield by finding burst, and the tide keeps
re-pricing all three so no single line stays correct for two rounds in a row.
The combo cap of +3 keeps a long chain exciting without letting one turn erase a health bar.
Relics are drafted by both sides at the same thresholds, so they sharpen the duel
instead of snowballing it, and the squall guarantees an ending even between two turtles.
No single card or relic should win a duel on its own; timing the tide, ordering the
chain, answering the intent, and drafting for the duel you are actually in are the skills.
Balance was checked by simulation: a reasonable player policy against Brine's AI over
500 duels wins about 56 percent, with a median length of 9 rounds and no stalled games.

## AI Opponent
Captain Brine plays like a showman: he attacks when ahead, shields when hurt, and loves a dramatic finishing card.
His choices follow readable priorities — finish you if he can, mend when hurt, guard when bare,
refill a thin hand, otherwise hit as hard as energy allows — and he reads the tide,
preferring attacks on flood rounds and guarding on ebb rounds.
His lead card is the one his Intent telegraphed, so his character is visible before he acts.
He never uses hidden information about your hand, and his difficulty comes from tempo,
the shared card pool, and his own drafted relics, not from cheating.
Occasionally holding a big card for a flood round creates pressure the player can feel and plan around.

## Visual Style
Warm lantern amber against deep harbor teal, with chunky rounded cards that stay readable at a glance.
The table is landscape-first: Brine and his card backs across the top, the battlefield
with its three banners in the middle, and your hand of large cards along the bottom.
Card kinds are coloured as well as labelled — ember-red attacks, tide-blue shields,
lantern-green heals, compass-purple draws — so kind is never carried by text alone.
Every card face shows a big effective amount with the tide, combo, and relic bonuses
that compose it, because the honest number is the one you are actually playing.
The tide banner glows amber on flood rounds and pale blue on ebb rounds, the combo
banner heats up while a chain is live, and the intent banner stays ember-red.
Damage shakes the portrait, cards deal in one by one, and the draft panel pops over
the battlefield; the background stays quiet and dark so the state stays brightest.
Everything is drawn for clarity first: large numbers, honest costs, and no decoration that hides state.

## Screenshot States
The game carries fixed screenshot states so real renders can be captured without playing a full duel.
The title state is the default page. The play state freezes a late duel at round 10:
flood tide at +2, a live combo chain at ×2, Brine's telegraphed Cinder Volley,
both relic trays filled, and an open relic draft — all four signature systems in one frame.
The win and lose states show the result screens over that same table.
