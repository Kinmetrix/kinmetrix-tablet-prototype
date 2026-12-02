function variantRail() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="rail">
    <aside class="rail-side">
      <div class="rail-head v-enter">
        <img class="team-mark" src="../../assets/team-northside.png" width="32" height="32" alt="">
        <div>
          <p class="rail-clinic">Northside clinic</p>
          <p class="rail-station">Shared station</p>
        </div>
      </div>
      <p class="rail-status v-enter v-enter-4"><i class="dot" aria-hidden="true"></i> Device ready</p>
    </aside>
    <section class="rail-pane" aria-label="Sign in">
      <div class="rail-inner">
        ${protoBrand()}
        <h1 class="v-enter">Sign in</h1>
        <p class="lede v-enter v-enter-2">View sessions and results at this shared station.</p>
        <div class="actions v-enter v-enter-3">
          <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')} Member sign-in</button>
          <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')} Clinician access</button>
        </div>
      </div>
    </section>
  </main>`;
}
