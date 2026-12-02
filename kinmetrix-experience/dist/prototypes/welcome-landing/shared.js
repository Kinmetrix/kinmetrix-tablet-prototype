const ICONS = {
  user: '<path d="M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  back: '<path d="m12 19-7-7 7-7m-7 7h15"/>',
};

function protoIcon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

function ctaArrow() {
  return `<span class="cta-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg></span>`;
}

function protoBrand(widthClass = '') {
  return `<img class="full-brand ${widthClass}" src="../../assets/kinmetrix-full.svg" width="1063" height="252" alt="Kinmetrix">`;
}

function protoQrSvg() {
  const cells = [
    '#######.#..##..####.#.#######',
    '#.....#.###.###.#...#.#.....#',
    '#.###.#...###.#####.#.#.###.#',
    '#.###.#...#...#..#....#.###.#',
    '#.###.#.####.###.#.#..#.###.#',
    '#.....#.#..#...#......#.....#',
    '#######.#.#.#.#.#.#.#.#######',
    '........#.###.###..#........',
    '###..##.###..##.#.##.###..##',
    '..#.##.#####..##...#.#..##..',
    '.##..##....#...##.##....#.#.#',
    '.#.#####.##...#.##....#...#.#',
    '..#.#.##.#.#####.#..###.####.',
    '..##.......#..#.....##.#.#...',
    '##...###....####.#######..#.#',
    '#.#........###.#.........#.#.',
    '#..#.##.###..###...##.#.#.##.',
    '...#.#.........###.##...#.#..',
    '####..###.#.##...#.#.##.###.#',
    '...##...##...#.##...#....#.##',
    '####..#....###.#..#.####.#.##',
    '........#.#.#.#...##...#.....',
    '#######...#.####.###.#.#.##.#',
    '#.....#.####.#.##...##...##.#',
    '#.###.#...#..###..###########',
    '#.###.#..##..###..#..#..#.#.#',
    '#.###.#.##.#...###.#####.#.###',
    '#.....#.#....#......##...#...',
    '#######.#.#####...##.#.##..#.#',
  ];
  const size = cells[0].length;
  const rects = [];
  cells.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '#') rects.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    });
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code for Kinmetrix app station sign-in" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rects.join('')}</svg>`;
}

function protoScanQrChip() {
  const qr = typeof stationSignInQrSvg === 'function' ? stationSignInQrSvg() : protoQrSvg();
  return `<button type="button" class="scan-qr-chip" data-proto="scan" aria-label="Scan with the Kinmetrix app">
    <span class="scan-qr-chip-visual" aria-hidden="true">
      <span class="qr-tile scan-qr-chip-tile station-sign-in-qr-canvas">${qr}<img class="qr-mark station-sign-in-qr-mark" src="../../assets/kinmetrix-mark-black.svg" width="26" height="26" alt=""></span>
    </span>
    <span class="scan-qr-chip-label">Scan with the Kinmetrix app</span>
  </button>`;
}

function protoQrColumn() {
  const qr = typeof stationSignInQrSvg === 'function' ? stationSignInQrSvg() : protoQrSvg();
  return `<div class="pair-qr">
    <div class="qr-wrap"><div class="qr-tile station-sign-in-qr-canvas">${qr}<img class="qr-mark station-sign-in-qr-mark" src="../../assets/kinmetrix-mark-black.svg" width="60" height="60" alt=""></div></div>
    <div class="pair-code">
      <p class="scan-label">Station code</p>
      <p class="code-pill station-sign-in-code-pill" aria-label="Station code 482 193">482 193</p>
    </div>
    <button type="button" class="btn-text" data-proto="phone-ready">${protoIcon('phone', 'icon-sm')} Already opened this on your phone?</button>
  </div>`;
}

function protoScanPairGrid() {
  return `<div class="pair-grid" role="group" aria-labelledby="proto-scan-title">
    <div class="pair-copy">
      <h2 id="proto-scan-title" class="pair-title">Scan with the Kinmetrix app</h2>
      <p class="hint">Open the Kinmetrix app on your phone and scan this code.</p>
      <button type="button" class="btn-text" data-proto="identity">${protoIcon('user', 'icon-sm')} Use name and date of birth</button>
    </div>
    ${protoQrColumn()}
  </div>`;
}

function protoWaiting() {
  return `<div class="state-block" role="status" aria-live="polite">
    <div class="spinner" aria-hidden="true"></div>
    <h2 class="state-title">Waiting for your phone</h2>
    <p class="hint">Finish sign-in in the Kinmetrix app. This screen updates when you’re connected.</p>
  </div>`;
}

