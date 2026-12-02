function variantDesk() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;

  return `<main class="desk">
    <header class="desk-nameplate">
      <img class="desk-team" src="../../assets/team-northside.png" alt="">
      <div class="desk-id">
        <h1 class="desk-title">Northside</h1>
        <p class="desk-kind">Clinic</p>
      </div>
      <p class="desk-open"><span class="desk-dot" aria-hidden="true"></span>Open</p>
      <time class="desk-clock" datetime="${stamp}">${foyerClock()}</time>
    </header>
    <section class="desk-counter" aria-labelledby="desk-lead">
      <div class="desk-action">
        <h2 id="desk-lead" class="desk-lead">Sign in for your visit</h2>
        <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user', 'icon-sm')} Sign in</button>
      </div>
    </section>
    <footer class="desk-lip">
      ${protoBrand('desk-logo')}
      <button type="button" class="btn btn-outline" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
    </footer>
  </main>`;
}
