// Runs in the <head>, before the first paint, so the saved theme is already set when the page shows.
(() => {
  try {
    const saved = localStorage.getItem('ds-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved;
    }
    // No saved choice: leave data-theme out and the library follows the operating system.
  } catch {
    // Storage is blocked: keep the default behaviour.
  }
})();
