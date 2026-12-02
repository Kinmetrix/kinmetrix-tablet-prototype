function variantTicket() {
  if (protoScreen==='member') return protoFlowShell(protoScanBlock());
  if (protoScreen==='waiting') return protoFlowShell(protoWaiting(),{back:'member'});
  if (protoScreen==='identity') return protoFlowShell(protoIdentity(),{back:'member'});
  if (protoScreen==='success') return protoFlowShell(protoSuccess(),{showBack:false});
  if (protoScreen==='clinician'||protoScreen==='clinician-pin') return protoPinPage();

  return `<main class="ticket">
    <header class="ticket-top">
      ${protoBrand('ticket-brand')}
      <div class="ticket-status">
        <p class="ticket-live"><span class="ticket-dot" aria-hidden="true"></span>Station ready</p>
        <p class="ticket-when">${foyerClock()}</p>
      </div>
    </header>
    <section class="ticket-counter" aria-label="Sign in">
      <article class="ticket-slip ticket-slip-member">
        <div class="ticket-stub"><span>Member</span></div>
        <div class="ticket-slip-body">
          <div class="ticket-copy">
            ${protoIcon('user')}
            <div class="ticket-lead">
              <p class="ticket-place">Northside clinic</p>
              <h1 class="ticket-title">Your visit</h1>
            </div>
            <p class="ticket-note">Confirm your identity with the Kinmetrix app to open this station.</p>
          </div>
          <button type="button" class="btn btn-primary btn-block" data-proto="member">Sign in</button>
        </div>
      </article>
      <article class="ticket-slip ticket-slip-clinician">
        <div class="ticket-stub"><span>Clinician</span></div>
        <div class="ticket-slip-body">
          <div class="ticket-copy">
            ${protoIcon('lock')}
            <div class="ticket-lead">
              <p class="ticket-place">Northside clinic</p>
              <h2 class="ticket-title">Staff access</h2>
            </div>
            <p class="ticket-note">Sign in with your clinic PIN.</p>
          </div>
          <button type="button" class="btn btn-outline btn-block" data-proto="clinician">Staff sign-in</button>
        </div>
      </article>
    </section>
  </main>`;
}
