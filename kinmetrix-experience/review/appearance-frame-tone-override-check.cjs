// Regression: manual header/footer frame text (frameTone) must persist and not reset on background change.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '../dist');
const appearanceSource = fs.readFileSync(path.join(root, 'appearance.js'), 'utf8');

assert.doesNotMatch(
  appearanceSource,
  /if\s*\(\s*patch\.background\s*\)\s*frameToneAuto\s*=\s*true/,
  'setTeamAppearance must not re-enable frame tone auto when the frame background changes',
);
assert.match(
  appearanceSource,
  /raw\.frameTone\s*===\s*'light'/,
  'normalizeAppearance must persist stored frameTone light (dark header/footer text)',
);

const context = vm.createContext({
  assert,
  console,
  structuredClone,
  URL,
  Blob,
  crypto: require('node:crypto').webcrypto,
  document: {
    addEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    documentElement: { dataset: {} },
    baseURI: 'http://127.0.0.1/',
  },
  window: { addEventListener() {}, scrollTo() {} },
  location: { href: 'http://127.0.0.1/' },
  localStorage: { getItem() { return null; }, setItem() {} },
  matchMedia() { return { matches: false }; },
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
const autoPearl = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'solid', solidId: 'pearl' },
  frameToneAuto: true,
});
assert.equal(autoPearl.frameTone, 'light', 'auto mode picks dark text on light pearl frame');

const autoCharcoal = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'solid', solidId: 'charcoal' },
  frameToneAuto: true,
});
assert.equal(autoCharcoal.frameTone, 'dark', 'auto mode picks light text on dark charcoal frame');

const manualOnDarkPhoto = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID },
  frameTone: 'light',
  frameToneAuto: false,
});
assert.equal(
  manualOnDarkPhoto.frameTone,
  'light',
  'normalize keeps manual dark text on photo even when auto would choose light text',
);

const manualOnLightSolid = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'solid', solidId: 'pearl' },
  frameTone: 'dark',
  frameToneAuto: false,
});
assert.equal(
  manualOnLightSolid.frameTone,
  'dark',
  'normalize keeps manual light text on pearl even when auto would choose dark text',
);

setTeamAppearance({ frameTone: 'light' });
assert.equal(teamAppearance().frameTone, 'light');
assert.equal(teamAppearance().frameToneAuto, false);
applyAppearanceFromTeam();
assert.equal(document.documentElement.dataset.frameTheme, 'light');

setTeamAppearance({ background: { type: 'solid', solidId: 'charcoal' } });
assert.equal(teamAppearance().frameTone, 'light', 'override survives solid background change');
assert.equal(teamAppearance().frameToneAuto, false);

setTeamAppearance({ background: { type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID } });
assert.equal(teamAppearance().frameTone, 'light', 'override survives preset background change');
applyAppearanceFromTeam();
assert.equal(document.documentElement.dataset.frameTheme, 'light');

const roundTrip = normalizeAppearance(teamSettings().appearance);
assert.equal(roundTrip.frameTone, 'light');
assert.equal(roundTrip.frameToneAuto, false);

setTeamAppearance({ frameTone: 'dark' });
assert.equal(teamAppearance().frameTone, 'dark');
assert.equal(teamAppearance().frameToneAuto, false);

console.log('appearance-frame-tone-override-check: ok');
`,
  context,
);