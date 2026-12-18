# Ember Tide Duel — Game Design

## Premise
Captain Brine, a tide-worn pirate with a coat full of stolen starlight, has snatched the Ember Compass from the lighthouse vault.
Without it, every ship in the harbor will drift toward the reef by dawn, and the fog will close over the pier for good.
You are the Keeper, the last lantern-tender on the quay, with one card duel to win the Compass back before first light.
The stakes are small, personal, and clear: one thief, one keeper, one glowing prize between them.

## The Duel at a Glance
Ember Tide Duel is a short, readable card duel for one player against an AI opponent, with no deck building or collection.
Both duelists start with 24 health and draw from the same style of deck, so the contest is about timing, not ownership.
A match should finish in a few minutes, and most turns should offer two or three genuinely different lines of play.
Fire pressures, foam protects, and lantern cards bend the rules of tempo in your favour.

## Core Loop
Each turn you gain energy, draw cards, and spend that energy on fire, foam, and lantern cards from your hand.
Fire deals direct damage, foam builds shield and heals, and lantern cards grant energy, draw, and one-turn advantages.
Ending your turn hands the initiative to Captain Brine, whose cards resolve under exactly the same rules as yours.
Damage removes shield before health, and when either duelist reaches zero health, the duel ends immediately.

## Resources
- Health: 24 for both duelists; the only resource that decides the match.
- Energy: refills each turn and grows slightly as the duel deepens, so late turns allow combinations.
- Shield: temporary protection that absorbs damage first; it is capped so turtling cannot stall forever.
- Hand: you draw at the start of your turn, and a full hand forces choices about what to hold.

## Controls
- Mouse: click a card to play it, and click End Turn to pass the initiative.
- Keys 1-9: play the card in that hand position, counted from left to right.
- Space: end your turn without reaching for the mouse.
- R: restart the duel, from the result screen or in the middle of a match.
Every action works by mouse and keyboard, and each card shows its cost before you commit to playing it.

## Screens
- Title screen: the name, the premise in one line, and a single clear Start control.
- Duel screen: both portraits, health and shield bars, energy pips, your hand, and a short action log.
- Victory / defeat screen: the result, the number of turns taken, and a rematch prompt.
Screens change state cleanly in place; restarting a duel never requires reloading the page.

## The Ten Cards
1. Ember Spark — cheap fire damage; the reliable early poke that starts every argument.
2. Cannon Bloom — expensive burst damage; best saved for a turn when shield is down.
3. Brine Splash — small damage plus a little shield; the flexible middle card.
4. Foam Ward — pure shield; buys a turn against a telegraphed heavy attack.
5. Tide Mend — a modest heal that grows stronger when you are behind on health.
6. Lantern Glow — gain energy this turn; the enabler of two-card combinations.
7. Compass Flicker — draw cards; trades tempo now for better options next turn.
8. Smoke Lantern — shield plus draw; defensive, but never a dead card in hand.
9. Powder Keg — delayed heavy damage; risky, dramatic, and easy to read.
10. Keeper's Oath — heal and shield together; the comeback anchor of the deck.

## Balance Intent
Cheap cards are efficient but capped, while expensive cards are swingy and telegraphed by their energy cost.
Healing is deliberately weaker than equivalent damage, so matches always move toward a conclusion.
Shield answers fire, card draw answers shield by finding burst, and energy cards only shine with a hand worth spending on.
No single card should win a duel on its own; sequencing and timing are the real skills being tested.

## AI Opponent
Captain Brine plays like a showman: he attacks when ahead, shields when hurt, and loves a dramatic finishing card.
His choices are weighted rather than perfect, so he feels characterful instead of optimal or mechanical.
He never uses hidden information about your hand, and his difficulty comes from tempo and card pool, not cheating.
Occasionally holding a big card for a turn creates pressure the player can feel and plan around.

## Visual Style
Warm lantern amber against deep harbor teal, with chunky rounded cards that stay readable at a glance.
Simple icons mark fire, foam, and light, so a new player understands a card before reading its text.
Damage flashes red, shield shimmers pale blue, and healing glows a soft green over the portrait.
The background stays quiet and dark, keeping the hand, the health bars, and the Compass itself brightest.
Portraits react to big plays, and the action log keeps the last few events visible without clutter.
Everything is drawn for clarity first: large numbers, honest costs, and no decoration that hides state.
