function variantPlinth() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  const now = new Date();
  const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
  const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const tiles = [...clock].map((ch) => (
    ch === ':'
      ? `<span class="plinth-colon">:</span>`
      : `<span class="plinth-digit">${ch}</span>`
  )).join('');

  return `<main class="plinth">
    <div class="plinth-object">
      <p class="plinth-clock"><time datetime="${stamp}">${tiles}</time></p>
      <div class="plinth-stone">
        <div class="plinth-cap">
          <h1 class="plinth-date">${day}</h1>
        </div>
        <div class="plinth-shaft">
          <button type="button" class="plinth-pad" data-proto="member">
            <span class="plinth-pad-led" aria-hidden="true"></span>
            <span class="plinth-pad-text">Tap to<br>sign in</span>
          </button>
        </div>
        <div class="plinth-foot">
          <div class="plinth-inscribe">
            <p class="plinth-venue">Northside</p>
            <p class="plinth-maker">Kinmetrix</p>
          </div>
          <p class="plinth-ready"><span class="plinth-dot" aria-hidden="true"></span>Ready</p>
        </div>
      </div>
      <div class="plinth-shadow" aria-hidden="true"></div>
    </div>
    <button type="button" class="plinth-clinician" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
  </main>`;
}
