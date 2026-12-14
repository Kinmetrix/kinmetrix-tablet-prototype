// Member sign-in kiosk: last name + DOB, scan with QR, or phone waiting path.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '../dist');
const mockFields = {};
const context = vm.createContext({
  assert,
  console,
  structuredClone,
  URL,
  Blob,
  crypto: require('node:crypto').webcrypto,
  document: {
    addEventListener() {},
    querySelector(sel) {
      return mockFields[sel] ?? null;
    },
    querySelectorAll() {
      return [];
    },
    documentElement: { dataset: {} },
    baseURI: 'http://127.0.0.1/',
  },
  window: { addEventListener() {}, scrollTo() {} },
  location: { href: 'http://127.0.0.1/' },
  localStorage: { getItem() { return null; } },
  matchMedia() {
    return { matches: false };
  },
  setTimeout() {},
  clearTimeout() {},
  setInterval() {},
  clearInterval() {},
  mockFields,
});

for (const name of [
  'workspace',
  'report',
  'photos',
  'profile',
  'reps',
  'setup',
  'isokinetic-setup',
  'live-rules',
  'export',
  'session-templates',
  'directory',
  'comparison',
  'mode-experience',
  'session-tools',
  'person-programs',
  'appearance',
  'team-settings',
  'team-overview',
  'session-plan',
  'device',
  'waiver',
  'nav-icons',
  'station-sign-in',
  'app',
]) {
  let source = fs.readFileSync(path.join(root, name + '.js'), 'utf8');
  if (name === 'app') source = source.replace(/\nrender\(\);\s*$/, '\n');
  vm.runInContext(source, context, { filename: name + '.js' });
}

