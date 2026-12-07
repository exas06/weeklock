// Choix de la langue des pages publiques : ?lang=fr|en (lien ouvert
// depuis l'app), sinon la langue du navigateur, sinon l'anglais. Chaque
// page contient ses langues ; on n'affiche que la bonne.
(function () {
  var langs = ['fr', 'en'];
  var asked = new URLSearchParams(location.search).get('lang');
  var browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  var current = langs.indexOf(asked) >= 0 ? asked : langs.indexOf(browser) >= 0 ? browser : 'en';

  function show(lang) {
    current = lang;
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang));
    });
    // Les liens entre pages gardent la langue choisie.
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var url = new URL(a.getAttribute('href'), location.href);
      url.searchParams.set('lang', lang);
      a.setAttribute('href', url.pathname + url.search);
    });
    var title = document.querySelector('[data-lang="' + lang + '"] h1');
    if (title) {
      var t = title.textContent;
      document.title = t === 'WeekLock' ? 'WeekLock' : t + ' · WeekLock';
    }
  }

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-set');
      show(lang);
      history.replaceState(null, '', location.pathname + '?lang=' + lang);
    });
  });
  show(current);
})();
