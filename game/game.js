'use strict';
// Card pool lives in cards.js (loaded before this file).
const MAX_HP = 24;
let S; // state
let started = false; // title screen up: no playing behind it

function shuffledDeck() {
  const deck = [];
  for (let r = 0; r < 3; r++) for (const c of POOL) deck.push({ ...c });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
function newGame() {
  S = { round: 1, busy: false, over: false,
        you: { hp: MAX_HP, shield: 0, energy: 3, hand: [], deck: shuffledDeck() },
        foe: { hp: MAX_HP, shield: 0, energy: 3, hand: [], deck: shuffledDeck() } };
  for (let i = 0; i < 5; i++) { draw(S.you); draw(S.foe); }
  log('Your move, Keeper. Click a card to play it.');
  render();
}
function draw(p) {
  if (!p.deck.length) p.deck = shuffledDeck(); // tide reshuffles: the duel never stalls
  if (p.hand.length < 9) p.hand.push(p.deck.pop());
}
function log(msg) { document.getElementById('log').textContent = msg; }

function applyCard(card, me, other, who) {
  if (card.kind === 'attack') {
    const absorbed = Math.min(other.shield, card.amt);
    other.shield -= absorbed;
    other.hp = Math.max(0, other.hp - (card.amt - absorbed));
    const face = document.getElementById(other === S.foe ? 'foePortrait' : 'youPortrait');
    if (face && face.classList) { face.classList.add('hit'); setTimeout(() => face.classList.remove('hit'), 320); }
    log(`${who} played ${card.suit} ${card.name}: ${card.amt} damage${absorbed ? ` (${absorbed} blocked by shield)` : ''}.`);
  } else if (card.kind === 'shield') {
    me.shield = Math.min(12, me.shield + card.amt); log(`${who} played ${card.suit} ${card.name}: +${card.amt} shield.`);
  } else if (card.kind === 'heal') {
    me.hp = Math.min(MAX_HP, me.hp + card.amt); log(`${who} played ${card.suit} ${card.name}: +${card.amt} life.`);
  } else if (card.kind === 'draw') {
    for (let i = 0; i < card.amt; i++) draw(me);
    log(`${who} played ${card.suit} ${card.name}: drew ${card.amt} cards.`);
  }
}
function checkEnd() {
  if (S.foe.hp <= 0 || S.you.hp <= 0) {
    S.over = true;
    const won = S.foe.hp <= 0;
    document.getElementById('endTitle').textContent = won ? '🏆 Victory!' : '💀 Defeat';
    document.getElementById('endText').textContent = won
      ? `Captain Brine sinks beneath the foam in round ${S.round}. The Ember Compass is yours again, with ${S.you.hp} life to spare!`
      : `The tide closes over the harbour in round ${S.round}. Captain Brine keeps the Compass… this time.`;
    document.getElementById('endScreen').classList.remove('hidden');
    return true;
  }
  return false;
}
function playCard(index) {
  if (!started || S.busy || S.over) return;
  const card = S.you.hand[index];
  if (!card || card.cost > S.you.energy) { log('Not enough ⚡ energy for that card.'); return; }
  S.you.energy -= card.cost;
  S.you.hand.splice(index, 1);
  applyCard(card, S.you, S.foe, 'You');
  render();
  checkEnd();
}
function endTurn() {
  if (!started || S.busy || S.over) return;
  S.busy = true; render();
  S.foe.energy = 3; if (S.round > 1) draw(S.foe); // no extra first-round card
  const step = () => {
    if (checkEnd()) { S.busy = false; render(); return; }
    const playable = S.foe.hand.filter(c => c.cost <= S.foe.energy)
      .sort((a, b) => (b.amt - a.amt));
    // Captain AI, readable priorities: finish you if he can, mend when hurt,
    // guard when bare, refill a thin hand, else hit as hard as energy allows.
    let pick = playable.find(c => c.kind === 'attack' && c.amt > S.you.hp + S.you.shield);
    if (!pick && S.foe.hp <= 10) pick = playable.find(c => c.kind === 'heal');
    if (!pick && S.foe.shield === 0 && S.foe.hp <= 16) pick = playable.find(c => c.kind === 'shield');
    if (!pick && S.foe.hand.length <= 3) pick = playable.find(c => c.kind === 'draw');
    if (!pick) pick = playable.find(c => c.kind === 'attack') || playable[0];
    if (!pick) { finishRound(); return; }
    S.foe.energy -= pick.cost;
    S.foe.hand.splice(S.foe.hand.indexOf(pick), 1);
    applyCard(pick, S.foe, S.you, 'Captain Brine');
    render();
    setTimeout(step, 650);
  };
  setTimeout(step, 500);
}
function finishRound() {
  if (checkEnd()) { S.busy = false; render(); return; }
  S.round++; S.you.energy = 3; draw(S.you); S.busy = false;
  log(`Round ${S.round}: energy refilled, you drew a card. Your move.`);
  render();
}
function cardEl(card, index, playable) {
  const d = document.createElement('div');
  d.className = 'card ' + card.kind + (playable && card.cost > S.you.energy ? ' unaffordable' : '');
  d.style.animationDelay = (index * 60) + 'ms';
  d.innerHTML = `<div class="cost">${card.cost}</div><div class="suit">${card.suit}</div>` +
    `<div class="cname">${card.name}</div><div class="ctext">${card.text}</div>` +
    `<div class="kind">${card.kind}${playable ? ' · key ' + (index + 1) : ''}</div>`;
  if (playable) d.addEventListener('click', () => playCard(index));
  return d;
}
function render() {
  document.getElementById('turnLabel').textContent = `Round ${S.round}${S.busy ? ' — Captain Brine is playing…' : ''}`;
  document.getElementById('foeHp').textContent = S.foe.hp;
  document.getElementById('foeShield').textContent = S.foe.shield;
  document.getElementById('foeHandCount').textContent = S.foe.hand.length;
  document.getElementById('foeHpBar').style.width = (S.foe.hp / MAX_HP * 100) + '%';
  document.getElementById('youHp').textContent = S.you.hp;
  document.getElementById('youShield').textContent = S.you.shield;
  document.getElementById('youEnergy').textContent = S.you.energy;
  document.getElementById('deckCount').textContent = S.you.deck.length;
  document.getElementById('youHpBar').style.width = (S.you.hp / MAX_HP * 100) + '%';
  const fh = document.getElementById('foeHand'); fh.innerHTML = '';
  S.foe.hand.forEach(() => {
    const b = document.createElement('div'); b.className = 'card back';
    b.innerHTML = '<div class="suit">🦑</div>'; fh.appendChild(b);
  });
  const yh = document.getElementById('youHand'); yh.innerHTML = '';
  S.you.hand.forEach((c, i) => yh.appendChild(cardEl(c, i, true)));
  document.getElementById('endTurn').disabled = S.busy || S.over;
}
document.getElementById('endTurn').addEventListener('click', endTurn);
document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('titleScreen').classList.add('hidden'); started = true; newGame();
});
document.getElementById('againBtn').addEventListener('click', () => {
  document.getElementById('endScreen').classList.add('hidden'); started = true; newGame();
});
document.addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '9') playCard(Number(e.key) - 1);
  else if (e.key === ' ') { e.preventDefault(); endTurn(); }
  else if (e.key === 'r' || e.key === 'R') {
    document.getElementById('titleScreen').classList.add('hidden');
    document.getElementById('endScreen').classList.add('hidden'); started = true; newGame();
  }
});
// Render a dealt table behind the title screen so screenshots show the game.
newGame();
// Screenshot states (?shot=play|win|lose): a fixed mid-duel table, or an end
// screen over it, so real renders can be captured without playing a full game.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play' || shot === 'win' || shot === 'lose') {
  started = true;
  document.getElementById('titleScreen').classList.add('hidden');
  const pick = names => names.map(n => ({ ...POOL.find(c => c.name === n) }));
  S.round = 4;
  S.you.hp = 17; S.you.shield = 5; S.you.energy = 2;
  S.you.hand = pick(['Ember Jab', 'Foam Wall', 'Magma Slam', 'Compass Insight', 'Lantern Mend']);
  S.foe.hp = 13; S.foe.shield = 3;
  S.foe.hand = pick(['Tide Lash', 'Shell Guard', 'Cinder Volley', 'Spark Sprite']);
  log('Round 4: Captain Brine splashed you for 3. Your move, Keeper.');
  render();
  if (shot === 'win') { S.foe.hp = 0; render(); checkEnd(); }
  if (shot === 'lose') { S.you.hp = 0; render(); checkEnd(); }
}
