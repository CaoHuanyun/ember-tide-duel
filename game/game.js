'use strict';
// ---- Ember Tide Duel core rules ----
// Signature systems live in their own files, loaded before this one:
// cards.js (pool), tide.js (Tide Meter), combo.js (Combo Chain),
// intent.js (Brine's telegraph), relics.js (relic drafts),
// ai.js (Captain Brine), render.js (the table). This file owns the
// state, the turn flow, and what a played card does.
const MAX_HP = 30;
const FOE_HP = 30; // equal bulk: your edge is first move, Intent and draft choice
const MAX_SHIELD = 12;
let S; // state
let started = false; // title screen up: no playing behind it
let gameGen = 0; // bumped per duel so stale foe timers cannot act in a new one

function shuffledDeck() {
  const deck = [];
  for (let r = 0; r < 3; r++) for (const c of POOL) deck.push({ ...c });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
function newPlayer(maxHp) {
  return { hp: maxHp, maxHp, shield: 0, energy: 3, hand: [],
           deck: shuffledDeck(), relics: [], combo: 0 };
}
function newGame() {
  gameGen++;
  S = { round: 1, busy: false, over: false, intent: null,
        draft: null, pendingDrafts: 0, draftsDone: [], lastFoeRelic: null,
        stats: { cardsPlayed: 0, bestCombo: 0 },
        you: newPlayer(MAX_HP), foe: newPlayer(FOE_HP) };
  for (let i = 0; i < 5; i++) { draw(S.you); draw(S.foe); }
  planIntent();
  log('Your move, Keeper. ' + tideLabel() + '.');
  render();
}
function draw(p) {
  if (!p.deck.length) p.deck = shuffledDeck(); // tide reshuffles: never stalls
  if (p.hand.length < 9) p.hand.push(p.deck.pop());
}
// Resolves one played card for either duelist under identical rules:
// base amount + tide bonus + combo bonus + relic bonus, shield first.
function applyCard(card, me, other, who) {
  const e = effective(card, me);
  const parts = [];
  if (e.tide) parts.push('🌊+' + e.tide);
  if (e.combo) parts.push('🔗+' + e.combo);
  if (e.relic) parts.push('⚱️+' + e.relic);
  const breakdown = parts.length
    ? ' (' + card.amt + ' ' + parts.join(' ') + ' = ' + e.total + ')' : '';
  me.combo++;
  if (me === S.you) {
    S.stats.cardsPlayed++;
    S.stats.bestCombo = Math.max(S.stats.bestCombo, me.combo);
  }
  if (card.kind === 'attack') {
    const absorbed = Math.min(other.shield, e.total);
    other.shield -= absorbed;
    other.hp = Math.max(0, other.hp - (e.total - absorbed));
    const face = el(other === S.foe ? 'foePortrait' : 'youPortrait');
    if (face && face.classList) {
      face.classList.add('hit');
      setTimeout(() => face.classList.remove('hit'), 320);
    }
    log(who + ' played ' + card.suit + ' ' + card.name + ': ' +
        e.total + ' damage' + breakdown +
        (absorbed ? ' (' + absorbed + ' blocked by shield)' : '') + '.');
  } else if (card.kind === 'shield') {
    me.shield = Math.min(MAX_SHIELD, me.shield + e.total);
    log(who + ' played ' + card.suit + ' ' + card.name + ': +' +
        e.total + ' shield' + breakdown + '.');
  } else if (card.kind === 'heal') {
    me.hp = Math.min(me.maxHp, me.hp + e.total);
    log(who + ' played ' + card.suit + ' ' + card.name + ': +' +
        e.total + ' life' + breakdown + '.');
  } else if (card.kind === 'draw') {
    for (let i = 0; i < e.total; i++) draw(me);
    log(who + ' played ' + card.suit + ' ' + card.name + ': drew ' +
        e.total + ' cards' + breakdown + '.');
  }
  if (!checkEnd()) maybeDraft();
}
function checkEnd() {
  if (S.foe.hp > 0 && S.you.hp > 0) return false;
  if (S.over) return true;
  S.over = true;
  S.draft = null;
  const won = S.foe.hp <= 0; // if the squall fells both, the Compass decides
  const relics = S.you.relics.length
    ? ' Relics claimed: ' + S.you.relics
        .map(id => relicById(id).icon + ' ' + relicById(id).name).join(', ') + '.'
    : '';
  el('endTitle').textContent = won ? '🏆 Victory!' : '💀 Defeat';
  el('endText').textContent = (won
    ? 'Captain Brine sinks beneath the foam in round ' + S.round +
      '. The Ember Compass is yours again, with ' + S.you.hp + ' life to spare!'
    : 'The tide closes over the harbour in round ' + S.round +
      '. Captain Brine keeps the Compass… this time.') +
    ' Best combo ×' + S.stats.bestCombo + ', ' +
    S.stats.cardsPlayed + ' cards played.' + relics;
  el('endScreen').classList.remove('hidden');
  return true;
}
function playCard(index) {
  if (!started || S.busy || S.over || S.draft) return;
  const card = S.you.hand[index];
  if (!card || card.cost > S.you.energy) {
    log('Not enough ⚡ energy for that card.');
    return;
  }
  S.you.energy -= card.cost;
  S.you.hand.splice(index, 1);
  applyCard(card, S.you, S.foe, 'You');
  render();
}
function endTurn() {
  if (!started || S.busy || S.over || S.draft) return;
  S.busy = true;
  render();
  runFoeTurn();
}
// Round rollover: squall pressure from round 18 guarantees the duel
// ends, then energy refills, you draw, relics tick, Brine telegraphs.
function finishRound() {
  if (checkEnd()) { S.busy = false; render(); return; }
  S.round++;
  let squallNote = '';
  if (S.round >= 18) {
    const bite = S.round - 17;
    S.you.hp = Math.max(0, S.you.hp - bite);
    S.foe.hp = Math.max(0, S.foe.hp - bite);
    squallNote = ' 🌩️ Squall bites both captains for ' + bite + '!';
    if (checkEnd()) { S.busy = false; render(); return; }
    maybeDraft();
  }
  S.you.energy = 3;
  S.you.combo = 0;
  draw(S.you);
  S.busy = false;
  const notes = startOfTurnRelics(S.you, 'Your');
  planIntent();
  log('Round ' + S.round + ': ' + tideLabel() + '.' + squallNote +
      (notes.length ? ' ' + notes.join(' · ') + '.' : '') + ' Your move.');
  render();
  if (S.pendingDrafts > 0 && !S.draft && !S.over) openDraft();
}
el('endTurn').addEventListener('click', endTurn);
el('startBtn').addEventListener('click', () => {
  el('titleScreen').classList.add('hidden');
  started = true;
  newGame();
});
el('againBtn').addEventListener('click', () => {
  el('endScreen').classList.add('hidden');
  started = true;
  newGame();
});
document.addEventListener('keydown', e => {
  if (S.draft && e.key >= '1' && e.key <= '3') {
    pickRelic(Number(e.key) - 1);
  } else if (e.key >= '1' && e.key <= '9') {
    playCard(Number(e.key) - 1);
  } else if (e.key === ' ') {
    e.preventDefault();
    endTurn();
  } else if (e.key === 'r' || e.key === 'R') {
    el('titleScreen').classList.add('hidden');
    el('endScreen').classList.add('hidden');
    started = true;
    newGame();
  }
});
// Render a dealt table behind the title screen so screenshots show the game.
newGame();
// Screenshot states (?shot=play|win|lose): a fixed late-duel table that
// shows every signature system at once — flood tide, a live combo chain,
// Brine's telegraphed intent, owned relics in both trays, and an open
// relic draft — so real renders can be captured without a full game.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play' || shot === 'win' || shot === 'lose') {
  started = true;
  el('titleScreen').classList.add('hidden');
  const pick = names => names.map(n => ({ ...POOL.find(c => c.name === n) }));
  S.round = 10; // tide +2 flood
  S.you.hp = 19; S.you.shield = 4; S.you.energy = 2; S.you.combo = 2;
  S.you.relics = ['ember-heart'];
  S.you.hand = pick(['Chain Spark', 'Riptide Surge', 'Foam Wall',
                     'Compass Insight', 'Lantern Mend']);
  S.foe.hp = 14; S.foe.shield = 3; S.foe.energy = 3;
  S.foe.relics = ['shell-charm'];
  S.foe.hand = pick(['Cinder Volley', 'Shell Guard', 'Tide Lash',
                     'Spark Sprite']);
  S.stats = { cardsPlayed: 17, bestCombo: 3 };
  S.draftsDone = [15];
  S.pendingDrafts = 1;
  S.lastFoeRelic = relicById('shell-charm');
  planIntent();
  S.draft = { offers: ['tide-pearl', 'combo-ember', 'keeper-flask']
                        .map(relicById) };
  log('⚱️ RELIC DRAFT: Brine fell to half life — choose 1 of 3 relics. ' +
      'Combo ×2 is live and the flood tide is with you.');
  render();
  if (shot === 'win') { S.foe.hp = 0; S.draft = null; render(); checkEnd(); }
  if (shot === 'lose') { S.you.hp = 0; S.draft = null; render(); checkEnd(); }
}
