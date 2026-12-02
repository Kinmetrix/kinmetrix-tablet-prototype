function variantLedger() {
  if (protoScreen === 'member') return protoFlowShell(protoScanBlock());
  if (protoScreen === 'waiting') return protoFlowShell(protoWaiting(), { back: 'member' });
  if (protoScreen === 'identity') return protoFlowShell(protoIdentity(), { back: 'member' });
  if (protoScreen === 'success') return protoFlowShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoPinPage();

  const now = new Date();
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
  const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(now);
  const day = now.getDate();
  const year = now.getFullYear();
  const iso = [
    year,
    String(now.getMonth() + 1).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('-');
  const timeLabel = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(now);
  const nowHour = now.getHours();
  const rows = [];

  for (let hour = 8; hour <= 17; hour += 1) {
    const current = hour === nowHour;
    const suffix = hour < 12 ? 'AM' : 'PM';
    const label = `${String(hour % 12 || 12).padStart(2, '\u2007')}:00 ${suffix}`;
    rows.push(
      `<li${current ? ' class="is-now" aria-current="time"' : ''}>` +
        `<span class="ledger-time">${label}</span>` +
        `<span class="ledger-line" aria-hidden="true"></span>` +
        (current ? '<span class="ledger-now">Now</span>' : '') +
      '</li>'
    );
  }

  return `<main class="ledger">
    <header class="ledger-bar">
      ${protoBrand()}
      <div class="ledger-meta">
        <p class="ledger-clinic">Northside</p>
        <p class="ledger-clock">${timeLabel}</p>
      </div>
    </header>
    <div class="ledger-sheet">
      <div class="ledger-top">
        <h1 id="ledger-date">
          <time datetime="${iso}">
            <span class="ledger-weekday">${weekday}</span>
            <span class="ledger-day">${day}</span>
            <span class="ledger-month">${month} ${year}</span>
          </time>
        </h1>
        <p class="ledger-status" role="status"><span class="ledger-dot" aria-hidden="true"></span><span>Station ready</span></p>
      </div>
      <ol class="ledger-hours" aria-label="Hours">${rows.join('')}</ol>
      <section class="ledger-sign" aria-labelledby="ledger-sign-title">
        <div class="ledger-member">
          <h2 id="ledger-sign-title">Member</h2>
          <p class="ledger-note">Sign in to open your visit for today.</p>
        </div>
        <div class="ledger-actions">
          <button type="button" class="btn btn-primary btn-block" data-proto="member">Sign in</button>
          <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock', 'icon-sm')} Clinician</button>
        </div>
      </section>
    </div>
  </main>`;
}
