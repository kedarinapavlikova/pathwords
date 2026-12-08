/* Pathwords shared helpers: game catalog, saved progress, icons, read-aloud.
   Loaded by the hub and every game page. No build step, no tracking, no network. */
(function () {
  'use strict';

  // ---------- Game catalog (the hub draws its cards from this) ----------
  // jamjar colours: accent = the card's bright ground, deep = the icon and title colour on it, color = the icon on white.
  var GAMES = [
    { id: 'garden',     name: 'ChoiceWords',     blurb: 'Make words from 9 garden letters', url: 'choicewords.html',    color: '#F56B9C', accent: '#F56B9C', deep: '#2A1033' },
    { id: 'readcards',  name: 'ReadCards',       blurb: 'Spell the word on the card',      url: 'readcards.html',  color: '#2A1033', accent: '#FFE680', deep: '#2A1033' },
    { id: 'crosspaths', name: 'CrossPaths',      blurb: 'Fit the words together',          url: 'crosspaths.html', color: '#7A4FD6', accent: '#7A4FD6', deep: '#FFFFFF' },
    { id: 'checklist',  name: 'CheckList',       blurb: 'Name things in a group',          url: 'checklist.html',              color: '#0E7470', accent: '#2EC4C0', deep: '#2A1033' },
    { id: 'trail',      name: 'Pathwords Trail', blurb: 'Trace a word through the letters', url: 'trail.html',             color: '#2A1033', accent: '#E7FF73', deep: '#2A1033' },
    { id: 'fourwords',  name: 'FourWords',       blurb: 'Change one letter at a time',     url: 'fourwords.html',              color: '#7A4FD6', accent: '#C9A7EB', deep: '#2A1033' },
    { id: 'detective',  name: 'Word Detective',  blurb: 'Find the missing letters',        url: 'detective.html',              color: '#2A1033', accent: '#2A1033', deep: '#FFE680' },
    { id: 'butterfly',  name: 'Butterfly Words', blurb: 'Two halves make a word',          url: 'butterfly.html',              color: '#F56B9C', accent: '#FFD6E8', deep: '#2A1033', unlockStars: 6 }
  ];

  var ICONS = {
    garden: '<circle cx="8" cy="12" r="3" fill="{c}" stroke="none"/><circle cx="22" cy="18" r="3" fill="{c}" stroke="none"/><circle cx="34" cy="28" r="3" fill="{c}" stroke="none"/><path d="M8 12 Q14 24 22 18 T34 28" stroke="{c}" stroke-width="2.6" fill="none" stroke-dasharray="3 3"/>',
    readcards: '<rect x="7" y="12" width="18" height="20" rx="3" stroke="{c}" stroke-width="2.6" fill="none" transform="rotate(-7 16 22)"/><rect x="15" y="6" width="18" height="20" rx="3" stroke="{c}" stroke-width="2.6" fill="none" transform="rotate(6 24 16)"/>',
    crosspaths: '<rect x="6" y="6" width="9" height="9" rx="1.5" stroke="{c}" stroke-width="2.4" fill="none"/><rect x="15" y="6" width="9" height="9" rx="1.5" stroke="{c}" stroke-width="2.4" fill="{c}" fill-opacity="0.25"/><rect x="15" y="15" width="9" height="9" rx="1.5" stroke="{c}" stroke-width="2.4" fill="none"/><rect x="24" y="15" width="9" height="9" rx="1.5" stroke="{c}" stroke-width="2.4" fill="{c}" fill-opacity="0.25"/><rect x="15" y="24" width="9" height="9" rx="1.5" stroke="{c}" stroke-width="2.4" fill="none"/>',
    checklist: '<rect x="8" y="6" width="24" height="28" rx="4" stroke="{c}" stroke-width="2.4" fill="none"/><path d="M13 14l2.5 2.5L20 12M13 23l2.5 2.5L20 21" stroke="{c}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 14h4M23 23h4" stroke="{c}" stroke-width="2.4" stroke-linecap="round"/>',
    trail: '<circle cx="10" cy="10" r="4" stroke="{c}" stroke-width="2.4" fill="none"/><circle cx="30" cy="10" r="4" stroke="{c}" stroke-width="2.4" fill="none"/><circle cx="10" cy="30" r="4" stroke="{c}" stroke-width="2.4" fill="none"/><circle cx="30" cy="30" r="4" stroke="{c}" stroke-width="2.4" fill="{c}" fill-opacity="0.25"/><path d="M13 13l14 14M14 10h12" stroke="{c}" stroke-width="2.4" stroke-linecap="round"/>',
    fourwords: '<rect x="6" y="6" width="12" height="12" rx="2" stroke="{c}" stroke-width="2.4" fill="none"/><rect x="22" y="6" width="12" height="12" rx="2" stroke="{c}" stroke-width="2.4" fill="{c}" fill-opacity="0.25"/><rect x="6" y="22" width="12" height="12" rx="2" stroke="{c}" stroke-width="2.4" fill="{c}" fill-opacity="0.25"/><rect x="22" y="22" width="12" height="12" rx="2" stroke="{c}" stroke-width="2.4" fill="none"/>',
    detective: '<circle cx="16" cy="16" r="9" stroke="{c}" stroke-width="2.6" fill="none"/><line x1="22.5" y1="22.5" x2="31" y2="31" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/><path d="M13 16h6M16 13v6" stroke="{c}" stroke-width="2.2" stroke-linecap="round"/>',
    butterfly: '<path d="M20 12 C15 6,7 6,7 14 C7 21,14 22,20 22" stroke="{c}" stroke-width="2.4" fill="none"/><path d="M20 12 C25 6,33 6,33 14 C33 21,26 22,20 22" stroke="{c}" stroke-width="2.4" fill="none"/><path d="M20 22 C16 24,12 30,15 32 C17 33,20 28,20 24 M20 22 C24 24,28 30,25 32 C23 33,20 28,20 24" stroke="{c}" stroke-width="2" fill="none"/><line x1="20" y1="10" x2="20" y2="30" stroke="{c}" stroke-width="1.8" stroke-linecap="round"/>'
  };

  function icon(id, color, size) {
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[id] || '').replace(/\{c\}/g, color) + '</svg>';
  }

  var STAR_PATH = 'M12 3l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.2 6.1-.6z';
  function stars(count, total, color, size) {
    size = size || 14; total = total || 3;
    var s = '';
    for (var i = 0; i < total; i++) {
      var on = i < count;
      s += '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + (on ? color : 'none') +
        '" stroke="' + (on ? color : '#B9A9B6') + '" stroke-width="2" stroke-linejoin="round"><path d="' + STAR_PATH + '"/></svg>';
    }
    return '<span class="pw-stars" role="img" aria-label="' + count + ' of ' + total + ' stars">' + s + '</span>';
  }

  // ---------- Saved progress (this device only) ----------
  var KEY = 'pw-progress-v1';
  function loadAll() {
    try { var p = JSON.parse(localStorage.getItem(KEY)); return (p && typeof p === 'object') ? p : {}; }
    catch (e) { return {}; }
  }
  function saveAll(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function get(gameId) { var p = loadAll(); return (p.games && p.games[gameId]) || {}; }
  // update(gameId, fn): fn receives that game's saved object and may change it. Stars only ever go up.
  function update(gameId, fn) {
    var p = loadAll(); p.games = p.games || {};
    var g = p.games[gameId] || {};
    var before = g.stars || 0;
    fn(g);
    g.stars = Math.max(before, Math.min(3, Math.max(0, g.stars || 0)));
    g.lastPlayed = Date.now();
    p.games[gameId] = g; saveAll(p);
    return g;
  }
  function setStarsAtLeast(gameId, n) { return update(gameId, function (g) { g.stars = Math.max(g.stars || 0, n); }); }
  function totalStars() {
    var p = loadAll(), t = 0;
    if (p.games) for (var k in p.games) t += (p.games[k].stars || 0);
    return t;
  }

  // ---------- Read aloud (built into the device; works offline on most phones) ----------
  function canSpeak() { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }
  function speak(text) {
    if (!canSpeak()) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 0.85; u.pitch = 1.05; u.lang = 'en-US';
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---------- Offline + install support ----------
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  window.PW = {
    GAMES: GAMES, game: function (id) { return GAMES.filter(function (g) { return g.id === id; })[0]; },
    icon: icon, stars: stars,
    get: get, update: update, setStarsAtLeast: setStarsAtLeast, totalStars: totalStars, loadAll: loadAll,
    canSpeak: canSpeak, speak: speak
  };
})();
