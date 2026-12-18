'use strict';
// ---- Signature system 1: the Tide Meter ----
// The harbour tide rises and falls on a fixed 8-round cycle that both
// duelists can read in advance. Flood rounds (positive tide) strengthen
// every attack; ebb rounds (negative tide) strengthen shield and healing.
// Timing a Magma Slam for high water, or a Foam Wall for the ebb, is the
// core skill the meter adds: the same card is worth up to 2 more, or 2
// less, depending on the round you choose to play it in.
const TIDE_CYCLE = [1, 2, 1, 0, -1, -2, -1, 0];

function tideAt(round) {
  return TIDE_CYCLE[(round - 1) % TIDE_CYCLE.length];
}
function tideName(tide) {
  if (tide > 0) return 'FLOOD';
  if (tide < 0) return 'EBB';
  return 'SLACK WATER';
}
// Bonus the current tide grants a card of this kind, for this duelist.
// The Tide Pearl relic deepens the bonus by 1; Riptide Surge doubles it.
function tideBonus(kind, player, card) {
  const tide = tideAt(S.round);
  let bonus = 0;
  if (kind === 'attack' && tide > 0) bonus = tide;
  if ((kind === 'shield' || kind === 'heal') && tide < 0) bonus = -tide;
  if (bonus > 0 && hasRelic(player, 'tide-pearl')) bonus += 1;
  if (card && card.tide2) bonus *= 2;
  return bonus;
}
// One-line banner text, e.g. "🌊 TIDE FLOOD +2 · attacks +2 · next +1".
function tideLabel() {
  const tide = tideAt(S.round);
  const next = tideAt(S.round + 1);
  const signed = v => (v > 0 ? '+' + v : '' + v);
  let effect = 'no bonus this round';
  if (tide > 0) effect = '⚔️ attacks +' + tide;
  if (tide < 0) effect = '🛡️💚 shield & heal +' + (-tide);
  return '🌊 TIDE ' + tideName(tide) + ' ' + signed(tide) +
         ' · ' + effect + ' · next ' + signed(next);
}
// Five pips from -2 to +2 with the current level lit, for the banner.
function tidePips() {
  const tide = tideAt(S.round);
  let out = '';
  for (let level = -2; level <= 2; level++) {
    out += level === tide ? '●' : '○';
  }
  return out;
}
