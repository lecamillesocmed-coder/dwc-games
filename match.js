/* VERSION: Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) */
var SFVMatch = (function () {
  var TYPES = ['catnip', 'fish', 'mouse', 'tuna', 'yarn', 'crown'];
  var NAMES = { catnip: 'Catnip', fish: 'Fish', mouse: 'Catnip Mouse', tuna: 'Tuna Treats', yarn: 'Yarn', crown: 'Crown' };
  var N = 7, MOVES = 20;
  var root = null, opts = {}, B, sel = null, moves, goals, got, busy = false, done = false, won = false, reward = null, bound = false, popping = {}, msg = '';

  function rnd() { return TYPES[Math.floor(Math.random() * TYPES.length)]; }
  function fillBoard() {
    var tries = 0;
    do {
      B = [];
      for (var r = 0; r < N; r++) {
        B.push([]);
        for (var c = 0; c < N; c++) {
          var t;
          do { t = rnd(); } while ((c >= 2 && B[r][c - 1] === t && B[r][c - 2] === t) || (r >= 2 && B[r - 1][c] === t && B[r - 2][c] === t));
          B[r].push(t);
        }
      }
      tries++;
    } while (!hasMove() && tries < 50);
  }
  function findMatches() {
    var m = {}, list = [], r, c, k;
    for (r = 0; r < N; r++) {
      c = 0;
      while (c < N) {
        k = c; while (k + 1 < N && B[r][k + 1] && B[r][k + 1] === B[r][c]) k++;
        if (B[r][c] && k - c >= 2) for (var x = c; x <= k; x++) m[r + ',' + x] = true;
        c = k + 1;
      }
    }
    for (c = 0; c < N; c++) {
      r = 0;
      while (r < N) {
        k = r; while (k + 1 < N && B[k + 1][c] && B[k + 1][c] === B[r][c]) k++;
        if (B[r][c] && k - r >= 2) for (var y = r; y <= k; y++) m[y + ',' + c] = true;
        r = k + 1;
      }
    }
    for (var key in m) list.push(key.split(',').map(Number));
    return list;
  }
  function swap(a, b) { var t = B[a[0]][a[1]]; B[a[0]][a[1]] = B[b[0]][b[1]]; B[b[0]][b[1]] = t; }
  function hasMove() {
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var nb = [[r, c + 1], [r + 1, c]];
      for (var i = 0; i < 2; i++) {
        var q = nb[i]; if (q[0] >= N || q[1] >= N) continue;
        swap([r, c], q); var ok = findMatches().length > 0; swap([r, c], q);
        if (ok) return true;
      }
    }
    return false;
  }
  function gravity() {
    for (var c = 0; c < N; c++) {
      var col = [];
      for (var r = N - 1; r >= 0; r--) if (B[r][c]) col.push(B[r][c]);
      for (var r2 = N - 1, i = 0; r2 >= 0; r2--, i++) B[r2][c] = i < col.length ? col[i] : rnd();
    }
  }
  function goalsMet() { for (var k in goals) if ((got[k] || 0) < goals[k]) return false; return true; }
  function step() {
    var ms = findMatches();
    if (!ms.length) {
      busy = false;
      if (goalsMet()) finish(true);
      else if (moves <= 0) finish(false);
      else if (!hasMove()) { fillBoard(); msg = 'No moves left on the board, so he knocked everything over. Fresh board.'; }
      render();
      return;
    }
    popping = {};
    ms.forEach(function (p) {
      var t = B[p[0]][p[1]];
      if (goals[t] !== undefined) got[t] = (got[t] || 0) + 1;
      popping[p[0] + ',' + p[1]] = true;
    });
    render();
    setTimeout(function () {
      ms.forEach(function (p) { B[p[0]][p[1]] = null; });
      popping = {};
      gravity();
      render();
      setTimeout(step, 170);
    }, 230);
  }
  function finish(w) {
    if (done) return;
    done = true; won = w;
    reward = opts.onEnd ? opts.onEnd(w, moves, goals) : null;
  }
  function newGame() {
    var pool = TYPES.slice().sort(function () { return Math.random() - 0.5; });
    var n = Math.random() < 0.5 ? 2 : 3;
    goals = {}; got = {};
    for (var i = 0; i < n; i++) goals[pool[i]] = n === 2 ? 14 : 10;
    moves = MOVES; sel = null; busy = false; done = false; won = false; reward = null; msg = ''; popping = {};
    fillBoard();
  }
  function click(r, c) {
    if (busy || done) return;
    msg = '';
    if (!sel) { sel = [r, c]; render(); return; }
    if (sel[0] === r && sel[1] === c) { sel = null; render(); return; }
    var adj = Math.abs(sel[0] - r) + Math.abs(sel[1] - c) === 1;
    if (!adj) { sel = [r, c]; render(); return; }
    var a = sel; sel = null;
    swap(a, [r, c]);
    if (findMatches().length) { moves--; busy = true; step(); }
    else { swap(a, [r, c]); msg = 'That swap makes no match of three. Try another.'; render(); }
  }

  function render() {
    if (!root) return;
    var I = opts.icon;
    var h = '<div class="sfm-top"><div class="sfm-goals">';
    for (var k in goals) {
      var g = Math.min(got[k] || 0, goals[k]);
      h += '<div class="sfm-goal' + (g >= goals[k] ? ' sfm-met' : '') + '">' + I(k, 30) + '<span>' + g + ' / ' + goals[k] + '</span></div>';
    }
    h += '</div><div class="sfm-moves"><span class="sfm-mnum">' + moves + '</span><span class="sfm-ml">moves left</span></div></div>';
    h += '<p class="sfm-help">Tap a piece, then tap the piece next to it to swap them. Line up three or more of the same to clear them.</p>';
    h += '<div class="sfm-board">';
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var t = B[r][c], cls = 'sfm-cell';
      if (sel && sel[0] === r && sel[1] === c) cls += ' sfm-sel';
      if (popping[r + ',' + c]) cls += ' sfm-pop';
      h += '<button type="button" class="' + cls + '" data-m="cell" data-r="' + r + '" data-c="' + c + '" aria-label="' + (t ? NAMES[t] : 'empty') + '">' + (t ? I(t, 34) : '') + '</button>';
    }
    h += '</div>';
    if (msg) h += '<p class="sfg-note">' + msg + '</p>';
    if (done) {
      h += '<div class="sfg-end"><span class="sfg-eyebrow">' + (won ? 'Matched' : 'Out of moves') + '</span>' +
        '<h2 class="sfg-end-title">' + (won ? 'He Is Mildly Impressed' : 'He Has Wandered Off') + '</h2>' +
        '<p class="sfg-end-text">' + (reward && reward.text ? reward.text : (won ? 'Well matched.' : 'So close. He blames you, naturally.')) + '</p>' +
        '<div class="sfg-row"><button type="button" class="sfg-btn" data-m="close">Back to the village</button><button type="button" class="sfg-btn sfg-ghost" data-m="again">Play again</button></div></div>';
    }
    root.innerHTML = h;
  }
  function bind() {
    root.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-m]');
      if (!el) return;
      var m = el.getAttribute('data-m');
      if (m === 'cell') click(parseInt(el.getAttribute('data-r'), 10), parseInt(el.getAttribute('data-c'), 10));
      else if (m === 'again') { newGame(); render(); }
      else if (m === 'close') { if (opts.onClose) opts.onClose(); }
    });
  }
  function mount(el, o) {
    root = el; opts = o;
    if (!bound) { bind(); bound = true; }
    newGame(); render();
  }
  /* for testing */
  function sim(greedy) {
    newGame();
    var guard = 0;
    while (!done && guard++ < 400) {
      var best = null, bestScore = -1;
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
        [[r, c + 1], [r + 1, c]].forEach(function (q) {
          if (q[0] >= N || q[1] >= N) return;
          swap([r, c], q);
          var ms = findMatches();
          if (ms.length) {
            var s = greedy ? ms.reduce(function (a, p) { return a + (goals[B[p[0]][p[1]]] !== undefined && (got[B[p[0]][p[1]]] || 0) < goals[B[p[0]][p[1]]] ? 3 : 1); }, 0) : Math.random();
            if (s > bestScore) { bestScore = s; best = [[r, c], q]; }
          }
          swap([r, c], q);
        });
      }
      if (!best) { fillBoard(); continue; }
      swap(best[0], best[1]); moves--;
      var ms2;
      while ((ms2 = findMatches()).length) {
        ms2.forEach(function (p) { var t = B[p[0]][p[1]]; if (goals[t] !== undefined) got[t] = (got[t] || 0) + 1; B[p[0]][p[1]] = null; });
        gravity();
      }
      if (goalsMet()) { done = true; won = true; }
      else if (moves <= 0) { done = true; won = false; }
    }
    return won;
  }
  return { mount: mount, sim: sim, TYPES: TYPES, NAMES: NAMES };
})();
if (typeof module !== 'undefined') module.exports = SFVMatch;
