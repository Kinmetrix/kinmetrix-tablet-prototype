(function () {
  const LOGICAL_WIDTH = 1180;
  const LOGICAL_HEIGHT = 820;
  const PRESENTATION_MIN_WIDTH = 1580;
  const VIEWPORT_STATION = `width=${LOGICAL_WIDTH}, initial-scale=1, viewport-fit=cover`;
  const VIEWPORT_DEVICE = 'width=device-width, initial-scale=1, viewport-fit=cover';

  const params = new URLSearchParams(window.location.search);
  const host = window.location.hostname;
  const isLocalDev = host === 'localhost' || host === '127.0.0.1';
  const isStationInner =
    params.get('station') === 'inner' || window.self !== window.top || isLocalDev;

  function usePresentationFrame() {
    if (window.matchMedia('print').matches) return false;
    if (window.matchMedia('(pointer: coarse)').matches) return false;
    return window.innerWidth > PRESENTATION_MIN_WIDTH;
  }

  /** Fixed 1180×820 canvas inside station iframe or ?station=inner. */
  function useIpadViewport() {
    if (window.matchMedia('print').matches) return false;
    return isStationInner;
  }

  function syncViewportMeta(staged) {
    const meta = document.querySelector('meta[name="viewport"]');
    if (!meta) return;
    meta.setAttribute('content', staged ? VIEWPORT_STATION : VIEWPORT_DEVICE);
  }

  function syncPresentation() {
    const presentation = usePresentationFrame();
    const ipad = useIpadViewport();
    const root = document.documentElement;
    const body = document.body;

    syncViewportMeta(ipad);
    root.classList.toggle('experience-presentation', presentation);
    body.classList.toggle('experience-presentation', presentation);
    root.classList.toggle('experience-ipad-viewport', ipad);
    root.classList.toggle('experience-staged', ipad);
  }

  window.addEventListener('resize', syncPresentation);
  window.addEventListener('orientationchange', syncPresentation);
  if (window.matchMedia) {
    window.matchMedia('print').addEventListener?.('change', syncPresentation);
  }
  syncPresentation();

  window.KinExperienceStage = {
    usePresentationFrame,
    useIpadViewport,
    sync: syncPresentation,
    logicalWidth: LOGICAL_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    isStationInner,
  };
})();