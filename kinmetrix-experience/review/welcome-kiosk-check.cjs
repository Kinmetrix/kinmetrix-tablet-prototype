// Welcome kiosk layout: one card, one staff chip, member sign-in CTA.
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
  Date,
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
function staffEntryCount(html) {
  return (html.match(/data-action="staff-entry"/g) || []).length;
}

const memberFirst = welcomeView();
assert.equal(staffEntryCount(memberFirst), 1, 'member default: exactly one clinician control');
assert.ok(memberFirst.includes('welcome-monument-wordmark enter delay-1'), 'idle shows staff wordmark');
assert.ok(!memberFirst.includes('The Future of Neck Performance'));
assert.ok(!memberFirst.includes('Neck strength, measured in every direction'));
assert.match(memberFirst, /welcome-sign-in-cta/);
assert.ok(memberFirst.includes('welcome-sign-in-cta is-primary'));
assert.match(memberFirst, /class="welcome-clock/);
assert.match(memberFirst, /<time datetime="/);
assert.ok(
  memberFirst.indexOf('data-action="staff-entry"') < memberFirst.indexOf('welcome-sign-in-cta'),
  'idle staff door is the clinic chip, before the member CTA',
);
assert.ok(!memberFirst.includes('welcome-sign-in-alt'), 'member sign-in is not a second staff link on idle');
state.nav = 'member-sign-in';
state.stationSignIn = { step: 'identity', pairToken: '123456', pendingPersonId: null };
const memberSignIn = memberSignInView();
assert.match(memberSignIn, /staff-door/);
assert.match(memberSignIn, /data-action="staff-entry"/);
assert.match(memberSignIn, /Staff access/);
assert.match(memberSignIn, /<svg class="icon/);
state.nav = 'welcome';
state.stationSignIn = null;
const clock = welcomeClockParts(new Date(2026, 11, 2, 21, 12, 0));
assert.equal(clock.time, '9:12 PM');
assert.equal(clock.date, 'Wednesday, December 2nd');
assert.equal(welcomeDayOrdinal(1), '1st');
assert.equal(welcomeDayOrdinal(3), '3rd');
assert.equal(welcomeDayOrdinal(11), '11th');
assert.equal(welcomeDayOrdinal(22), '22nd');
assert.equal(clock.iso, '2026-12-02T21:12');
assert.ok(!memberFirst.includes('Start an assessment at this station.'));
assert.ok(!memberFirst.includes('>Continue<'));
assert.ok(!/<button[^>]*primary[^>]*data-action="staff-entry"/.test(memberFirst));
assert.ok(!memberFirst.includes('data-action="code-entry"'), 'member code is not a welcome button');
assert.ok(memberFirst.includes('welcome-landing-monument'));
assert.ok(memberFirst.includes('welcome-monument'));
assert.ok(memberFirst.includes('welcome-monument-header'));
assert.ok(memberFirst.includes('welcome-monument-stage'));
assert.ok(memberFirst.includes('welcome-monument-wordmark'));
assert.ok(
  memberFirst.indexOf('data-action="staff-entry"') < memberFirst.indexOf('class="welcome-clock'),
  'team wordmark sits left of header clock',
);
assert.match(memberFirst, /data-action="phone-entry"/);
assert.ok(!memberFirst.includes('welcome-monument-member-cue'), 'monument stack has no down-arrow cue');
assert.ok(!memberFirst.includes('welcome-monument-sign-in-arrow'), 'member CTA is text-only');
assert.ok(!memberFirst.includes('member-welcome'), 'welcome must not toggle member-welcome');
assert.ok(
  !memberFirst.includes('welcome-footer"><button class="text-button" data-action="staff-entry"'),
  'footer must not duplicate clinician access',
);

state.nav = 'staff-sign-in';
state.staffSignIn = { step: 'pick', pinBuffer: '', pendingClinicianId: null };
const staffHtml = staffSignInView();
assert.match(staffHtml, /kiosk-sign-in-chrome/);
assert.match(staffHtml, /class="station-header"/);
assert.match(staffHtml, /class="station-clock station-header-trailing"/);
assert.match(staffHtml, /station-status-icons/);
assert.doesNotMatch(staffHtml, /welcome-monument-header/);
assert.match(staffHtml, /Staff access/);
assert.match(staffHtml, /data-action="staff-signin-member-access"/);
assert.match(staffHtml, /Member access/);
assert.doesNotMatch(staffHtml, /sign-in-kicker/);
assert.match(staffHtml, /for="clinician-select"[^>]*><span>Staff<\\/span>/);
assert.match(staffHtml, /sign-in-pane-slide/);
assert.match(staffHtml, /class="day-shell"/);
assert.match(staffHtml, /class="day-core"/);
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