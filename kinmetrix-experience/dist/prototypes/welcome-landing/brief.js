function variantBrief() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="brief">
    <div class="brief-inner">
      <p class="brief-eyebrow v-enter">Northside clinic</p>
      <section class="brief-copy">
        <h1 class="v-enter">Assessments and sessions</h1>
        <ul class="brief-index v-enter v-enter-2">
          <li>
            <strong>Assessments</strong>
            <span>Measure force and range.</span>
          </li>
          <li>
            <strong>Sessions</strong>
            <span>Run a program at this station.</span>
          </li>
          <li>
            <strong>Results</strong>
            <span>Review what changed.</span>
          </li>
        </ul>
      </section>
      <div class="brief-sign v-enter v-enter-2">
        ${protoBrand()}
        <nav class="brief-actions" aria-label="Sign in">
          <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')} Member sign-in</button>
          <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')} Clinician access</button>
        </nav>
        <p class="brief-meta v-enter v-enter-3">Shared station</p>
      </div>
    </div>
  </main>`;
}
