// Eggsorter – PWA helper (load as a normal <script> on every page)
// Registers the service worker and exposes the install prompt as window.EggPWA
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }

  var deferred = null;
  var standalone = function () {
    return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  };

  window.EggPWA = {
    installed: standalone,
    canPrompt: function () { return !!deferred; },
    prompt: function () {
      if (!deferred) return Promise.resolve('unavailable');
      var d = deferred; deferred = null;
      d.prompt();
      return d.userChoice.then(function (r) { return r.outcome; });
    }
  };

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();               // hold it so our own pop-up can trigger it
    deferred = e;
    window.dispatchEvent(new Event('eggpwa-available'));
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    window.dispatchEvent(new Event('eggpwa-installed'));
  });
})();
