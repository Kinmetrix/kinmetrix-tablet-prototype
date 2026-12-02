function variantTwin() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="twin">
    <header class="twin-head v-enter">
      ${protoBrand()}
      <h1>Choose how to sign in</h1>
      <p>This station is shared. Your path opens a different workspace.</p>
    </header>
    <div class="twin-grid">
      <button type="button" class="twin-card v-enter v-enter-2" data-proto="member">
        <span class="glyph">${protoIcon('user')}</span>
        <h2>Member</h2>
        <p>Scan with the Kinmetrix app, or confirm your last name and date of birth on this screen.</p>
        <span class="btn btn-primary">Continue</span>
      </button>
      <button type="button" class="twin-card v-enter v-enter-3" data-proto="clinician">
        <span class="glyph">${protoIcon('lock')}</span>
        <h2>Clinician</h2>
        <p>Enter your PIN to open the roster, Pulse, and station settings.</p>
        <span class="btn btn-outline">Continue</span>
      </button>
    </div>
    <p class="twin-foot v-enter v-enter-4">Northside clinic · Shared station</p>
  </main>`;
}