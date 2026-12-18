'use strict';
// ---- Signature system 4: Relic drafts ----
// When either captain first falls to half life (15), and again near a
// quarter (8), the harbour coughs up its treasures: BOTH duelists draft
// a relic. You choose 1 of 3 face-up relics; Brine takes one of his own
// three at random and it appears in his tray, so the comeback gift is
// fair and readable. Relics are permanent passives for the rest of the
// duel, and each one bends a different signature system.
const RELICS = [
  { id:'ember-heart',  icon:'❤️‍🔥', name:'Ember Heart',
    text:'Your attacks deal +1 damage.' },
  { id:'brine-armour', icon:'🦀', name:'Brine Armour',
    text:'Your shield cards gain +2 shield.' },
  { id:'keeper-flask', icon:'🧪', name:"Keeper's Flask",
    text:'Your healing restores +2 life.' },
  { id:'tide-pearl',   icon:'🦪', name:'Tide Pearl',
    text:'Tide bonuses are +1 stronger for you.' },
  { id:'combo-ember',  icon:'🔗', name:'Combo Ember',
    text:'Combo bonuses are +1 stronger for you.' },
  { id:'compass-rose', icon:'🧭', name:'Compass Rose',
    text:'Draw cards draw 1 extra card.' },
  { id:'shell-charm',  icon:'🐚', name:'Shell Charm',
    text:'Gain 2 shield at the start of your turn.' },
  { id:'second-wind',  icon:'🌬️', name:'Second Wind',
    text:'Restore 1 life at the start of your turn.' },
];
const DRAFT_THRESHOLDS = [15, 8];

function relicById(id) { return RELICS.find(r => r.id === id); }
function hasRelic(player, id) { return player.relics.includes(id); }
// Flat relic bonus added to a card amount, by kind.
function relicBonus(kind, player) {
  if (kind === 'attack' && hasRelic(player, 'ember-heart')) return 1;
  if (kind === 'shield' && hasRelic(player, 'brine-armour')) return 2;
  if (kind === 'heal' && hasRelic(player, 'keeper-flask')) return 2;
  if (kind === 'draw' && hasRelic(player, 'compass-rose')) return 1;
  return 0;
}
// Start-of-turn relics, applied to whoever is beginning a turn.
function startOfTurnRelics(player, who) {
  const notes = [];
  if (hasRelic(player, 'shell-charm') && player.shield < 12) {
    player.shield = Math.min(12, player.shield + 2);
    notes.push(who + ' Shell Charm +2 shield');
  }
  if (hasRelic(player, 'second-wind') && player.hp < player.maxHp) {
    player.hp = Math.min(player.maxHp, player.hp + 1);
    notes.push(who + ' Second Wind +1 life');
  }
  return notes;
}
// Three distinct relics this duelist does not already own.
function draftOffers(player) {
  const pool = RELICS.filter(r => !hasRelic(player, r.id));
  const offers = [];
  while (offers.length < Math.min(3, pool.length)) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!offers.includes(pick)) offers.push(pick);
  }
  return offers;
}
// Called after any life change. Crossing a threshold queues a draft for
// both sides; Brine drafts at once, yours opens as a choice panel (or
// waits in the queue if it triggered during his turn).
function maybeDraft() {
  if (S.over) return;
  for (const threshold of DRAFT_THRESHOLDS) {
    if (S.draftsDone.includes(threshold)) continue;
    if (Math.min(S.you.hp, S.foe.hp) > threshold) continue;
    S.draftsDone.push(threshold);
    const foeOffers = draftOffers(S.foe);
    if (foeOffers.length) {
      const taken = foeOffers[Math.floor(Math.random() * foeOffers.length)];
      S.foe.relics.push(taken.id);
      S.lastFoeRelic = taken;
    }
    S.pendingDrafts++;
  }
  if (S.pendingDrafts > 0 && !S.draft && !S.busy) openDraft();
}
function openDraft() {
  const offers = draftOffers(S.you);
  if (!offers.length) { S.pendingDrafts = 0; return; }
  S.draft = { offers };
  log('⚱️ RELIC DRAFT: choose 1 of 3 relics' +
      (S.lastFoeRelic
        ? ' — Brine took ' + S.lastFoeRelic.icon + ' ' + S.lastFoeRelic.name + '.'
        : '.'));
  render();
}
function pickRelic(index) {
  if (!S.draft || !S.draft.offers[index]) return;
  const taken = S.draft.offers[index];
  S.you.relics.push(taken.id);
  S.draft = null;
  S.pendingDrafts = Math.max(0, S.pendingDrafts - 1);
  log('⚱️ You claimed ' + taken.icon + ' ' + taken.name + ': ' + taken.text);
  render();
  if (S.pendingDrafts > 0 && !S.over) openDraft();
}
