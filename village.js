/* VERSION: Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) */
(function () {
  var VERSION = 'Little Pawsworth v2.1';
  /* Coin shop: paste the Shopify product address here to switch the shop on. Coins arrive in the player's account automatically (see README). */
  var COIN_SHOP_URL = '';
  var COIN_PACKS = [{ coins: 500, price: '&pound;1' }, { coins: 1500, price: '&pound;3' }, { coins: 4000, price: '&pound;6' }];
  var SHOP_URL = 'https://dwcmagazine.com/products/wet-food-for-sir-fluffington-iii';
  var SAVE_KEY = 'sfv_little_pawsworth_v1', FED_KEY = 'sfg_royal_food_taster';
  var MIN = 60000, MAXA = 32, PAID_GAMES = 3;
  var app = document.getElementById('sfv-app');
  if (!app) return;

  /* ---------- Royal Food Taster ---------- */
  var fed = false, justFed = false;
  try { fed = window.localStorage.getItem(FED_KEY) === '1'; } catch (e) {}
  if (window.location.hash === '#fed') {
    if (!fed) justFed = true;
    fed = true;
    try { window.localStorage.setItem(FED_KEY, '1'); } catch (e) {}
    try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
  }

  /* ---------- Content ---------- */
  var ITEMS = {
    catnip: { name: 'Catnip', value: 2, lvl: 1 },
    mouse: { name: 'Catnip Mouse', value: 10, lvl: 1 },
    fish: { name: 'Fish', value: 4, lvl: 2 },
    tuna: { name: 'Tuna Treats', value: 12, lvl: 2 },
    grass: { name: 'Cat Grass', value: 3, lvl: 3 },
    supper: { name: 'Royal Supper', value: 28, lvl: 3 }
  };
  var ITEM_ORDER = ['catnip', 'fish', 'grass', 'mouse', 'tuna', 'supper'];
  var XP_FOR = [0, 0, 20, 60, 130, 230];
  var CROPS = { catnip: { mins: 2, yield: 2 }, fish: { mins: 5, yield: 2 }, grass: { mins: 3, yield: 2 } };
  var PLOTS = [
    { id: 'cottage', kind: 'cottage', name: 'Lorraine and Jeremy&rsquo;s Cottage', lvl: 1 },
    { id: 'patch1', kind: 'crop', crop: 'catnip', name: 'Catnip Patch', lvl: 1 },
    { id: 'patch2', kind: 'crop', crop: 'catnip', name: 'Catnip Patch', lvl: 1 },
    { id: 'workshop', kind: 'maker', art: 'workshop', name: 'The Workshop', lvl: 1, recipe: { out: 'mouse', need: { catnip: 3 }, mins: 3 } },
    { id: 'green', kind: 'green', name: 'Lorraine&rsquo;s Garden', lvl: 1 },
    { id: 'pond1', kind: 'crop', crop: 'fish', name: 'Fish Pond', lvl: 2 },
    { id: 'deli', kind: 'maker', art: 'deli', name: 'The Deli', lvl: 2, recipe: { out: 'tuna', need: { fish: 2 }, mins: 4 } },
    { id: 'grass1', kind: 'crop', crop: 'grass', name: 'Cat Grass Patch', lvl: 3 },
    { id: 'kitchen', kind: 'maker', art: 'kitchen', name: 'Lorraine&rsquo;s Kitchen', lvl: 3, recipe: { out: 'supper', need: { fish: 2, grass: 2 }, mins: 8 } },
    { id: 'arms', kind: 'pub', name: 'The Fluffington Arms', lvl: 3 },
    { id: 'wall', kind: 'wall', name: 'The Garden Wall', lvl: 4 },
    { id: 'pond2', kind: 'crop', crop: 'fish', name: 'Fish Pond', lvl: 4 },
    { id: 'third', kind: 'third', name: 'The Third House', lvl: 5 }
  ];
  var UNLOCK_NOTES = {
    2: 'The Fish Pond and the Deli are open.',
    3: 'Cat Grass, Lorraine&rsquo;s Kitchen and the Fluffington Arms are open.',
    4: 'The Garden Wall is open. Dmitri, Tigerlily and Dame Winifred have started sending orders, and a second Fish Pond is ready.',
    5: 'The Third House can be restored.'
  };
  var HIS = [
    { name: 'Because I Said So', need: { mouse: 2 }, text: 'Two Catnip Mice. He will not be explaining why.' },
    { name: 'You&rsquo;re All Too Happy', need: { catnip: 4 }, text: 'Four bunches of catnip, so that he can be happy instead.' },
    { name: 'Attention Seeker', need: { mouse: 1, catnip: 1 }, text: 'A Catnip Mouse, a sprig of catnip, and an audience.' },
    { name: 'Dougie!', need: { tuna: 2 }, text: 'Dougie got out again. Only Tuna Treats will restore his dignity.' },
    { name: 'I Changed My Mind', need: { tuna: 1, mouse: 1 }, text: 'He wanted the mouse. Now he also wants the tuna.' },
    { name: 'You Are My Favourite', need: { catnip: 2, fish: 2 }, text: 'Today you are his favourite. Do not let it go to your head.' },
    { name: 'Play Time Is Over', need: { mouse: 1, grass: 2 }, text: 'One last game, then a nibble of grass.' },
    { name: 'I Am Not Eating That', need: { supper: 1 }, text: 'He refused the last supper. Make another, properly.' },
    { name: 'Royal Banquet', need: { tuna: 3, supper: 1 }, text: 'A banquet befitting the third of his name.' }
  ];
  var WALL_CATS = [
    { name: 'Dmitri', desc: 'the Russian Blue', line: 'Dmitri watches from the wall and would like' },
    { name: 'Tigerlily', desc: 'the Bengal', line: 'Tigerlily has been pacing the wall since dawn. She wants' },
    { name: 'Dame Winifred', desc: 'the elderly white cat', line: 'Dame Winifred has said nothing for three days, which means she wants' }
  ];
  var DECOR = [
    { id: 'post', name: 'Scratching Post', cost: 60, lvl: 1 },
    { id: 'pillow', name: 'Handwoven Pillow', cost: 90, lvl: 2 },
    { id: 'blanket', name: 'Heated Blanket', cost: 140, lvl: 2 },
    { id: 'window', name: 'Sunny Window Seat', cost: 200, lvl: 3 },
    { id: 'sofa', name: 'The Middle of the Sofa', cost: 300, lvl: 4 }
  ];
  var DECOR_CALM = 4, THIRD_COST = 500;

  /* ---------- State ---------- */
  var S, toastMsg = '', toastTimer = null, decorOpen = false, cardsOpen = false;
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function fresh() {
    return {
      v: 1, coins: 20, xp: 0, level: 1, annoy: 8, intro: false,
      inv: { catnip: 1, fish: 0, grass: 0, mouse: 0, tuna: 0, supper: 0 }, tut: 0,
      crops: {}, make: {}, orders: [], decor: {}, third: false,
      cardDay: '', cardPaid: 0, matchDay: '', matchPaid: 0, freeDay: '', seen: Date.now(), oid: 1
    };
  }
  function load() {
    var raw = null;
    try { raw = window.localStorage.getItem(SAVE_KEY); } catch (e) {}
    if (raw) { try { S = JSON.parse(raw); } catch (e) { S = null; } }
    if (!S || S.v !== 1) S = fresh();
    if (S.tut === undefined) S.tut = S.intro ? 5 : 0;
    normalise();
    if (S.tut < 5 && !S.orders.length) S.orders.push({ id: S.oid++, name: 'Welcome to Little Pawsworth', text: 'Sir Archibald would like a Catnip Mouse. Immediately.', need: { mouse: 1 }, coins: 20, xp: 12, from: 'his' });
    var hours = Math.floor((Date.now() - (S.seen || Date.now())) / (60 * MIN));
    if (hours > 0) {
      var add = Math.min(6, hours);
      S.annoy = Math.min(MAXA, S.annoy + add);
      toast('Welcome back. He noticed you were gone. Annoyance Level +' + add + '.');
    }
    while (S.orders.length < slots()) S.orders.push(newOrder());
    if (fed && S.freeDay !== today()) {
      S.freeDay = today(); S.inv.tuna++;
      toast('Royal Food Taster: your free Tuna Treat for today is in the larder.');
    }
    save();
  }
  function normalise() {
    S.ev = S.ev || {}; S.badges = S.badges || [];
    S.crops = S.crops || {}; S.make = S.make || {}; S.decor = S.decor || {}; S.orders = S.orders || [];
    if (fed) S.fed = true;
    if (S.fed && !fed) { fed = true; try { window.localStorage.setItem(FED_KEY, '1'); } catch (e) {} }
    if (fed && S.badges.indexOf('Royal Food Taster') === -1) S.badges.push('Royal Food Taster');
  }
  function save() {
    S.seen = Date.now();
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
    if (window.SFV_CLOUD) SFV_CLOUD.push(S);
  }
  function slots() { return S.third ? 4 : 3; }
  function band() { return S.annoy <= 10 ? 1 : (S.annoy <= 22 ? 2 : 3); }
  function bandName() { return ['', 'Content', 'Twitchy', 'Ready to Pounce'][band()]; }
  function sulking() { return S.annoy >= MAXA; }
  function decorCount() { var n = 0; for (var k in S.decor) if (S.decor[k]) n++; return n; }
  function coinMult() { return [1, 1.2, 1, 0.8][band()] * (1 + 0.05 * decorCount()); }
  function speed() { return sulking() ? 2 : 1; }
  function unlocked(item) { return S.level >= ITEMS[item].lvl; }
  function calm(n) { S.annoy = Math.max(0, S.annoy - n); }
  function irk(n) { S.annoy = Math.min(MAXA, S.annoy + n); }

  /* ---------- Orders ---------- */
  function priced(need, mult) {
    var c = 0, q = 0;
    for (var k in need) { c += ITEMS[k].value * need[k]; q += need[k]; }
    return { coins: Math.round(c * mult), xp: 3 + q * 2 };
  }
  function newOrder() {
    var o;
    var names = S.orders.map(function (x) { return x.name; });
    if (S.level >= 4 && Math.random() < 0.35) {
      var cat = WALL_CATS[Math.floor(Math.random() * WALL_CATS.length)];
      var pool = ITEM_ORDER.filter(unlocked), need = {};
      var picks = 1 + Math.floor(Math.random() * 2);
      for (var i = 0; i < picks; i++) {
        var it = pool[Math.floor(Math.random() * pool.length)];
        need[it] = (need[it] || 0) + (it === 'supper' ? 1 : 1 + Math.floor(Math.random() * 2));
      }
      var p = priced(need, 1.5);
      o = { name: cat.name + ', ' + cat.desc, text: cat.line + ' this.', need: need, coins: p.coins, xp: p.xp, from: 'wall' };
    } else {
      var ok = HIS.filter(function (t) {
        for (var k in t.need) if (!unlocked(k)) return false;
        return true;
      });
      var fresh2 = ok.filter(function (t) { return names.indexOf(t.name) === -1; });
      var t = (fresh2.length ? fresh2 : ok)[Math.floor(Math.random() * (fresh2.length || ok.length))];
      var p2 = priced(t.need, 1.3);
      o = { name: t.name, text: t.text, need: JSON.parse(JSON.stringify(t.need)), coins: p2.coins, xp: p2.xp, from: 'his' };
    }
    o.id = S.oid++;
    return o;
  }
  function canFill(o) { for (var k in o.need) if ((S.inv[k] || 0) < o.need[k]) return false; return true; }
  function fill(id) {
    var i = indexOf(id); if (i === -1) return;
    var o = S.orders[i];
    if (!canFill(o)) return;
    for (var k in o.need) S.inv[k] -= o.need[k];
    var coins = Math.round(o.coins * coinMult());
    S.coins += coins;
    addXp(o.xp);
    var msg = 'Order filled: +' + coins + ' coins, +' + o.xp + ' experience.';
    if (o.from === 'his') { calm(3); msg += ' He is a little calmer.'; }
    S.orders[i] = newOrder();
    if (S.tut === 4) { S.tut = 5; S.coins += 20; msg += ' Welcome bonus: +20 coins. The village is yours to run now.'; }
    toast(msg + levelMsg);
    levelMsg = '';
  }
  var pendingDiscard = null;
  function discard(id) {
    var i = indexOf(id); if (i === -1) return;
    if (pendingDiscard !== id) { pendingDiscard = id; return; }
    pendingDiscard = null;
    var o = S.orders[i];
    if (o.from === 'his') { irk(3); toast('You threw away his order. He saw. Annoyance Level +3.'); }
    else toast('The order has gone back over the wall.');
    S.orders[i] = newOrder();
  }
  function indexOf(id) { for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return i; return -1; }

  var levelMsg = '';
  function addXp(n) {
    S.xp += n;
    while (S.level < 5 && S.xp >= XP_FOR[S.level + 1]) {
      S.level++;
      levelMsg = ' Level ' + S.level + '! ' + (UNLOCK_NOTES[S.level] || '');
    }
  }

  /* ---------- Crops and makers ---------- */
  function now() { return Date.now(); }
  /* Level 1 runs in seconds so a first visit shows results straight away; minutes from level 2 */
  var QUICK = { catnip: 30, mouse: 40 };
  function durMs(key, mins) { return (S.level === 1 && QUICK[key] ? QUICK[key] * 1000 : mins * MIN) * speed(); }
  function durLabel(key, mins) { var ms = durMs(key, mins); return ms < MIN ? Math.round(ms / 1000) + ' sec' : Math.round(ms / MIN) + ' min'; }
  function plant(id) {
    var p = plot(id); if (!p || S.crops[id]) return;
    S.crops[id] = { end: now() + durMs(p.crop, CROPS[p.crop].mins) };
    if (S.tut === 0) S.tut = 1;
  }
  function harvest(id) {
    var p = plot(id), c = S.crops[id];
    if (!c || now() < c.end) return;
    var y = CROPS[p.crop].yield;
    S.inv[p.crop] += y;
    delete S.crops[id];
    if (S.tut === 1) S.tut = 2;
    toast('+' + y + ' ' + ITEMS[p.crop].name + '.');
  }
  function hasNeed(need) { for (var k in need) if ((S.inv[k] || 0) < need[k]) return false; return true; }
  function startMake(id) {
    var p = plot(id); if (!p || S.make[id] || !hasNeed(p.recipe.need)) return;
    for (var k in p.recipe.need) S.inv[k] -= p.recipe.need[k];
    S.make[id] = { end: now() + durMs(p.recipe.out, p.recipe.mins) };
    if (S.tut === 2) S.tut = 3;
  }
  function collect(id) {
    var p = plot(id), m = S.make[id];
    if (!m || now() < m.end) return;
    S.inv[p.recipe.out]++;
    delete S.make[id];
    if (S.tut === 3) S.tut = 4;
    toast('+1 ' + ITEMS[p.recipe.out].name + '.');
  }
  function plot(id) { for (var i = 0; i < PLOTS.length; i++) if (PLOTS[i].id === id) return PLOTS[i]; return null; }
  function buyDecor(id) {
    var d = null; DECOR.forEach(function (x) { if (x.id === id) d = x; });
    if (!d || S.decor[id] || S.coins < d.cost || S.level < d.lvl) return;
    S.coins -= d.cost; S.decor[id] = true; calm(DECOR_CALM);
    toast(d.name + ' placed. He tried it at once. Annoyance Level -' + DECOR_CALM + '.');
  }
  function restoreThird() {
    if (S.third || S.level < 5 || S.coins < THIRD_COST) return;
    S.coins -= THIRD_COST; S.third = true; calm(6);
    S.orders.push(newOrder());
    toast('The Third House is restored. The lights are on again, and a fourth order slot has opened on the Chart on the Fridge.');
  }

  /* ---------- Card game at the Arms ---------- */
  function cardReward(won, meter) {
    if (S.cardDay !== today()) { S.cardDay = today(); S.cardPaid = 0; }
    if (S.cardPaid >= PAID_GAMES) return 0;
    S.cardPaid++;
    var c = won ? 30 + (MAXA - meter) : 8;
    S.coins += c;
    if (won) calm(2);
    save();
    return c;
  }
  function showModal(which, title) {
    cardsOpen = true;
    var m = document.getElementById('sfv-modal');
    document.getElementById('sfv-mtitle').innerHTML = title;
    document.getElementById('sfv-cards').style.display = which === 'cards' ? 'block' : 'none';
    document.getElementById('sfv-match').style.display = which === 'match' ? 'block' : 'none';
    m.style.display = 'block';
    document.body.style.overflow = 'hidden';
    m.scrollTop = 0;
  }
  function openCards() {
    showModal('cards', 'The Fluffington Arms');
    SFGCards.mount(document.getElementById('sfv-cards'), {
      fed: fed,
      onEnd: function (won, meter) { return cardReward(won, meter); },
      onClose: closeCards
    });
  }
  function openMatch() {
    showModal('match', 'Lorraine&rsquo;s Garden');
    S.garden = S.garden || {};
    SFVMerge.mount(document.getElementById('sfv-match'), {
      state: S.garden, icon: I, save: save,
      addCoins: function (c) { S.coins += c; },
      spendCoins: function (c) { if (S.coins < c) return false; S.coins -= c; return true; },
      toLarder: function (k, n) { S.inv[k] = (S.inv[k] || 0) + n; },
      reward: function (coins, xp, name) { S.coins += coins; addXp(xp); calm(2); return 'He accepted the ' + name + '. +' + coins + ' coins, +' + xp + ' experience.' + levelMsg; }
    });
  }
  function closeCards() {
    cardsOpen = false;
    document.getElementById('sfv-modal').style.display = 'none';
    document.body.style.overflow = '';
    if (levelMsg) { toast(levelMsg.trim()); levelMsg = ''; }
    save();
    render();
  }

  /* ---------- Seasonal events ---------- */
  function isoToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var EV = (function () {
    var list = window.SFV_EVENTS || [], pv = /[?&]preview=([a-z0-9]+)/.exec(window.location.search), t = isoToday();
    for (var i = 0; i < list.length; i++) if ((pv && pv[1] === list[i].id) || (t >= list[i].start && t <= list[i].end)) return list[i];
    return null;
  })();
  function evState() { if (!EV) return null; S.ev[EV.id] = S.ev[EV.id] || { step: 0, need: null }; return S.ev[EV.id]; }
  function evNeed(es) {
    if (!es.need) {
      var st = EV.steps[es.step], pick = st.need[0];
      st.need.forEach(function (n) { if (S.level >= n.lvl) pick = n; });
      es.need = JSON.parse(JSON.stringify(pick.need));
    }
    return es.need;
  }
  function evDeco(name) {
    var es = evState(); if (!es) return false;
    for (var i = 0; i < es.step; i++) if (EV.steps[i].deco === name) return true;
    return false;
  }
  function evKeep() {
    var es = evState(); if (!es || es.step >= EV.steps.length) return;
    var need = evNeed(es);
    if (!hasNeed(need)) return;
    for (var k in need) S.inv[k] -= need[k];
    var st = EV.steps[es.step];
    S.coins += st.coins; addXp(10); calm(2);
    es.step++; es.need = null;
    var m = 'Resolution kept: +' + st.coins + ' coins. ' + st.decoText;
    if (es.step >= EV.steps.length) {
      if (S.badges.indexOf(EV.badge) === -1) S.badges.push(EV.badge);
      m = 'All five kept. New badge: ' + EV.badge + '. +' + st.coins + ' coins.';
    }
    toast(m + levelMsg); levelMsg = '';
  }
  function eventPanel() {
    if (!EV) return '';
    var es = evState(), h = '<div class="sfv-event">';
    if (evDeco('fireworks')) h += '<div class="sfv-fw">' + SFVArt.fireworks() + '</div>';
    h += '<div class="sfv-evhead"><span class="sfv-ecat">' + SFVArt.cat(band(), 72) + '</span><div><span class="sfv-eyebrow">' + EV.eyebrow + '</span><h2 class="sfv-h2">' + EV.title + '</h2></div></div>';
    if (S.tut < 5) return h + '<p class="sfv-equote">&ldquo;' + EV.waiting + '&rdquo;</p></div>';
    h += '<div class="sfv-dots sfv-edots">';
    for (var i = 0; i < EV.steps.length; i++) h += '<span class="sfv-dot' + (i < es.step ? ' sfv-dot-done' : (i === es.step ? ' sfv-dot-now' : '')) + '"></span>';
    h += '</div>';
    if (es.step >= EV.steps.length) return h + '<p class="sfv-equote">&ldquo;' + EV.finished + '&rdquo;</p><p class="sfv-small">Badge earned: ' + EV.badge + '</p></div>';
    var st = EV.steps[es.step], need = evNeed(es);
    if (es.step === 0) h += '<p class="sfv-equote">&ldquo;' + EV.intro + '&rdquo;</p>';
    h += '<div class="sfv-res"><span class="sfv-eyebrow">Resolution ' + (es.step + 1) + ' of ' + EV.steps.length + '</span><p class="sfv-oname">' + st.name + '</p><p class="sfv-otext">&ldquo;' + st.text + '&rdquo;</p>' +
      '<p class="sfv-recipe">' + needText(need) + '</p><p class="sfv-reward">' + st.coins + ' coins &middot; 10 experience' + (st.deco ? ' &middot; a New Year decoration' : ' &middot; the ' + EV.badge + ' badge') + '</p>' +
      btn('evkeep', 'x', 'Help him keep it', !hasNeed(need)) + '</div></div>';
    return h;
  }

  /* ---------- Art ---------- */
  function art(p, state) {
    var k = p.crop || p.art || p.kind;
    if (k === 'cottage') state = fed ? 'fed' : '';
    if (k === 'third') state = S.third ? 'done' : '';
    return SFVArt.tile(k, state, { lanterns: k === 'cottage' && evDeco('lanterns') });
  }
  var I = SFVArt.icon;

  /* ---------- Rendering ---------- */
  function fmt(ms) {
    if (ms <= 0) return 'Ready';
    var s = Math.ceil(ms / 1000), m = Math.floor(s / 60);
    return m + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }
  function needText(need) {
    var parts = [];
    for (var k in need) parts.push('<span class="sfv-need' + ((S.inv[k] || 0) >= need[k] ? ' sfv-have' : '') + '">' + I(k, 20) + need[k] + ' ' + ITEMS[k].name + ' <em>(' + (S.inv[k] || 0) + ')</em></span>');
    return parts.join('');
  }
  function btn(act, id, label, dis) {
    return '<button type="button" class="sfv-btn" data-v="' + act + '" data-id="' + id + '"' + (dis ? ' disabled' : '') + '>' + label + '</button>';
  }
  function tile(p) {
    var locked = S.level < p.lvl, t = now(), state = '', body = '';
    if (locked) {
      body = '<p class="sfv-lock">Opens at level ' + p.lvl + '</p>';
    } else if (p.kind === 'crop') {
      var c = S.crops[p.id];
      if (!c) body = btn('plant', p.id, 'Plant (' + durLabel(p.crop, CROPS[p.crop].mins) + ')');
      else if (t < c.end) { state = 'growing'; body = '<p class="sfv-timer" data-end="' + c.end + '">' + fmt(c.end - t) + '</p>'; }
      else { state = 'ready'; body = btn('harvest', p.id, 'Harvest ' + CROPS[p.crop].yield + ' ' + ITEMS[p.crop].name); }
    } else if (p.kind === 'maker') {
      var m = S.make[p.id], r = p.recipe;
      if (!m) body = '<p class="sfv-recipe">' + needText(r.need) + '</p>' + btn('make', p.id, 'Make ' + ITEMS[r.out].name + ' (' + durLabel(r.out, r.mins) + ')', !hasNeed(r.need));
      else if (t < m.end) { state = 'growing'; body = '<p class="sfv-small">Making ' + ITEMS[r.out].name + '</p><p class="sfv-timer" data-end="' + m.end + '">' + fmt(m.end - t) + '</p>'; }
      else { state = 'ready'; body = btn('collect', p.id, 'Collect ' + ITEMS[r.out].name); }
    } else if (p.kind === 'cottage') {
      body = '<p class="sfv-small">' + decorCount() + ' of ' + DECOR.length + ' comforts placed</p>' + btn('decor', 'x', decorOpen ? 'Close the shop' : 'Furnish the cottage');
    } else if (p.kind === 'pub') {
      if (S.cardDay !== today()) { S.cardDay = today(); S.cardPaid = 0; }
      var left = PAID_GAMES - S.cardPaid;
      body = '<p class="sfv-small">' + (left > 0 ? left + ' paid game' + (left === 1 ? '' : 's') + ' left today' : 'No more coins today, play for fun') + '</p>' + btn('cards', 'x', 'Play the card game');
    } else if (p.kind === 'green') {
      body = '<p class="sfv-small">Join two matching items to make a better one, and send the best to the larder.</p>' + btn('match', 'x', 'Open the garden');
    } else if (p.kind === 'wall') {
      body = '<p class="sfv-small">Dmitri, Tigerlily and Dame Winifred sit here and send orders that pay extra.</p>';
    } else if (p.kind === 'third') {
      body = S.third ? '<p class="sfv-small">Restored. The lights are on again.</p>' : '<p class="sfv-small">Empty since the teenage girl left for university.</p>' + btn('third', 'x', 'Restore for ' + THIRD_COST + ' coins', S.coins < THIRD_COST);
    }
    return '<div class="sfv-tile' + (state === 'ready' ? ' sfv-ready' : '') + (tutTarget() === p.id ? ' sfv-pulse' : '') + '" id="sfv-t-' + p.id + '">' +
      '<div class="sfv-art">' + art(p, state) + '</div><p class="sfv-tname">' + p.name + '</p>' + body + '</div>';
  }
  function orderCard(o) {
    var ok = canFill(o), his = o.from === 'his', icons = '';
    for (var k in o.need) icons += '<span class="sfv-oicon">' + I(k, 34) + '</span>';
    return '<div class="sfv-order' + (his ? '' : ' sfv-wallorder') + (ok ? ' sfv-ok' : '') + (S.tut === 4 && ok ? ' sfv-pulse' : '') + '" id="sfv-o-' + o.id + '">' +
      '<div class="sfv-ohead">' + (his ? '<span class="sfv-ocat">' + SFVArt.cat(band(), 44) + '</span>' : '') + '<div class="sfv-oicons">' + icons + '</div>' +
      '<span class="sfv-ofrom">' + (his ? 'From Sir Archibald' : 'From the Garden Wall') + '</span>' +
      '<p class="sfv-oname">' + o.name + '</p></div>' +
      '<div class="sfv-obody"><p class="sfv-otext">' + o.text + '</p>' +
      '<p class="sfv-recipe">' + needText(o.need) + '</p>' +
      '<p class="sfv-reward">' + Math.round(o.coins * coinMult()) + ' coins &middot; ' + o.xp + ' experience' + (his ? ' &middot; calms him' : '') + '</p>' +
      '<div class="sfv-orow">' + btn('fill', o.id, 'Fill order', !ok) + '<button type="button" class="sfv-link' + (pendingDiscard === o.id ? ' sfv-warn' : '') + '" data-v="discard" data-id="' + o.id + '">' + (pendingDiscard === o.id ? (his ? 'Tap again: he will be 3 more annoyed' : 'Tap again to throw away') : 'Throw away') + '</button></div></div></div>';
  }
  function hint() {
    var t = now(), i, p;
    for (i = 0; i < PLOTS.length; i++) {
      p = PLOTS[i]; if (S.level < p.lvl) continue;
      if ((p.kind === 'crop' && S.crops[p.id] && t >= S.crops[p.id].end) || (p.kind === 'maker' && S.make[p.id] && t >= S.make[p.id].end)) return 'Something is ready in the village. Tap Harvest or Collect.';
    }
    for (i = 0; i < S.orders.length; i++) if (canFill(S.orders[i])) return 'You have everything for an order on the Chart on the Fridge.';
    if (EV) { var es0 = evState(); if (es0.step < EV.steps.length && hasNeed(evNeed(es0))) return 'You can help him keep his New Year resolution. It is just below.'; }
    for (i = 0; i < PLOTS.length; i++) {
      p = PLOTS[i]; if (S.level < p.lvl) continue;
      if (p.kind === 'maker' && !S.make[p.id] && hasNeed(p.recipe.need)) return p.name + ' can make ' + ITEMS[p.recipe.out].name + ' now.';
    }
    for (i = 0; i < PLOTS.length; i++) {
      p = PLOTS[i]; if (S.level < p.lvl) continue;
      if (p.kind === 'crop' && !S.crops[p.id]) return 'Tap Plant on an empty ' + p.name + ' to start growing.';
    }
    return 'Everything is busy. Crops and kitchens keep working while you are away.';
  }
  var TUT = [
    { t: 'Tap Plant on a Catnip Patch.', target: 'patch1' },
    { t: 'Your catnip is growing. When the timer ends, tap Harvest.', target: 'patch' },
    { t: 'You now have enough catnip. Tap Make Catnip Mouse at the Workshop.', target: 'workshop' },
    { t: 'When the timer ends, tap Collect at the Workshop.', target: 'workshop' },
    { t: 'Tap Fill order to give Sir Archibald his Catnip Mouse.', target: 'order' }
  ];
  function tutTarget() {
    if (S.tut >= 5) return null;
    var tg = TUT[S.tut].target;
    if (tg === 'patch') { for (var k in S.crops) return k; return 'patch1'; }
    return tg;
  }
  function badgeStrip() {
    if (!fed) return '';
    return '<div class="sfg-fed">' + SFV_BADGE(56) + '<p>' + (justFed ? '<strong>Thank you for feeding him.</strong> You are now a Royal Food Taster: a free Tuna Treat every day, and The Gift of Tuna in every card game.' : '<strong>Royal Food Taster.</strong> A free Tuna Treat every day, and The Gift of Tuna in every card game.') + '</p></div>';
  }
  function statusBar() {
    var pct = Math.min(100, Math.round(S.annoy / MAXA * 100));
    var nextXp = S.level < 5 ? XP_FOR[S.level + 1] : null;
    var xpPct = nextXp ? Math.min(100, Math.round((S.xp - XP_FOR[S.level]) / (nextXp - XP_FOR[S.level]) * 100)) : 100;
    return '<div class="sfv-status sfg-mood-b' + band() + '">' +
      '<span class="sfg-portrait sfv-sp">' + SFVArt.cat(band(), 64) + '</span>' +
      '<div class="sfv-sblock sfv-smood"><span class="sfv-slabel">His mood</span><span class="sfv-sval">' + bandName() + '</span>' +
      '<div class="sfg-bar sfv-sbar"><div class="sfg-fill sfg-b' + band() + '" style="width:' + pct + '%"></div></div><span class="sfv-ssub">Annoyance ' + S.annoy + ' of ' + MAXA + '</span></div>' +
      '<div class="sfv-sblock"><span class="sfv-slabel">Coins</span><span class="sfv-sval">' + S.coins + '</span></div>' +
      '<div class="sfv-sblock"><span class="sfv-slabel">Level</span><span class="sfv-sval">' + S.level + '</span>' +
      '<div class="sfv-xpbar"><div style="width:' + xpPct + '%"></div></div><span class="sfv-ssub">' + (nextXp ? (nextXp - S.xp) + ' to level ' + (S.level + 1) : 'Top level for now') + '</span></div></div>';
  }
  function nextStep() {
    var tut = S.tut < 5, txt = tut ? TUT[S.tut].t : hint();
    var target = tut ? tutTarget() : null;
    var h = '<div class="sfv-next' + (tut ? ' sfv-next-tut' : '') + '">';
    if (tut) {
      h += '<span class="sfv-eyebrow">First steps &middot; ' + (S.tut + 1) + ' of 5</span><div class="sfv-dots">';
      for (var i = 0; i < 5; i++) h += '<span class="sfv-dot' + (i < S.tut ? ' sfv-dot-done' : (i === S.tut ? ' sfv-dot-now' : '')) + '"></span>';
      h += '</div>';
    } else h += '<span class="sfv-eyebrow">What to do next</span>';
    h += '<p class="sfv-nexttext">' + txt + '</p>';
    if (target) h += '<button type="button" class="sfv-link" data-v="show" data-id="' + (target === 'order' ? 'orders' : 't-' + target) + '">Show me</button>';
    return h + '</div>';
  }
  function coinShop() {
    if (!COIN_SHOP_URL) return '';
    var signed = window.SFV_CLOUD && SFV_CLOUD.user;
    var h = '<div class="sfv-shop" id="sfv-shop"><div class="sfv-shophead">' + I('crown', 44) + '<div><span class="sfv-eyebrow">The coin shop</span><h2 class="sfv-h2">Top up your coins</h2></div></div><div class="sfv-packs">';
    COIN_PACKS.forEach(function (p, k) { h += '<div class="sfv-pack' + (k === 1 ? ' sfv-best' : '') + '">' + (k === 1 ? '<span class="sfv-tagline">Most popular</span>' : '') + '<span class="sfv-pcoins">' + p.coins.toLocaleString('en-GB') + '</span><span class="sfv-slabel">coins</span><span class="sfv-pprice">' + p.price + '</span></div>'; });
    h += '</div>';
    if (signed) h += '<p class="sfv-small">Coins go straight into your account. At checkout, use the same email you signed in with: <strong>' + (SFV_CLOUD.user.email || '') + '</strong>.</p><a class="sfv-btn sfv-shopbtn" href="' + COIN_SHOP_URL + '">Buy coins</a>';
    else h += '<p class="sfv-small">Sign in first, so your coins know where to go. Then buy with the same email.</p><button type="button" class="sfv-btn" data-v="show" data-id="account">Sign in to buy coins</button>';
    return h + '</div>';
  }
  function teaser() {
    if (S.level >= 5) return '';
    var nl = S.level + 1, names = PLOTS.filter(function (p) { return p.lvl === nl; }).map(function (p) { return p.name; });
    return '<div class="sfv-tile sfv-teaser"><span class="sfv-eyebrow">Opens at level ' + nl + '</span><p class="sfv-tname">' + names.join(', ') + '</p><p class="sfv-small">Fill orders to earn experience and open more of the village.</p></div>';
  }
  function render() {
    if (cardsOpen) return;
    SFVArt.setHat(evDeco('hat'));
    var h = '';
    if (S.tut === 0) h += '<p class="sfv-story">Lorraine rescued Sir Archibald Fluffington III. Jeremy&rsquo;s was the second house he visited. Now they live together, and he rules Little Pawsworth from the middle of the sofa.</p>';
    h += badgeStrip();
    h += statusBar();
    if (S.badges.length) h += '<p class="sfv-badges"><span class="sfv-eyebrow">Badges</span>' + S.badges.map(function (b) { return '<span class="sfv-badge">' + b + '</span>'; }).join('') + '</p>';
    if (sulking()) h += '<p class="sfv-sulk">He is sulking. Anything you start now takes twice as long. Fill his orders to calm him down.</p>';
    h += nextStep();
    h += eventPanel();
    h += '<h2 class="sfv-h2">The Village</h2>';
    if (evDeco('bunting')) h += '<div class="sfv-bunting">' + SFVArt.bunting('Happy 2027 from Little Pawsworth') + '</div>';
    h += '<div class="sfv-map">' + PLOTS.filter(function (p) { return S.level >= p.lvl; }).map(tile).join('') + teaser() + '</div>';
    if (decorOpen) {
      h += '<div class="sfv-decor" id="sfv-decor"><h2 class="sfv-h2">Furnish the cottage</h2><p class="sfv-sub">Each comfort calms him by ' + DECOR_CALM + ' and adds 5% to every order.</p><div class="sfv-dlist">' +
        DECOR.map(function (d) {
          var own = S.decor[d.id], lock = S.level < d.lvl;
          return '<div class="sfv-ditem"><p class="sfv-tname">' + d.name + '</p><p class="sfv-small">' + (own ? 'Placed. He approves.' : (lock ? 'Opens at level ' + d.lvl : d.cost + ' coins')) + '</p>' + (own || lock ? '' : btn('buy', d.id, 'Buy', S.coins < d.cost)) + '</div>';
        }).join('') + '</div></div>';
    }
    h += '<div id="sfv-orders"><h2 class="sfv-h2">The Chart on the Fridge</h2><p class="sfv-sub">His orders. Fill them for coins and experience, and to calm him down.</p>';
    h += '<div class="sfv-inv"><span class="sfv-eyebrow">In your larder</span><div class="sfv-chips">' + ITEM_ORDER.filter(function (k) { return unlocked(k) || (S.inv[k] || 0) > 0; }).map(function (k) { return '<span class="sfv-chip">' + I(k, 24) + ITEMS[k].name + ' <strong>' + (S.inv[k] || 0) + '</strong></span>'; }).join('') + '</div></div>';
    h += '<div class="sfv-orders">' + S.orders.map(orderCard).join('') + '</div></div>';
    h += coinShop();
    if (toastMsg) h += '<div class="sfv-toast" role="status">' + toastMsg + '</div>';
    app.innerHTML = h;
  }
  function toast(m) {
    toastMsg = m;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastMsg = ''; render(); }, 4500);
  }

  function renderFeed() {
    var box = document.getElementById('sfv-feed');
    if (!box) return;
    box.innerHTML = fed
      ? '<div class="sfg-cta"><span class="sfg-eyebrow">Play it at the table</span><h3 class="sfg-cta-title">The print-and-play cards</h3><p class="sfg-cta-text">Print the full deck at home and play the Sir Fluffington III card game with friends, Event and Demand cards included.</p><a class="sfg-btn" href="' + SHOP_URL + '">Get the printable cards</a></div>'
      : '<div class="sfg-cta">' + SFV_BADGE(120) + '<span class="sfg-eyebrow">Feed Sir Archibald</span><h3 class="sfg-cta-title">Become a Royal Food Taster</h3><p class="sfg-cta-text">Buy him a pouch of wet food and you receive the Royal Food Taster badge by email. Unlock it here for a free Tuna Treat every day in the village and The Gift of Tuna in every card game. The print-and-play cards are on the same page.</p><a class="sfg-btn" href="' + SHOP_URL + '">Buy him wet food</a></div>';
  }

  /* ---------- Events ---------- */
  app.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-v]');
    if (!el || el.disabled) return;
    var v = el.getAttribute('data-v'), id = el.getAttribute('data-id');
    var nid = parseInt(id, 10);
    if (v !== 'discard') pendingDiscard = null;
    if (v === 'show') {
      var tg = document.getElementById('sfv-' + id);
      if (tg) { var y = tg.getBoundingClientRect().top + window.pageYOffset - 120; window.scrollTo({ top: y, behavior: 'smooth' }); }
      return;
    }
    if (v === 'plant') plant(id);
    else if (v === 'harvest') harvest(id);
    else if (v === 'make') startMake(id);
    else if (v === 'collect') collect(id);
    else if (v === 'fill') fill(nid);
    else if (v === 'discard') discard(nid);
    else if (v === 'decor') decorOpen = !decorOpen;
    else if (v === 'buy') buyDecor(id);
    else if (v === 'third') restoreThird();
    else if (v === 'intro') S.intro = true;
    else if (v === 'evkeep') evKeep();
    else if (v === 'cards') { save(); openCards(); return; }
    else if (v === 'match') { save(); openMatch(); return; }
    save();
    render();
  });
  var closeBtn = document.getElementById('sfv-close');
  if (closeBtn) closeBtn.addEventListener('click', closeCards);

  /* ---------- Clock ---------- */
  setInterval(function () {
    if (cardsOpen) return;
    var els = app.querySelectorAll('[data-end]'), t = now(), flip = false;
    for (var i = 0; i < els.length; i++) {
      var end = parseInt(els[i].getAttribute('data-end'), 10);
      if (t >= end) flip = true; else els[i].textContent = fmt(end - t);
    }
    if (flip) render();
  }, 1000);
  setInterval(function () { if (!cardsOpen) save(); }, 15000);

  var cl = document.getElementById('sfg-cardlist');
  if (cl) cl.innerHTML = SFGCards.cardListHtml();
  load();
  renderFeed();
  render();
  if (window.SFV_CLOUD && SFV_CLOUD.enabled) {
    SFV_CLOUD.bind({
      get: function () { return S; },
      replace: function (s) { S = s; normalise(); while (S.orders.length < slots()) S.orders.push(newOrder()); save(); renderFeed(); render(); },
      refresh: function () { if (!cardsOpen) render(); },
      credit: function (id, c) {
        S.claimed = S.claimed || [];
        if (S.claimed.indexOf(id) !== -1 || !c) return;
        S.claimed.push(id);
        var bits = [];
        if (c.coins) { S.coins += c.coins; bits.push(c.coins.toLocaleString('en-GB') + ' coins'); }
        if (c.fed) { fed = true; S.fed = true; justFed = true; try { window.localStorage.setItem(FED_KEY, '1'); } catch (e) {} normalise(); renderFeed(); bits.push('the Royal Food Taster badge'); }
        if (bits.length) toast('Thank you. ' + bits.join(' and ') + ' added to your village.');
        save(); if (!cardsOpen) render();
      }
    });
  }
})();
