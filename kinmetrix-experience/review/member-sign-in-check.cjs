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
assert.match(identityHtml, /class="member-sign-in screen day"/);
assert.match(identityHtml, /id="member-last"/);
assert.match(identityHtml, /id="dob-month"/);
assert.doesNotMatch(identityHtml, /id="member-select"/);
assert.match(identityHtml, /scan-qr-chip/);
assert.match(identityHtml, /data-action="member-signin-use-scan"/);
assert.match(identityHtml, /Find your record/);

state.stationSignIn.step = 'scan';
const scanHtml = memberSignInView();
assert.match(scanHtml, /station-sign-in-qr-svg/);
assert.match(scanHtml, /station-sign-in-code-pill/);
assert.match(scanHtml, /data-action="member-signin-phone-ready"/);
assert.match(scanHtml, /data-action="member-signin-use-identity"/);
assert.match(scanHtml, /Use name and date of birth/);
assert.doesNotMatch(scanHtml, /id="member-select"/);
assert.doesNotMatch(scanHtml, /confirm-member-code/);

Object.assign(mockFields, {
  '#member-last': { value: 'Thompson' },
  '#dob-month': { value: '7' },
  '#dob-day': { value: '22' },
  '#dob-year': { value: '1998' },
  '#auth-error': { textContent: '' },
});

render = () => {};
toast = () => {};
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456' };
actions['confirm-member-identity']();
assert.equal(state.actor, 'member');
assert.equal(state.personId, 'maya');
assert.equal(state.nav, 'people');
assert.equal(state.stationSignIn, null);

state = initialState();
state.nav = 'welcome';
commitIdentity({ actor: 'coach', id: 'jordan' });
assert.equal(state.actor, 'coach');
assert.equal(state.clinicianId, 'jordan');
assert.equal(state.nav, 'pulse');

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
assert.match(appSource, /stationSignInResolveMemberByDob/);
assert.match(appSource, /member-sign-in/);
assert.match(appSource, /memberSignInView/);
assert.match(stationSource, /id="member-last"/);
assert.match(stationSource, /stationSignInResolveMemberByDob/);