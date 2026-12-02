function variantHost() {
  if (protoScreen === 'member') return `<div class="host">${protoFlowShell(protoScanBlock())}</div>`;
  if (protoScreen === 'waiting') return `<div class="host">${protoFlowShell(protoWaiting(), { back: 'member' })}</div>`;
  if (protoScreen === 'identity') return `<div class="host">${protoFlowShell(protoIdentity(), { back: 'member' })}</div>`;
  if (protoScreen === 'success') return `<div class="host">${protoFlowShell(protoSuccess(), { showBack: false })}</div>`;
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return `<div class="host">${protoPinPage()}</div>`;

  return `<main class="host host-gate">
    <header class="host-bar">
      <div class="host-brand">${protoBrand('host-logo')}</div>
      <p class="host-place"><span class="host-dot" aria-hidden="true"></span><span class="sr-only">Station ready. </span>Northside</p>
      <time class="host-clock">${foyerClock()}</time>
    </header>
    <section class="host-voice" aria-labelledby="host-line">
      <h1 id="host-line" class="host-line">Welcome in —<br>we’ll take it from here.</h1>
      <div class="host-actions">
        <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user', 'icon-sm')}<span>Member sign-in</span></button>
        <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock', 'icon-sm')}<span>Clinician sign-in</span></button>
      </div>
    </section>
  </main>`;
}
