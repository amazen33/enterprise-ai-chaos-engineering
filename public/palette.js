// Apply the saved palette before the app paints. Storage is optional and origin-scoped.
(function () {
  var palette = 'gold';
  try { var saved = localStorage.getItem('portfolio-palette'); if (saved === 'ivory' || saved === 'light-navy') palette = 'ivory'; } catch (error) {}
  var root = document.documentElement;
  root.dataset.accent = palette;
  root.dataset.theme = palette === 'ivory' ? 'light' : 'dark';
  root.classList.toggle('dark', palette !== 'ivory');
})();
