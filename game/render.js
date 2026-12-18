'use strict';
// ---- Rendering: the whole table redraws from state S after every move ----
// The battlefield centre carries the three live banners (Tide Meter,
// Combo Chain, Intent) so the signature systems are readable at a glance,
// and card faces show the amount the card will actually deal right now,
// with the tide/combo/relic bonuses that make up the difference.
function el(id) { return document.getElementById(id); }
function log(msg) { el('log').textContent = msg; }

// Amount a card will produce if played right now, and its bonus parts.
function effective(card, player) {
  const tide = tideBonus(card.kind, player, card);
  const combo = comboBonus(player, card);
  const relic = relicBonus(card.kind, player);
  return { total: card.amt + tide + combo + relic, tide, combo, relic };
}
function bonusNote(card, player) {
  const e = effective(card, player);
  const parts = [];
  if (e.tide) parts.push('🌊+' + e.tide);
  if (e.combo) parts.push('🔗+' + e.combo);
  if (e.relic) parts.push('⚱️+' + e.relic);
  return parts.length ? card.amt + ' ' + parts.join(' ') + ' = ' + e.total : '';
}
function cardEl(card, index) {
  const d = document.createElement('button');
  d.type = 'button';
  // Dim only what energy cannot pay for; a draft or Brine's turn blocks
  // play in playCard, but the hand should stay readable on the table.
  const afford = card.cost <= S.you.energy;
  d.className = 'card ' + card.kind + (afford ? '' : ' unaffordable');
  d.style.animationDelay = (index * 60) + 'ms';
  const e = effective(card, S.you);
  d.innerHTML =
    '<div class="cost">' + card.cost + '</div>' +
    '<div class="suit">' + card.suit + '</div>' +
    '<div class="cname">' + card.name + '</div>' +
    '<div class="bigamt">' + KIND_ICON[card.kind] + ' ' + e.total + '</div>' +
    '<div class="bonus">' + bonusNote(card, S.you) + '</div>' +
    '<div class="ctext">' + card.text + '</div>' +
    '<div class="kind">' + card.kind + ' · key ' + (index + 1) + '</div>';
  d.setAttribute('aria-label', 'Play ' + card.name + ', ' + card.kind + ', cost ' + card.cost + ' energy, amount ' + e.total + '. ' + card.text);
  if (!afford) d.setAttribute('aria-disabled', 'true');
  d.addEventListener('click', () => playCard(index));
  return d;
}
function relicTray(player) {
  if (!player.relics.length) return '⚱️ Relics: none yet';
  return '⚱️ ' + player.relics
    .map(id => { const r = relicById(id); return r.icon + ' ' + r.name; })
    .join(' · ');
}
function renderDraft() {
  const panel = el('draftPanel');
  if (!S.draft) { panel.classList.add('hidden'); return; }
  panel.classList.remove('hidden');
  const box = el('draftChoices');
  box.innerHTML = '';
  S.draft.offers.forEach((relic, i) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'relic-card';
    d.setAttribute('aria-label', 'Choose relic ' + relic.name + '. ' + relic.text);
    d.innerHTML =
      '<div class="relic-icon">' + relic.icon + '</div>' +
      '<div class="relic-name">' + relic.name + '</div>' +
      '<div class="relic-text">' + relic.text + '</div>' +
      '<div class="kind">choose · key ' + (i + 1) + '</div>';
    d.addEventListener('click', () => pickRelic(i));
    box.appendChild(d);
  });
}
function render() {
  el('turnLabel').textContent =
    'Round ' + S.round + (S.busy ? ' — Captain Brine is playing…' : '') +
    (S.round >= 18 ? ' · 🌩️ SQUALL: both captains lose life each round' : '');
  el('foeHp').textContent = S.foe.hp;
  el('foeShield').textContent = S.foe.shield;
  el('foeHandCount').textContent = S.foe.hand.length;
  el('foeHpBar').style.width = (S.foe.hp / S.foe.maxHp * 100) + '%';
  el('foeRelics').textContent = relicTray(S.foe);
  el('youHp').textContent = S.you.hp;
  el('youShield').textContent = S.you.shield;
  el('youEnergy').textContent = S.you.energy;
  el('deckCount').textContent = S.you.deck.length;
  el('youHpBar').style.width = (S.you.hp / S.you.maxHp * 100) + '%';
  el('youRelics').textContent = relicTray(S.you);
  el('tideBanner').textContent = tideLabel() + '  ' + tidePips();
  el('tideBanner').className =
    'banner tide' + (tideAt(S.round) > 0 ? ' flood' :
                     tideAt(S.round) < 0 ? ' ebb' : '');
  el('comboBanner').textContent = comboLabel();
  el('comboBanner').className =
    'banner combo' + (S.you.combo > 0 ? ' hot' : '');
  el('intentBanner').textContent = intentLabel();
  const fh = el('foeHand');
  fh.innerHTML = '';
  S.foe.hand.forEach(() => {
    const b = document.createElement('div');
    b.className = 'card back';
    b.innerHTML = '<div class="suit">🦑</div>';
    fh.appendChild(b);
  });
  const yh = el('youHand');
  yh.innerHTML = '';
  S.you.hand.forEach((c, i) => yh.appendChild(cardEl(c, i)));
  el('endTurn').disabled = S.busy || S.over || !!S.draft;
  renderDraft();
}
