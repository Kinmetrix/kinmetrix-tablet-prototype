function variantBoard() {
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

  return `<main class="board">
    <header class="board-top">
      <div class="board-id">
        <p class="board-venue">Northside</p>
        <p class="board-place">Shared station</p>
      </div>
      <p class="board-top-clock"><time datetime="${stamp}">${clock}</time></p>
    </header>
    <div class="board-body">
      <section class="board-left">
        <p class="board-kicker">Welcome to Northside</p>
        <p class="board-clock"><time datetime="${stamp}">${clock}</time></p>
        <h1 class="board-date">${day}</h1>
        <p class="board-note">${protoIcon('phone', 'icon-sm')} Open the Kinmetrix app on your phone, then return to this station.</p>
        <div class="board-facts">
          <div>
            <p class="board-fact-label">Station</p>
            <p class="board-fact-value"><span class="board-dot" aria-hidden="true"></span>Ready</p>
          </div>
          <div>
            <p class="board-fact-label">Clinician</p>
            <button type="button" class="board-fact-action" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Sign in</button>
          </div>
        </div>
      </section>
      <button type="button" class="board-card" data-proto="member" aria-label="Sign in">
        <p class="board-card-kicker">Member sign-in</p>
        <span class="board-card-title">Tap to<br>sign in</span>
        <span class="board-card-foot">
          <span class="board-card-help">Have the Kinmetrix app ready, or confirm on this station.</span>
          <span class="board-go">${go}</span>
        </span>
      </button>
    </div>
  </main>`;
}
