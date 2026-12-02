function variantHour() {
  if (protoScreen==='member') return protoFlowShell(protoScanBlock());
  if (protoScreen==='waiting') return protoFlowShell(protoWaiting(),{back:'member'});
  if (protoScreen==='identity') return protoFlowShell(protoIdentity(),{back:'member'});
  if (protoScreen==='success') return protoFlowShell(protoSuccess(),{showBack:false});
  if (protoScreen==='clinician'||protoScreen==='clinician-pin') return protoPinPage();

  const now = new Date();
  const h = now.getHours();
  const greeting = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(now);
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(now);
  const pad = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;

  return `<main class="hour">
    <section class="hour-welcome">
      <h1 class="hour-greet">${greeting}</h1>
      <p class="hour-clock"><time datetime="${stamp}">${clock}</time></p>
      <p class="hour-clinic">Northside clinic</p>
      <p class="hour-day">${day}</p>
      <div class="hour-foot">
        <p class="hour-status"><span class="hour-dot" aria-hidden="true"></span>Station ready</p>
        ${protoBrand('hour-brand')}
      </div>
    </section>
    <section class="hour-panel" aria-labelledby="hour-sign-title">
      <div class="hour-panel-text">
        <h2 id="hour-sign-title" class="hour-panel-title">Sign in</h2>
        <p class="hour-panel-copy">Open your visit on this station.</p>
      </div>
      <div class="hour-actions">
        <button type="button" class="btn btn-primary btn-block" data-proto="member">${protoIcon('user')}Sign in</button>
        <button type="button" class="btn btn-outline btn-block" data-proto="clinician">${protoIcon('lock')}Clinician sign-in</button>
      </div>
    </section>
  </main>`;
}
