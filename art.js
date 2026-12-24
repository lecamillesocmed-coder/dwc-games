/* VERSION: Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) */
var SFVArt = (function () {
  var uid = 0;
  var THEME = {
    mist: ['#f5ecf2', '#ffffff'], sage: ['#e4efdf', '#ffffff'], frost: ['#e2eef7', '#ffffff'], caramel: ['#f7ece0', '#ffffff'],
    coral: ['#ffe8e0', '#ffffff'], dawn: ['#ffe3d3', '#fff8f2'], plum: ['#320f2c', '#6b2760'], lilac: ['#efe8fb', '#ffffff'],
    sunshine: ['#fff1c2', '#ffffff'], champagne: ['#f8f1de', '#ffffff']
  };
  var DOTS = {
    mist: ['#c9a3bf', '#eadbe5', '#6b2760'], sage: ['#a9c7a0', '#cfe0c9', '#4f7a5c'], frost: ['#9cc5e0', '#c8dcea', '#3f7aa6'],
    caramel: ['#d9a45f', '#e8c9a4', '#8a5a3b'], coral: ['#f2a541', '#f08aa0', '#e5654e'], dawn: ['#f4b860', '#f7c9b0', '#e0703f'],
    plum: ['#ffffff', '#e8d3e2', '#c9a3bf'], lilac: ['#c9b8f0', '#f4a7c0', '#7b62c9'], sunshine: ['#f2b544', '#e5654e', '#3f8f8a'],
    champagne: ['#d4af55', '#ead7a4', '#8c6d2c']
  };
  var TILE_THEME = { cottage: 'mist', catnip: 'sage', grass: 'sage', fish: 'frost', workshop: 'caramel', deli: 'coral', kitchen: 'dawn', pub: 'plum', wall: 'lilac', green: 'sunshine', third: 'champagne' };

  function frame(theme, inner, dark) {
    var id = 'sfa' + (uid++), c = THEME[theme], d = DOTS[theme];
    var dots = '';
    var pts = [[14, 14, 2], [146, 18, 1.6], [30, 34, 1.2], [128, 40, 1.4], [74, 10, 1.2], [104, 12, 2], [10, 52, 1.4], [152, 58, 1.2]];
    pts.forEach(function (p, k) { dots += '<circle class="sfa-tw" style="animation-delay:' + (k * 0.4) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + d[k % 3] + '"/>'; });
    return '<svg viewBox="0 0 160 110" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'b" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="' + (dark ? '0.18' : '0.7') + '"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="160" height="110" fill="url(#' + id + 'g)"/>' +
      '<circle cx="124" cy="26" r="30" fill="url(#' + id + 'b)"/>' + dots +
      (dark ? '' : '<g class="sfa-drift"><path d="M18 30 Q18 22 27 23 Q30 15 39 18 Q47 15 49 23 Q56 24 55 30 Z" fill="#ffffff" opacity="0.85"/><path d="M18 30 Q30 26 38 29 Q46 26 55 30 Z" fill="' + c[0] + '" opacity="0.7"/></g>' +
        '<g class="sfa-fly"><path d="M100 22 q3 -3 6 0 q3 -3 6 0" stroke="' + INK + '" stroke-width="0.9" fill="none" stroke-linecap="round"/><path d="M114 30 q2 -2 4 0 q2 -2 4 0" stroke="' + INK + '" stroke-width="0.8" fill="none" stroke-linecap="round"/></g>' +
        '<path d="M0 78 Q22 64 46 72 Q70 60 96 70 Q124 60 160 70 V90 H0 Z" fill="' + c[0] + '" opacity="0.55"/>') +
      '<path d="M0 86 Q40 74 80 82 T160 78 V110 H0 Z" fill="' + (dark ? '#4a1d42' : '#cfe3c0') + '"/>' +
      '<path d="M0 94 Q50 86 100 92 T160 90 V110 H0 Z" fill="' + (dark ? '#3a1434' : '#b7d6a3') + '"/>' +
      inner + '</svg>';
  }
  var INK = '#4a3528';
  function ink(d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-opacity="0.85" stroke-width="' + (w || 1) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function shadow(cx, cy, rx) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="4" fill="#000000" opacity="0.10"/>'; }
  function house(x, y, w, h, wall, roof, door, opts) {
    opts = opts || {};
    var s = shadow(x + w / 2, y + h + 1, w / 2 + 6);
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + wall + '"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="4" fill="#000000" opacity="0.06"/>';
    s += '<path d="M' + (x - 6) + ' ' + (y + 2) + ' L' + (x + w / 2) + ' ' + (y - h * 0.62) + ' L' + (x + w + 6) + ' ' + (y + 2) + ' Z" fill="' + roof + '"/>';
    s += '<path d="M' + (x - 6) + ' ' + (y + 2) + ' L' + (x + w / 2) + ' ' + (y - h * 0.62) + '" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>';
    s += '<rect x="' + (x + w * 0.7) + '" y="' + y + '" width="' + (w * 0.3) + '" height="' + h + '" fill="#000000" opacity="0.07"/>';
    s += '<path d="M' + (x + w / 2) + ' ' + (y - h * 0.62) + ' L' + (x + w + 6) + ' ' + (y + 2) + ' L' + (x + w / 2) + ' ' + (y + 2) + ' Z" fill="#000000" opacity="0.12"/>';
    for (var rl = 1; rl < 4; rl++) { var ry = y + 2 - (h * 0.62) * rl / 4, rx = (w / 2 + 6) * (1 - rl / 4); s += '<path d="M' + (x + w / 2 - rx) + ' ' + ry + ' H' + (x + w / 2 + rx) + '" stroke="#ffffff" stroke-opacity="0.22" stroke-width="0.8"/>'; }
    var dw = Math.max(9, w * 0.2);
    s += '<rect x="' + (x + w / 2 - dw / 2) + '" y="' + (y + h - h * 0.55) + '" width="' + dw + '" height="' + (h * 0.55) + '" rx="' + (dw / 2) + '" ry="' + (dw / 2) + '" fill="' + door + '"/>';
    s += '<circle cx="' + (x + w / 2 + dw / 4) + '" cy="' + (y + h - h * 0.28) + '" r="0.9" fill="#f3d79c"/>';
    var win = opts.lit ? '#f7dc95' : '#cfe4ef';
    [x + w * 0.12, x + w * 0.88 - 11].forEach(function (wx) {
      s += '<rect x="' + wx + '" y="' + (y + h * 0.28) + '" width="11" height="10" rx="1.5" fill="' + win + '" stroke="#ffffff" stroke-width="1.5"/>';
      s += '<line x1="' + (wx + 5.5) + '" y1="' + (y + h * 0.28) + '" x2="' + (wx + 5.5) + '" y2="' + (y + h * 0.28 + 10) + '" stroke="#ffffff" stroke-width="1"/>';
      if (opts.boxes) s += '<rect x="' + (wx - 1) + '" y="' + (y + h * 0.28 + 10) + '" width="13" height="3" fill="#7a9b5c"/><circle cx="' + (wx + 2) + '" cy="' + (y + h * 0.28 + 9.5) + '" r="1.6" fill="#f08aa0"/><circle cx="' + (wx + 6) + '" cy="' + (y + h * 0.28 + 9) + '" r="1.6" fill="#f4b860"/><circle cx="' + (wx + 10) + '" cy="' + (y + h * 0.28 + 9.5) + '" r="1.6" fill="#c9a3bf"/>';
    });
    s += ink('M' + x + ' ' + (y + 2) + ' V' + (y + h) + ' H' + (x + w) + ' V' + (y + 2));
    s += ink('M' + (x - 6) + ' ' + (y + 2) + ' L' + (x + w / 2) + ' ' + (y - h * 0.62) + ' L' + (x + w + 6) + ' ' + (y + 2) + ' Z');
    s += ink('M' + (x + w / 2 - dw / 2) + ' ' + (y + h) + ' V' + (y + h - h * 0.55 + dw / 2) + ' A' + (dw / 2) + ' ' + (dw / 2) + ' 0 0 1 ' + (x + w / 2 + dw / 2) + ' ' + (y + h - h * 0.55 + dw / 2) + ' V' + (y + h), 0.9);
    [x + w * 0.12, x + w * 0.88 - 11].forEach(function (wx) { s += ink('M' + wx + ' ' + (y + h * 0.28) + ' h11 v10 h-11 Z', 0.8); });
    return s;
  }
  function smoke(x, y) {
    return '<g class="sfa-smoke"><circle cx="' + x + '" cy="' + y + '" r="3" fill="#ffffff" opacity="0.8"/><circle cx="' + (x + 4) + '" cy="' + (y - 7) + '" r="4" fill="#ffffff" opacity="0.6"/><circle cx="' + (x + 1) + '" cy="' + (y - 15) + '" r="5" fill="#ffffff" opacity="0.4"/></g>';
  }
  function bush(x, y, r, col) {
    return '<g class="sfa-rustle" style="transform-origin:' + x + 'px ' + (y + r) + 'px"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (col || '#7da363') + '"/><path d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + r) + ' Z" fill="#000000" opacity="0.1"/><circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + r * 0.4 + '" fill="#ffffff" opacity="0.18"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-opacity="0.7" stroke-width="0.8"/><path d="M' + (x - r * 0.4) + ' ' + (y + r * 0.1) + ' q' + (r * 0.3) + ' ' + (-r * 0.3) + ' ' + (r * 0.6) + ' 0" stroke="' + INK + '" stroke-opacity="0.5" stroke-width="0.7" fill="none"/></g>';
  }

  function patch(kind, state) {
    var leaf = kind === 'catnip' ? '#5f9450' : '#86b24a', leaf2 = kind === 'catnip' ? '#7fb06c' : '#a6cc63';
    var s = shadow(80, 96, 58) + '<rect x="22" y="70" width="116" height="26" rx="8" fill="#9a7457"/><rect x="22" y="70" width="116" height="6" rx="3" fill="#b38b6a"/>';
    for (var r = 0; r < 2; r++) s += '<path d="M28 ' + (82 + r * 8) + ' H132" stroke="#7d5d45" stroke-width="2" stroke-linecap="round"/>';
    for (var i = 0; i < 6; i++) {
      var x = 34 + i * 18.4, y = 82 + (i % 2) * 8;
      if (state === 'growing') s += '<g class="sfa-sway" style="animation-delay:' + (i * 0.2) + 's;transform-origin:' + x + 'px ' + y + 'px"><path d="M' + x + ' ' + y + ' q-5 -9 0 -12 q5 3 0 12 z" fill="' + leaf + '"/><path d="M' + x + ' ' + y + ' q6 -6 9 -4 q-3 5 -9 4 z" fill="' + leaf2 + '"/></g>';
      if (state === 'ready') {
        if (kind === 'catnip') s += '<g class="sfa-sway" style="animation-delay:' + (i * 0.2) + 's;transform-origin:' + x + 'px ' + y + 'px"><path d="M' + x + ' ' + y + ' V' + (y - 30) + '" stroke="' + leaf + '" stroke-width="2.4"/><ellipse cx="' + (x - 6) + '" cy="' + (y - 12) + '" rx="6" ry="3.4" fill="' + leaf + '" transform="rotate(-25 ' + (x - 6) + ' ' + (y - 12) + ')"/><ellipse cx="' + (x + 6) + '" cy="' + (y - 19) + '" rx="6" ry="3.4" fill="' + leaf2 + '" transform="rotate(25 ' + (x + 6) + ' ' + (y - 19) + ')"/><circle cx="' + x + '" cy="' + (y - 32) + '" r="4" fill="#b79ad0"/><circle cx="' + (x - 2) + '" cy="' + (y - 35) + '" r="2.4" fill="#d6c2ea"/></g>';
        else s += '<g class="sfa-sway" style="animation-delay:' + (i * 0.2) + 's;transform-origin:' + x + 'px ' + y + 'px"><path d="M' + (x - 5) + ' ' + y + ' q-2 -18 -6 -26 M' + x + ' ' + y + ' q0 -20 1 -30 M' + (x + 5) + ' ' + y + ' q3 -16 7 -24" stroke="' + leaf + '" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M' + (x + 2) + ' ' + y + ' q-1 -14 -3 -20" stroke="' + leaf2 + '" stroke-width="2.4" stroke-linecap="round" fill="none"/></g>';
      }
    }
    s += ink('M30 70 H130 Q138 70 138 78 V88 Q138 96 130 96 H30 Q22 96 22 88 V78 Q22 70 30 70 Z');
    if (state === 'ready') s += '<g class="sfa-flutter"><path d="M70 40 q-6 -6 -8 0 q2 6 8 0 z M70 40 q6 -6 8 0 q-2 6 -8 0 z" fill="#f4a7c0" stroke="' + INK + '" stroke-width="0.6"/></g>';
    s += '<rect x="122" y="52" width="3" height="20" fill="#8a6a4f"/><rect x="112" y="48" width="24" height="10" rx="2" fill="#ffffff" stroke="' + INK + '" stroke-opacity="0.6" stroke-width="0.7"/><text x="124" y="55.5" text-anchor="middle" font-size="5.4" font-family="DM Sans, sans-serif" font-weight="700" fill="#4f7a5c">' + (kind === 'catnip' ? 'CATNIP' : 'GRASS') + '</text>';
    return s;
  }
  function pond(state) {
    var s = shadow(80, 94, 60) + '<ellipse cx="80" cy="84" rx="58" ry="17" fill="#7fb0c6"/><ellipse cx="80" cy="82" rx="52" ry="13" fill="#a3cde0"/>' +
      '<ellipse class="sfa-ripple" cx="64" cy="82" rx="10" ry="3" fill="none" stroke="#ffffff" stroke-width="1.2"/><ellipse class="sfa-ripple" style="animation-delay:1s" cx="98" cy="85" rx="8" ry="2.4" fill="none" stroke="#ffffff" stroke-width="1.2"/>' +
      '<ellipse cx="36" cy="76" rx="8" ry="3.4" fill="#6f9a5b"/><circle cx="38" cy="74" r="2" fill="#f4a7c0"/><ellipse cx="120" cy="88" rx="9" ry="3.6" fill="#6f9a5b"/>' +
      '<path d="M132 82 V58" stroke="#6f9a5b" stroke-width="2"/><ellipse cx="132" cy="56" rx="2.4" ry="6" fill="#8a5a3b"/><path d="M138 84 V64" stroke="#6f9a5b" stroke-width="2"/><ellipse cx="138" cy="62" rx="2.2" ry="5" fill="#8a5a3b"/>';
    s += ink('M22 84 A58 17 0 1 0 138 84 A58 17 0 1 0 22 84 Z');
    if (state === 'ready') s += '<g class="sfa-bob"><path d="M62 80 q10 -9 20 0 q-10 9 -20 0 z" fill="#f08a4b"/><path d="M82 80 l8 -5 v10 z" fill="#f08a4b"/><circle cx="67" cy="78.5" r="1.3" fill="#320f2c"/></g><g class="sfa-bob" style="animation-delay:0.6s"><path d="M92 86 q7 -6 14 0 q-7 6 -14 0 z" fill="#f4b860"/><path d="M106 86 l6 -4 v8 z" fill="#f4b860"/></g>';
    if (state === 'growing') s += '<circle class="sfa-tw" cx="72" cy="80" r="1.6" fill="#ffffff"/><circle class="sfa-tw" style="animation-delay:0.7s" cx="90" cy="84" r="1.2" fill="#ffffff"/>';
    return s;
  }
  function wallCats() {
    var s = shadow(80, 96, 64);
    for (var r = 0; r < 3; r++) for (var c = 0; c < 8; c++) s += '<rect x="' + (16 + c * 16 + (r % 2) * 8 - 8) + '" y="' + (72 + r * 8) + '" width="15" height="7" rx="1.5" fill="' + ((r + c) % 2 ? '#d3c9bb' : '#c4b9aa') + '"/>';
    s += '<rect x="8" y="70" width="144" height="4" rx="2" fill="#b3a898"/>';
    function cat(x, fur, ear, extra) {
      return '<g class="sfa-bob" style="animation-delay:' + (x / 60) + 's"><ellipse cx="' + x + '" cy="62" rx="11" ry="9" fill="' + fur + '"/><circle cx="' + x + '" cy="49" r="9" fill="' + fur + '"/>' +
        '<polygon points="' + (x - 8) + ',46 ' + (x - 7) + ',36 ' + (x - 1) + ',42" fill="' + fur + '"/><polygon points="' + (x + 8) + ',46 ' + (x + 7) + ',36 ' + (x + 1) + ',42" fill="' + fur + '"/>' +
        '<polygon points="' + (x - 6.5) + ',44 ' + (x - 6) + ',39 ' + (x - 3) + ',42" fill="' + ear + '"/><polygon points="' + (x + 6.5) + ',44 ' + (x + 6) + ',39 ' + (x + 3) + ',42" fill="' + ear + '"/>' +
        '<circle cx="' + (x - 3.4) + '" cy="48" r="1.4" fill="#320f2c"/><circle cx="' + (x + 3.4) + '" cy="48" r="1.4" fill="#320f2c"/><path d="M' + (x - 1.5) + ' 52 l1.5 1.2 l1.5 -1.2" stroke="#320f2c" stroke-width="0.8" fill="none"/>' +
        '<path class="sfa-tail" style="transform-origin:' + (x + 10) + 'px 66px" d="M' + (x + 10) + ' 66 q10 4 8 14" stroke="' + fur + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' + (extra || '') +
        '<path d="M' + (x - 11) + ' 62 a11 9 0 0 0 22 0 M' + (x - 8) + ' 46 l1 -10 l6 6 M' + (x + 8) + ' 46 l-1 -10 l-6 6" fill="none" stroke="' + INK + '" stroke-opacity="0.6" stroke-width="0.8"/></g>';
    }
    s += cat(40, '#8d9aae', '#c7cfdb');
    s += cat(80, '#d79a55', '#f2c49b', '<circle cx="74" cy="60" r="2" fill="#8a5a2b"/><circle cx="84" cy="63" r="2.2" fill="#8a5a2b"/><circle cx="79" cy="66" r="1.6" fill="#8a5a2b"/>');
    s += cat(120, '#f6f3ee', '#f2c9d2', '<ellipse cx="120" cy="55" rx="6" ry="1" fill="#d8d2c6"/>');
    return s;
  }
  function tile(kind, state, deco) {
    deco = deco || {};
    var theme = TILE_THEME[kind] || 'mist', s = '';
    if (kind === 'catnip' || kind === 'grass') return frame(theme, patch(kind, state));
    if (kind === 'fish') return frame(theme, pond(state));
    if (kind === 'cottage') {
      s = bush(26, 88, 9) + bush(136, 88, 10, '#86b24a') + house(48, 50, 64, 40, '#f4ede2', '#c9a56a', '#6b2760', { boxes: true }) +
        '<path d="M42 52 L80 18 L118 52" fill="none" stroke="#a88650" stroke-width="2.4"/><rect x="96" y="22" width="7" height="14" fill="#b07f62"/>' + smoke(99, 18) +
        '<path d="M72 90 q8 6 16 0" stroke="#e8dccb" stroke-width="6" fill="none"/>';
      if (state === 'fed') s += '<circle cx="80" cy="62" r="5" fill="#320f2c"/><circle cx="80" cy="62" r="3" fill="#ffffff"/><circle cx="80" cy="62" r="1.5" fill="#6b2760"/>';
      if (deco.lanterns) {
        s += '<path d="M44 54 Q62 62 80 54 T116 54" stroke="#5e4636" stroke-width="0.8" fill="none"/>';
        [[52, 57, '#e5654e'], [66, 59, '#f2b544'], [94, 59, '#7b62c9'], [108, 57, '#3f8f8a']].forEach(function (l, k) {
          s += '<g class="sfa-swing" style="transform-origin:' + l[0] + 'px ' + (l[1] - 2) + 'px;animation-delay:' + (k * 0.3) + 's"><rect x="' + (l[0] - 3) + '" y="' + l[1] + '" width="6" height="8" rx="3" fill="' + l[2] + '"/><rect x="' + (l[0] - 3) + '" y="' + (l[1] + 3) + '" width="6" height="1.4" fill="#ffffff" opacity="0.7"/></g>';
        });
      }
      return frame(theme, s);
    }
    if (kind === 'workshop') {
      s = house(46, 50, 68, 40, '#b4865f', '#6e5a4a', '#5e4636') + '<rect x="56" y="34" width="48" height="10" rx="2" fill="#f4ede2"/><text x="80" y="41.5" text-anchor="middle" font-size="6" font-family="DM Sans, sans-serif" font-weight="700" fill="#5e4636" letter-spacing="1">WORKSHOP</text>' +
        '<rect x="122" y="80" width="18" height="10" rx="1" fill="#c79a6b"/><rect x="124" y="72" width="14" height="8" rx="1" fill="#d9a45f"/>' + bush(28, 88, 8);
      if (state === 'growing') s += smoke(112, 30);
      if (state === 'ready') s += '<g class="sfa-bob"><ellipse cx="132" cy="66" rx="7" ry="4.6" fill="#b79ad0"/><circle cx="127" cy="63" r="2" fill="#b79ad0"/><path d="M139 67 q6 2 5 6" stroke="#6b2760" stroke-width="1" fill="none"/></g>';
      return frame(theme, s);
    }
    if (kind === 'deli') {
      s = house(42, 46, 76, 44, '#fbf4ea', '#e5654e', '#5c2d4e', { lit: true });
      var st = '';
      for (var j = 0; j < 8; j++) st += '<path d="M' + (38 + j * 10.5) + ' 52 h10.5 v8 q-5.25 5 -10.5 0 z" fill="' + (j % 2 ? '#ffffff' : '#e5654e') + '"/>';
      s += st + '<rect x="54" y="30" width="52" height="11" rx="2" fill="#320f2c"/><text x="80" y="38" text-anchor="middle" font-size="7" font-family="Playfair Display, serif" font-weight="700" fill="#ffffff" letter-spacing="1.5">THE DELI</text>' + bush(132, 88, 8, '#86b24a');
      if (state === 'ready') s += '<g class="sfa-bob"><rect x="20" y="72" width="16" height="14" rx="2" fill="#3f7aa6"/><rect x="20" y="76" width="16" height="5" fill="#ffffff"/><ellipse cx="28" cy="72" rx="8" ry="2" fill="#9cc5e0"/></g>';
      return frame(theme, s);
    }
    if (kind === 'kitchen') {
      s = house(44, 50, 72, 40, '#fbf1e6', '#b06a4f', '#6b2760', { lit: true, boxes: true }) + '<rect x="98" y="20" width="8" height="18" fill="#b06a4f"/>' + bush(26, 88, 9) + bush(138, 88, 8, '#86b24a');
      if (state === 'growing') s += smoke(102, 16);
      if (state === 'ready') s += '<g class="sfa-bob"><ellipse cx="80" cy="99" rx="14" ry="3" fill="#dcdcdc"/><path d="M68 98 a12 12 0 0 1 24 0 z" fill="#e9eef2"/><circle cx="80" cy="85" r="2" fill="#c9d3da"/></g>';
      return frame(theme, s);
    }
    if (kind === 'pub') {
      s = house(40, 48, 80, 42, '#efe3cf', '#5c2d4e', '#320f2c', { lit: true }) +
        '<rect x="122" y="40" width="3" height="50" fill="#5e4636"/><rect x="118" y="40" width="20" height="3" fill="#5e4636"/>' +
        '<g class="sfa-swing" style="transform-origin:132px 43px"><rect x="124" y="46" width="18" height="20" rx="2" fill="#6b2760" stroke="#f3e6ef" stroke-width="1.2"/><text x="133" y="54" text-anchor="middle" font-size="4.6" font-family="DM Sans, sans-serif" font-weight="700" fill="#ffffff">THE</text><text x="133" y="61" text-anchor="middle" font-size="4.6" font-family="DM Sans, sans-serif" font-weight="700" fill="#ffffff">ARMS</text></g>' +
        '<circle class="sfa-tw" cx="30" cy="40" r="1.8" fill="#f7dc95"/><circle class="sfa-tw" style="animation-delay:0.8s" cx="20" cy="58" r="1.2" fill="#f7dc95"/>';
      return frame(theme, s, true);
    }
    if (kind === 'wall') return frame(theme, wallCats());
    if (kind === 'green') {
      s = shadow(66, 92, 40) +
        '<path d="M34 90 V60 L66 40 L98 60 V90 Z" fill="#dff0f2" opacity="0.92"/><path d="M66 40 L98 60 V90 H66 Z" fill="#c4e2e7" opacity="0.9"/>' +
        '<path d="M40 64 L60 52 M44 74 L72 54 M52 86 L88 60 M74 88 L96 72" stroke="#ffffff" stroke-width="1.4" opacity="0.8"/>' +
        '<g class="sfa-sway" style="transform-origin:50px 90px"><path d="M46 90 V74" stroke="#5f9450" stroke-width="1.6"/><circle cx="46" cy="72" r="3.6" fill="#f08aa0"/></g><g class="sfa-sway" style="animation-delay:0.6s;transform-origin:58px 90px"><path d="M58 90 V70" stroke="#5f9450" stroke-width="1.6"/><circle cx="58" cy="68" r="3.6" fill="#b79ad0"/></g><g class="sfa-sway" style="animation-delay:1.2s;transform-origin:80px 90px"><path d="M80 90 V72" stroke="#5f9450" stroke-width="1.6"/><circle cx="80" cy="70" r="3.4" fill="#f4b860"/></g>' +
        ink('M34 90 V60 L66 40 L98 60 V90 Z M66 40 V90 M34 74 H98 M50 50 V90 M82 50 V90') +
        '<rect x="104" y="80" width="40" height="12" rx="2" fill="#9a7457"/>' + ink('M104 80 h40 v12 h-40 Z') +
        [110, 120, 130, 140].map(function (x, k) { return '<g class="sfa-sway" style="animation-delay:' + (k * 0.3) + 's;transform-origin:' + x + 'px 80px"><path d="M' + x + ' 80 v-9" stroke="#5f9450" stroke-width="1.4"/><circle cx="' + x + '" cy="70" r="2.8" fill="' + ['#e5654e', '#f08aa0', '#b79ad0', '#f2b544'][k] + '"/></g>'; }).join('') +
        '<g class="sfa-bob"><path d="M14 84 h14 l-2 10 h-10 z" fill="#6f87b0"/><path d="M28 86 l8 -6" stroke="#6f87b0" stroke-width="2.4" stroke-linecap="round"/><path d="M16 84 q5 -8 10 0" stroke="#6f87b0" stroke-width="1.6" fill="none"/>' + ink('M14 84 h14 l-2 10 h-10 z', 0.8) + '</g>' +
        '<g class="sfa-flutter"><path d="M120 50 q-5 -5 -7 0 q2 5 7 0 z M120 50 q5 -5 7 0 q-2 5 -7 0 z" fill="#f4a7c0" stroke="#4a3528" stroke-width="0.6"/></g>';
      return frame(theme, s);
    }
    if (kind === 'third') {
      var done = state === 'done';
      s = house(48, 50, 64, 40, done ? '#f4ede2' : '#ddd6cb', done ? '#8a5f7c' : '#a79e92', done ? '#6b2760' : '#7d746a', { lit: done, boxes: done });
      if (!done) s += '<path d="M54 64 l14 6 M92 70 l14 -6" stroke="#6e5a4a" stroke-width="2.4"/><path d="M30 92 q4 -10 8 0 M126 92 q4 -12 8 0" stroke="#8a9a6a" stroke-width="2" fill="none"/>';
      else s += bush(28, 88, 9) + bush(134, 88, 9, '#86b24a') + smoke(100, 24) + '<rect x="96" y="28" width="7" height="12" fill="#8a5f7c"/>';
      return frame(theme, s);
    }
    return frame(theme, '');
  }

  function icon(k, size) {
    var s = '';
    if (k === 'catnip') s = '<path d="M20 36 V12" stroke="#4f7a3e" stroke-width="2.4"/><ellipse cx="13" cy="24" rx="7" ry="4" fill="#5f9450" transform="rotate(-30 13 24)"/><ellipse cx="27" cy="19" rx="7" ry="4" fill="#7fb06c" transform="rotate(30 27 19)"/><ellipse cx="14" cy="15" rx="5" ry="3" fill="#7fb06c" transform="rotate(-35 14 15)"/><circle cx="20" cy="9" r="5" fill="#b79ad0"/><circle cx="18" cy="7" r="2.4" fill="#d6c2ea"/>';
    else if (k === 'fish') s = '<path d="M6 20 q12 -14 24 0 q-12 14 -24 0 z" fill="#f08a4b"/><path d="M29 20 l8 -7 v14 z" fill="#f08a4b"/><path d="M13 13 q5 7 0 14" stroke="#e0703f" stroke-width="1.4" fill="none"/><circle cx="11" cy="18" r="1.8" fill="#320f2c"/><path d="M8 13 q8 -4 16 0" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.4" fill="none"/>';
    else if (k === 'grass') s = '<path d="M11 28 h18 l-2 9 h-14 z" fill="#c07a55"/><rect x="10" y="26" width="20" height="4" rx="1" fill="#d68f69"/><path d="M14 26 q-3 -12 -6 -18 M18 26 q0 -14 1 -22 M22 26 q2 -12 5 -18 M26 26 q4 -8 8 -12" stroke="#86b24a" stroke-width="2.4" stroke-linecap="round" fill="none"/>';
    else if (k === 'mouse') s = '<ellipse cx="18" cy="24" rx="12" ry="8" fill="#b79ad0"/><circle cx="9" cy="18" r="4.2" fill="#b79ad0"/><circle cx="9" cy="18" r="2.2" fill="#f4a7c0"/><circle cx="7.5" cy="24" r="1.4" fill="#320f2c"/><circle cx="5.6" cy="26.4" r="1" fill="#f08aa0"/><path d="M30 25 q8 2 6 10" stroke="#6b2760" stroke-width="1.6" fill="none"/><path d="M14 18 v12 M18 17 v14 M22 18 v12" stroke="#ffffff" stroke-width="0.9" stroke-dasharray="1.5 1.5"/>';
    else if (k === 'tuna') s = '<rect x="8" y="12" width="24" height="20" rx="3" fill="#3f7aa6"/><ellipse cx="20" cy="12" rx="12" ry="3.4" fill="#c8dcea"/><ellipse cx="20" cy="12" rx="9" ry="2.2" fill="#9cc5e0"/><rect x="8" y="18" width="24" height="9" fill="#ffffff"/><path d="M13 22.5 q5 -4 10 0 q-5 4 -10 0 z M23 22.5 l4 -3 v6 z" fill="#f08a4b"/>';
    else if (k === 'supper') s = '<ellipse cx="20" cy="32" rx="16" ry="3.4" fill="#dfe5e9"/><path d="M6 31 a14 14 0 0 1 28 0 z" fill="#c9a3bf"/><path d="M10 27 a10 10 0 0 1 8 -8" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.6" fill="none"/><circle cx="20" cy="16" r="2.4" fill="#6b2760"/><rect x="5" y="30.5" width="30" height="2" rx="1" fill="#6b2760"/>';
    else if (k === 'yarn') s = '<circle cx="19" cy="20" r="13" fill="#f08aa0"/><path d="M8 14 q11 4 22 -2 M7 21 q12 5 24 -1 M10 28 q10 3 19 -3 M15 8 q-4 10 2 24" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.3" fill="none"/><path d="M30 27 q6 6 2 10" stroke="#f08aa0" stroke-width="1.6" fill="none"/>';
    else if (k === 'crown') s = '<path d="M6 30 L8 12 L15 21 L20 9 L25 21 L32 12 L34 30 Z" fill="#e3b84f"/><rect x="6" y="29" width="28" height="5" rx="1" fill="#c9962e"/><circle cx="20" cy="9" r="2.2" fill="#e3b84f"/><circle cx="20" cy="24" r="2.4" fill="#7b62c9"/><circle cx="12" cy="25" r="1.6" fill="#e5654e"/><circle cx="28" cy="25" r="1.6" fill="#3f8f8a"/>';
    else if (k === 'seed') s = '<path d="M9 9 H31 L29 35 H11 Z" fill="#f2e2c4"/><path d="M9 9 H31 L30.4 16 H9.6 Z" fill="#d9a45f"/><circle cx="20" cy="25" r="5" fill="#7fb06c"/><path d="M20 30 V22 M20 25 q-4 -2 -3 -5 M20 24 q4 -3 4 -6" stroke="#4f7a3e" stroke-width="1.2" fill="none"/><path d="M9 9 H31 L29 35 H11 Z M9.6 16 H30.4" fill="none" stroke="#4a3528" stroke-width="1" stroke-opacity="0.85" stroke-linejoin="round"/>';
    else if (k === 'sprout') s = '<path d="M11 26 H29 L27 36 H13 Z" fill="#c07a55"/><rect x="9.6" y="24" width="20.8" height="4" rx="1.2" fill="#d68f69"/><path d="M20 24 V12" stroke="#4f7a3e" stroke-width="1.8"/><path d="M20 17 q-9 -1 -9 -8 q8 0 9 8 z" fill="#86b24a"/><path d="M20 14 q8 -2 9 -8 q-8 0 -9 8 z" fill="#a6cc63"/><path d="M11 26 H29 L27 36 H13 Z M20 17 q-9 -1 -9 -8 q8 0 9 8 z M20 14 q8 -2 9 -8 q-8 0 -9 8 z" fill="none" stroke="#4a3528" stroke-width="0.9" stroke-opacity="0.85"/>';
    else if (k === 'bunch') s = '<path d="M20 36 L14 14 M20 36 L20 10 M20 36 L26 14" stroke="#4f7a3e" stroke-width="1.6"/><ellipse cx="13" cy="20" rx="5" ry="3" fill="#5f9450" transform="rotate(-40 13 20)"/><ellipse cx="27" cy="20" rx="5" ry="3" fill="#7fb06c" transform="rotate(40 27 20)"/><circle cx="14" cy="12" r="4" fill="#b79ad0"/><circle cx="20" cy="8" r="4.4" fill="#c9b0e0"/><circle cx="26" cy="12" r="4" fill="#b79ad0"/><path d="M15 30 H25 L23 34 H17 Z" fill="#e5654e"/><path d="M15 30 H25 L23 34 H17 Z" fill="none" stroke="#4a3528" stroke-width="0.9"/><circle cx="20" cy="8" r="4.4" fill="none" stroke="#4a3528" stroke-width="0.7" stroke-opacity="0.7"/>';
    else if (k === 'basket') s = '<path d="M7 18 H33 L30 34 H10 Z" fill="#c79a6b"/><path d="M7 18 H33 L32.4 21 H7.6 Z" fill="#a77d58"/><path d="M11 22 L13 33 M16 22 L17 33 M20 22 V33 M24 22 L23 33 M29 22 L27 33" stroke="#8a6a4f" stroke-width="1"/><path d="M11 18 Q20 2 29 18" stroke="#8a6a4f" stroke-width="2" fill="none"/><ellipse cx="15" cy="16" rx="5" ry="3.4" fill="#b79ad0"/><circle cx="24" cy="15" r="4.4" fill="#f08aa0"/><path d="M7 18 H33 L30 34 H10 Z" fill="none" stroke="#4a3528" stroke-width="1" stroke-linejoin="round"/>';
    else if (k === 'tiddler') s = '<path d="M12 21 q8 -8 16 0 q-8 8 -16 0 z" fill="#f4b860"/><path d="M27.4 21 l6 -5 v10 z" fill="#f4b860"/><circle cx="16" cy="20" r="1.2" fill="#320f2c"/><path d="M12 21 q8 -8 16 0 q-8 8 -16 0 z" fill="none" stroke="#4a3528" stroke-width="0.9"/><circle class="sfa-tw" cx="9" cy="13" r="1.4" fill="#9cc5e0"/><circle class="sfa-tw" cx="31" cy="11" r="1" fill="#9cc5e0"/>';
    else if (k === 'minnow') s = '<path d="M8 21 q11 -11 22 0 q-11 11 -22 0 z" fill="#9cc5e0"/><path d="M29 21 l7 -6 v12 z" fill="#9cc5e0"/><path d="M14 16 q4 5 0 10" stroke="#3f7aa6" stroke-width="1" fill="none"/><circle cx="12" cy="20" r="1.4" fill="#320f2c"/><path d="M8 21 q11 -11 22 0 q-11 11 -22 0 z M29 21 l7 -6 v12 z" fill="none" stroke="#4a3528" stroke-width="0.9"/>';
    else if (k === 'banquet') s = '<ellipse cx="20" cy="33" rx="17" ry="3.6" fill="#dfe5e9"/><path d="M5 32 a15 15 0 0 1 30 0 z" fill="#6b2760"/><path d="M9 27 a11 11 0 0 1 9 -9" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1.6" fill="none"/><g transform="translate(11 1) scale(0.45)"><path d="M6 30 L8 12 L15 21 L20 9 L25 21 L32 12 L34 30 Z" fill="#e3b84f"/><rect x="6" y="29" width="28" height="5" rx="1" fill="#c9962e"/></g><path d="M5 32 a15 15 0 0 1 30 0 z" fill="none" stroke="#4a3528" stroke-width="1"/><rect x="4" y="31.4" width="32" height="2" rx="1" fill="#320f2c"/>';
    return '<svg viewBox="0 0 40 40" width="' + size + '" height="' + size + '" aria-hidden="true">' + s + '</svg>';
  }

  /* Sir Archibald: a long-haired ginger cat with a crown; face follows his mood (band 1 to 3) */
  var partyHat = false;
  function cat(band, size, hat) {
    if (hat === undefined) hat = partyHat;
    var fur = '#e8924a', fur2 = '#f2a964', cream = '#fbe6cc', stripe = '#c8702f';
    var eyes;
    if (band === 1) eyes = '<path d="M44 58 q6 -5 12 0 M64 58 q6 -5 12 0" stroke="#320f2c" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    else if (band === 2) eyes = '<ellipse cx="50" cy="57" rx="5" ry="6" fill="#9cc46a"/><ellipse cx="50" cy="57" rx="1.8" ry="5" fill="#320f2c"/><circle cx="51.5" cy="55" r="1.2" fill="#ffffff"/><ellipse cx="70" cy="57" rx="5" ry="6" fill="#9cc46a"/><ellipse cx="70" cy="57" rx="1.8" ry="5" fill="#320f2c"/><circle cx="71.5" cy="55" r="1.2" fill="#ffffff"/>';
    else eyes = '<path d="M44 53 l12 4 M76 53 l-12 4" stroke="#320f2c" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="50" cy="59" rx="5" ry="3" fill="#9cc46a"/><ellipse cx="50" cy="59" rx="1.4" ry="2.6" fill="#320f2c"/><ellipse cx="70" cy="59" rx="5" ry="3" fill="#9cc46a"/><ellipse cx="70" cy="59" rx="1.4" ry="2.6" fill="#320f2c"/>';
    var earTilt = band === 3 ? ' transform="rotate(-18 60 60)"' : '', earTilt2 = band === 3 ? ' transform="rotate(18 60 60)"' : '';
    var mouth = band === 1 ? '<path d="M55 70 q5 4 10 0" stroke="#320f2c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' : (band === 2 ? '<path d="M56 71 h8" stroke="#320f2c" stroke-width="1.6" stroke-linecap="round"/>' : '<path d="M55 73 q5 -4 10 0" stroke="#320f2c" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
    var s = '<circle cx="60" cy="60" r="58" fill="#f5ecf2"/>' +
      '<g' + earTilt + '><polygon points="34,44 30,14 54,32" fill="' + fur + '"/><polygon points="37,39 35,22 49,32" fill="#f4b4c0"/></g>' +
      '<g' + earTilt2 + '><polygon points="86,44 90,14 66,32" fill="' + fur + '"/><polygon points="83,39 85,22 71,32" fill="#f4b4c0"/></g>' +
      '<ellipse cx="60" cy="104" rx="40" ry="22" fill="' + fur + '"/>' +
      '<path d="M22 78 q-6 -8 0 -14 q-4 -10 6 -14 q0 -12 14 -12 q6 -10 18 -6 q12 -4 18 6 q14 0 14 12 q10 4 6 14 q6 6 0 14 q-2 12 -14 14 q-8 10 -24 8 q-16 2 -24 -8 q-12 -2 -14 -14 z" fill="' + fur2 + '"/>' +
      '<path d="M22 78 q-6 -8 0 -14 q-4 -10 6 -14 q0 -12 14 -12 q6 -10 18 -6 q12 -4 18 6 q14 0 14 12 q10 4 6 14 q6 6 0 14 q-2 12 -14 14 q-8 10 -24 8 q-16 2 -24 -8 q-12 -2 -14 -14 z" fill="none" stroke="#7a3f14" stroke-opacity="0.55" stroke-width="1.2"/>' +
      '<path d="M50 36 l3 8 M60 33 v9 M70 36 l-3 8" stroke="' + stripe + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="72" rx="16" ry="11" fill="' + cream + '"/>' +
      '<path d="M38 82 q6 10 22 10 q16 0 22 -10 q-6 16 -22 16 q-16 0 -22 -16 z" fill="' + cream + '"/>' + eyes +
      '<path d="M57 65 h6 l-3 3.4 z" fill="#e48a9c"/>' + mouth +
      '<path d="M40 68 h-14 M40 72 l-13 3 M80 68 h14 M80 72 l13 3" stroke="#ffffff" stroke-width="1" stroke-opacity="0.9"/>' +
      (hat ? '<g transform="translate(44 0) rotate(12 16 16)"><path d="M4 30 L16 0 L28 30 Z" fill="#7b62c9"/><path d="M8 20 L24 20 M6 26 L26 26 M11 11 L21 11" stroke="#f2b544" stroke-width="2.4"/><circle cx="16" cy="1" r="4" fill="#f08aa0"/><ellipse cx="16" cy="30" rx="13" ry="3" fill="#f2b544"/></g>' :
      '<g transform="translate(40 4)"><path d="M2 20 L4 6 L11 13 L20 2 L29 13 L36 6 L38 20 Z" fill="#e3b84f"/><rect x="2" y="18" width="36" height="5" rx="1.5" fill="#c9962e"/><circle cx="20" cy="2" r="2.2" fill="#e3b84f"/><circle cx="20" cy="14" r="2.2" fill="#7b62c9"/><circle cx="11" cy="16" r="1.4" fill="#e5654e"/><circle cx="29" cy="16" r="1.4" fill="#3f8f8a"/></g>');
    return '<svg viewBox="0 0 120 120" width="' + size + '" height="' + size + '" role="img" aria-label="Sir Archibald Fluffington III">' + s + '</svg>';
  }
  function bunting(text) {
    var cols = ['#e5654e', '#f2b544', '#3f8f8a', '#f08aa0', '#7b62c9'], s = '<path d="M0 6 Q300 34 600 6" stroke="#8a6a4f" stroke-width="1.2" fill="none"/>';
    for (var i = 0; i < 25; i++) { var x = 12 + i * 24, y = 6 + Math.sin((i / 24) * Math.PI) * 14; s += '<path class="sfa-swing" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:' + (i * 0.1) + 's" d="M' + (x - 8) + ' ' + y + ' h16 l-8 14 z" fill="' + cols[i % 5] + '"/>'; }
    if (text) s += '<text x="300" y="52" text-anchor="middle" font-family="Playfair Display, serif" font-size="20" font-weight="700" fill="#320f2c">' + text + '</text>';
    return '<svg viewBox="0 0 600 60" width="100%" height="60" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + s + '</svg>';
  }
  function fireworks() {
    var s = '', b = [[80, 40, '#f2b544'], [260, 26, '#f08aa0'], [430, 44, '#9cc5e0'], [560, 22, '#c9a3bf']];
    b.forEach(function (p, k) {
      var g = '<g class="sfa-burst" style="animation-delay:' + (k * 0.7) + 's;transform-origin:' + p[0] + 'px ' + p[1] + 'px">';
      for (var i = 0; i < 12; i++) { var an = i * Math.PI / 6; g += '<line x1="' + (p[0] + Math.cos(an) * 6) + '" y1="' + (p[1] + Math.sin(an) * 6) + '" x2="' + (p[0] + Math.cos(an) * 18) + '" y2="' + (p[1] + Math.sin(an) * 18) + '" stroke="' + p[2] + '" stroke-width="2.4" stroke-linecap="round"/>'; }
      s += g + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#ffffff"/></g>';
    });
    return '<svg viewBox="0 0 640 70" width="100%" height="70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }
  return { tile: tile, icon: icon, cat: cat, bunting: bunting, fireworks: fireworks, setHat: function (on) { partyHat = !!on; } };
})();
