function variantStage() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="stage-gate" aria-label="Northside Clinic">
    <header class="stage-gate-bar">
      <p class="stage-gate-clock">${foyerClock()}</p>
      <p class="stage-gate-ready" role="status"><span class="stage-gate-dot" aria-hidden="true"></span>Ready</p>
    </header>
    <div class="stage-gate-title">
      ${protoBrand('stage-gate-brand')}
      <h1 class="stage-gate-place">Northside Clinic</h1>
    </div>
    <div class="stage-gate-actions">
      <button type="button" class="btn btn-primary btn-block" data-proto="member">Sign in</button>
      <button type="button" class="btn btn-outline btn-block" data-proto="clinician">Clinician access</button>
    </div>
  </main>`;
}
