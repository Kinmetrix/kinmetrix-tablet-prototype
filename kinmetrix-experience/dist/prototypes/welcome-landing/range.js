function variantRange() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();
  const rays = [0, 45, 90, 135, 180, 225, 270, 315]
    .map((deg) => `<line class="range-ray" y1="-32" y2="-108" transform="rotate(${deg})"/>`)
    .join('');
  return `<main class="range">
    <div class="range-visual v-enter">
      <svg class="range-figure" viewBox="0 0 240 240" role="img" aria-label="Eight movement directions">
        <g fill="none" transform="translate(120 120)">
          <circle class="range-ring" r="52"/>
          <circle class="range-ring" r="80"/>
          <circle class="range-ring" r="108"/>
          ${rays}
          <circle class="range-mark" r="11"/>
          <line class="range-mark" y1="-11" y2="-24"/>
        </g>
      </svg>
    </div>
    <div class="range-copy">
      ${protoBrand()}
      <h1 class="v-enter">Sign in</h1>
      <p class="lede v-enter v-enter-2">View sessions and results at this shared station.</p>
      <div class="actions v-enter v-enter-3">
        <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')} Member sign-in</button>
        <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')} Clinician access</button>
      </div>
      <p class="range-foot v-enter v-enter-4">Northside clinic · Shared station</p>
    </div>
  </main>`;
}
