function variantQuiet() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="quiet">
    <div class="quiet-inner">
      ${protoBrand()}
      <h1 class="v-enter">Sign in</h1>
      <p class="lede v-enter v-enter-2">View sessions and results at this shared station.</p>
      <div class="actions v-enter v-enter-3">
        <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')} Member sign-in</button>
        <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')} Clinician access</button>
      </div>
      <p class="quiet-foot v-enter v-enter-4">Northside clinic · Shared station</p>
    </div>
  </main>`;
}