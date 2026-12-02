function variantEditorial() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="editorial">
    <section class="editorial-copy">
      <div>
        ${protoBrand()}
        <h1 class="v-enter">Assessments and sessions live here.</h1>
        <p class="lede v-enter v-enter-2">A shared station for Northside. Members open a private workspace. Clinicians open the roster.</p>
      </div>
      <p class="editorial-meta v-enter v-enter-4">Northside clinic · Shared station</p>
    </section>
    <nav class="editorial-rail" aria-label="Sign in">
      <button type="button" class="editorial-action is-primary v-enter v-enter-2" data-proto="member">
        <strong>Member sign-in</strong>
        <span>Scan with your phone, or confirm on this station</span>
      </button>
      <button type="button" class="editorial-action v-enter v-enter-3" data-proto="clinician">
        <strong>Clinician access</strong>
        <span>Open Pulse, roster, and station settings</span>
      </button>
    </nav>
  </main>`;
}