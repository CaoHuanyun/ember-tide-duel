'use strict';
// ---- Captain Brine's AI: readable priorities, same rules as you ----
// He finishes you if he can, mends when hurt, guards when bare, refills
// a thin hand, and otherwise hits as hard as his energy allows. He also
// reads the tide: on a flood round he prefers attacks, on an ebb round
// he prefers shield and healing, because both are worth more then.
// His lead card each turn is the one his Intent telegraphed (intent.js).
function foeChoose(playable) {
  if (!playable.length) return null;
  const byAmount = [...playable].sort((a, b) => b.amt - a.amt);
  const tide = tideAt(S.round);
  let pick = byAmount.find(c => c.kind === 'attack' &&
    c.amt + tideBonus('attack', S.foe, c) + relicBonus('attack', S.foe) >
      S.you.hp + S.you.shield);
  if (!pick && S.foe.hp <= 15) pick = byAmount.find(c => c.kind === 'heal');
  if (!pick && tide < 0 && S.foe.shield === 0)
    pick = byAmount.find(c => c.kind === 'shield');
  if (!pick && S.foe.shield === 0 && S.foe.hp <= 24)
    pick = byAmount.find(c => c.kind === 'shield');
  if (!pick && S.foe.hand.length <= 3)
    pick = byAmount.find(c => c.kind === 'draw');
  if (!pick) pick = byAmount.find(c => c.kind === 'attack') || byAmount[0];
  return pick;
}
// Plays Brine's whole turn one card at a time so the player can follow
// the chain building, then hands the round back via finishRound().
function runFoeTurn() {
  const gen = gameGen; // a restart (R) mid-turn retires this turn's timers
  S.foe.energy = 3;
  S.foe.combo = 0;
  if (S.round > 1) draw(S.foe); // no extra first-round card
  const notes = startOfTurnRelics(S.foe, "Brine's");
  if (notes.length) log(notes.join(' · ') + '.');
  let led = false;
  const step = () => {
    if (gen !== gameGen) return; // duel was restarted under us
    if (checkEnd()) { S.busy = false; render(); return; }
    const playable = S.foe.hand.filter(c => c.cost <= S.foe.energy);
    let pick = null;
    if (!led && S.intent && playable.includes(S.intent)) pick = S.intent;
    led = true;
    if (!pick) pick = foeChoose(playable);
    if (!pick) { finishRound(); return; }
    S.foe.energy -= pick.cost;
    S.foe.hand.splice(S.foe.hand.indexOf(pick), 1);
    applyCard(pick, S.foe, S.you, 'Captain Brine');
    render();
    setTimeout(step, 650);
  };
  setTimeout(step, 500);
}
