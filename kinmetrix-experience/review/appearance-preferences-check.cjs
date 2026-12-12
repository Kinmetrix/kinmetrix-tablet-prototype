const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '../dist');
const stylesCss = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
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
const team = teamSettings();
team.appearance = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'solid', solidId: 'pearl' },
});
const solidHtml = teamPreferencesBlocks();
assert.ok(solidHtml.includes('settings-frame-bg-kind'), 'frame background type control present');
assert.ok(!solidHtml.includes('settings-frame-legibility'), 'solid frame hides legibility');
assert.ok(
  solidHtml.indexOf('settings-frame-bg-kind') < solidHtml.indexOf('data-action="settings-frame-bg"'),
  'background kind precedes swatch actions',
);

team.appearance = normalizeAppearance({
  ...APPEARANCE_DEFAULTS,
  background: { type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID },
  frameLegibility: 'blur',
});
const photoHtml = teamPreferencesBlocks();
assert.ok(photoHtml.includes('settings-frame-legibility'), 'photo frame shows legibility');
assert.ok(photoHtml.includes('settings-frame-blur-tone'), 'blur shows frost control');

assert.ok(!solidHtml.includes('settings-kiosk-preview'), 'no kiosk preview toggle');
assert.ok(
  solidHtml.includes('kiosk member and staff sign-in cards'),
  'preferences copy mentions kiosk sign-in cards',
);

teamSettings().appearance = normalizeAppearance({ ...APPEARANCE_DEFAULTS, contentTheme: 'dark' });
applyAppearanceFromTeam();
assert.equal(document.documentElement.dataset.contentTheme, 'dark');

const vault = normalizeAppearance(null);
assert.equal(vault.background.type, 'preset', 'vault photo background');
assert.equal(vault.background.presetId, APPEARANCE_STUDIO_PRESET_ID, 'vault Kinmetrix photo');
assert.equal(vault.frameTone, 'dark', 'vault light header and footer text');
assert.equal(vault.frameLegibility, 'strong', 'vault shadow over photo');
assert.equal(vault.contentTheme, 'light', 'vault light main screen');

console.log('appearance-preferences-check: ok');
`,
  context,
);

assert.match(stylesCss, /\.day-core\{[^}]*background:var\(--surface\)/, 'kiosk day-core uses surface token');
assert.doesNotMatch(
  stylesCss,
  /\.day-core\{[^}]*background:oklch\(0\.985/,
  'kiosk day-core has no fixed light surface',
);
assert.match(
  stylesCss,
  /\.day-core\{[^}]*border-radius:var\(--station-inner-radius/,
  'kiosk day-core uses station inner radius',
);
assert.match(
  stylesCss,
  /\.member-sign-in \.cta,.identity \.cta\{[^}]*background:var\(--primary\)/,
  'kiosk sign-in CTA uses primary token',
);