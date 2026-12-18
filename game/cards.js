'use strict';
// ---- Original card pool: name, suit icon, cost, kind, amount, text ----
// Two synergy cards read the signature systems directly: Riptide Surge
// doubles the Tide Meter bonus, Chain Spark doubles the Combo Chain bonus.
const POOL = [
  { name:'Ember Jab',       suit:'🔥', cost:1, kind:'attack', amt:4,  text:'Deal 4 damage.' },
  { name:'Cinder Volley',   suit:'☄️', cost:2, kind:'attack', amt:7,  text:'Deal 7 damage.' },
  { name:'Magma Slam',      suit:'🌋', cost:3, kind:'attack', amt:11, text:'Deal 11 damage.' },
  { name:'Tide Lash',       suit:'🌊', cost:1, kind:'attack', amt:3,  text:'Deal 3 damage. Splashy but sure.' },
  { name:'Riptide Surge',   suit:'🌀', cost:2, kind:'attack', amt:5,  tide2:true,
    text:'Deal 5 damage. Tide bonus counts twice.' },
  { name:'Chain Spark',     suit:'⛓️', cost:1, kind:'attack', amt:3,  combo2:true,
    text:'Deal 3 damage. Combo bonus counts twice.' },
  { name:'Shell Guard',     suit:'🐚', cost:1, kind:'shield', amt:5,  text:'Gain 5 shield.' },
  { name:'Foam Wall',       suit:'🫧', cost:2, kind:'shield', amt:7,  text:'Gain 7 shield.' },
  { name:'Lantern Mend',    suit:'🏮', cost:2, kind:'heal',   amt:5,  text:'Restore 5 life.' },
  { name:'Harbour Feast',   suit:'🍲', cost:3, kind:'heal',   amt:8,  text:'Restore 8 life.' },
  { name:'Compass Insight', suit:'🧭', cost:1, kind:'draw',   amt:2,  text:'Draw 2 cards.' },
  { name:'Spark Sprite',    suit:'✨', cost:0, kind:'attack', amt:2,  text:'Deal 2 damage. Free!' },
];
const KIND_ICON = { attack:'⚔️', shield:'🛡️', heal:'💚', draw:'🂠' };
const KIND_VERB = { attack:'damage', shield:'shield', heal:'life', draw:'cards' };
