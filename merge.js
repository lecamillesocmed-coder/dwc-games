/* VERSION: Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) */
/* Lorraine's Garden: a merge board. Two of the same item join into the next item in its chain. */
var SFVMerge = (function () {
  var CHAINS = {
    g: { name: 'Garden', gen: 'Seed Basket', items: [['seed', 'Seed Packet'], ['sprout', 'Seedling'], ['catnip', 'Catnip Sprig'], ['bunch', 'Catnip Bunch'], ['mouse', 'Catnip Mouse'], ['basket', 'Toy Basket']], larder: { 3: ['catnip', 2], 5: ['mouse', 1] } },
    p: { name: 'Pond', gen: 'Fishing Net', items: [['tiddler', 'Tiddler'], ['minnow', 'Minnow'], ['fish', 'Fish'], ['tuna', 'Tuna Tin'], ['supper', 'Royal Supper'], ['banquet', 'Royal Banquet']], larder: { 3: ['fish', 2], 4: ['tuna', 1], 5: ['supper', 1] } }
  };
  var COLS = 7, ROWS = 6, CELLS = COLS * ROWS, EMAX = 40, EREGEN = 90000, REFILL = 40;
  var SELL = [0, 1, 2, 5, 10, 20, 45];
  var root = null, o = {}, M = null, sel = null, msg = '', fresh = -1, bound = false, timer = null;

  function code(c, t) { return c + t; }
  function parse(s) { return s ? { c: s.charAt(0), t: parseInt(s.slice(1), 10) } : null; }
  function info(s) { var p = parse(s); var it = CHAINS[p.c].items[p.t - 1]; return { c: p.c, t: p.t, key: it[0], name: it[1] }; }

  function init(state) {
    if (!state.board || state.board.length !== CELLS) {
      state.board = []; for (var i = 0; i < CELLS; i++) state.board.push(null);
      state.board[17] = 'g1'; state.board[18] = 'g1'; state.board[24] = 'p1';
    }
    if (state.energy === undefined) { state.energy = EMAX; state.eAt = Date.now(); }
    state.orders = state.orders || [];
    while (state.orders.length < 2) state.orders.push(newOrder(state));
    return state;
  }
  function newOrder(state) {
    var c = Math.random() < 0.5 ? 'g' : 'p', t = 3 + Math.floor(Math.random() * 3);
    if (state.orders.length && state.orders[0].c === c && state.orders[0].t === t) c = c === 'g' ? 'p' : 'g';
    return { c: c, t: t, coins: SELL[t] * 3, xp: t * 3 };
  }
  function regen() {
    var now = Date.now();
    if (M.energy >= EMAX) { M.eAt = now; return; }
    var gained = Math.floor((now - M.eAt) / EREGEN);
    if (gained > 0) { M.energy = Math.min(EMAX, M.energy + gained); M.eAt += gained * EREGEN; if (M.energy >= EMAX) M.eAt = now; }
  }
  function empties() { var e = []; for (var i = 0; i < CELLS; i++) if (!M.board[i]) e.push(i); return e; }
  function spawn(c) {
    regen();
    if (M.energy <= 0) { msg = 'Out of energy. It comes back by itself, one every 90 seconds, or you can refill it with coins.'; return; }
    var e = empties();
    if (!e.length) { msg = 'The garden is full. Join some items or sell one to make room.'; return; }
    var i = e[Math.floor(Math.random() * e.length)];
    M.board[i] = code(c, 1); M.energy--; fresh = i; sel = null;
    if (M.energy === EMAX - 1) M.eAt = Date.now();
  }
  function tap(i) {
    msg = '';
    var v = M.board[i];
    if (sel === null) { if (v) sel = i; return; }
    if (sel === i) { sel = null; return; }
    var a = M.board[sel];
    if (!v) { M.board[i] = a; M.board[sel] = null; sel = i; return; }
    if (v === a) {
      var p = parse(v);
      if (p.t >= 6) { msg = 'That is already the best in its chain. Sell it or give it to him in an order.'; sel = i; return; }
      M.board[i] = code(p.c, p.t + 1); M.board[sel] = null; sel = i; fresh = i;
      if (o.onMerge) o.onMerge();
      return;
    }
    sel = i;
  }
  function sell() {
    if (sel === null || !M.board[sel]) return;
    var p = parse(M.board[sel]), c = SELL[p.t];
    M.board[sel] = null; sel = null;
    o.addCoins(c); msg = 'Sold for ' + c + ' coin' + (c === 1 ? '' : 's') + '.';
  }
  function larder() {
    if (sel === null || !M.board[sel]) return;
    var p = parse(M.board[sel]), l = CHAINS[p.c].larder[p.t];
    if (!l) return;
    M.board[sel] = null; sel = null;
    o.toLarder(l[0], l[1]); msg = 'Sent to the larder in the village.';
  }
  function deliver(k) {
    var od = M.orders[k], want = code(od.c, od.t);
    for (var i = 0; i < CELLS; i++) if (M.board[i] === want) {
      M.board[i] = null; if (sel === i) sel = null;
      var r = o.reward(od.coins, od.xp, info(want).name);
      M.orders[k] = newOrder(M);
      msg = r || '';
      return;
    }
  }
  function refill() {
    regen();
    if (M.energy >= EMAX) return;
    if (!o.spendCoins(REFILL)) { msg = 'You need ' + REFILL + ' coins to refill the energy.'; return; }
    M.energy = EMAX; M.eAt = Date.now(); msg = 'Energy refilled.';
  }

  function render() {
    if (!root) return;
    regen();
    var I = o.icon, h = '';
    var nextIn = M.energy >= EMAX ? 0 : Math.max(0, Math.ceil((EREGEN - (Date.now() - M.eAt)) / 1000));
    h += '<div class="sfz-top"><div class="sfz-energy"><span class="sfv-slabel">Energy</span><span class="sfz-enum">' + M.energy + ' / ' + EMAX + '</span>' +
      (M.energy < EMAX ? '<span class="sfz-enext">+1 in <b data-ez="1">' + nextIn + '</b> sec</span>' : '<span class="sfz-enext">Full</span>') + '</div>' +
      '<div class="sfz-gens">' +
      '<button type="button" class="sfz-gen" data-z="spawn" data-id="g"' + (M.energy <= 0 ? ' disabled' : '') + '>' + I('basket', 34) + '<span>Seed Basket</span><em>Grows the garden</em></button>' +
      '<button type="button" class="sfz-gen" data-z="spawn" data-id="p"' + (M.energy <= 0 ? ' disabled' : '') + '>' + I('fish', 34) + '<span>Fishing Net</span><em>Fills the pond</em></button></div></div>';
    h += '<p class="sfz-help">Tap the Seed Basket or the Fishing Net to grow something. Then tap two matching items, one after the other, to join them into something better.</p>';
    h += '<div class="sfz-orders">';
    M.orders.forEach(function (od, k) {
      var it = info(code(od.c, od.t)), have = M.board.indexOf(code(od.c, od.t)) !== -1;
      h += '<div class="sfz-order' + (have ? ' sfz-have' : '') + '"><span class="sfz-oi">' + I(it.key, 40) + '</span><div><span class="sfv-slabel">He wants</span><p class="sfz-oname">' + it.name + '</p><p class="sfv-small">' + od.coins + ' coins &middot; ' + od.xp + ' experience</p></div>' +
        '<button type="button" class="sfv-btn" data-z="deliver" data-id="' + k + '"' + (have ? '' : ' disabled') + '>Give it to him</button></div>';
    });
    h += '</div>';
    var selCode = sel !== null ? M.board[sel] : null;
    h += '<div class="sfz-board">';
    for (var i = 0; i < CELLS; i++) {
      var v = M.board[i], cls = 'sfz-cell';
      if (sel === i) cls += ' sfz-sel';
      else if (selCode && v === selCode) cls += ' sfz-match';
      if (fresh === i) cls += ' sfz-new';
      h += '<button type="button" class="' + cls + '" data-z="cell" data-id="' + i + '" aria-label="' + (v ? info(v).name : 'Empty') + '">' + (v ? I(info(v).key, 40) + '<span class="sfz-tier">' + parse(v).t + '</span>' : '') + '</button>';
    }
    h += '</div>';
    if (msg) h += '<p class="sfg-note">' + msg + '</p>';
    if (selCode) {
      var s = info(selCode), ch = CHAINS[s.c], nx = s.t < 6 ? ch.items[s.t] : null, l = ch.larder[s.t];
      h += '<div class="sfz-detail"><span class="sfz-di">' + I(s.key, 52) + '</span><div class="sfz-dt"><p class="sfz-oname">' + s.name + '</p><p class="sfv-small">' + ch.name + ' &middot; ' + s.t + ' of 6' + (nx ? ' &middot; two of these make a ' + nx[1] : ' &middot; the best in its chain') + '</p>' +
        '<div class="sfz-acts"><button type="button" class="sfv-btn sfv-btn-ghost" data-z="sell" data-id="x">Sell for ' + SELL[s.t] + ' coin' + (SELL[s.t] === 1 ? '' : 's') + '</button>' +
        (l ? '<button type="button" class="sfv-btn" data-z="larder" data-id="x">Send ' + l[1] + ' to the larder</button>' : '') + '</div></div></div>';
    } else if (M.energy < EMAX) {
      h += '<div class="sfz-refill"><p class="sfv-small">In a hurry? Refill the energy now.</p><button type="button" class="sfv-btn sfv-btn-ghost" data-z="refill" data-id="x">Refill for ' + REFILL + ' coins</button></div>';
    }
    h += '<div class="sfz-chains">';
    ['g', 'p'].forEach(function (c) {
      h += '<div class="sfz-chain"><span class="sfv-slabel">' + CHAINS[c].name + ' chain</span><div class="sfz-crow">' + CHAINS[c].items.map(function (it, k) { return '<span class="sfz-ci" title="' + it[1] + '">' + I(it[0], 26) + '</span>' + (k < 5 ? '<span class="sfz-arrow">&rsaquo;</span>' : ''); }).join('') + '</div></div>';
    });
    h += '</div>';
    root.innerHTML = h;
    fresh = -1;
  }
  function bind() {
    root.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-z]');
      if (!el || el.disabled) return;
      var z = el.getAttribute('data-z'), id = el.getAttribute('data-id');
      if (z === 'cell') tap(parseInt(id, 10));
      else if (z === 'spawn') spawn(id);
      else if (z === 'sell') sell();
      else if (z === 'larder') larder();
      else if (z === 'deliver') deliver(parseInt(id, 10));
      else if (z === 'refill') refill();
      o.save();
      render();
    });
  }
  function tick() {
    if (!root || !root.offsetParent) return;
    var before = M.energy; regen();
    if (M.energy !== before) { render(); return; }
    var b = root.querySelector('[data-ez]');
    if (b) b.textContent = Math.max(0, Math.ceil((EREGEN - (Date.now() - M.eAt)) / 1000));
  }
  function mount(el, opts) {
    root = el; o = opts; M = init(opts.state); sel = null; msg = '';
    if (!bound) { bind(); bound = true; timer = setInterval(tick, 1000); }
    render();
  }
  return { mount: mount, init: init, CHAINS: CHAINS };
})();