function protoSuccess(copy = 'You’re signed in') {
  return `<div class="state-block" role="status" aria-live="polite">
    <div class="success-icon" aria-hidden="true">${protoIcon('check')}</div>
    <h2 class="state-title">${copy}</h2>
    <p class="hint">Opening your workspace…</p>
  </div>`;
}

const PROTO_DOB_FIXTURES = {
  morgan: { month: '03', day: '15', year: '1992', id: 'alex' },
  thompson: { month: '07', day: '22', year: '1998', id: 'maya' },
  kim: { month: '05', day: '10', year: '1995', id: 'daniel' },
};

function protoPad2(value) {
  return String(value ?? '').replace(/\D/g, '').padStart(2, '0').slice(-2);
}

function protoNormalizeYear(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, 4);
}

function wireProtoDobInputs(root) {
  const month = root.querySelector('#dob-month');
  const day = root.querySelector('#dob-day');
  const year = root.querySelector('#dob-year');
  if (!month || month.dataset.wired) return;
  month.dataset.wired = '1';
  const bind = (from, to, size) => {
    from.addEventListener('input', () => {
      from.value = from.value.replace(/\D/g, '').slice(0, size);
      if (from.value.length >= size && to) to.focus();
    });
  };
  bind(month, day, 2);
  bind(day, year, 2);
  year.addEventListener('input', () => {
    year.value = year.value.replace(/\D/g, '').slice(0, 4);
  });
}

function protoResolveMemberByDob(lastName, month, day, year) {
  if (typeof stationSignInResolveMemberByDob === 'function') {
    return stationSignInResolveMemberByDob(lastName, month, day, year);
  }
  const key = String(lastName ?? '').trim().toLowerCase();
  const fixture = PROTO_DOB_FIXTURES[key];
  if (!fixture) return null;
  const m = protoPad2(month);
  const d = protoPad2(day);
  const y = protoNormalizeYear(year);
  if (m === fixture.month && d === fixture.day && y === fixture.year) return fixture.id;
  return null;
}

function protoIdentityForm() {
  return `<div class="identity-shell">
  <form class="identity" id="proto-identity-form" autocomplete="off">
    <h2 class="day-title">Find your record</h2>
    <p class="day-deck">Enter the last name and date of birth on file.</p>
    <label class="field">
      <span>Last name</span>
      <span class="field-shell">
        <input id="member-last" name="lastName" type="text" spellcheck="false" maxlength="40" autocomplete="family-name" required>
      </span>
    </label>
    <fieldset class="dob">
      <legend>Date of birth</legend>
      <div class="dob-row">
        <label class="field dob-field">
          <span>Month</span>
          <span class="field-shell">
            <input id="dob-month" name="month" inputmode="numeric" maxlength="2" placeholder="MM" aria-label="Month" autocomplete="bday-month" required>
          </span>
        </label>
        <label class="field dob-field">
          <span>Day</span>
          <span class="field-shell">
            <input id="dob-day" name="day" inputmode="numeric" maxlength="2" placeholder="DD" aria-label="Day" autocomplete="bday-day" required>
          </span>
        </label>
        <label class="field dob-field year">
          <span>Year</span>
          <span class="field-shell">
            <input id="dob-year" name="year" inputmode="numeric" maxlength="4" placeholder="YYYY" aria-label="Year" autocomplete="bday-year" required>
          </span>
        </label>
      </div>
    </fieldset>
    <p id="auth-error" class="form-error" role="alert" hidden></p>
    <button type="button" class="cta on-light" data-proto="confirm-identity"><span>Continue</span>${ctaArrow()}</button>
  </form>
  ${protoScanQrChip()}
  </div>`;
}

function protoIdentity() {
  return protoIdentityForm();
}

function protoScanBlock() {
  return protoScanPairGrid();
}

function protoFlowShell(inner, { back = 'gate', showBack = true, wide = false } = {}) {
  return protoDayShell(inner, { back, showBack, wide });
}

const PROTO_PIN_LEN = 4;

