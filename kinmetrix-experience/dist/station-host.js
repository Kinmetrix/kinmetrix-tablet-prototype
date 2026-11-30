(function () {
  const LOGICAL_WIDTH = 1180;
  const LOGICAL_HEIGHT = 820;
  const frame = document.getElementById('station-frame');
  if (!frame) return;

  function syncHostFrame() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const scale = Math.min(1, w / LOGICAL_WIDTH, h / LOGICAL_HEIGHT);
    frame.style.transform = 'scale(' + scale + ')';
    const host = frame.parentElement;
    if (host) {
      host.style.width = Math.ceil(LOGICAL_WIDTH * scale) + 'px';
      host.style.minHeight = Math.ceil(LOGICAL_HEIGHT * scale) + 'px';
    }
  }

  window.addEventListener('resize', syncHostFrame);
  window.addEventListener('hashchange', function () {
    try {
      frame.contentWindow.location.hash = location.hash;
    } catch (_) {
      /* cross-origin guard */
    }
  });
  syncHostFrame();
})();