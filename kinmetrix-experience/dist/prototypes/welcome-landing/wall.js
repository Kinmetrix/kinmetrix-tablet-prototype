function variantWall() {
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
  const go = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  return `<main class="wall">
    <header class="wall-lintel">
      <p class="wall-place">Northside</p>
      <div class="wall-when">
        <p class="wall-clock"><time datetime="${stamp}">${clock}</time></p>
        <p class="wall-date">${day}</p>
      </div>
      <button type="button" class="wall-clinician" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
    </header>
    <button type="button" class="wall-face" data-proto="member" aria-label="Sign in">
      <span class="wall-ghost" aria-hidden="true">Tap</span>
      <span class="wall-super">
        <span class="wall-shout">Tap</span>
        <span class="wall-rest">to sign in</span>
      </span>
      <span class="wall-foot">
        <span class="wall-caption">Have the Kinmetrix app ready, or confirm on this station.</span>
        <span class="wall-go">${go}</span>
      </span>
    </button>
  </main>`;
}
