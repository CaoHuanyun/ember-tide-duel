'use strict';
// ---- Signature system 2: the Combo Chain ----
// Every card you play in a turn raises the chain: the second card gets
// +1 to its amount, the third +2, the fourth and beyond +3 (the cap).
// Cheap cards therefore want to go first as chain-builders and the big
// card wants to land last — sequencing inside a turn matters as much as
// which cards you hold. Captain Brine chains under exactly the same rule.
const COMBO_CAP = 3;

// Bonus for the next card this duelist plays, given cards already played
// this turn (player.combo). Draw cards build the chain but gain no bonus
// themselves; Chain Spark doubles whatever bonus it receives.
function comboBonus(player, card) {
  if (card.kind === 'draw') return 0;
  let bonus = Math.min(player.combo, COMBO_CAP);
  if (bonus > 0 && hasRelic(player, 'combo-ember')) bonus += 1;
  if (card.combo2) bonus *= 2;
  return bonus;
}
// Banner text for the player's live chain, e.g. "🔗 COMBO ×2 · next +2".
function comboLabel() {
  const chain = S.you.combo;
  if (chain === 0) return '🔗 COMBO ×0 · chain cards: 2nd +1, 3rd +2, 4th +3';
  const next = Math.min(chain, COMBO_CAP) +
               (hasRelic(S.you, 'combo-ember') ? 1 : 0);
  return '🔗 COMBO ×' + chain + ' · next card +' + next;
}