function protoPinPadMarkup({ showLabel = true } = {}) {
  const dots = Array.from({ length: PROTO_PIN_LEN }, () => '<span class="pin-dot"></span>').join('');
  return `<div class="pin-block">
    ${showLabel ? '<p class="field-label pin-label">PIN</p>' : ''}
    <p class="hint pin-hint" role="status">Enter your four-digit PIN.</p>
    <div class="pin-dots" aria-hidden="true">${dots}</div>
    <div class="pin-grid" role="group" aria-label="PIN pad">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" class="pin-key" data-pin-digit="${d}">${d}</button>`).join('')}
      <button type="button" class="pin-key pin-key-ghost" data-pin-action="clear">Clear</button>
      <button type="button" class="pin-key" data-pin-digit="0">0</button>
      <button type="button" class="pin-key pin-key-ghost" data-pin-action="delete">Delete</button>
    </div>
    <p id="pin-error" class="form-error" role="alert" hidden></p>
  </div>`;
}

function protoSyncPinPad(root, length) {
  if (!root) return;
  root.querySelectorAll('.pin-dot').forEach((dot, i) => dot.classList.toggle('is-on', i < length));
  const btn = root.querySelector('[data-proto="confirm-pin"]');
  if (btn) btn.disabled = length < PROTO_PIN_LEN;
}

function protoDayShell(inner, { back = 'gate', showBack = true, kicker = 'Member login' } = {}) {
  return `<main class="screen day is-active">
    <div class="day-shell">
      <div class="day-core">
        <header class="day-head">
          ${showBack ? `<button type="button" class="text-back" data-proto="${back}">Back</button>` : '<span></span>'}
          <p class="day-kicker">${kicker}</p>
        </header>
        ${inner}
      </div>
    </div>
  </main>`;
}

function protoStaffClinicianOptions() {
  return `<option value="sam" selected>Sam Rivera · Clinician</option>
          <option value="jordan">Jordan Chen · Clinician</option>
          <option value="casey">Casey Patel · Clinic admin</option>`;
}

function protoStaffNightShell({ back, title, lede, body }) {
  return `<main class="welcome-landing night">
    ${typeof orreryChamber === 'function' ? orreryChamber(true) : ''}
    <div class="pin-layout">
      <header class="night-head">
        <button type="button" class="text-back on-dark" data-proto="${back}">Back</button>
        <p class="eyebrow tight">
          <img src="../../assets/team-northside.png" width="20" height="20" alt="">
          <span>Northside clinic</span>
        </p>
      </header>
      <div class="pin-copy">
        <h2 id="pin-title">${title}</h2>
        <p>${lede}</p>
      </div>
      ${body}
    </div>
  </main>`;
}

function protoClinicianPage() {
  const pinStep = typeof protoScreen !== 'undefined' && protoScreen === 'clinician-pin';
  const staffName = typeof protoClinicianWho !== 'undefined' && protoClinicianWho ? protoClinicianWho : 'your account';
  if (pinStep) {
    return protoStaffNightShell({
      back: 'clinician',
      title: 'Enter your PIN',
      lede: `Signing in as ${staffName}.`,
      body: `<form class="identity identity-on-dark identity-pin-step" autocomplete="off">
        ${protoPinPadMarkup({ showLabel: false })}
        <button type="button" class="cta" data-proto="confirm-pin" disabled><span>Continue</span>${typeof ctaArrow === 'function' ? ctaArrow() : ''}</button>
      </form>`,
    });
  }
  return protoStaffNightShell({
    back: 'gate',
    title: 'Staff access',
    lede: 'Choose who is signing in.',
    body: `<form class="identity identity-on-dark" autocomplete="off">
      <label class="field-label" for="clinician-select">Clinician</label>
      <select class="field-control" id="clinician-select">${protoStaffClinicianOptions()}</select>
      <p id="staff-pick-error" class="form-error" role="alert" hidden></p>
      <button type="button" class="cta" data-proto="staff-pin-step"><span>Continue</span>${typeof ctaArrow === 'function' ? ctaArrow() : ''}</button>
    </form>`,
  });
}

function protoPinInner() {
  const pinStep = typeof protoScreen !== 'undefined' && protoScreen === 'clinician-pin';
  const staffName = typeof protoClinicianWho !== 'undefined' && protoClinicianWho ? protoClinicianWho : 'your account';
  if (pinStep) {
    return `<h2 id="pin-title">Enter your PIN</h2>
      <p>Signing in as ${staffName}.</p>
      ${protoPinPadMarkup({ showLabel: false })}
      <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end">
        <button type="button" class="btn btn-outline" data-proto="clinician">Back</button>
        <button type="button" class="btn btn-primary" data-proto="confirm-pin" disabled>Continue</button>
      </div>`;
  }
  return `<h2 id="pin-title">Staff access</h2>
    <p>Choose who is signing in.</p>
    <label class="field-label" for="clinician-select">Clinician</label>
    <select class="field" id="clinician-select">${protoStaffClinicianOptions()}</select>
    <p id="staff-pick-error" class="form-error" role="alert" hidden></p>
    <div style="display:flex;gap:8px;margin-top:16px;justify-content:flex-end">
      <button type="button" class="btn btn-outline" data-proto="gate">Cancel</button>
      <button type="button" class="btn btn-primary" data-proto="staff-pin-step">Continue</button>
    </div>`;
}

function protoPinPage() {
  return `<main class="flow">
    <header class="flow-header v-enter">${protoBrand()}</header>
    <section class="flow-panel v-enter v-enter-2" aria-labelledby="pin-title">${protoPinInner()}</section>
  </main>`;
}

function foyerClock() {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date());
}