(function () {
  'use strict';
  var link = window.GhoulOpenLink.parse(window.location.hash);
  var $ = function (id) { return document.getElementById(id); };
  var releases = 'https://github.com/ebaniyhuesos3-blip/ghoul-music-releases/releases';

  $('download').href = releases;

  if (!link) {
    $('title').textContent = 'Ссылка повреждена';
    $('lead').textContent =
      'Похоже, ссылка скопирована не целиком. Попроси отправить её ещё раз.';
    $('open').hidden = true;
    $('manual').hidden = true;
    return;
  }

  var track = link.kind === 'track';
  $('title').textContent = track ? 'Тебе отправили трек' : 'Тебе отправили плейлист';
  $('lead').textContent = track
    ? 'Нажми кнопку — он сразу заиграет в GhOuL music.'
    : 'Нажми кнопку — плейлист добавится в твою медиатеку GhOuL music.';
  document.title = (track ? 'Трек' : 'Плейлист') + ' · GhOuL music';
  $('open').href = link.app;
  $('app-link').textContent = link.app;

  $('copy').addEventListener('click', function () {
    var done = function (ok) {
      $('copy').textContent = ok ? 'Скопировано' : 'Выдели и скопируй вручную';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link.app).then(
        function () { done(true); },
        function () { done(false); }
      );
    } else {
      done(false);
    }
  });

  // On a computer the app can be started at once; phones need a tap, and iOS
  // shows an error for an address it does not know, so it is skipped there.
  var ua = navigator.userAgent || '';
  if (!/Android|iPhone|iPad|iPod/i.test(ua)) {
    window.setTimeout(function () { window.location.href = link.app; }, 400);
  }
})();
