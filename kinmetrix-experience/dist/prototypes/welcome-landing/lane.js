function variantLane() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="lane" aria-label="Northside Clinic">
    <header class="lane-bar">
      ${protoBrand()}
      <div class="lane-meta">
        <p class="lane-place">Northside Clinic</p>
        <p class="lane-clock">${foyerClock()}</p>
        <p class="lane-live"><span class="lane-dot" aria-hidden="true"></span>Online</p>
      </div>
    </header>
    <div class="lane-stack">
      <button type="button" class="lane-row lane-member" data-proto="member">
        <span class="lane-mark">${protoIcon('user')}</span>
        <span class="lane-copy">
          <span class="lane-title">Member</span>
          <span class="lane-detail">Sign in with the Kinmetrix app</span>
        </span>
        <span class="lane-cue" aria-hidden="true"></span>
      </button>
      <button type="button" class="lane-row lane-clinician" data-proto="clinician">
        <span class="lane-mark">${protoIcon('lock')}</span>
        <span class="lane-copy">
          <span class="lane-title">Clinician</span>
          <span class="lane-detail">Sign in with your PIN</span>
        </span>
        <span class="lane-cue" aria-hidden="true"></span>
      </button>
    </div>
  </main>`;
}
