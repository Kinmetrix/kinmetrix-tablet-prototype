function variantBegin() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="begin">
    <header class="begin-top">
      ${protoBrand()}
      <button type="button" class="btn btn-ghost" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
    </header>
    <div class="begin-mid">
      <p class="begin-place">Northside</p>
      <h1 class="begin-title">This station opens your visit.</h1>
    </div>
    <div class="begin-reach">
      <button type="button" class="btn btn-primary begin-go" data-proto="member">Touch to begin</button>
      <p class="begin-help">Have the Kinmetrix app ready, or confirm on this station.</p>
    </div>
  </main>`;
}
