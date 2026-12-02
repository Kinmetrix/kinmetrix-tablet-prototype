function variantBanner() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  const now = new Date();
  const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
  const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const digits = [...clock.replace(/\D/g, '').padStart(4, '0').slice(-4)];
  const go = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  return `<main class="banner">
    <header class="banner-fascia">
      <div class="banner-id">
        <p class="banner-venue">Northside</p>
        <p class="banner-place">Shared station</p>
      </div>
      <p class="banner-live"><span class="banner-led" aria-hidden="true"></span> Ready</p>
      <p class="banner-clinician">
        <span class="banner-clinician-label">Clinician</span>
        <button type="button" class="banner-clinician-action" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Sign in</button>
      </p>
    </header>
    <div class="banner-face">
      <time class="banner-clock" datetime="${stamp}">
        <span class="banner-module">${digits[0]}</span>
        <span class="banner-module">${digits[1]}</span>
        <span class="banner-colon" aria-hidden="true"><i></i><i></i></span>
        <span class="banner-module">${digits[2]}</span>
        <span class="banner-module">${digits[3]}</span>
      </time>
      <p class="banner-ticker">
        <span class="banner-date">${day}</span>
        <span class="banner-mark">Kinmetrix</span>
      </p>
    </div>
    <button type="button" class="banner-bar" data-proto="member" aria-label="Sign in">
      <span class="banner-bar-copy">
        <span class="banner-bar-kicker">Member sign-in</span>
        <span class="banner-bar-title">Tap to sign in</span>
        <span class="banner-bar-help">Have the Kinmetrix app ready, or confirm on this station.</span>
      </span>
      <span class="banner-bar-end">${go}</span>
    </button>
  </main>`;
}
