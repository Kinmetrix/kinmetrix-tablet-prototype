/* Simulated station ↔ phone pairing. QR is illustrative; scan does not call a backend. */
const stationSignInQrMatrix = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1],
  [0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0],
  [0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1],
  [0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
  [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0],
  [1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
  [1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0],
  [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1],
  [0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 1],
  [1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1],
];

function stationSignInPairToken() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function stationSignInPairLabel(token) {
  return token.replace(/(\d{3})(\d{3})/, '$1 $2');
}

function stationSignInDeepLink(token) {
  return `https://app.kinmetrix.com/station/pair?token=${token}`;
}

const STATION_SIGN_IN_DOB_FIXTURES = {
  morgan: { month: '03', day: '15', year: '1992', id: 'alex' },
  thompson: { month: '07', day: '22', year: '1998', id: 'maya' },
  kim: { month: '05', day: '10', year: '1995', id: 'daniel' },
};

function stationSignInPad2(value) {
  return String(value ?? '').replace(/\D/g, '').padStart(2, '0').slice(-2);
}

function stationSignInNormalizeYear(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, 4);
}

function stationSignInResolveMemberByDob(lastName, month, day, year) {
  const key = String(lastName ?? '').trim().toLowerCase();
  const fixture = STATION_SIGN_IN_DOB_FIXTURES[key];
  if (!fixture) return null;
  const m = stationSignInPad2(month);
  const d = stationSignInPad2(day);
  const y = stationSignInNormalizeYear(year);
  if (m === fixture.month && d === fixture.day && y === fixture.year) return fixture.id;
  return null;
}

function stationSignInQrSvg() {
  const size = stationSignInQrMatrix.length;
  const rects = [];
  stationSignInQrMatrix.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (dark) rects.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    });
  });
  return `<svg class="station-sign-in-qr-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code for Kinmetrix app station sign-in" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${rects.join('')}</svg>`;
}

function stationSignInCtaArrow() {
  return typeof welcomeCtaArrow === 'function'
    ? welcomeCtaArrow()
    : `<span class="cta-icon" aria-hidden="true">${icon('arrow')}</span>`;
}

function stationSignInMarkSrc() {
  return typeof assetUrl === 'function' ? assetUrl('assets/kinmetrix-mark-black.svg') : 'assets/kinmetrix-mark-black.svg';
}

function stationSignInWireDobInputs(root) {
  const month = root?.querySelector('#dob-month');
  const day = root?.querySelector('#dob-day');
  const year = root?.querySelector('#dob-year');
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
  year?.addEventListener('input', () => {
    year.value = year.value.replace(/\D/g, '').slice(0, 4);
  });
}

function stationSignInScanChipMarkup() {
  return `<button type="button" class="scan-qr-chip" data-action="member-signin-use-scan" aria-label="Scan with the Kinmetrix app">
    <span class="scan-qr-chip-visual" aria-hidden="true">
      <span class="scan-qr-chip-tile station-sign-in-qr-canvas" aria-hidden="true">${stationSignInQrSvg()}<img class="station-sign-in-qr-mark" src="${stationSignInMarkSrc()}" width="26" height="26" alt=""></span>
    </span>
    <span class="scan-qr-chip-label">Scan with the Kinmetrix app</span>
  </button>`;
}

function stationSignInIdentityChipMarkup() {
  return `<button type="button" class="scan-qr-chip" data-action="member-signin-use-identity">
    <span class="scan-qr-chip-visual" aria-hidden="true">
      <span class="scan-identity-mark" aria-hidden="true">${icon('user')}</span>
    </span>
    <span class="scan-qr-chip-label">Use name and date of birth</span>
  </button>`;
}

function stationSignInMemberIdChipMarkup() {
  return `<button type="button" class="scan-qr-chip" data-action="member-signin-use-member-id">
    <span class="scan-qr-chip-visual" aria-hidden="true">
      <span class="scan-identity-mark" aria-hidden="true">${icon('user')}</span>
    </span>
    <span class="scan-qr-chip-label">${escapeHTML(memberIdLabel())}</span>
  </button>`;
}

function stationSignInAltChips(current) {
  const methods = walkUpMethods();
  const chips = [];
  if (methods.qr && current !== 'scan') chips.push(stationSignInScanChipMarkup());
  if (methods.nameDob && current !== 'identity') chips.push(stationSignInIdentityChipMarkup());
  if (methods.memberId && current !== 'member-id') chips.push(stationSignInMemberIdChipMarkup());
  return chips.length ? `<div class="scan-qr-chip-row">${chips.join('')}</div>` : '';
}

