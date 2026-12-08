const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const setupCss = fs.readFileSync(path.join(dist, 'isokinetic-setup.css'), 'utf8');
const stageCss = fs.readFileSync(path.join(dist, 'experience-stage.css'), 'utf8');
const setupJs = fs.readFileSync(path.join(dist, 'isokinetic-setup.js'), 'utf8');
const errors = [];

if (!setupJs.includes('const footer=team?\'\':`<footer class="isok-start"')) {
  errors.push('split setup must keep Begin session in .isok-start and omit it in team protocol');
}
if (!setupJs.includes('Begin session')) {
  errors.push('split setup footer must still say Begin session');
}

const sessionShell = /html\.experience-ipad-viewport\s+\.session-page\.stage-setup:has\(\.isok-setup:not\(\.isok-setup--team\)\)\s+\.session-content\s*\{[^}]*overflow:\s*hidden/;
if (!sessionShell.test(stageCss)) {
  errors.push('iPad session-content must clip so .isok-start can pin to the viewport');
}

if (!setupCss.includes('.isok-setup:not(.isok-setup--team){') || !/display:\s*flex/.test(setupCss.split('.isok-setup:not(.isok-setup--team){')[1] || '')) {
  errors.push('clinician split setup must be a column flex so the footer can stay put');
}
if (!setupCss.includes('.isok-setup:not(.isok-setup--team) .isok-split{') || !/overflow:\s*auto/.test(setupCss.split('.isok-setup:not(.isok-setup--team) .isok-split{')[1] || '')) {
  errors.push('Session/Tilts + preview must scroll inside .isok-split, not the footer');
}
if (!/\.isok-start\{[^}]*flex:\s*none/.test(setupCss)) {
  errors.push('.isok-start must not shrink or scroll with the split');
}
if (!/\.isok-start\{[^}]*background:\s*var\(--background\)/.test(setupCss)) {
  errors.push('.isok-start must cover scrolling fields (--background fill)');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('split-setup-footer-check: ok');
