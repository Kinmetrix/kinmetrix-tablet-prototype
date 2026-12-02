function variantMark() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  return `<main class="mark">
    <img class="mark-picture" src="../../assets/kinmetrix-mark-black.svg" width="400" height="400" alt="Kinmetrix">
    <section class="mark-signin" aria-label="Sign in">
      <p class="mark-clinic"><span class="mark-live" aria-hidden="true"></span><span class="mark-sr">Online</span>Northside</p>
      <button type="button" class="btn btn-primary btn-block" data-proto="member">Sign in</button>
      <button type="button" class="btn btn-outline btn-block" data-proto="clinician">Clinician</button>
    </section>
  </main>`;
}
