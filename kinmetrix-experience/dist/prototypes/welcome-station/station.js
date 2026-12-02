function orreryChamber(compact = false) {
  const cls = compact ? 'orrery compact' : 'orrery';
  return `<div class="chamber${compact ? ' dim' : ''}" aria-hidden="true">
    <svg class="${cls}" viewBox="0 0 800 800">
      <defs>
        <linearGradient id="filament" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="oklch(0.922 0 0)" stop-opacity="0" />
          <stop offset="0.18" stop-color="oklch(0.922 0 0)" stop-opacity="0.55" />
          <stop offset="0.5" stop-color="oklch(0.985 0 0)" stop-opacity="0.9" />
          <stop offset="0.82" stop-color="oklch(0.922 0 0)" stop-opacity="0.55" />
          <stop offset="1" stop-color="oklch(0.922 0 0)" stop-opacity="0" />
        </linearGradient>
      </defs>
      <circle class="ring ring-a" cx="400" cy="400" r="108" />
      <g class="orrery-rotor">
        <circle class="ring ring-b" cx="400" cy="400" r="196" />
        <circle class="ring ring-c" cx="400" cy="400" r="286" />
        <circle class="ring ring-d" cx="400" cy="400" r="368" />
        <circle class="ticks" cx="400" cy="400" r="368" />
        <circle class="ticks-minor" cx="400" cy="400" r="286" />
      </g>
      <line class="meridian" x1="400" y1="18" x2="400" y2="782" />
      <line class="cross" x1="18" y1="400" x2="782" y2="400" />
    </svg>
    <div class="viridian"></div>
    <div class="chamber-lume" aria-hidden="true"></div>
  </div>`;
}

function landingView(coachFirst = false) {
  const staffClass = coachFirst ? 'staff-door is-primary' : 'staff-door';
  return `<main class="welcome-landing night">
    <div class="grain" aria-hidden="true"></div>
    ${orreryChamber()}
    <div class="landing-grid">
      <div class="brand">
        <p class="eyebrow enter delay-1">
          <img src="../../assets/team-northside.png" width="22" height="22" alt="">
          <span>Northside clinic</span>
        </p>
        <h1 class="enter delay-2">Kinmetrix</h1>
        <p class="deck enter delay-3">The Future of Neck Performance</p>
        <p class="whisper enter delay-4">Neck strength, measured in every direction.</p>
      </div>
      <div class="aperture enter delay-3">
        <div class="aperture-shell">
          <div class="aperture-core">
            <div class="alcove-top">
              <img class="seal" src="../../assets/kinmetrix-mark-black.svg" width="36" height="36" alt="">
              <p class="kicker">Member</p>
            </div>
            <div class="alcove-mid">
              <h2>Sign in</h2>
              <p>Start an assessment at this station.</p>
            </div>
            <button class="cta" type="button" data-proto="identity">
              <span>Continue</span>
              ${ctaArrow()}
            </button>
          </div>
        </div>
      </div>
    </div>
    <button type="button" class="${staffClass} enter delay-5" data-proto="clinician">
      <span class="slit" aria-hidden="true"></span>
      Staff access
    </button>
  </main>`;
}

function protoStationScan() {
  const qr = typeof stationSignInQrSvg === 'function' ? stationSignInQrSvg() : protoQrSvg();
  return `<div class="pair-shell">
    <div class="pair-stage" role="group" aria-labelledby="proto-scan-title">
      <h2 id="proto-scan-title" class="pair-title">Scan this code</h2>
      <p class="hint">Open the Kinmetrix app on your phone.</p>
      <div class="pair-artifact">
        <div class="qr-wrap"><div class="qr-tile station-sign-in-qr-canvas">${qr}<img class="qr-mark station-sign-in-qr-mark" src="../../assets/kinmetrix-mark-black.svg" width="64" height="64" alt=""></div></div>
        <p class="code-pill station-sign-in-code-pill" aria-label="Station code 482 193">482 193</p>
      </div>
      <button type="button" class="btn-text" data-proto="phone-ready">${protoIcon('phone', 'icon-sm')} Already opened this on your phone?</button>
    </div>
    <button type="button" class="scan-qr-chip" data-proto="identity">
      <span class="scan-qr-chip-visual" aria-hidden="true">
        <span class="scan-identity-mark" aria-hidden="true">${protoIcon('user')}</span>
      </span>
      <span class="scan-qr-chip-label">Use name and date of birth</span>
    </button>
  </div>`;
}

function variantStation() {
  if (protoScreen === 'identity') return protoDayShell(protoIdentityForm(), { back: 'gate' });
  if (protoScreen === 'scan') return protoDayShell(protoStationScan(), { back: 'identity' });
  if (protoScreen === 'waiting') return protoDayShell(protoWaiting(), { back: 'scan' });
  if (protoScreen === 'success') return protoDayShell(protoSuccess(), { showBack: false });
  if (protoScreen === 'clinician' || protoScreen === 'clinician-pin') return protoClinicianPage();

  return landingView();
}
