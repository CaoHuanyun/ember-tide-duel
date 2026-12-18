'use strict';
// ---- Signature system 3: Intent ----
// Captain Brine telegraphs his next move before your turn begins: the
// exact card he means to lead with, and what it will be worth under the
// current tide. The promise is honest — when his turn comes he plays
// that card first if he still holds it and can afford it — so shielding
// against a telegraphed slam, or racing a telegraphed heal, is a real
// decision instead of a guess. His later cards stay hidden.
function planIntent() {
  // Brine refills to 3 energy when his turn starts, so plan against
  // that refill, not whatever energy he had left after his last turn.
  const playable = S.foe.hand.filter(c => c.cost <= 3);
  const pick = foeChoose(playable);
  S.intent = pick || null;
  return S.intent;
}
// What the telegraphed card will amount to when Brine leads with it:
// base amount plus tide and relic bonuses, at combo ×0 (he leads).
function intentAmount(card) {
  return card.amt + tideBonus(card.kind, S.foe, card) +
         relicBonus(card.kind, S.foe);
}
function intentLabel() {
  if (!S.intent) return '👁️ INTENT: Brine holds no card — he draws, then leads';
  const card = S.intent;
  return '👁️ INTENT: ' + KIND_ICON[card.kind] + ' ' + card.name +
         ' · ' + intentAmount(card) + ' ' + KIND_VERB[card.kind] +
         ' next';
}
