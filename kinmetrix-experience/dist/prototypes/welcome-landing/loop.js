function variantLoop() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="loop">
    <header class="loop-top">
      ${protoBrand('loop-brand')}
      <button type="button" class="btn btn-ghost" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
    </header>
    <button type="button" class="loop-stage" data-proto="member" aria-label="Touch to begin">
      <div class="loop-beats">
        <p class="loop-beat">Sign in to this station</p>
        <p class="loop-beat">Use the Kinmetrix app on your phone</p>
        <p class="loop-beat">Or confirm on this screen</p>
      </div>
      <span class="loop-go">
        <span class="loop-ring" aria-hidden="true"></span>
        <span class="loop-go-label">Touch to begin</span>
      </span>
    </button>
    <p class="loop-place">Northside · Shared station</p>
  </main>`;
}
