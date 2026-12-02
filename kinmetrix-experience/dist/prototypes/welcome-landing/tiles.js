function variantTiles() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'gate' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="tiles">
    <header class="tiles-top">
      <div>
        <p class="tiles-place">Northside</p>
        <h1 class="tiles-lead">How do you want to sign in?</h1>
      </div>
      ${protoBrand('tiles-brand')}
    </header>
    <div class="tiles-grid">
      <button type="button" class="tiles-card" data-proto="member">
        ${protoIcon('phone')}
        <span class="tiles-card-title">Kinmetrix app</span>
        <span class="tiles-card-copy">Scan the station code with your phone.</span>
      </button>
      <button type="button" class="tiles-card" data-proto="identity">
        ${protoIcon('user')}
        <span class="tiles-card-title">This station</span>
        <span class="tiles-card-copy">Enter your last name and date of birth.</span>
      </button>
    </div>
    <p class="tiles-staff">
      <button type="button" class="btn btn-ghost" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
    </p>
  </main>`;
}
