/* VERSION: Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) */
var SFG = (function () {
  var TIERS = [
    { name: 'Muffin', min: -10, max: -6, mood: 'Soft and sleepy' },
    { name: 'Biscuit', min: -5, max: -1, mood: 'Mellow' },
    { name: 'Professor Pawsworth', min: 1, max: 4, mood: 'Mildly judgemental' },
    { name: 'Archie', min: 5, max: 8, mood: 'Restless' },
    { name: 'Sir Fluffington', min: 9, max: 10, mood: 'Imperious' }
  ];
  function tierOf(v) {
    for (var i = 0; i < TIERS.length; i++) {
      if (v >= TIERS[i].min && v <= TIERS[i].max) return TIERS[i];
    }
    return TIERS[0];
  }

  var MOODS = [
    { id: 'tired', type: 'Event', name: 'Tired &amp; Grumpy', text: 'He swaps the card you played for a random card from your hand.' },
    { id: 'attention', type: 'Event', name: 'Attention Seeker', text: 'If you beat him this round, there is no forfeit card.' },
    { id: 'pounce', type: 'Event', name: 'Ready to Pounce', text: 'If the Annoyance Level ends this round on 23 or more, you pick up one extra card.' },
    { id: 'crimble', type: 'Event', name: 'Dr Crimble&rsquo;s Curse', text: 'The Annoyance Level jumps to 28.' },
    { id: 'laserEvt', type: 'Event', name: 'Laser Pointer Distraction', text: 'The lowest card wins this round.' },
    { id: 'hairball', type: 'Event', name: 'Hairball Fit', text: 'All minus cards become plus.' },
    { id: 'pawparazzi', type: 'Event', name: 'Pawparazzi Fame', text: 'Annoyance Level minus 10.' },
    { id: 'seagull', type: 'Event', name: 'Seagull Distraction', text: 'Annoyance Level plus 5.' },
    { id: 'sunbeam', type: 'Event', name: 'Sunbeam Nap', text: 'He has fallen asleep. Your card is discarded and nothing else happens.' },
    { id: 'zoomies', type: 'Event', name: 'Midnight Zoomies', text: 'Your card and his card swap places.' },
    { id: 'toohappy', type: 'Demand', name: 'You&rsquo;re All Too Happy', text: 'If the Annoyance Level ends this round on 10 or less, you pick up one card.' },
    { id: 'because', type: 'Demand', name: 'Because I Said So', text: 'If he wins this round, you pick up one card.' },
    { id: 'noteating', type: 'Demand', name: 'I Am Not Eating That', text: 'Your card counts plus 6 on the Annoyance Level.' },
    { id: 'favourite', type: 'Demand', name: 'You Are My Favourite', text: 'The result is reversed and the Annoyance Level is set to 10.' },
    { id: 'dougieD', type: 'Demand', name: 'Dougie!', text: 'Annoyance Level plus 10.' },
    { id: 'banquet', type: 'Demand', name: 'Royal Banquet', text: 'Your card counts minus 6 on the Annoyance Level.' },
    { id: 'playtime', type: 'Demand', name: 'Play Time Is Over', text: 'The lowest card is doubled. A minus card turns plus first, then doubles.' },
    { id: 'changed', type: 'Demand', name: 'I Changed My Mind', text: 'Muffin cards become plus. Professor Pawsworth cards become minus.' }
  ];

  var ACTIONS = [
    { id: 'canthave', name: 'You Can&rsquo;t Have That', text: 'Cancel this round&rsquo;s Event card or Demand card.', opt: 'which' },
    { id: 'whatsmine', name: 'What&rsquo;s Mine Is Mine', text: 'Take another Action card. You can still play one more this round.', immediate: true },
    { id: 'bathtime', name: 'Bathtime!', text: 'The highest card played is doubled.' },
    { id: 'tuna', name: 'The Gift of Tuna', text: 'Annoyance Level minus 12.' },
    { id: 'tv', name: 'Nature Programme', text: 'Swap your played card for another card in your hand.', opt: 'hand' },
    { id: 'catnip', name: 'Catnip', text: 'Double or halve either played card. Halves round towards zero.', opt: 'catnip' },
    { id: 'dougieA', name: 'I Let Dougie Out', text: 'Minus cards become plus, then the highest card is doubled.' },
    { id: 'shiny', name: 'Shiny New Toy', text: 'Turn either played card to its opposite value.', opt: 'target' },
    { id: 'vet', name: 'Someone Said &lsquo;Vet&rsquo;', text: 'Use the second Demand card from the top instead.', immediate: true },
    { id: 'backscratch', name: 'Back Scratch', text: 'Annoyance Level minus 5.' },
    { id: 'headrub', name: 'Head Rub', text: 'Your card counts 3 lower.' },
    { id: 'laser', name: 'Laser Pointer', text: 'The lowest card wins this round.' }
  ];

  var MAX = 32, START_METER = 5, HAND = 6, START_ACTIONS = 4;
  var S = null, uid = 0;

  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function personaDeck() {
    var d = [];
    for (var c = 0; c < 2; c++) for (var v = -10; v <= 10; v++) if (v !== 0) d.push({ id: 'p' + (uid++), v: v });
    return shuffle(d);
  }
  function band(m) { return m <= 10 ? 1 : (m <= 22 ? 2 : 3); }
  function bandName(m) { return ['', 'Content', 'Twitchy', 'Ready to Pounce'][band(m)]; }

  function drawPersona() {
    if (!S.pDeck.length) { S.pDeck = shuffle(S.pDisc); S.pDisc = []; }
    if (!S.pDeck.length) S.pDeck = personaDeck();
    return S.pDeck.pop();
  }
  function drawType(type, key) {
    if (!S[key].length) S[key] = shuffle(MOODS.filter(function (m) { return m.type === type; }));
    return S[key].pop();
  }
  function drawEvent() { return drawType('Event', 'evDeck'); }
  function drawDemand() { return drawType('Demand', 'dmDeck'); }
  function randVal() {
    var v = Math.floor(Math.random() * 20) - 10;
    return v >= 0 ? v + 1 : v;
  }
  function hisCard() {
    var a = randVal(), b = randVal(), bd = band(S.meter);
    if (bd === 1) return Math.min(a, b);
    if (bd === 3) return Math.max(a, b);
    return a;
  }

  function newGame(opts) {
    opts = opts || {};
    S = {
      meter: START_METER, round: 0, pDeck: personaDeck(), pDisc: [], hand: [],
      evDeck: [], dmDeck: [], actDeck: shuffle(ACTIONS.slice()), actHand: [],
      phase: 'choose', last: null, result: null
    };
    for (var i = 0; i < HAND; i++) S.hand.push(drawPersona());
    if (opts.fed) {
      S.actDeck = S.actDeck.filter(function (x) { return x.id !== 'tuna'; });
      S.actHand.push(find(ACTIONS, 'tuna'));
    }
    for (var k = 0; k < START_ACTIONS; k++) S.actHand.push(S.actDeck.pop());
    S.hand.sort(function (x, y) { return x.v - y.v; });
    startRound();
    return S;
  }

  function startRound() {
    S.round++;
    S.phase = 'choose';
    S.selected = null; S.chosen = null; S.event = null; S.demand = null; S.swap = null;
    S.action = null; S.opt = {}; S.locked = false; S.notes = [];
    S.his = hisCard();
    S.hint = tierOf(S.his);
  }

  function select(id) { if (S.phase === 'choose') S.selected = id; }

  function pickSwap() {
    S.swap = null;
    if (S.event && S.event.id === 'tired') {
      var others = S.hand.filter(function (c) { return c.id !== S.chosen.id; });
      if (others.length) S.swap = others[Math.floor(Math.random() * others.length)];
    }
  }

  function play() {
    if (S.phase !== 'choose' || !S.selected) return;
    S.chosen = find(S.hand, S.selected);
    S.event = drawEvent();
    S.demand = drawDemand();
    pickSwap();
    S.phase = 'respond';
  }

  function useAction(id) {
    if (S.phase !== 'respond' || S.locked) return;
    var a = find(S.actHand, id);
    if (!a) return;
    if (a.id === 'whatsmine') {
      S.actHand = S.actHand.filter(function (x) { return x.id !== id; });
      if (S.actDeck.length) S.actHand.push(S.actDeck.pop());
      S.notes.push('You helped yourself to another Action card.');
      return;
    }
    if (a.id === 'vet') {
      S.actHand = S.actHand.filter(function (x) { return x.id !== id; });
      S.demand = drawDemand();
      S.locked = true;
      S.notes.push('Someone said &lsquo;vet&rsquo;. His Demand card is replaced by the next one.');
      return;
    }
    S.action = id;
    S.opt = {};
  }
  function setOpt(k, v) { S.opt[k] = v; }
  function clearAction() { S.action = null; S.opt = {}; }
  function actionReady() {
    if (!S.action) return true;
    var a = find(ACTIONS, S.action);
    if (a.opt === 'hand') return !!S.opt.card;
    if (a.opt === 'target') return !!S.opt.target;
    if (a.opt === 'which') return !!S.opt.which;
    if (a.opt === 'catnip') return !!S.opt.target && !!S.opt.op;
    return true;
  }

  function compute() {
    var a = actionReady() ? S.action : null, o = S.opt;
    var ev = S.event ? S.event.id : null, dm = S.demand ? S.demand.id : null;
    if (a === 'canthave' && o.which === 'event') ev = null;
    if (a === 'canthave' && o.which === 'demand') dm = null;
    var is = function (id) { return ev === id || dm === id; };
    var card = S.chosen;
    if (is('tired') && S.swap) card = S.swap;
    if (a === 'tv' && o.card) card = find(S.hand, o.card) || card;
    var y = card.v, h = S.his, yb = card.v, hb = S.his, t;
    if (is('zoomies')) { t = y; y = h; h = t; t = yb; yb = hb; hb = t; }
    if (is('hairball')) { y = Math.abs(y); h = Math.abs(h); }
    if (is('changed')) {
      var tn = function (base, cur) {
        var n = tierOf(base).name;
        if (n === 'Muffin') return Math.abs(cur);
        if (n === 'Professor Pawsworth') return -Math.abs(cur);
        return cur;
      };
      y = tn(yb, y); h = tn(hb, h);
    }
    if (is('playtime')) {
      var ly = y <= h, lh = h <= y;
      if (ly) y = Math.abs(y) * 2;
      if (lh) h = Math.abs(h) * 2;
    }
    if (a === 'bathtime' || a === 'dougieA') {
      if (a === 'dougieA') { y = Math.abs(y); h = Math.abs(h); }
      var hy = y >= h, hh = h >= y;
      if (hy) y = y * 2;
      if (hh) h = h * 2;
    }
    if (a === 'catnip') {
      var f = function (v) { return o.op === 'double' ? v * 2 : (v < 0 ? Math.ceil(v / 2) : Math.floor(v / 2)); };
      if (o.target === 'you') y = f(y); else h = f(h);
    }
    if (a === 'shiny') { if (o.target === 'you') y = -y; else h = -h; }
    if (a === 'headrub') y = y - 3;

    var low = (is('laserEvt') || a === 'laser');
    var youWin = low ? y < h : y > h;
    if (is('favourite')) youWin = !youWin;

    var eff = y;
    if (is('noteating')) eff += 6;
    if (is('banquet')) eff -= 6;
    var asleep = (is('sunbeam'));
    if (asleep) eff = 0;
    var mt = S.meter + eff;
    if (is('pawparazzi')) mt -= 10;
    if (is('seagull')) mt += 5;
    if (is('dougieD')) mt += 10;
    if (is('crimble')) mt = 28;
    if (is('favourite')) mt = 10;
    if (a === 'tuna') mt -= 12;
    if (a === 'backscratch') mt -= 5;
    if (mt < 0) mt = 0;

    var p = 0;
    if (!asleep) {
      if (youWin && !is('attention')) p++;
      if (!youWin && is('because')) p++;
      if (is('pounce') && mt >= 23) p++;
      if (is('toohappy') && mt <= 10) p++;
    }
    return { card: card, y: y, h: h, low: low, youWin: youWin, asleep: asleep, eff: eff, from: S.meter, to: mt, pickups: p, ev: ev, dm: dm, action: a };
  }

  function commit() {
    if (S.phase !== 'respond' || !actionReady()) return null;
    var r = compute();
    S.hand = S.hand.filter(function (c) { return c.id !== r.card.id; });
    S.pDisc.push(r.card);
    for (var i = 0; i < r.pickups; i++) S.hand.push(drawPersona());
    S.hand.sort(function (x, y) { return x.v - y.v; });
    if (S.action) S.actHand = S.actHand.filter(function (x) { return x.id !== S.action; });
    S.meter = r.to;
    S.result = r;
    if (S.meter >= MAX) { S.meter = MAX; S.phase = 'over'; S.won = false; }
    else if (!S.hand.length) { S.phase = 'over'; S.won = true; }
    else S.phase = 'result';
    return r;
  }

  return {
    TIERS: TIERS, MOODS: MOODS, ACTIONS: ACTIONS, MAX: MAX,
    tierOf: tierOf, band: band, bandName: bandName, find: find,
    newGame: newGame, startRound: startRound, select: select, play: play,
    useAction: useAction, setOpt: setOpt, clearAction: clearAction, actionReady: actionReady,
    compute: compute, commit: commit, state: function () { return S; }
  };
})();
if (typeof module !== 'undefined') module.exports = SFG;
