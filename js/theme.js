(function () {
  var THEME_SCHEMES = {
    paper: 'light',
    parchment: 'light',
    ink: 'dark',
    obsidian: 'dark'
  };

  var root = document.documentElement;
  var toggleBtn = document.querySelector('.appearance-toggle');
  var popover = document.getElementById('appearance-popover');
  var themeButtons = document.querySelectorAll('[data-theme-pick]');

  function currentTheme() {
    var value = root.getAttribute('data-theme');
    return THEME_SCHEMES[value] ? value : 'parchment';
  }

  function syncButtons(activeTheme) {
    themeButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-theme-pick') === activeTheme;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function syncGiscus(scheme) {
    var frame = document.querySelector('iframe.giscus-frame');
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme: scheme } } }, 'https://giscus.app');
  }

  function applyTheme(nextTheme) {
    if (!THEME_SCHEMES[nextTheme]) return;
    var scheme = THEME_SCHEMES[nextTheme];

    var commit = function () {
      root.setAttribute('data-theme', nextTheme);
      root.setAttribute('data-color-scheme', scheme);
      try { localStorage.setItem('theme', nextTheme); } catch (e) {}
      syncButtons(nextTheme);
      syncGiscus(scheme);
      document.dispatchEvent(new CustomEvent('site:themechange', {
        detail: { theme: nextTheme, scheme: scheme }
      }));
    };

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  function isPopoverOpen() {
    return popover && popover.classList.contains('is-open');
  }

  function setPopoverOpen(open) {
    if (!popover || !toggleBtn) return;
    popover.classList.toggle('is-open', open);
    popover.setAttribute('aria-hidden', open ? 'false' : 'true');
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (toggleBtn && popover) {
    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setPopoverOpen(!isPopoverOpen());
    });

    document.addEventListener('click', function (e) {
      if (!isPopoverOpen()) return;
      if (!e.target.closest('.appearance-control')) {
        setPopoverOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isPopoverOpen()) {
        setPopoverOpen(false);
        toggleBtn.focus();
      }
    });
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-theme-pick'));
    });
  });

  syncButtons(currentTheme());
})();
