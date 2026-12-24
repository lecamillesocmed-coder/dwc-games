/* VERSION: Little Pawsworth v2.0 - 24 Dec 2026 23:58 (Kuala Lumpur, UTC+8) */
var SFGCards = (function () {
  var CAT_IMG = '';
  var root = null, fed = false, onEnd = null, onClose = null, awarded = null, bound = false;
  var E = SFG;

  function sign(v) { return v > 0 ? '+' + v : '' + v; }
  function esc(s) { return String(s); }

  function persona(v, opts) {
    opts = opts || {};
    var base = (opts.base !== undefined) ? opts.base : v;
    var t = E.tierOf(base);
    var cls = 'sfg-card ' + (base < 0 ? 'sfg-minus' : 'sfg-plus');
    if (opts.sel) cls += ' sfg-sel';
    if (opts.btn) cls += ' sfg-btn-card';
    var changed = (v !== base) ? '<span class="sfg-was">was ' + sign(base) + '</span>' : '';
    var inner = '<span class="sfg-cname">' + t.name + '</span><span class="sfg-cval">' + sign(v) + '</span>' + changed;
    if (opts.btn) return '<button type="button" class="' + cls + '" data-act="' + opts.btn + '" data-id="' + opts.id + '">' + inner + '</button>';
    return '<div class="' + cls + '">' + inner + '</div>';
  }
  function faceDown(label) {
    return '<div class="sfg-card sfg-down"><span class="sfg-cname">' + label + '</span><span class="sfg-cval">?</span></div>';
  }

  function meterHtml(S) {
    var pct = Math.min(100, Math.round(S.meter / E.MAX * 100));
    return '<div class="sfg-meter sfg-mood-b' + E.band(S.meter) + '">' +
      '<span class="sfg-portrait">' + SFVArt.cat(E.band(S.meter), 84) + '</span>' +
      '<div class="sfg-meter-body">' +
      '<div class="sfg-meter-top"><span class="sfg-eyebrow">Annoyance Level</span><span class="sfg-meter-num">' + S.meter + ' / ' + E.MAX + ' &middot; ' + E.bandName(S.meter) + '</span></div>' +
      '<div class="sfg-bar"><div class="sfg-fill sfg-b' + E.band(S.meter) + '" style="width:' + pct + '%"></div>' +
      '<span class="sfg-tick" style="left:34.4%"></span><span class="sfg-tick" style="left:71.9%"></span></div>' +
      '<div class="sfg-bands"><span>Content</span><span>Twitchy</span><span>Ready to Pounce</span></div></div></div>';
  }

  function moodHtml(type, m, cancelled) {
    if (m && cancelled) return '<div class="sfg-mood sfg-mood-down"><span class="sfg-eyebrow">' + type + ' card cancelled</span><span class="sfg-mood-name">' + m.name + '</span><span class="sfg-mood-text">You Can&rsquo;t Have That. This one does not count.</span></div>';
    if (!m) return '<div class="sfg-mood sfg-mood-down"><span class="sfg-eyebrow">' + type + ' card</span><span class="sfg-mood-name">Face down</span><span class="sfg-mood-text">Turned over after you play.</span></div>';
    return '<div class="sfg-mood"><span class="sfg-eyebrow">' + type + ' card</span><span class="sfg-mood-name">' + m.name + '</span><span class="sfg-mood-text">' + m.text + '</span></div>';
  }

  function verdictLine(r) {
    if (r.asleep) return 'He is asleep. No contest.';
    var rule = r.low ? ' (lowest card wins)' : '';
    return (r.youWin ? 'You beat him' : 'He wins') + rule + '.';
  }
  function outcomeHtml(r, final) {
    var arrow = r.from + ' &rarr; ' + r.to;
    var pick = r.pickups ? ('You pick up ' + r.pickups + ' card' + (r.pickups > 1 ? 's' : '') + '.') : 'No cards to pick up.';
    return '<div class="sfg-outcome"><span class="sfg-eyebrow">' + (final ? 'His verdict' : 'As it stands') + '</span>' +
      '<p class="sfg-out-main">' + verdictLine(r) + '</p>' +
      '<p class="sfg-out-sub">Annoyance Level ' + arrow + '. ' + pick + '</p></div>';
  }

  function actionsHtml(S) {
    var live = S.phase === 'respond' && !S.locked;
    var h = '<div class="sfg-section"><span class="sfg-eyebrow">Your Action Cards</span>';
    if (!S.actHand.length) return h + '<p class="sfg-note">None left.</p></div>';
    h += '<div class="sfg-actions">';
    S.actHand.forEach(function (a) {
      var on = S.action === a.id;
      var dis = (!live || (S.action && !on)) ? ' disabled' : '';
      h += '<button type="button" class="sfg-action' + (on ? ' sfg-on' : '') + '" data-act="action" data-id="' + a.id + '"' + dis + '>' +
        '<span class="sfg-a-name">' + a.name + '</span><span class="sfg-a-text">' + a.text + '</span></button>';
    });
    h += '</div>';
    if (S.phase === 'respond') {
      if (S.locked) h += '<p class="sfg-note">You have used your Action for this round.</p>';
      else if (!S.action) h += '<p class="sfg-note">Optional: play one Action card to change the outcome, then accept his verdict.</p>';
    }
    if (S.action) {
      var a = E.find(E.ACTIONS, S.action);
      h += '<div class="sfg-opts">';
      if (a.opt === 'target' || a.opt === 'catnip') {
        h += optBtn('target', 'you', 'My card') + optBtn('target', 'him', 'His card');
      }
      if (a.opt === 'which') h += optBtn('which', 'event', 'Cancel the Event') + optBtn('which', 'demand', 'Cancel the Demand');
      if (a.opt === 'catnip') h += optBtn('op', 'double', 'Double') + optBtn('op', 'halve', 'Halve');
      if (a.opt === 'hand') {
        S.hand.forEach(function (c) { if (c.id !== S.chosen.id) h += optBtn('card', c.id, sign(c.v) + ' ' + E.tierOf(c.v).name); });
      }
      h += '<button type="button" class="sfg-link" data-act="undo">Take the Action back</button></div>';
    }
    return h + '</div>';
  }
  function optBtn(k, v, label) {
    var on = E.state().opt[k] === v;
    return '<button type="button" class="sfg-opt' + (on ? ' sfg-on' : '') + '" data-act="opt" data-k="' + k + '" data-v="' + v + '">' + label + '</button>';
  }

  function handHtml(S, exclude) {
    var n = S.hand.length - (exclude ? 1 : 0);
    var h = '<div class="sfg-section"><span class="sfg-eyebrow">Your hand &middot; ' + n + ' card' + (n === 1 ? '' : 's') + '</span><div class="sfg-hand">';
    S.hand.forEach(function (c) {
      if (exclude && c.id === exclude) return;
      if (S.phase === 'choose') h += persona(c.v, { btn: 'pick', id: c.id, sel: S.selected === c.id });
      else h += persona(c.v);
    });
    return h + '</div></div>';
  }

  function endHtml(S) {
    var verdict;
    if (!S.won) verdict = 'The Annoyance Level hit 32. Sir Fluffington has left the room and taken the good cushion with him.';
    else if (S.meter <= 10) verdict = 'Your hand is empty and he is purring. You are, briefly, his favourite.';
    else if (S.meter <= 22) verdict = 'Your hand is empty and he is tolerating you. From him, that is high praise.';
    else verdict = 'Your hand is empty. He is staring at you, but you survived.';
    if (S.won && fed) verdict += ' He remembers who feeds him.';
    var h = '<div class="sfg-end">' +
      '<span class="sfg-eyebrow">' + (S.won ? 'You kept him happy' : 'Game over') + '</span>' +
      '<h2 class="sfg-end-title">' + (S.won ? 'He Approves. Mostly.' : 'He Has Stormed Off') + '</h2>' +
      '<p class="sfg-end-text">' + verdict + '</p>' +
      '<div class="sfg-stats"><div><span class="sfg-stat">' + S.meter + '</span><span class="sfg-stat-l">Final level</span></div>' +
      '<div><span class="sfg-stat">' + S.round + '</span><span class="sfg-stat-l">Rounds</span></div></div>' +
      '<p class="sfg-note">' + (awarded ? 'You earned ' + awarded + ' coins for the village.' : 'No coins this time. He has had enough cards for today, or you lost.') + '</p>' +
      '<div class="sfg-row"><button type="button" class="sfg-btn" data-act="close">Back to the village</button>' +
      '<button type="button" class="sfg-btn sfg-ghost" data-act="restart">Play again</button></div></div>';
    return h;
  }

  function render() {
    var S = E.state();
    var h = meterHtml(S);
    if (S.phase === 'over') {
      if (awarded === null) awarded = onEnd ? onEnd(S.won, S.meter, S.round) : 0;
      root.innerHTML = h + endHtml(S); return;
    }

    var r = (S.phase === 'respond') ? E.compute() : (S.phase === 'result' ? S.result : null);
    h += '<p class="sfg-round">Round ' + S.round + '</p>';
    h += '<div class="sfg-table">';
    h += '<div class="sfg-slot"><span class="sfg-eyebrow">Sir Fluffington</span>';
    if (S.phase === 'choose') {
      h += faceDown(S.hint.name);
      h += '<span class="sfg-hint">Feeling ' + S.hint.name + ': ' + S.hint.mood.toLowerCase() + ', ' + sign(S.hint.min) + ' to ' + sign(S.hint.max) + '</span>';
    } else h += persona(r.h, { base: S.his });
    h += '</div>';
    h += '<div class="sfg-slot"><span class="sfg-eyebrow">You</span>';
    if (S.phase === 'choose') {
      var sel = S.selected ? E.find(S.hand, S.selected) : null;
      h += sel ? persona(sel.v) : faceDown('Pick a card');
    } else h += persona(r.y, { base: r.card.v });
    h += '</div></div>';
    var ch = S.phase === 'choose';
    h += '<div class="sfg-moods">' + moodHtml('Event', ch ? null : S.event, !ch && r.action === 'canthave' && S.opt.which === 'event') +
      moodHtml('Demand', ch ? null : S.demand, !ch && r.action === 'canthave' && S.opt.which === 'demand') + '</div>';
    if (S.notes && S.notes.length) h += '<p class="sfg-note">' + S.notes.join(' ') + '</p>';
    if (S.phase === 'respond' && S.swap && r.ev === 'tired' && r.card.id === S.swap.id) h += '<p class="sfg-note">Tired and grumpy, he swapped your card for a random one.</p>';

    if (S.phase === 'choose') {
      h += '<button type="button" class="sfg-btn sfg-wide" data-act="play"' + (S.selected ? '' : ' disabled') + '>Play this card</button>';
    } else if (S.phase === 'respond') {
      h += outcomeHtml(r, false);
      h += '<button type="button" class="sfg-btn sfg-wide" data-act="accept"' + (E.actionReady() ? '' : ' disabled') + '>Accept his verdict</button>';
    } else {
      h += outcomeHtml(r, true);
      h += '<button type="button" class="sfg-btn sfg-wide" data-act="next">Next round</button>';
    }
    h += handHtml(S, S.phase === 'respond' ? r.card.id : null);
    h += actionsHtml(S);
    root.innerHTML = h;
  }

  function bind() {
  root.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (act === 'pick') E.select(id);
    else if (act === 'play') E.play();
    else if (act === 'action') { if (E.state().action === id) E.clearAction(); else E.useAction(id); }
    else if (act === 'opt') E.setOpt(el.getAttribute('data-k'), el.getAttribute('data-v'));
    else if (act === 'undo') E.clearAction();
    else if (act === 'accept') E.commit();
    else if (act === 'next') E.startRound();
    else if (act === 'restart') { awarded = null; E.newGame({ fed: fed }); }
    else if (act === 'close') { if (onClose) onClose(); return; }
    render();
    if (act === 'play' || act === 'next' || act === 'restart' || act === 'accept') {
      var top = root.getBoundingClientRect().top + window.pageYOffset - 80;
      if (window.pageYOffset > top) window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });
  }

  function cardListHtml() {
    var h = '';
    ['Event', 'Demand'].forEach(function (t) {
      var list = E.MOODS.filter(function (m) { return m.type === t; });
      h += '<h4>' + t + ' cards (' + list.length + ')</h4><ul>';
      list.forEach(function (m) { h += '<li><strong>' + m.name + '</strong>: ' + m.text + '</li>'; });
      h += '</ul>';
    });
    h += '<h4>Action cards (12)</h4><ul>';
    E.ACTIONS.forEach(function (a) { h += '<li><strong>' + a.name + '</strong>: ' + a.text + '</li>'; });
    return h + '</ul>';
  }
  function mount(el, opts) {
    root = el; fed = !!opts.fed; onEnd = opts.onEnd; onClose = opts.onClose; CAT_IMG = opts.img || '';
    awarded = null;
    if (!bound) { bind(); bound = true; }
    E.newGame({ fed: fed });
    render();
  }
  return { mount: mount, cardListHtml: cardListHtml };
})();
