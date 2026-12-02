function variantFoyer() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  return `<main class="foyer">
    <header class="foyer-bar v-enter">
      <div class="foyer-clinic">
        <img class="team-mark" src="../../assets/team-northside.png" width="32" height="32" alt="">
        Northside clinic
      </div>
      <div class="foyer-status">
        <span><i class="dot" aria-hidden="true"></i> Device ready</span>
        <time datetime="">${foyerClock()}</time>
      </div>
    </header>
    <section class="foyer-main">
      <h1 class="v-enter v-enter-2">Ready when you are</h1>
      <p class="lede v-enter v-enter-2">Sign in to view your sessions and results.</p>
      <button type="button" class="btn btn-primary v-enter v-enter-3" data-proto="member">${protoIcon('user')} Member sign-in</button>
      <button type="button" class="btn-text v-enter v-enter-4" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician access</button>
    </section>
    <footer class="foyer-end v-enter v-enter-4">${protoBrand()}</footer>
  </main>`;
}