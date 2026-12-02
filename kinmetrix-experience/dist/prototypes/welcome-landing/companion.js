function variantCompanion() {
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  if (protoScreen === 'waiting') {
    return companionShell({
      title: 'Sign in with your phone',
      lede: 'Finish in the Kinmetrix app. This station updates when you’re connected.',
      back: true,
      inner: protoWaiting(),
    });
  }
  if (protoScreen === 'identity') {
    return companionShell({
      title: 'Confirm on this station',
      lede: 'Enter the last name and date of birth on your clinic file.',
      back: true,
      inner: protoIdentity(),
    });
  }
  if (protoScreen === 'success') {
    return companionShell({
      title: 'You’re signed in',
      lede: 'Opening your workspace…',
      inner: protoSuccess(),
    });
  }
  return companionShell({
    title: 'Sign in with your phone',
    lede: 'Point the Kinmetrix app at the code. The app confirms you and opens this station.',
    gate: true,
    qr: true,
    inner: protoScanBlock(),
  });
}

function companionShell({ title, lede, gate = false, back = false, qr = false, inner }) {
  const actions = gate
    ? `<div class="companion-actions v-enter v-enter-3">
        <button type="button" class="btn btn-outline" data-proto="clinician">${protoIcon('lock')} Clinician access</button>
        <button type="button" class="btn-text" data-proto="identity">${protoIcon('user', 'icon-sm')} Confirm on this station</button>
      </div>`
    : back
      ? `<div class="companion-actions v-enter v-enter-3">
          <button type="button" class="btn btn-outline" data-proto="gate">${protoIcon('back', 'icon-sm')} Back</button>
        </div>`
      : '';
  return `<main class="companion">
    <div class="companion-pair">
      <section class="companion-copy">
        ${protoBrand()}
        <h1 class="v-enter">${title}</h1>
        <p class="lede v-enter v-enter-2">${lede}</p>
        ${actions}
      </section>
      <section class="companion-card${qr ? ' companion-qr' : ''} v-enter v-enter-2" aria-label="Member sign-in">${inner}</section>
    </div>
  </main>`;
}