vm.runInContext(
  `
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456' };
const identityHtml = memberSignInView();
assert.match(identityHtml, /member-sign-in.*screen day/);
assert.match(identityHtml, /kiosk-sign-in-chrome/);
assert.match(identityHtml, /class="station-header"/);
assert.match(identityHtml, /class="station-brand wordmark"/);
assert.match(identityHtml, /class="station-clock station-header-trailing"/);
assert.match(identityHtml, /station-status-icons/);
assert.match(identityHtml, /station-unit-control/);
assert.match(identityHtml, /data-action="nav-device"/);
assert.doesNotMatch(identityHtml, /class="station-status-unit"/);
assert.doesNotMatch(identityHtml, /welcome-monument-header/);
assert.match(identityHtml, /landing-chamber-photo/);
assert.match(identityHtml, /class="day-shell"/);
assert.match(identityHtml, /id="member-last"/);
assert.match(identityHtml, /id="dob-month"/);
assert.doesNotMatch(identityHtml, /id="member-select"/);
assert.match(identityHtml, /scan-qr-chip/);
assert.match(identityHtml, /data-action="member-signin-use-scan"/);
assert.match(identityHtml, /Find your record/);

state.stationSignIn.step = 'scan';
const scanHtml = memberSignInView();
assert.match(scanHtml, /station-sign-in-qr-svg/);
assert.match(scanHtml, /kinmetrix-mark-black\.svg/);
teamSettings().appearance = normalizeAppearance({ ...APPEARANCE_DEFAULTS, contentTheme: 'dark' });
const darkScanHtml = memberSignInView();
assert.match(darkScanHtml, /kinmetrix-mark-white\.svg/);
teamSettings().appearance = normalizeAppearance(APPEARANCE_DEFAULTS);
assert.match(scanHtml, /station-sign-in-code-pill/);
assert.match(scanHtml, /data-action="member-signin-phone-ready"/);
assert.match(scanHtml, /data-action="member-signin-use-identity"/);
assert.match(scanHtml, /Use name and date of birth/);
assert.doesNotMatch(scanHtml, /id="member-select"/);
assert.doesNotMatch(scanHtml, /confirm-member-code/);

Object.assign(mockFields, {
  '#member-last': { value: 'Demo' },
  '#dob-month': { value: '1' },
  '#dob-day': { value: '1' },
  '#dob-year': { value: '1' },
  '#auth-error': { textContent: '', hidden: true },
});

render = () => {};
toast = () => {};
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456' };
actions['confirm-member-identity']();
assert.equal(state.actor, 'member');
assert.equal(state.personId, 'alex');
assert.equal(state.nav, 'people');
assert.equal(state.stationSignIn, null);

state = initialState();
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456' };
Object.assign(mockFields, {
  '#member-last': { value: '' },
  '#dob-month': { value: '1' },
  '#dob-day': { value: '1' },
  '#dob-year': { value: '1' },
  '#auth-error': { textContent: '', hidden: true },
});
actions['confirm-member-identity']();
assert.notEqual(state.actor, 'member');
assert.match(mockFields['#auth-error'].textContent, /Enter your last name/);

state = initialState();
state.nav = 'welcome';
commitIdentity({ actor: 'coach', id: 'jordan' });
assert.equal(state.actor, 'coach');
assert.equal(state.clinicianId, 'jordan');
assert.equal(state.nav, 'pulse');

state = initialState();
const walkUp = walkUpMethods();
assert.equal(walkUp.nameDob, true);
assert.equal(walkUp.qr, true);
assert.equal(walkUp.memberId, false);
assert.equal(memberStationAccess(), 'full');
assert.equal(memberIdLabel(), 'Member ID');

teamSettings();
state.team.walkUp = { nameDob: true, qr: false, memberId: false };
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456' };
const noQrHtml = memberSignInView();
assert.doesNotMatch(noQrHtml, /data-action="member-signin-use-scan"/);
assert.match(noQrHtml, /id="member-last"/);

state = initialState();
teamSettings();
state.team.walkUp = { nameDob: false, qr: false, memberId: true };
state.memberDetails.alex = { ...(state.memberDetails.alex || {}), memberId: 'NS-1042' };
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'member-id', pairToken: '123456' };
const memberIdHtml = memberSignInView();
assert.match(memberIdHtml, /id="member-id"/);
assert.doesNotMatch(memberIdHtml, /id="member-last"/);
assert.doesNotMatch(memberIdHtml, /data-action="member-signin-use-scan"/);

Object.assign(mockFields, {
  '#member-id': { value: '' },
  '#auth-error': { hidden: true, textContent: '' },
});
actions['confirm-member-id']();
assert.equal(state.stationSignIn.step, 'member-id');
assert.match(mockFields['#auth-error'].textContent, /Enter your/);

Object.assign(mockFields, {
  '#member-id': { value: 'demo-any-id' },
  '#auth-error': { hidden: true, textContent: '' },
});
actions['confirm-member-id']();
assert.equal(state.stationSignIn.step, 'confirm');
assert.equal(state.stationSignIn.pendingPersonId, 'alex');
assert.match(memberSignInView(), /Alex Morgan/);

actions['confirm-member-match']();
assert.equal(state.actor, 'member');
assert.equal(state.personId, 'alex');
assert.equal(state.nav, 'people');

state = initialState();
teamSettings();
state.team.walkUp = { nameDob: false, qr: false, memberId: false };
const idleNone = welcomeView();
assert.doesNotMatch(idleNone, /<main[^>]*data-action="phone-entry"/);
assert.match(idleNone, /welcome-monument-sign-in-button[^>]*disabled/);
assert.match(idleNone, /data-action="staff-entry"/);

state = initialState();
teamSettings();
state.team.memberStationAccess = 'session-only';
commitIdentity({ actor: 'member', id: 'maya' });
const sessionOnlyHtml = memberWorkspaceView();
assert.doesNotMatch(sessionOnlyHtml, /data-tab="history"/);
assert.doesNotMatch(sessionOnlyHtml, /data-tab="profile"/);
assert.match(sessionOnlyHtml, /data-tab="overview"/);
assert.match(sessionOnlyHtml, /data-tab="programs"/);
assert.match(sessionOnlyHtml, /data-action="new-session"/);
assert.doesNotMatch(sessionOnlyHtml, /overview-latest/);
assert.doesNotMatch(sessionOnlyHtml, /Last visit/);
assert.doesNotMatch(sessionOnlyHtml, /First visit/);

console.log('member-sign-in-check: ok');
`,
  context,
);

const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const stationSource = fs.readFileSync(path.join(root, 'station-sign-in.js'), 'utf8');
assert.doesNotMatch(appSource, /type==='phone'/);
assert.doesNotMatch(appSource, /member-signin-use-code/);
assert.doesNotMatch(appSource, /confirm-member-code/);
assert.match(appSource, /clinician-pin/);
assert.match(appSource, /clinician-pin-digit/);
assert.match(appSource, /member-sign-in/);
assert.match(appSource, /memberSignInView/);
assert.doesNotMatch(appSource, /stationSignInResolveMemberByDob/);
assert.match(stationSource, /id="member-last"/);
assert.doesNotMatch(stationSource, /stationSignInResolveMemberByDob/);
const stationChromeCss = fs.readFileSync(
  path.join(root, 'station-chrome.css'),
  'utf8',
);
assert.match(
  stationChromeCss,
  /\.welcome-landing\.kiosk-sign-in-chrome \.kiosk-stage\{[^}]*grid-template-rows:auto minmax\(0,1fr\)/,
  'kiosk sign-in uses signed-in shell grid rows',
);
assert.match(
  stationChromeCss,
  /\.welcome-landing\.kiosk-sign-in-chrome \.kiosk-stage\{[^}]*padding-bottom:var\(--station-main-gutter\)/,
  'kiosk stage reserves bottom frame gutter',
);