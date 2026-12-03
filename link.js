// The GhOuL share page reads what comes after the "#" of its own address:
//
//   #track/sc/<artist>/<track>[/s-<token>]   a SoundCloud song
//   #track/yt/<videoId>                      a YouTube / YouTube Music song
//   #playlist/<code>                         a playlist saved on the GhOuL server
//
// and turns it into the ghoulmusic:// address the apps register. Nothing else
// is ever accepted, so the page cannot be made to open any other address.
(function (root) {
  'use strict';
  var SLUG = /^[A-Za-z0-9_-]{1,120}$/;
  var VIDEO = /^[A-Za-z0-9_-]{11}$/;
  var CODE = /^[a-z0-9]{10}$/;
  var SECRET = /^s-[A-Za-z0-9_-]{2,100}$/;
  var RESERVED = ['search', 'discover', 'stream', 'you', 'charts', 'pages'];

  /** {kind: 'track' | 'playlist', app: 'ghoulmusic://…'} or null. */
  function parse(hash) {
    var raw = String(hash == null ? '' : hash).replace(/^#\/?/, '');
    if (!raw || raw.length > 300 || /[^A-Za-z0-9_\/-]/.test(raw)) return null;
    var parts = raw.split('/');
    if (parts[parts.length - 1] === '') parts.pop();
    if (parts[0] === 'playlist' && parts.length === 2) {
      var code = parts[1].toLowerCase();
      return CODE.test(code)
        ? { kind: 'playlist', app: 'ghoulmusic://playlist/' + code }
        : null;
    }
    if (parts[0] !== 'track') return null;
    if (parts[1] === 'yt' && parts.length === 3) {
      return VIDEO.test(parts[2])
        ? { kind: 'track', app: 'ghoulmusic://track/yt/' + parts[2] }
        : null;
    }
    if (parts[1] === 'sc' && (parts.length === 4 || parts.length === 5)) {
      var path = parts.slice(2);
      for (var i = 0; i < 2; i++) if (!SLUG.test(path[i])) return null;
      if (RESERVED.indexOf(path[0]) >= 0 || path[1] === 'sets') return null;
      if (path.length === 3 && !SECRET.test(path[2])) return null;
      return { kind: 'track', app: 'ghoulmusic://track/sc/' + path.join('/') };
    }
    return null;
  }

  var api = { parse: parse };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GhoulOpenLink = api;
})(typeof self !== 'undefined' ? self : this);
