/* VERSION: Little Pawsworth v2.1 - 25 Dec 2026 00:42 (Kuala Lumpur, UTC+8) */
/* Optional sign-in and cloud save for Little Pawsworth (Firebase Authentication + Realtime Database).
   Playing never needs an account. Signing in copies the village to the player's account so it follows them to any device. */
var SFV_CLOUD = (function () {
  /* Paste the web app config from Firebase console > Project settings > Your apps.
     While this stays null, the sign-in bar is hidden and the game saves on the device only. */
  var FIREBASE_CONFIG = null;

  var api = { enabled: false, user: null, push: function () {}, bind: function () {} };
  if (!FIREBASE_CONFIG || typeof firebase === 'undefined') return api;

  var app, auth, db, game = null, timer = null, lastJson = '', box = null, msg = '';
  try {
    app = firebase.initializeApp(FIREBASE_CONFIG, 'littlepawsworth');
    auth = app.auth();
    db = app.database();
  } catch (e) { return api; }
  api.enabled = true;
  var EMAIL_KEY = 'sfv_signin_email';

  function ref() { return db.ref('villages/' + api.user.uid); }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  function render() {
    if (!box) return;
    var h = '';
    if (api.user) {
      h = '<p class="sfv-acct-on"><strong>Saved to your account</strong> &middot; ' + esc(api.user.email || api.user.displayName || 'signed in') + '. Your village follows you to any device. <button type="button" class="sfv-link" data-c="out">Sign out</button></p>';
    } else {
      h = '<div class="sfv-acct-off"><p><strong>Playing as a guest.</strong> Your village is saved on this device. Sign in to keep it on every device you use.</p>' +
        '<div class="sfv-acct-row"><button type="button" class="sfv-btn" data-c="google">Sign in with Google</button>' +
        '<span class="sfv-acct-or">or</span><input type="email" id="sfv-email" placeholder="Your email address" autocomplete="email">' +
        '<button type="button" class="sfv-btn sfv-btn-ghost" data-c="email">Email me a sign-in link</button></div>' +
        '<p class="sfv-small">No password needed. We only use your email to save your village.</p></div>';
    }
    if (msg) h += '<p class="sfv-acct-msg">' + msg + '</p>';
    box.innerHTML = h;
  }
  function setMsg(m) { msg = m; render(); }

  function bindUi() {
    box = document.getElementById('sfv-account');
    if (!box) return;
    box.style.display = 'block';
    box.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-c]');
      if (!el) return;
      var c = el.getAttribute('data-c');
      if (c === 'google') {
        var p = new firebase.auth.GoogleAuthProvider();
        auth.signInWithPopup(p).catch(function (e) {
          if (e && e.code === 'auth/popup-blocked') auth.signInWithRedirect(p);
          else setMsg('Sign-in did not finish. Please try again.');
        });
      } else if (c === 'email') {
        var em = (document.getElementById('sfv-email') || {}).value || '';
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { setMsg('Please enter a valid email address.'); return; }
        auth.sendSignInLinkToEmail(em, { url: window.location.origin + window.location.pathname, handleCodeInApp: true }).then(function () {
          try { window.localStorage.setItem(EMAIL_KEY, em); } catch (e) {}
          setMsg('Check your inbox for a sign-in link from Little Pawsworth. Open it on this device.');
        }).catch(function () { setMsg('We could not send the link. Please check the address and try again.'); });
      } else if (c === 'out') {
        auth.signOut();
      }
    });
    render();
  }

  /* Finish an email-link sign-in when the player returns from their inbox */
  if (auth.isSignInWithEmailLink(window.location.href)) {
    var saved = null;
    try { saved = window.localStorage.getItem(EMAIL_KEY); } catch (e) {}
    if (!saved) saved = window.prompt('Please confirm your email address to finish signing in');
    if (saved) {
      auth.signInWithEmailLink(saved, window.location.href).then(function () {
        try { window.localStorage.removeItem(EMAIL_KEY); history.replaceState(null, '', window.location.pathname); } catch (e) {}
      }).catch(function () { setMsg('That sign-in link has expired or was already used. Please ask for a new one.'); });
    }
  }

  var creditRef = null;
  function ekey(email) { return String(email || '').toLowerCase().split('.').join(','); }
  function watchCredits() {
    if (creditRef) { creditRef.off(); creditRef = null; }
    if (!api.user || !api.user.email || !game || !game.credit) return;
    creditRef = db.ref('credits/' + ekey(api.user.email));
    creditRef.on('child_added', function (snap) { game.credit(snap.key, snap.val()); });
  }
  function sync() {
    if (!api.user || !game) return;
    ref().once('value').then(function (snap) {
      var cloud = snap.val(), local = game.get();
      if (cloud && cloud.v === 1 && (cloud.xp || 0) > (local.xp || 0)) {
        game.replace(cloud);
        setMsg('Welcome back. We loaded the village saved to your account.');
      } else {
        push(local, true);
        if (cloud) setMsg('Your village on this device was further along, so it is now the one saved to your account.');
      }
      watchCredits();
    }).catch(function () { setMsg('We could not reach your saved village just now. Playing on this device.'); });
  }
  auth.onAuthStateChanged(function (u) {
    api.user = u || null;
    msg = '';
    render();
    sync();
    if (!u && creditRef) { creditRef.off(); creditRef = null; }
    if (game && game.refresh) game.refresh();
  });

  function push(state, now) {
    if (!api.user) return;
    var json = JSON.stringify(state);
    if (json === lastJson) return;
    clearTimeout(timer);
    var go = function () { lastJson = json; ref().set(JSON.parse(json)).catch(function () {}); };
    if (now) go(); else timer = setTimeout(go, 3000);
  }
  api.push = push;
  api.bind = function (g) { game = g; bindUi(); sync(); };
  return api;
})();
