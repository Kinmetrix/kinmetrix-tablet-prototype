function variantChamber() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return chamberGate();
}

function chamberGate() {
  return `<main class="chamber">
    <section class="chamber-door" aria-labelledby="chamber-room">
      <div class="chamber-face">
        <header class="chamber-bar">
          ${protoBrand('chamber-brand')}
          <p class="chamber-clock">${foyerClock()}</p>
        </header>
        <div class="chamber-lead">
          <div class="chamber-name">
            <p class="chamber-clinic">Northside Clinic</p>
            <h1 id="chamber-room" class="chamber-room">Assessment room</h1>
          </div>
          <div class="chamber-sub">
            <p class="chamber-status"><span class="chamber-dot" aria-hidden="true"></span>Ready</p>
            <p class="chamber-note">Sign in to begin your assessment.</p>
          </div>
        </div>
      </div>
      <footer class="chamber-sill">
        <div class="chamber-enter">
          <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user', 'icon-sm')} Sign in</button>
        </div>
        <button type="button" class="btn btn-outline chamber-staff" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
      </footer>
    </section>
  </main>`;
}
