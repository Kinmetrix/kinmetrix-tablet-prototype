// Welcome kiosk layout: one card, one clinician control, defaultEntry drives primary emphasis.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '../dist');
const context = vm.createContext({
  assert,
  console,
  structuredClone,
  URL,
  Blob,
  crypto: require('node:crypto').webcrypto,
  document: {
    addEventListener() {},
    querySelector() {
      return null;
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
function staffEntryCount(html) {
  return (html.match(/data-action="staff-entry"/g) || []).length;
}

state.defaultEntry = 'member';
const memberFirst = welcomeView();
assert.equal(staffEntryCount(memberFirst), 1, 'member default: exactly one clinician control');
assert.match(memberFirst, /welcome-sign-in-cta/);
assert.ok(memberFirst.includes('button primary welcome-sign-in-cta'));
assert.ok(!/<button[^>]*primary[^>]*data-action="staff-entry"/.test(memberFirst));
assert.ok(!memberFirst.includes('data-action="code-entry"'), 'member code is not a welcome button');
assert.match(memberFirst, /data-action="phone-entry"/);
assert.ok(!memberFirst.includes('member-welcome'), 'welcome must not toggle member-welcome');
assert.ok(
  !memberFirst.includes('welcome-footer"><button class="text-button" data-action="staff-entry"'),
  'footer must not duplicate clinician access',
);

state.defaultEntry = 'coach';
const coachFirst = welcomeView();
assert.equal(staffEntryCount(coachFirst), 1, 'coach default: exactly one clinician control');
assert.match(coachFirst, /staff-door/);
assert.ok(/<button[^>]*primary[^>]*data-action="staff-entry"/.test(coachFirst));
assert.ok(!coachFirst.includes('button primary welcome-sign-in-cta'));
assert.ok(coachFirst.includes('data-action="phone-entry"'), 'coach desk still offers member sign-in');

const fresh = initialState();
assert.equal(fresh.defaultEntry, 'member', 'fresh station should default to member self-service');

state.nav = 'staff-sign-in';
state.staffSignIn = { step: 'pick', pinBuffer: '', pendingClinicianId: null };
const staffHtml = staffSignInView();
assert.match(staffHtml, /Staff access/);
assert.match(staffHtml, /for="clinician-select">Staff</);
assert.doesNotMatch(staffHtml, /for="clinician-select">Clinician</);
assert.match(staffHtml, /data-action="confirm-clinician"|data-action="clinician-next-step"/);

console.log('welcome-kiosk-check: ok');
`,
  context,
);

const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
assert.match(appSource, /memberSignInView/);
assert.match(appSource, /nav==='member-sign-in'/);
assert.match(appSource, /stationSignInStepContent/);
assert.doesNotMatch(appSource, /type==='phone'/);
assert.match(fs.readFileSync(path.join(root, 'station-sign-in.js'), 'utf8'), /app\.kinmetrix\.com\/station\/pair/);
assert.match(fs.readFileSync(path.join(root, 'station-sign-in.js'), 'utf8'), /pair-shell/);
assert.match(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), /welcome-landing/);