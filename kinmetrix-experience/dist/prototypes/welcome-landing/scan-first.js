function variantScanFirst() {
  if (protoScreen === 'waiting') {
    return scanFirstChrome(protoWaiting(), { back: 'gate' });
  }
  if (protoScreen === 'identity') {
    return scanFirstChrome(protoIdentity(), { back: 'gate' });
  }
  if (protoScreen === 'success') {
    return scanFirstChrome(protoSuccess(), { showBack: false, clinician: false });
  }
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') {
    return scanFirstChrome(protoScanBlock(), { overlay: true });
  }
  return scanFirstChrome(protoScanBlock());
}

function scanFirstChrome(inner, { back = null, showBack = true, clinician = true, overlay = false } = {}) {
  const backBtn = showBack && back
    ? `<button type="button" class="btn btn-outline" data-proto="${back}">${protoIcon('back', 'icon-sm')} Back</button>`
    : '';
  return `<main class="scan">
    <header class="scan-top v-enter">
      ${protoBrand()}
      ${clinician ? `<button type="button" class="btn btn-ghost" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician access</button>` : '<span></span>'}
    </header>
    <div class="scan-body">
      <div class="v-enter v-enter-2" style="width:min(32rem,100%)">${inner}</div>
      ${backBtn ? `<div class="flow-footer" style="margin-top:24px">${backBtn}</div>` : ''}
    </div>
    ${overlay ? `<div class="sheet-scrim v-enter"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="pin-title">${protoPinInner()}</section></div>` : ''}
  </main>`;
}