function variantBeacon() {
  if (protoScreen==='member') return protoFlowShell(protoScanBlock());
  if (protoScreen==='waiting') return protoFlowShell(protoWaiting(),{back:'member'});
  if (protoScreen==='identity') return protoFlowShell(protoIdentity(),{back:'member'});
  if (protoScreen==='success') return protoFlowShell(protoSuccess(),{showBack:false});
  if (protoScreen==='clinician'||protoScreen==='clinician-pin') return protoPinPage();

  const now = new Date();
  return `<main class="beacon">
    <section class="beacon-status" aria-label="Station status">
      <div class="beacon-core">
        <div class="beacon-row">
          <span class="beacon-lamp" aria-hidden="true"></span>
          <div class="beacon-copy">
            <h1 class="beacon-ready">Ready</h1>
            <p class="beacon-line">On and waiting for the next person.</p>
          </div>
        </div>
      </div>
      <div class="beacon-meta">
        <p class="beacon-place">Northside</p>
        <time class="beacon-time" datetime="${now.toISOString()}">${foyerClock()}</time>
      </div>
    </section>
    <section class="beacon-signin" aria-label="Sign in">
      <div class="beacon-stack">
        ${protoBrand('beacon-brand')}
        <div class="beacon-actions">
          <div class="beacon-member">
            <p class="beacon-kicker">Member</p>
            <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')}<span>Sign in</span></button>
          </div>
          <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')}<span>Clinician</span></button>
        </div>
      </div>
    </section>
  </main>`;
}
