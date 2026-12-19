// Apply saved language direction and theme before first paint to avoid flashes.
(function () {
  try {
    var lang = localStorage.getItem('medirdv.lang') || 'fr';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (localStorage.getItem('medirdv.theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