function stationSignInDefaultStep() {
  const methods = walkUpMethods();
  if (methods.nameDob) return 'identity';
  if (methods.memberId) return 'member-id';
  if (methods.qr) return 'scan';
  return 'identity';
}

function stationSignInResolveMemberById(value) {
  const key = memberIdKey(value);
  if (!key) return null;
  const match = people.find(person => memberIdKey(memberStoredMemberId(person.id)) === key);
  return match ? match.id : null;
}

function stationSignInScanMarkup(signIn) {
  const token = signIn?.pairToken || stationSignInPairToken();
  const label = stationSignInPairLabel(token);
  if (signIn) signIn.pairToken = token;
  return `<div class="pair-shell">
    <div class="pair-stage" role="group" aria-labelledby="station-sign-in-pair-heading">
      <h2 id="station-sign-in-pair-heading" class="pair-title">Scan this code</h2>
      <p class="hint">Open the Kinmetrix app on your phone.</p>
      <div class="pair-artifact">
        <div class="qr-wrap"><div class="station-sign-in-qr-canvas">${stationSignInQrSvg()}<img class="station-sign-in-qr-mark" src="${stationSignInMarkSrc()}" width="64" height="64" alt=""></div></div>
        <p class="code-pill station-sign-in-code-pill" aria-label="Station code ${escapeHTML(label)}">${escapeHTML(label)}</p>
      </div>
      <button type="button" class="btn-text" data-action="member-signin-phone-ready">${icon('phone', 'icon-sm')} Already opened this on your phone?</button>
    </div>
    ${stationSignInAltChips('scan')}
  </div>`;
}

function stationSignInWaitingMarkup() {
  return `<div class="state-block" role="status" aria-live="polite">
    <div class="spinner" aria-hidden="true"></div>
    <h2 class="state-title">Waiting for your phone</h2>
    <p class="hint">Finish sign-in in the Kinmetrix app. This screen updates when you’re connected.</p>
  </div>`;
}

function stationSignInSuccessMarkup() {
  return `<div class="state-block" role="status" aria-live="polite">
    <div class="success-icon" aria-hidden="true">${icon('check')}</div>
    <h2 class="state-title">You’re signed in</h2>
    <p class="hint">Opening your workspace…</p>
  </div>`;
}

function stationSignInIdentityMarkup() {
  return `<div class="identity-shell">
  <form class="identity" id="station-sign-in-identity-form" autocomplete="off">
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
    <button type="button" class="cta on-light" data-action="confirm-member-identity"><span>Continue</span>${stationSignInCtaArrow()}</button>
  </form>
  ${stationSignInAltChips('identity')}
  </div>`;
}

function stationSignInMemberIdMarkup() {
  const label = escapeHTML(memberIdLabel());
  return `<div class="identity-shell">
  <form class="identity" id="station-sign-in-member-id-form" autocomplete="off">
    <h2 class="day-title">Find your record</h2>
    <p class="day-deck">Enter the ${label.toLowerCase()} on file.</p>
    <label class="field">
      <span>${label}</span>
      <span class="field-shell">
        <input id="member-id" name="memberId" type="text" spellcheck="false" maxlength="40" autocomplete="off" required>
      </span>
    </label>
    <p id="auth-error" class="form-error" role="alert" hidden></p>
    <button type="button" class="cta on-light" data-action="confirm-member-id"><span>Continue</span>${stationSignInCtaArrow()}</button>
  </form>
  ${stationSignInAltChips('member-id')}
  </div>`;
}

function stationSignInConfirmMarkup(signIn) {
  const person = people.find(item => item.id === signIn?.pendingPersonId);
  if (!person) return stationSignInMemberIdMarkup();
  return `<div class="identity-shell">
  <div class="identity">
    <h2 class="day-title">Is this you?</h2>
    <p class="day-deck">Confirm to continue on this station.</p>
    <div class="member-match">${photoAvatar(person, 'large')}<div class="member-identity"><h3>${escapeHTML(person.name)}</h3></div></div>
    <div class="button-row">
      <button type="button" class="button" data-action="member-signin-reject-match">Not me</button>
      <button type="button" class="cta on-light" data-action="confirm-member-match"><span>Continue</span>${stationSignInCtaArrow()}</button>
    </div>
  </div>
  </div>`;
}

function stationSignInStepContent(signIn) {
  if (!signIn) return '';
  if (signIn.step === 'waiting') return stationSignInWaitingMarkup();
  if (signIn.step === 'success') return stationSignInSuccessMarkup();
  if (signIn.step === 'identity') return stationSignInIdentityMarkup();
  if (signIn.step === 'member-id') return stationSignInMemberIdMarkup();
  if (signIn.step === 'confirm') return stationSignInConfirmMarkup(signIn);
  return stationSignInScanMarkup(signIn);
}