/* Team settings page. Station Settings is a directory page, not a dialog. */
const TEAM_ONBOARDING_FIELDS = [
  {id: 'email', label: 'Email', on: true},
  {id: 'height', label: 'Height', on: true},
  {id: 'weight', label: 'Weight', on: true},
  {id: 'dob', label: 'Date of birth', on: false},
  {id: 'memberId', label: 'Member ID', on: false},
  {id: 'team', label: 'Current team', on: true},
  {id: 'sport', label: 'Sport', on: true},
  {id: 'position', label: 'Position', on: true},
  {id: 'hand', label: 'Hand', on: false},
  {id: 'competition', label: 'Competition level', on: false}
];
const TEAM_WAIVER_POLICIES = [
  {id: 'before-session', label: 'Required before session', description: 'Members must sign and show their signature before assessment or session.'},
  {id: 'off', label: 'Off', description: 'Do not ask for a waiver on this team.'}
];
const SETTINGS_HUB_PANES = [
  {id: 'onboarding', label: 'User setup', description: 'Choose which details to collect for new members.'},
  {id: 'waiver', label: 'Waiver', description: 'Policy and on-file signatures for this team.'},
  {id: 'device', label: 'Device', description: 'Connection, calibration, and help for the paired unit.'},
  {id: 'preferences', label: 'Preferences', description: 'Units and appearance for this team.'},
  {id: 'clinic', label: 'Team', description: 'Clinic name shown on this station.'},
  {id: 'staff-access', label: 'Staff access', description: 'Member sign-in, station access, staff jobs, and who each staff member may work with.'}
];
const SETTINGS_RAIL_SECTIONS = SETTINGS_HUB_PANES.filter(item => item.id !== 'device');
const SETTINGS_HUB_ICONS = {
  assessments: 'assessment',
  sessions: 'training',
  programs: 'calendar',
  onboarding: 'user',
  waiver: 'check',
  device: 'device',
  preferences: 'settings',
  clinic: 'people',
  'staff-access': 'people'
};
const SETTINGS_HUB_SECTIONS = [
  {id: 'templates', label: 'Templates', cardIds: ['assessments', 'sessions', 'programs']},
  {id: 'team', label: 'Team & compliance', cardIds: ['onboarding', 'waiver', 'clinic']},
  {id: 'station', label: 'Station', cardIds: ['device', 'preferences', 'staff-access']}
];

const WAIVER_HUB_TABS = [
  {id: 'policy', label: 'Policy'},
  {id: 'signatures', label: 'On file'}
];

function waiverHubTab() {
  const tab = state.waiverHubTab ?? 'policy';
  return WAIVER_HUB_TABS.some(item => item.id === tab) ? tab : 'policy';
}

function teamSettings() {
  const defaults = {
    name: 'Northside clinic',
    logo: 'assets/team-northside.png',
    forceUnit: 'kg',
    onboarding: Object.fromEntries(TEAM_ONBOARDING_FIELDS.map(field => [field.id, field.on])),
    walkUp: {nameDob: true, qr: true, memberId: false},
    memberIdLabel: 'Member ID',
    memberStationAccess: 'full',
    waiverPolicy: 'before-session',
    sessionPlan: {sessionsPerWeek: 2, weeks: 6, templateId: 'light'},
    appearance: APPEARANCE_DEFAULTS
  };
  if (!state.team) {
    state.team = {
      ...defaults,
      onboarding: {...defaults.onboarding},
      walkUp: {...defaults.walkUp},
      sessionPlan: {...defaults.sessionPlan},
      appearance: structuredClone(APPEARANCE_DEFAULTS)
    };
  }
  const team = state.team;
  team.name ??= defaults.name;
  team.logo ??= defaults.logo;
  team.forceUnit = exportForceUnits[team.forceUnit] ? team.forceUnit : 'kg';
  team.onboarding = {...defaults.onboarding, ...team.onboarding};
  delete team.onboarding.waiver;
  const walkUp = {...defaults.walkUp, ...team.walkUp};
  team.walkUp = {nameDob: walkUp.nameDob !== false, qr: walkUp.qr !== false, memberId: walkUp.memberId === true};
  team.memberIdLabel = String(team.memberIdLabel || defaults.memberIdLabel).trim() || defaults.memberIdLabel;
  team.memberStationAccess = team.memberStationAccess === 'session-only' ? 'session-only' : 'full';
  if (!TEAM_WAIVER_POLICIES.some(item => item.id === team.waiverPolicy)) team.waiverPolicy = defaults.waiverPolicy;
  team.sessionPlan = {...defaults.sessionPlan, ...team.sessionPlan};
  if (!clinicSessionTemplates().some(item => item.id === team.sessionPlan.templateId)) team.sessionPlan.templateId = 'light';
  team.assessment = normalizeTeamAssessment(team.assessment);
  team.rom = normalizeTeamRom(team.rom, team.assessment);
  team.appearance = normalizeAppearance(team.appearance);
  return team;
}

function walkUpMethods() {
  return teamSettings().walkUp;
}

function walkUpHasMemberPath() {
  const methods = walkUpMethods();
  return methods.nameDob || methods.qr || methods.memberId;
}

function memberStationAccess() {
  return teamSettings().memberStationAccess;
}

function memberIdLabel() {
  return teamSettings().memberIdLabel;
}

function normalizeMemberId(value) {
  return String(value ?? '').trim();
}

function memberIdKey(value) {
  return normalizeMemberId(value).toLowerCase();
}

function memberStoredMemberId(personId) {
  return normalizeMemberId(state.memberDetails[personId]?.memberId);
}

function memberIdTaken(value, exceptPersonId) {
  const key = memberIdKey(value);
  if (!key) return false;
  return people.some(person => person.id !== exceptPersonId && memberIdKey(memberStoredMemberId(person.id)) === key);
}

const TEAM_ROM_DEFAULTS = {
  positions: 4,
  romStillOn: true,
  romStill: 2,
  romDropOn: true,
  romDrop: 5,
  challenge: 1,
  romUpdateExerciseLimits: true
};

function normalizeTeamRom(raw, legacyAssessment) {
  const rom = {...TEAM_ROM_DEFAULTS, ...raw};
  if (legacyAssessment?.romStart != null && raw?.positions == null) {
    /* legacy protocol fields ignored for team ROM tab */
  }
  rom.positions = rom.positions === 8 ? 8 : 4;
  rom.romStill = Math.min(5, Math.max(1, Number(rom.romStill) || TEAM_ROM_DEFAULTS.romStill));
  rom.romDrop = Math.min(50, Math.max(5, Number(rom.romDrop) || TEAM_ROM_DEFAULTS.romDrop));
  rom.romStillOn = rom.romStillOn !== false;
  rom.romDropOn = rom.romDropOn !== false;
  rom.challenge = Math.min(5, Math.max(0.5, Number(rom.challenge) || TEAM_ROM_DEFAULTS.challenge));
  rom.romUpdateExerciseLimits = rom.romUpdateExerciseLimits !== false;
  return rom;
}

function teamRomConfig() {
  return teamSettings().rom;
}

function teamRomUpdatesExerciseLimits() {
  return teamRomConfig().romUpdateExerciseLimits !== false;
}

const TEAM_ASSESSMENT_DEFAULTS = {
  activeMode: 'strength',
  holdStyle: 'timed',
  holdSeconds: 6,
  positions: 4,
  reps: 3,
  weight: 12,
  tiltStart: 5,
  tiltEnd: 35,
  rangePercent: 50,
};

function normalizeTeamAssessment(raw) {
  const assessment = {...TEAM_ASSESSMENT_DEFAULTS, ...raw};
  if (!standardExerciseModeKeys('assessment').includes(assessment.activeMode)) assessment.activeMode = TEAM_ASSESSMENT_DEFAULTS.activeMode;
  assessment.holdStyle = assessment.activeMode === 'strength' && assessment.holdStyle === 'endurance' ? 'endurance' : 'timed';
  if (assessment.activeMode === 'strength' && assessment.holdStyle !== 'endurance') {
    const seconds = Number(assessment.holdSeconds);
    assessment.holdSeconds = Number.isFinite(seconds) ? clampHoldSeconds(seconds) : TEAM_ASSESSMENT_DEFAULTS.holdSeconds;
  } else delete assessment.holdSeconds;
  assessment.positions = assessment.positions === 8 ? 8 : 4;
  assessment.reps = clampSetupReps(assessment.reps);
  assessment.weight = Math.min(50, Math.max(1, Number(assessment.weight) || TEAM_ASSESSMENT_DEFAULTS.weight));
  assessment.tiltStart = Math.min(SETUP_MAX_TILT, Math.max(0, Number(assessment.tiltStart) ?? TEAM_ASSESSMENT_DEFAULTS.tiltStart));
  assessment.tiltEnd = Math.min(SETUP_MAX_TILT, Math.max(assessment.tiltStart + 1, Number(assessment.tiltEnd) ?? TEAM_ASSESSMENT_DEFAULTS.tiltEnd));
  assessment.rangePercent = clampSessionRangePercent(assessment.rangePercent ?? TEAM_ASSESSMENT_DEFAULTS.rangePercent);
  delete assessment.romStart;
  delete assessment.romMax;
  if (assessment.tiltOverrides && typeof assessment.tiltOverrides === 'object') {
    assessment.tiltOverrides = Object.fromEntries(
      Object.entries(assessment.tiltOverrides).filter(([key]) => standardExerciseModeKeys('assessment').includes(key))
    );
  } else delete assessment.tiltOverrides;
  return assessment;
}

function syncTeamAssessmentEditor() {
  const ui = directoryUI().programs;
  const a = teamAssessmentConfig();
  const type = a.activeMode;
  state.stage = 'team-assessment-edit';
  state.setup = {
    purpose: 'assessment',
    type,
    holdStyle: a.holdStyle,
    holdSeconds: a.holdSeconds,
    positions: a.positions,
    reps: a.reps,
    weight: a.weight,
    angle: ui.teamAngle ?? 0,
    isokTab: ui.teamTab ?? 'session',
    tiltOverrides: a.tiltOverrides ? structuredClone(a.tiltOverrides) : {},
    accepted: true,
    continuing: false,
    programLoad: null,
    forceEdited: false,
    challenge: ({strength: 1.5, isokinetic: 3, eccentric: 3})[type] ?? 1.5,
    challengeAuto: type === 'isokinetic',
    challengeHold: 1,
    eccSpeed: 'slow',
    eccCap: Math.ceil((a.weight || 12) * 1.5),
    rangePercent: a.rangePercent
  };
  setupModeDefaults();
}

function teamAssessmentFromSetup(cfg) {
  const a = normalizeTeamAssessment({...teamAssessmentConfig()});
  a.activeMode = cfg.type;
  if (cfg.type === 'strength') {
    a.holdStyle = isometricHoldStyle(cfg);
    if (a.holdStyle === 'timed') a.holdSeconds = cfg.holdSeconds;
    else delete a.holdSeconds;
  } else {
    delete a.holdStyle;
    delete a.holdSeconds;
  }
  a.positions = cfg.positions;
  a.reps = cfg.reps;
  a.weight = cfg.weight;
  if (cfg.type !== 'rom') a.rangePercent = clampSessionRangePercent(cfg.rangePercent);
  const overrides = cfg.tiltOverrides?.[cfg.type];
  if (overrides && Object.keys(overrides).length) {
    const first = overrides[Object.keys(overrides).map(Number).sort((x, y) => x - y)[0]];
    a.tiltStart = first?.start ?? a.tiltStart;
    if (setupTiltKind(cfg.type) !== 'fixed') a.tiltEnd = first?.end ?? a.tiltEnd;
    a.tiltOverrides = {...a.tiltOverrides, [cfg.type]: {...overrides}};
  }
  return a;
}

function persistTeamAssessmentFromSetup(cfg = state.setup) {
  teamSettings().assessment = teamAssessmentFromSetup(cfg);
}

function leaveTeamAssessmentEditor() {
  if (state.stage === 'team-assessment-edit') state.stage = null;
}

function syncTeamRomEditor() {
  const ui = directoryUI().programs;
  const rom = teamRomConfig();
  state.stage = 'team-assessment-edit';
  state.setup = {
    purpose: 'assessment',
    type: 'rom',
    positions: rom.positions,
    reps: 1,
    weight: 8,
    angle: ui.teamAngle ?? 0,
    isokTab: ui.teamTab ?? 'session',
    tiltOverrides: {},
    accepted: true,
    continuing: false,
    programLoad: null,
    forceEdited: false,
    romUpdateExerciseLimits: rom.romUpdateExerciseLimits,
    romStart: 0,
    romMax: SETUP_MAX_TILT
  };
  setupModeDefaults();
}

function ensureTeamRomEditor() {
  if (state.stage === 'team-assessment-edit' && state.setup?.type === 'rom') {
    setupModeDefaults();
    return;
  }
  syncTeamRomEditor();
}

function persistTeamRomFromSetup(cfg = state.setup) {
  const rom = teamRomConfig();
  rom.positions = cfg.positions;
  rom.romUpdateExerciseLimits = cfg.romUpdateExerciseLimits !== false;
  teamSettings().rom = normalizeTeamRom(rom);
}

function teamAssessmentConfig() {
  return teamSettings().assessment;
}

function teamAssessmentArcLabel(modeKey) {
  const kind = setupTiltKind(modeKey);
  return ({fixed: 'Fixed pad', travel: 'Controlled travel', return: 'Resisted return', limit: 'Range limit'})[kind] || 'Pad motion';
}

function assessmentProtocolRow(label, control, detail = '') {
  return `<div class="assessment-protocol-row">
    <div class="assessment-protocol-row__text">
      <span class="field-label">${label}</span>
      ${detail ? `<p class="muted small">${detail}</p>` : ''}
    </div>
    <div class="assessment-protocol-row__control">${control}</div>
  </div>`;
}

function assessmentDegreesInput(id, {min, max, value, ariaLabel}) {
  return `<div class="weight-input assessment-weight-input"><input id="${id}" type="number" min="${min}" max="${max}" step="1" value="${value}" inputmode="numeric" aria-label="${ariaLabel}"><span>°</span></div>`;
}

function teamAssessmentArcFieldsMarkup(assessment) {
  const kind = setupTiltKind(assessment.activeMode);
  const endRow = kind === 'fixed' ? '' : assessmentProtocolRow(kind === 'return' ? 'End tilt' : 'End travel', assessmentDegreesInput('team-tilt-end', {min: 0, max: SETUP_MAX_TILT, value: assessment.tiltEnd, ariaLabel: 'End tilt degrees'}), kind === 'return' ? 'Pad returns toward this tilt.' : 'Pad travels to this tilt each rep.');
  const startDetail = kind === 'fixed' ? 'Same tilt for every direction until session setup.' : 'Default start for each direction.';
  return assessmentProtocolRow('Start tilt', assessmentDegreesInput('team-tilt-start', {min: 0, max: SETUP_MAX_TILT, value: assessment.tiltStart, ariaLabel: 'Start tilt degrees'}), startDetail) + endRow;
}

function assessmentWorkspaceTab() {
  const ui = directoryUI().programs;
  let tab = ui.assessmentTab ?? 'protocol';
  if (tab === 'session-plan') {
    ui.sessionTab = 'session-plan';
    tab = 'protocol';
  }
  const allowed = ['protocol', 'rom'];
  ui.assessmentTab = allowed.includes(tab) ? tab : 'protocol';
  return ui.assessmentTab;
}

function assessmentWorkspaceView() {
  const ui = directoryUI().programs;
  ui.assessmentView = ui.assessmentView === 'editor' ? 'editor' : 'chooser';
  return ui.assessmentView;
}

function sessionWorkspaceTab() {
  const ui = directoryUI().programs;
  const tab = ui.sessionTab ?? 'templates';
  const allowed = ['templates', 'session-plan'];
  ui.sessionTab = allowed.includes(tab) ? tab : 'templates';
  return ui.sessionTab;
}

function sessionWorkspaceSubnav() {
  const tab = sessionWorkspaceTab();
  return `<nav class="settings-pane-subtabs settings-pane-subtabs--secondary" aria-label="Session views">${[['templates', 'Templates'], ['session-plan', 'Session plan']].map(([key, label]) => `<button type="button" data-action="session-tab" data-tab="${key}" ${tab === key ? 'aria-current="page"' : ''}>${label}</button>`).join('')}</nav>`;
}

function ensureTeamAssessmentEditor() {
  if (state.stage === 'team-assessment-edit' && state.setup?.purpose === 'assessment' && state.setup?.type !== 'rom') {
    setupModeDefaults();
    return;
  }
  syncTeamAssessmentEditor();
}

function assessmentChooserMiniRadial(positions) {
  const count = positions === 8 ? 8 : 4;
  const angles = Array.from({length: count}, (_, i) => i * 360 / count);
  const xy = a => [59 + Math.sin(a * Math.PI / 180) * 38, 59 - Math.cos(a * Math.PI / 180) * 38];
  const spokes = angles.map(a => {
    const p = xy(a);
    return `<line x1="59" y1="59" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"/>`;
  }).join('');
  const nodes = angles.map(a => {
    const p = xy(a);
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5"/>`;
  }).join('');
  return `<svg viewBox="0 0 118 118" aria-hidden="true"><circle class="assessment-chooser-orbit" cx="59" cy="59" r="38"/>${spokes}${nodes}</svg>`;
}

function teamHubSaveAction(cardId) {
  if (cardId === 'clinic' || cardId === 'station') return button('Save', 'save-settings', 'pane-control primary');
  if (cardId === 'onboarding') return button('Save', 'save-onboarding', 'pane-control primary');
  if (cardId === 'assessments' && assessmentWorkspaceView() === 'editor') return button('Save', 'save-assessment-workspace', 'pane-control primary');
  if (cardId === 'sessions' && sessionWorkspaceTab() === 'session-plan') return button('Save', 'save-session-workspace', 'pane-control primary');
  return '';
}

function teamAssessmentUsesProtocolForm() {
  return assessmentWorkspaceView() === 'editor';
}

function protocolSegThumb() {
  return '<span class="seg-thumb" aria-hidden="true"></span>';
}

function protocolGroupCard(title, content, options = {}) {
  const {className = '', note = '', noteId = '', srOnly = false, labelledBy = ''} = options;
  const titleId = labelledBy || (title ? `protocol-group-${String(title).toLowerCase().replace(/\s+/g, '-')}` : '');
  const titleHtml = title
    ? srOnly
      ? `<h2 class="sr-only"${titleId ? ` id="${titleId}"` : ''}>${escapeHTML(title)}</h2>`
      : `<header class="protocol-group-head"><h2 class="protocol-group-title"${titleId ? ` id="${titleId}"` : ''}>${escapeHTML(title)}</h2></header>`
    : '';
  const noteHtml = note
    ? `<p class="protocol-group-note"${noteId ? ` id="${noteId}"` : ''}>${note}</p>`
    : '';
  const aria = titleId && !srOnly ? ` aria-labelledby="${titleId}"` : '';
  return `<section class="protocol-group-card${className ? ` ${className}` : ''}"${aria}>${titleHtml}<div class="protocol-group">${content}</div>${noteHtml}</section>`;
}

function assessmentProtocolModeKey(type = state.setup?.type) {
  return standardExerciseModeKeys('assessment').includes(type) ? type : 'strength';
}

function assessmentModePickerDialog(o) {
  const modeKey = assessmentProtocolModeKey(o.mode);
  const mode = sessionModes[modeKey];
  const paused = !!o.paused;
  const choices = `<div class="mode-choices" role="group" aria-label="Exercise mode">${standardExerciseModeKeys('assessment').map(key => {
    const m = sessionModes[key];
    const sel = key === modeKey;
    return `<button type="button" class="mode-choice ${sel ? 'selected' : ''}" data-action="preview-assessment-mode" data-mode="${key}" aria-pressed="${sel}" aria-controls="assessment-mode-detail">${modeThumbnail(key)}<span><strong>${m.name}</strong><small>${m.short}</small></span><span class="mode-choice-indicator" aria-hidden="true">${sel ? icon('check', 'icon-sm') : icon('chevron', 'icon-sm')}</span></button>`;
  }).join('')}</div>`;
  const detail = `<section class="mode-detail" id="assessment-mode-detail" aria-labelledby="assessment-mode-detail-title"><div class="mode-detail-heading"><h3 id="assessment-mode-detail-title">${mode.name}</h3></div><p class="mode-description">${modePurposeCopy.assessment[modeKey]}</p><div class="mode-animation ${paused ? 'is-paused' : ''}">${movementPreview(modeKey)}<div class="mode-render-controls"><button type="button" data-action="toggle-mode-preview" aria-label="${paused ? 'Play' : 'Pause'} animation" title="${paused ? 'Play' : 'Pause'} animation">${icon(paused ? 'play' : 'pause', 'icon-sm')}</button></div></div></section>`;
  return `<div class="modal-backdrop"><section class="dialog directory-dialog program-editor-dialog program-editor-wizard program-editor-wizard--mode assessment-mode-picker" role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="assessment-mode-intro"><header class="dialog-header"><h2 id="dialog-title">Exercise mode</h2><button class="icon-button" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></header><p id="assessment-mode-intro" class="directory-dialog-intro">Watch how the pad moves, then use that mode for new team assessments.</p><div class="program-form program-wizard-form"><div class="program-wizard-step program-wizard-step--mode session-picker-body">${choices}${detail}</div></div><footer class="directory-dialog-footer program-wizard-footer"><div class="program-wizard-actions">${button('Cancel', 'close-modal')}${button('Use this mode', 'confirm-assessment-mode', 'primary')}</div></footer></section></div>`;
}

function teamAssessmentProtocolCoreRows() {
  const c = state.setup;
  const modeKey = assessmentProtocolModeKey(c.type);
  const modeName = sessionModes[modeKey].name;
  const modeRow = `<button type="button" id="assessment-mode-button" class="row protocol-mode-row" data-action="open-assessment-mode-picker" aria-haspopup="dialog" aria-label="Change exercise mode, currently ${modeName}"><span class="row-label">Exercise mode</span><span class="protocol-mode-row-value">${modeName}${icon('chevron', 'icon-sm')}</span></button>`;
  const dirRow = `<div class="row"><span class="row-label" id="protocol-dir-label">Directions</span><div class="seg seg-row seg-2 segmented" role="group" aria-labelledby="protocol-dir-label">${protocolSegThumb()}${[4, 8].map(n => `<button type="button" id="setup-count-${n}" class="${c.positions === n ? 'active' : ''}" data-action="setup-positions" data-value="${n}" aria-pressed="${c.positions === n}">${n}</button>`).join('')}</div></div>`;
  const repsTotal = c.positions * c.reps;
  const repsRow = `<div class="row protocol-reps-row"><div class="protocol-reps-label-wrap"><span class="row-label" id="protocol-reps-label">Reps per direction</span><span class="protocol-reps-total tabular" id="protocol-reps-total">${repsTotal} total across ${c.positions} directions</span></div>${setupRepsControl()}</div>`;
  return `${modeRow}${dirRow}${repsRow}`;
}

function teamAssessmentProtocolHoldBlock() {
  const c = state.setup;
  if (c.type !== 'strength') return '';
  const style = isometricHoldStyle(c);
  const holdStyleRow = `<div class="row"><span class="row-label" id="hold-label">Hold style</span><div class="seg seg-row seg-2w segmented" role="group" aria-labelledby="hold-label">${protocolSegThumb()}${[['timed', 'Timed'], ['endurance', 'Endurance']].map(([key, label]) => `<button type="button" id="setup-hold-${key}" class="${style === key ? 'active' : ''}" data-action="setup-hold-style" data-value="${key}" aria-pressed="${style === key}">${label}</button>`).join('')}</div></div>`;
  const holdTimeRow = style === 'timed'
    ? `<div class="row" id="hold-row"><span class="row-label" id="hold-time-label">Hold time</span>${setupIsometricHoldSecondsControl()}</div>`
    : '';
  const note = style === 'timed'
    ? `2–${SETUP_HOLD_SECONDS_MAX} s. Timer ends the rep.`
    : 'No timer; release rules end the rep.';
  return protocolGroupCard('Hold', `${holdStyleRow}${holdTimeRow}`, {note, noteId: 'hold-note'});
}

function teamAssessmentProtocolForceBlock() {
  const fields = setupNumberField('weight', 'Target force', 'kg', 1, 50, 0.5);
  return protocolGroupCard('Force', fields, {
    className: 'protocol-force-group',
    note: 'Team starting target. Assessed members use their own.',
    noteId: 'force-note'
  });
}

function teamAssessmentProtocolSessionPage() {
  return `<div class="protocol-session-stack protocol-editor-stack">${protocolGroupCard('Session', teamAssessmentProtocolCoreRows(), {labelledBy: 'protocol-session-label'})}${teamAssessmentProtocolHoldBlock()}${teamAssessmentProtocolForceBlock()}</div>`;
}

function protocolPositionsSheet() {
  const kind = setupTiltKind();
  const title = kind === 'fixed' ? 'Pad positions' : kind === 'limit' ? 'Range limits' : 'Tilt range';
  const directions = currentAngles().map(a => {
    const selected = a === state.setup.angle;
    const bad = !validTilt(setupTilt(a));
    return `<button type="button" class="protocol-positions-dir${selected ? ' is-selected' : ''}${bad ? ' is-bad' : ''}" data-action="isok-direction" data-angle="${a}" aria-pressed="${selected}" aria-label="${setupDirectionNames[a]}, ${a} degrees, ${setupTiltText(a)}${bad ? '. Check this direction.' : ''}"><strong>${a}°</strong><span>${setupTiltText(a)}</span></button>`;
  }).join('');
  return `<div class="modal-backdrop protocol-positions-backdrop"><section class="dialog protocol-positions-sheet" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
    <header class="protocol-positions-toolbar">
      <button type="button" class="protocol-positions-action" data-action="close-modal">Cancel</button>
      <h2 id="dialog-title">${title}</h2>
      <button type="button" class="protocol-positions-action protocol-positions-action--done" data-action="done-protocol-positions"${currentAngles().every(a => validTilt(setupTilt(a))) ? '' : ' disabled'}>Done</button>
    </header>
    <div class="protocol-positions-body">
      <div class="protocol-positions-dirs" role="group" aria-label="Directions">${directions}</div>
      ${isokTiltPanel({compact: true})}
    </div>
  </section></div>`;
}

function openProtocolPositions(angle) {
  if (currentAngles().includes(angle)) state.setup.angle = angle;
  state.setup.valuePicker = null;
  openModal('protocol-positions', {tiltOverrides: structuredClone(state.setup.tiltOverrides ?? {}), angle: state.setup.angle});
  $(`.protocol-positions-dir[data-angle="${state.setup.angle}"]`)?.focus();
}

function teamAssessmentRomSessionPage() {
  const c = state.setup;
  const dirRow = `<div class="row"><span class="row-label" id="protocol-dir-label">Directions</span><div class="seg seg-row seg-2 segmented" role="group" aria-labelledby="protocol-dir-label">${protocolSegThumb()}${[4, 8].map(n => `<button type="button" id="setup-count-${n}" class="${c.positions === n ? 'active' : ''}" data-action="setup-positions" data-value="${n}" aria-pressed="${c.positions === n}">${n}</button>`).join('')}</div></div>`;
  const updateLimits = c.romUpdateExerciseLimits !== false;
  const limitsRow = `<div class="row"><label class="check-label"><input type="checkbox" id="setup-rom-update-limits" data-setup-toggle="romUpdateExerciseLimits" ${updateLimits ? 'checked' : ''}><span><strong>Update exercise limits</strong><small>After coach review, measured travel can update future session tilts.</small></span></label></div>`;
  return `<div class="protocol-session-stack protocol-editor-stack">${protocolGroupCard('Session', dirRow, {
    labelledBy: 'protocol-session-label',
    note: 'Set start and max tilt for each direction in the preview.',
    noteId: 'rom-limits-note'
  })}${protocolGroupCard('After assessment', limitsRow, {
    note: 'Measurements are always saved. Turn off when ROM is for tracking only.',
    noteId: 'rom-update-limits-note'
  })}</div>`;
}

function teamAssessmentEditorFormMarkup() {
  const rom = assessmentWorkspaceTab() === 'rom';
  if (rom) ensureTeamRomEditor();
  else ensureTeamAssessmentEditor();
  setupModeDefaults();
  const settings = rom ? teamAssessmentRomSessionPage() : teamAssessmentProtocolSessionPage();
  const label = rom ? 'Range of motion' : 'Protocol';
  const view = rom ? 'view-rom' : 'view-protocol';
  return `<section class="assessment-workspace assessment-workspace--protocol pager-page ${view} assessment-protocol-form" aria-label="${label}">
    <div class="settings">${settings}</div>
    <section class="preview protocol-preview" id="team-assessment-preview" aria-labelledby="team-assessment-preview-title">${isokineticPreview({title: 'Your session', headingId: 'team-assessment-preview-title', showRangeSummary: false, card: true})}</section>
  </section>`;
}

function teamAssessmentChooserMarkup() {
  const a = teamAssessmentConfig();
  const rom = teamRomConfig();
  const mode = sessionModes[a.activeMode] || sessionModes.strength;
  const hold = a.activeMode === 'strength'
    ? (a.holdStyle === 'endurance' ? 'Endurance' : `${a.holdSeconds}s timed`)
    : mode.name;
  return `<div class="assessment-workspace assessment-workspace--chooser">
    <div class="assessment-chooser-cards">
      <button type="button" class="assessment-chooser-card assessment-chooser-card--protocol" data-action="assessment-open" data-tab="protocol">
        <div class="assessment-chooser-card-top">
          <div class="assessment-chooser-card-title">
            <span class="assessment-chooser-kicker">Strength test</span>
            <h2>Protocol</h2>
            <p>Isometric, isokinetic, and eccentric defaults for team visits.</p>
          </div>
          <span class="assessment-chooser-icon" aria-hidden="true">${icon('isometric')}</span>
        </div>
        <div class="assessment-chooser-body">
          <div class="assessment-chooser-pills">
            <span class="assessment-pill">${escapeHTML(hold)}</span>
            <span class="assessment-pill assessment-pill--muted tabular">${a.positions} dir × ${a.reps} reps</span>
            <span class="assessment-pill assessment-pill--muted tabular">${a.weight} kg target</span>
          </div>
          <div class="assessment-chooser-radial">${assessmentChooserMiniRadial(a.positions)}</div>
        </div>
        <div class="assessment-chooser-foot"><span>Open protocol</span>${icon('chevron', 'icon-sm')}</div>
      </button>
      <button type="button" class="assessment-chooser-card assessment-chooser-card--rom" data-action="assessment-open" data-tab="rom">
        <div class="assessment-chooser-card-top">
          <div class="assessment-chooser-card-title">
            <span class="assessment-chooser-kicker">Limit discovery</span>
            <h2>Range of motion</h2>
            <p>Comfortable start and max limits in each direction.</p>
          </div>
          <span class="assessment-chooser-icon" aria-hidden="true">${icon('rom')}</span>
        </div>
        <div class="assessment-chooser-body">
          <div class="assessment-chooser-pills">
            <span class="assessment-pill">${rom.positions} directions</span>
            <span class="assessment-pill assessment-pill--muted">Range limits per direction</span>
            <span class="assessment-pill assessment-pill--muted">${rom.romUpdateExerciseLimits !== false ? 'Updates exercise limits' : 'Measurements only'}</span>
          </div>
          <div class="assessment-chooser-radial">${assessmentChooserMiniRadial(rom.positions)}</div>
        </div>
        <div class="assessment-chooser-foot"><span>Open range of motion</span>${icon('chevron', 'icon-sm')}</div>
      </button>
    </div>
  </div>`;
}

function teamAssessmentWorkspaceMarkup() {
  if (assessmentWorkspaceView() !== 'editor') return teamAssessmentChooserMarkup();
  return teamAssessmentEditorFormMarkup();
}

function teamSessionWorkspaceMarkup() {
  const tab = sessionWorkspaceTab();
  const body = tab === 'session-plan' ? teamFollowUpPlanFieldsMarkup() : sessionTemplatesWorkspaceBody();
  return `${sessionWorkspaceSubnav()}${body}`;
}

function sessionPlanTemplate(id) {
  return clinicSessionTemplates().find(item => item.id === id) || clinicSessionTemplates()[0];
}

function sessionPlanLine(plan) {
  const template = sessionPlanTemplate(plan.templateId);
  return `${plan.sessionsPerWeek}× weekly · ${plan.weeks} weeks · ${template.name}`;
}

function normalizeSettingsCard(id) {
  if (id === 'station') return 'preferences';
  return id;
}

function settingsActiveSection() {
  let active = normalizeSettingsCard(state.settingsHubSection ?? state.teamHubCard);
  if (active === 'waiver-signatures') {
    active = 'waiver';
    state.settingsHubSection = 'waiver';
    state.waiverHubTab = 'signatures';
  }
  return SETTINGS_HUB_PANES.some(item => item.id === active) ? active : null;
}

const TEAM_HUB_POLICY_IDS = new Set(SETTINGS_RAIL_SECTIONS.map(item => item.id));

function isTeamHubLibraryId(id) {
  return typeof TEMPLATE_LIBRARIES !== 'undefined' && TEMPLATE_LIBRARIES.some(item => item.id === id);
}

function isTeamHubCardId(id) {
  const card = normalizeSettingsCard(id);
  return TEAM_HUB_POLICY_IDS.has(card) || isTeamHubLibraryId(card) || card === 'device';
}

function settingsHubCardVisible(id) {
  const card = normalizeSettingsCard(id);
  if (card === 'staff-access' || card === 'clinic') return isAdmin();
  if (['assessments', 'sessions', 'programs'].includes(card)) return hasJob('edit-templates');
  if (['onboarding', 'waiver', 'clinic', 'device', 'preferences'].includes(card)) return hasJob('clinic-settings');
  return true;
}

function isTeamHubNav() {
  return state.actor === 'coach' && (state.nav === 'team' || state.nav === 'settings' || state.nav === 'programs' || state.nav === 'device');
}

function teamHubShowsGrid() {
  return (state.nav === 'team' || state.nav === 'settings') && !teamHubResolveCard();
}

function teamHubResolveCard() {
  if (state.nav === 'device') return 'device';
  if (state.nav === 'programs') {
    const library = directoryUI().programs.library || 'assessments';
    return isTeamHubLibraryId(library) ? library : 'assessments';
  }
  const card = normalizeSettingsCard(state.teamHubCard);
  if (card && isTeamHubCardId(card)) return card;
  return null;
}

function settingsHubCards() {
  return [...TEMPLATE_LIBRARIES, ...SETTINGS_HUB_PANES];
}

function teamHubCardMeta(cardId) {
  const id = normalizeSettingsCard(cardId);
  return settingsHubCards().find(item => item.id === id) || null;
}

function teamHubCardHint(cardId) {
  const team = teamSettings();
  const id = normalizeSettingsCard(cardId);
  if (id === 'preferences') return typeof appearanceSummaryLine === 'function' ? appearanceSummaryLine() : `${exportForceUnits[team.forceUnit]?.short || 'kg'}`;
  if (id === 'clinic') return team.name;
  if (id === 'device') return state.deviceReady ? 'Ready' : 'Unavailable';
  if (id === 'onboarding') {
    const count = TEAM_ONBOARDING_FIELDS.filter(field => team.onboarding[field.id]).length;
    return `${count} fields on for new members`;
  }
  if (id === 'waiver') {
    const policy = TEAM_WAIVER_POLICIES.find(item => item.id === team.waiverPolicy);
    return policy?.label || 'Waiver policy';
  }
  if (id === 'assessments') return 'Protocol, ROM, and session plan defaults';
  if (id === 'sessions') return `${clinicSessionTemplates().length} templates`;
  if (id === 'programs') return `${clinicProgramTemplates().length} templates · ${assignedPrograms().length} assigned`;
  if (id === 'staff-access') return `${clinicians.length} staff`;
  return '';
}

function visitTeamHub(card = null) {
  if (state.actor !== 'coach') return;
  leaveTeamAssessmentEditor();
  directoryUI().programs.assessmentView = 'chooser';
  state.nav = 'settings';
  state.settingsSection = null;
  state.personId = null;
  state.pendingSetup = null;
  state.memberOrigin = 'settings';
  if (card === 'waiver-signatures' && !settingsHubCardVisible('waiver')) card = null;
  else if (card && isTeamHubCardId(card) && !settingsHubCardVisible(card)) card = null;
  if (card === 'waiver-signatures') {
    state.teamHubCard = 'waiver';
    state.settingsHubSection = 'waiver';
    state.waiverHubTab = 'signatures';
  } else if (card && isTeamHubCardId(card)) {
    const resolved = normalizeSettingsCard(card);
    if (resolved !== 'sessions') state.sessionTemplateFocusId = null;
    state.teamHubCard = resolved;
    if (TEAM_HUB_POLICY_IDS.has(resolved)) {
      state.settingsHubSection = resolved;
      if (resolved === 'waiver' && !state.waiverHubTab) state.waiverHubTab = 'policy';
    }
    if (isTeamHubLibraryId(card)) {
      if (card !== 'sessions') directoryUI().programs.query = '';
      if (card === 'programs') Object.assign(directoryUI().programs, {tab: directoryUI().programs.tab || 'templates', library: 'programs'});
      else Object.assign(directoryUI().programs, {library: card});
    }
  } else {
    state.teamHubCard = null;
    state.sessionTemplateFocusId = null;
    directoryUI().programs.library = null;
  }
  rosterUI().filterOpen = false;
  render();
  window.scrollTo(0, 0);
  document.querySelector('.pulse-scroll-body')?.scrollTo(0, 0);
}

function visitSettings(section = null) {
  if (state.actor !== 'coach') return;
  if (section === 'waiver-signatures') {
    visitTeamHub('waiver-signatures');
    return;
  }
  if (section) visitTeamHub(section);
  else visitTeamHub(null);
}

function teamHubCardButton(item) {
  const descriptions = {
    assessments: 'Set strength-test and range-of-motion defaults.',
    sessions: 'Create reusable session settings and follow-up plans.',
    programs: 'Build multi-session plans with progressing targets.',
    onboarding: 'Choose which details to collect for new members.',
    waiver: 'Set signing requirements and view saved signatures.',
    clinic: 'Update the clinic name and logo shown on this station.',
    device: 'Check connection, calibration, and device help.',
    preferences: 'Set units and appearance for this team.',
    'staff-access': 'Set how members sign in, and who each staff member may work with.'
  };
  const hint = descriptions[item.id] || item.description;
  const glyph = SETTINGS_HUB_ICONS[item.id] || 'info';
  return `<button type="button" class="settings-hub-card settings-hub-card--${item.id}" data-action="team-hub-card" data-card="${item.id}">
    <span class="settings-hub-card-icon">${icon(glyph)}</span>
    <span class="settings-hub-card-body">
      <strong>${escapeHTML(item.label)}</strong>
      <small>${escapeHTML(hint)}</small>
      ${item.id==='device'?`<span class="settings-hub-device-status"><span class="status-dot ${state.deviceReady?'':'offline'}" aria-hidden="true"></span>${state.deviceReady?'Ready':'Unavailable'}</span>`:''}
    </span>
    ${icon('chevron', 'icon-sm')}
  </button>`;
}

function teamHubCardsMarkup() {
  const lookup = Object.fromEntries(settingsHubCards().map(item => [item.id, item]));
  const cards = SETTINGS_HUB_SECTIONS.flatMap(section => section.cardIds).map(id => lookup[id]).filter(item => item && settingsHubCardVisible(item.id)).map(teamHubCardButton).join('');
  return `<header class="settings-pane-head team-hub-head pulse-head-compact">
    <div class="settings-pane-head-row">
      <div class="settings-pane-head-text">
        <h1>Settings</h1>
      </div>
    </div>
  </header>
  <div class="team-hub-board-body"><div class="settings-hub-grid settings-hub-directory" aria-label="Settings">${cards}</div></div>`;
}

function teamHubDetailHead(activeItem, cardId) {
  const library = isTeamHubLibraryId(cardId) ? cardId : null;
  const assessmentEditor = cardId === 'assessments' && assessmentWorkspaceView() === 'editor';
  const assessmentTab = assessmentEditor ? assessmentWorkspaceTab() : null;
  if (assessmentEditor) {
    if (assessmentTab === 'rom') ensureTeamRomEditor();
    else ensureTeamAssessmentEditor();
    setupModeDefaults();
  }
  const createByLibrary = {
    sessions: {action: 'new-session-template', ariaLabel: 'New session template'},
    programs: {action: 'new-template', ariaLabel: 'New program template'}
  };
  const create = createByLibrary[library];
  const showCreate = create && !(library === 'sessions' && (sessionWorkspaceTab() === 'session-plan' || state.sessionTemplateFocusId));
  const createAction = showCreate ? button(icon('plus', 'icon-sm') + ' New template', create.action, 'pane-control primary', `aria-label="${create.ariaLabel}"`) : '';
  const saveAction = teamHubSaveAction(cardId);
  const headActions = [createAction, saveAction].filter(Boolean).join('');
  const title = assessmentEditor
    ? (assessmentTab === 'rom' ? 'Range of motion' : 'Protocol')
    : activeItem.label;
  const descCopy = assessmentEditor
    ? (assessmentTab === 'rom' ? 'Comfortable start and max limits in each direction.' : 'Station defaults. Members confirm pad positions before Begin.')
    : activeItem.description;
  const desc = descCopy ? `<p class="settings-pane-desc">${escapeHTML(descCopy)}</p>` : '';
  const crumbs=[{label:'Settings',action:'team-hub-back'}];
  if(assessmentEditor)crumbs.push({label:activeItem.label,action:'assessment-back-chooser'});
  crumbs.push({label:assessmentEditor?title:activeItem.label});
  return `${breadcrumbBar(crumbs)}<header class="settings-pane-head team-hub-detail-head pulse-head-compact">
    <div class="settings-pane-head-row">
      <div class="settings-pane-head-text"><h1>${escapeHTML(title)}</h1>${desc}</div>
      ${headActions ? `<div class="settings-pane-head-actions team-settings-head-actions">${headActions}</div>` : ''}
    </div>
  </header>`;
}

function teamHubDetailBody(cardId) {
  let body = '';
  if (cardId === 'device') body = devicePageBody();
  else if (TEAM_HUB_POLICY_IDS.has(cardId)) body = settingsRailPane(cardId);
  else if (cardId === 'assessments') body = assessmentWorkspaceBody();
  else if (cardId === 'sessions') body = teamSessionWorkspaceMarkup();
  else if (cardId === 'programs') {
    Object.assign(directoryUI().programs, {library: 'programs', tab: directoryUI().programs.tab || 'templates'});
    body = programLibraryBody();
  }
  return body;
}

function teamHubPage() {
  if (state.actor !== 'coach') return peopleView();
  let card = teamHubResolveCard();
  if (card && !settingsHubCardVisible(card)) {
    state.teamHubCard = null;
    state.settingsHubSection = null;
    if (isTeamHubLibraryId(card)) directoryUI().programs.library = null;
    card = null;
  }
  if (!card) {
    return `<main class="directory-page settings-page settings-hub templates-hub team-hub-layout staff-single-pane" aria-label="Settings">
      <div class="settings-hub-pane team-hub-pane pulse-layout" aria-label="Settings">
        ${boardPaneShell(teamHubCardsMarkup())}
      </div>
    </main>`;
  }
  const activeItem = teamHubCardMeta(card) || SETTINGS_RAIL_SECTIONS[0];
  return `<main class="directory-page settings-page settings-hub templates-hub team-hub-layout staff-single-pane" aria-label="${escapeHTML(activeItem.label)}">
    <div class="settings-hub-pane team-hub-pane pulse-layout" aria-label="${escapeHTML(activeItem.label)}">
      ${boardPaneShell(`${teamHubDetailHead(activeItem, card)}<div class="team-hub-board-body${card === 'device' ? ' team-hub-board-body--device' : ''}">${teamHubDetailBody(card)}</div>`, card === 'device' ? 'is-device-pane' : '')}
    </div>
  </main>`;
}

function settingsTeamRail(activeSectionId) {
  return `<nav class="settings-hub-rail" aria-label="Settings">
    <p class="settings-rail-caption" aria-hidden="true">Settings</p>
    ${SETTINGS_RAIL_SECTIONS.map(item => `<button type="button" class="settings-hub-rail-item ${item.id === activeSectionId ? 'is-active' : ''}" data-action="settings-hub-section" data-section="${item.id}" ${item.id === activeSectionId ? 'aria-current="true"' : ''}>${item.label}</button>`).join('')}
  </nav>`;
}

function settingsPaneHead(activeItem, section) {
  const actions = section === 'station' ? button('Save', 'save-settings', 'pane-control primary') : '';
  const desc = activeItem.description ? `<p class="settings-pane-desc">${escapeHTML(activeItem.description)}</p>` : '';
  return `<header class="settings-pane-head pulse-head-compact">
    <div class="settings-pane-head-row">
      <div class="settings-pane-head-text">
        <h1>${escapeHTML(activeItem.label)}</h1>
        ${desc}
      </div>
      ${actions ? `<div class="settings-pane-head-actions">${actions}</div>` : ''}
    </div>
  </header>`;
}

function settingsPaneSubnav(activeSectionId) {
  return `<nav class="settings-pane-subtabs settings-pane-subtabs--sections" aria-label="Settings sections">
    ${SETTINGS_RAIL_SECTIONS.map(item => `<button type="button" data-action="settings-hub-section" data-section="${item.id}" ${item.id === activeSectionId ? 'aria-current="page"' : ''}>${item.label}</button>`).join('')}
  </nav>`;
}

function teamInitials(name) {
  const clean = (name || '').trim().replace(/\s+/g, ' ');
  if (!clean) return '•';
  const words = clean.split(' ');
  return [words[0], ...(words.length > 1 ? [words.at(-1)] : [])].map(word => Array.from(word)[0]).join('').toLocaleUpperCase();
}

function teamLogoMarkup(team) {
  const logo = team.logo || '';
  const inner = logo
    ? `<img src="${assetUrl(logo)}" alt="">`
    : escapeHTML(teamInitials(team.name));
  return `<span class="avatar large team-logo-avatar" aria-hidden="true">${inner}</span>`;
}

function teamClinicBlocks() {
  const team = teamSettings();
  return `<section class="settings-block settings-hub-station" aria-label="Team">
      <p class="field-label" id="team-logo-label">Team logo</p>
      <div class="team-logo-field" aria-labelledby="team-logo-label">
        <div class="team-logo-field__row">
          ${teamLogoMarkup(team)}
          ${button('Change photo', 'change-team-logo', 'small-button', 'type="button"')}
        </div>
        <p class="directory-footnote">Shown on this station header and member finder.</p>
      </div>
      <label class="field-label" for="team-name">Team name</label>
      <input id="team-name" type="text" maxlength="80" value="${escapeHTML(team.name)}" autocomplete="off">
    </section>`;
}

function teamPreferencesBlocks() {
  const team = teamSettings();
  const app = teamAppearance();
  const bg = app.background;
  const frameKind = typeof appearanceFrameKind === 'function' ? appearanceFrameKind(bg) : (bg.type === 'solid' ? 'color' : 'photo');
  const presetButtons = APPEARANCE_PRESETS.map(preset => {
    const one = assetUrl(preset.image);
    const srcset = preset.image2x
      ? ` srcset="${one} 1x, ${assetUrl(preset.image2x)} 2x"`
      : '';
    return appearanceBgOptionMarkup(
      bg,
      'preset',
      preset.id,
      `<img class="appearance-swatch-media" src="${one}"${srcset} alt=""><span class="appearance-swatch-caption">${escapeHTML(preset.label)}</span>`
    );
  }).join('');
  const frameColorControls = typeof appearanceFrameSolidControlsMarkup === 'function'
    ? appearanceFrameSolidControlsMarkup(bg)
    : '';
  return `<section class="settings-block" aria-label="Preferred unit">
      <h2 class="settings-block-title">Units</h2>
      <p class="field-label">Preferred unit</p>
      <div class="segmented" role="group" aria-label="Preferred force unit">
        ${[['kg', 'Kilograms (kg)'], ['n', 'Newtons (N)'], ['lb', 'Pounds (lb)']].map(([value, label]) =>
          `<button type="button" data-action="settings-unit" data-unit="${value}" class="${team.forceUnit === value ? 'active' : ''}" aria-pressed="${team.forceUnit === value}">${label}</button>`
        ).join('')}
      </div>
      <p class="directory-footnote">Roster force uses this unit. Reports still choose a unit at export.</p>
    </section>
    <section class="settings-block appearance-settings" aria-labelledby="settings-appearance-title">
      <h2 id="settings-appearance-title">Appearance</h2>
      <p class="appearance-settings-lead">Frame settings apply to the welcome kiosk backdrop and signed-in station chrome. Main screen theme applies to kiosk member and staff sign-in cards and to signed-in station screens.</p>
      <div class="appearance-settings-group" aria-labelledby="appearance-workspace-label">
        <h3 id="appearance-workspace-label" class="appearance-settings-heading">Main screen</h3>
        <div class="segmented appearance-settings-segmented" role="group" aria-label="Main screen theme">
          <button type="button" data-action="settings-content-theme" data-theme="light" class="${app.contentTheme === 'light' ? 'active' : ''}" aria-pressed="${app.contentTheme === 'light'}">Light</button>
          <button type="button" data-action="settings-content-theme" data-theme="dark" class="${app.contentTheme === 'dark' ? 'active' : ''}" aria-pressed="${app.contentTheme === 'dark'}">Dark</button>
        </div>
      </div>
      <div class="appearance-settings-group" aria-labelledby="appearance-frame-label">
        <h3 id="appearance-frame-label" class="appearance-settings-heading">Frame</h3>
        <p class="field-label">Frame background</p>
        <div class="segmented appearance-settings-segmented" role="group" aria-label="Frame background type">
          <button type="button" data-action="settings-frame-bg-kind" data-kind="photo" class="${frameKind === 'photo' ? 'active' : ''}" aria-pressed="${frameKind === 'photo'}">Photo</button>
          <button type="button" data-action="settings-frame-bg-kind" data-kind="color" class="${frameKind === 'color' ? 'active' : ''}" aria-pressed="${frameKind === 'color'}">Color</button>
        </div>
        ${frameKind === 'photo' ? `<div class="appearance-swatch-groups">
          <div class="appearance-swatch-group">
            <p class="appearance-swatch-group-label">Photo</p>
            <div class="appearance-swatch-row" role="group" aria-label="Photo frames">${presetButtons}</div>
          </div>
        </div>` : `<p class="field-label">Color</p>${frameColorControls}`}
        <p class="field-label">Header and footer text</p>
        <div class="segmented appearance-settings-segmented" role="group" aria-label="Header and footer text">
          <button type="button" data-action="settings-frame-tone" data-tone="dark" class="${app.frameTone === 'dark' ? 'active' : ''}" aria-pressed="${app.frameTone === 'dark'}">Light</button>
          <button type="button" data-action="settings-frame-tone" data-tone="light" class="${app.frameTone === 'light' ? 'active' : ''}" aria-pressed="${app.frameTone === 'light'}">Dark</button>
        </div>
        ${frameKind === 'photo' ? `<p class="field-label">Text over photo</p>
        <div class="segmented appearance-settings-segmented" role="group" aria-label="Text over photo">
          ${[['off', 'None'], ['blur', 'Blur'], ['strong', 'Shadow']].map(([value, label]) =>
            `<button type="button" data-action="settings-frame-legibility" data-legibility="${value}" class="${app.frameLegibility === value ? 'active' : ''}" aria-pressed="${app.frameLegibility === value}">${label}</button>`
          ).join('')}
        </div>
        ${app.frameLegibility === 'blur' ? `<p class="field-label">Blur frost</p>
        <div class="segmented appearance-settings-segmented" role="group" aria-label="Blur frost tint on photo frames">
          <button type="button" data-action="settings-frame-blur-tone" data-blur-tone="light" class="${app.frameBlurTone === 'light' ? 'active' : ''}" aria-pressed="${app.frameBlurTone === 'light'}">Light frost</button>
          <button type="button" data-action="settings-frame-blur-tone" data-blur-tone="dark" class="${app.frameBlurTone === 'dark' ? 'active' : ''}" aria-pressed="${app.frameBlurTone === 'dark'}">Dark frost</button>
        </div>` : ''}` : ''}
      </div>
    </section>`;
}

function teamMemberAccessBlocks() {
  return `<section class="settings-block" aria-labelledby="settings-walkup-title">
      <h2 id="settings-walkup-title">How members sign in</h2>
      <p class="directory-footnote">Choose how a member finds their record. Staff PIN is always available.</p>
      <ul class="settings-toggle-list">
        ${[['nameDob', 'Name and date of birth'], ['qr', 'Scan with the Kinmetrix app'], ['memberId', memberIdLabel()]].map(([id, label]) =>
          `<li><label class="check-label"><input type="checkbox" name="walk-up-method" value="${id}" ${walkUpMethods()[id] ? 'checked' : ''}>${label}</label></li>`
        ).join('')}
      </ul>
      <label class="field-label" for="member-id-label">Member ID label</label>
      <input id="member-id-label" type="text" maxlength="40" value="${escapeHTML(memberIdLabel())}" autocomplete="off">
    </section>
    <section class="settings-block" aria-labelledby="settings-member-access-title">
      <h2 id="settings-member-access-title">Member station access</h2>
      <p class="directory-footnote">Session only hides history and profile. Members can still run today’s programs and start other exercises.</p>
      ${[['full', 'Full member home'], ['session-only', 'Session only']].map(([value, label]) =>
        `<label class="radio-row"><input type="radio" name="member-station-access" value="${value}" ${memberStationAccess() === value ? 'checked' : ''}><span><strong>${label}</strong></span></label>`
      ).join('')}
    </section>`;
}

function teamStationBlocks() {
  return `${teamClinicBlocks()}${teamPreferencesBlocks()}`;
}

function teamOnboardingBody() {
  const team = teamSettings();
  return `<section class="settings-block" aria-label="New user fields">
      <ul class="settings-toggle-list">
        ${TEAM_ONBOARDING_FIELDS.map(field => `<li><label class="check-label"><input type="checkbox" name="onboarding-field" value="${field.id}" ${team.onboarding[field.id] ? 'checked' : ''}>${field.label}</label></li>`).join('')}
      </ul>
    </section>`;
}

function waiverPaneSubnav(activeTab) {
  return `<nav class="settings-pane-subtabs settings-pane-subtabs--secondary" aria-label="Waiver views">${WAIVER_HUB_TABS.map(item => `<button type="button" data-action="waiver-hub-tab" data-tab="${item.id}" ${item.id === activeTab ? 'aria-current="page"' : ''}>${item.label}</button>`).join('')}</nav>`;
}

function teamWaiverPolicyBody() {
  const team = teamSettings();
  return `<section class="settings-block settings-block--waiver" aria-label="Waiver policy">
      <p class="muted small waiver-policy-lead">Required waivers block new sessions until the member signs. Policy applies as soon as you select an option.</p>
      <div class="waiver-policy-options">
      ${TEAM_WAIVER_POLICIES.map(item =>
        `<label class="radio-row"><input type="radio" name="waiver-policy" value="${item.id}" ${team.waiverPolicy === item.id ? 'checked' : ''}><span><strong>${item.label}</strong><small>${item.description}</small></span></label>`
      ).join('')}
      </div>
    </section>`;
}

function teamWaiverBody() {
  const tab = waiverHubTab();
  return `${waiverPaneSubnav(tab)}${tab === 'signatures' ? teamWaiverSignaturesBody() : teamWaiverPolicyBody()}`;
}

function teamWaiverSignaturesBody() {
  return `<section class="settings-block settings-block--waiver-signatures" aria-label="On-file signatures">
      <p class="muted small">Members sign when starting a session. Signatures are stored on this station.</p>
      ${waiverSignaturesRosterMarkup()}
    </section>`;
}

function teamFollowUpPlanFieldsMarkup() {
  const plan = teamSettings().sessionPlan;
  return `<div class="assessment-workspace settings-plan-fields">
      <p class="assessment-workspace-lead">Defaults for the coach step on the report after a completed assessment.</p>
      <section class="settings-block assessment-workspace-followup" aria-labelledby="follow-up-plan-title">
      <h2 id="follow-up-plan-title" class="sr-only">Session plan defaults</h2>
      <label class="field-label" for="plan-sessions">Sessions / week</label>
      <select id="plan-sessions">${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${plan.sessionsPerWeek === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <label class="field-label" for="plan-weeks">Weeks</label>
      <select id="plan-weeks">${[4, 5, 6, 7, 8].map(n => `<option value="${n}" ${plan.weeks === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <label class="field-label" for="plan-template">Load preset</label>
      <select id="plan-template">${clinicSessionTemplates().map(item => `<option value="${item.id}" ${plan.templateId === item.id ? 'selected' : ''}>${item.name} · ${item.detail}</option>`).join('')}</select>
      <p class="directory-footnote">${escapeHTML(sessionPlanLine(plan))} · presets from <strong>Sessions</strong> in Team</p>
    </section>
  </div>`;
}

function staffAccessSelectedId() {
  const id = state.staffAccessStaffId;
  if (clinicians.some(item => item.id === id)) return id;
  return clinicians[0]?.id || null;
}

function teamStaffAccessBody() {
  const selectedId = staffAccessSelectedId();
  const staff = clinicians.find(item => item.id === selectedId);
  const jobs = Array.isArray(staff?.jobs) ? staff.jobs : [];
  return `${teamMemberAccessBlocks()}
    <section class="settings-block" aria-label="Staff">
      <p class="field-label">Staff</p>
      <div class="staff-access-people" role="group" aria-label="Staff">
        ${clinicians.map(item => `<button type="button" class="staff-access-person${item.id === selectedId ? ' is-selected' : ''}" data-action="staff-access-select" data-id="${item.id}" aria-pressed="${item.id === selectedId}"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.role)}</small></button>`).join('')}
      </div>
    </section>
    <section class="settings-block" aria-labelledby="staff-jobs-title">
      <h2 id="staff-jobs-title">Jobs</h2>
      <ul class="settings-toggle-list">
        ${STAFF_JOBS.map(job => `<li><label class="check-label"><input type="checkbox" name="staff-job" value="${job.id}" ${jobs.includes(job.id) ? 'checked' : ''}>${escapeHTML(job.label)}</label></li>`).join('')}
      </ul>
    </section>
    <section class="settings-block" aria-labelledby="staff-members-title">
      <h2 id="staff-members-title">Members</h2>
      <ul class="settings-toggle-list">
        ${people.map(item => `<li><label class="check-label"><input type="checkbox" name="staff-member" value="${item.id}" ${staffCanWorkWith(item, selectedId) ? 'checked' : ''}>${escapeHTML(item.name)}</label></li>`).join('')}
      </ul>
    </section>`;
}

function applyStaffAccessChange(el) {
  if (!isAdmin() || !isTeamHubNav() || teamHubResolveCard() !== 'staff-access') return false;
  const staffId = staffAccessSelectedId();
  const staff = clinicians.find(item => item.id === staffId);
  if (!staff) return false;
  if (el.name === 'staff-job') {
    if (!STAFF_JOBS.some(job => job.id === el.value)) return false;
    const jobs = Array.isArray(staff.jobs) ? staff.jobs.slice() : [];
    if (el.checked) {
      if (!jobs.includes(el.value)) jobs.push(el.value);
    } else {
      const index = jobs.indexOf(el.value);
      if (index >= 0) jobs.splice(index, 1);
    }
    staff.jobs = jobs;
    render();
    toast('Jobs updated.');
    return true;
  }
  if (el.name === 'staff-member') {
    const member = people.find(item => item.id === el.value);
    if (!member) return false;
    const ids = memberStaffIds(member).slice();
    if (el.checked) {
      if (!ids.includes(staffId)) ids.push(staffId);
    } else {
      const index = ids.indexOf(staffId);
      if (index >= 0) ids.splice(index, 1);
    }
    member.staffIds = ids;
    render();
    toast('Members updated.');
    return true;
  }
  return false;
}

function settingsRailPane(section) {
  if (section === 'onboarding') return teamOnboardingBody();
  if (section === 'waiver') return teamWaiverBody();
  if (section === 'clinic') return teamClinicBlocks();
  if (section === 'staff-access') return teamStaffAccessBody();
  return teamPreferencesBlocks();
}

function settingsPage() {
  return teamHubPage();
}

function saveTeamSettingsHome() {
  const card = teamHubResolveCard();
  if (state.actor !== 'coach' || !isTeamHubNav() || (card !== 'clinic' && card !== 'station')) return;
  if ((card === 'clinic' || card === 'station') && !isAdmin()) return;
  if (card === 'station' && !hasJob('clinic-settings')) return;
  const team = teamSettings();
  if (card === 'clinic' || card === 'station') {
    const name = ($('#team-name')?.value || '').trim().replace(/\s+/g, ' ');
    if (!name) {
      $('#team-name')?.setCustomValidity('Enter a team name.');
      $('#team-name')?.reportValidity();
      return;
    }
    team.name = name;
  }
  persistTeamSettings();
  render();
  toast('Settings saved.');
}

const teamSettingsActions = {
  'change-team-logo': () => {
    if (state.actor !== 'coach' || !isAdmin() || !isTeamHubNav() || teamHubResolveCard() !== 'clinic') return;
    toast('Photo saved.');
  },
  'nav-team': () => visitTeamHub(null),
  'open-team-settings': () => {
    if (!isAdmin()) return;
    visitTeamHub('clinic');
  },
  'nav-settings': () => visitTeamHub(null),
  'team-hub-card': el => {
    if (!isTeamHubCardId(el.dataset.card) || !settingsHubCardVisible(el.dataset.card)) return;
    visitTeamHub(el.dataset.card);
    $(`[data-action="team-hub-card"][data-card="${el.dataset.card}"]`)?.focus();
  },
  'staff-access-select': el => {
    if (!isAdmin() || !isTeamHubNav() || teamHubResolveCard() !== 'staff-access') return;
    if (!clinicians.some(item => item.id === el.dataset.id)) return;
    state.staffAccessStaffId = el.dataset.id;
    render();
    $(`[data-action="staff-access-select"][data-id="${el.dataset.id}"]`)?.focus();
  },
  'team-hub-back': () => visitTeamHub(null),
  'assessment-open': el => {
    if (!isTeamHubNav() || teamHubResolveCard() !== 'assessments') return;
    const tab = el.dataset.tab;
    if (!['protocol', 'rom'].includes(tab)) return;
    const ui = directoryUI().programs;
    ui.assessmentTab = tab;
    ui.assessmentView = 'editor';
    ui.teamTab = 'session';
    render();
    $(tab === 'rom' ? `#setup-count-${state.setup?.positions || 4}` : '#assessment-mode-button')?.focus();
  },
  'assessment-back-chooser': () => {
    if (!isTeamHubNav() || teamHubResolveCard() !== 'assessments') return;
    leaveTeamAssessmentEditor();
    directoryUI().programs.assessmentView = 'chooser';
    render();
    $('[data-action="assessment-open"]')?.focus();
  },
  'assessment-mode': el => {
    if (!isTeamHubNav() || teamHubResolveCard() !== 'assessments' || assessmentWorkspaceView() !== 'editor') return;
    changeSetupMode(el.dataset.value);
  },
  'open-assessment-mode-picker': () => {
    if (!isTeamHubNav() || teamHubResolveCard() !== 'assessments' || assessmentWorkspaceView() !== 'editor') return;
    if (assessmentWorkspaceTab() !== 'protocol') return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mode = assessmentProtocolModeKey(state.setup.type);
    openModal('assessment-mode-picker', {mode, paused: reduced});
    $(`[data-action="preview-assessment-mode"][data-mode="${mode}"]`)?.focus();
  },
  'preview-assessment-mode': el => {
    const o = state.overlay;
    if (o?.type !== 'assessment-mode-picker' || !standardExerciseModeKeys('assessment').includes(el.dataset.mode)) return;
    o.mode = el.dataset.mode;
    o.paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderOverlay();
    $(`[data-action="preview-assessment-mode"][data-mode="${o.mode}"]`)?.focus();
  },
  'done-protocol-positions': () => {
    const o = state.overlay;
    if (o?.type !== 'protocol-positions' || !currentAngles().every(a => validTilt(setupTilt(a)))) return;
    o.tiltOverrides = null;
    closeModal();
  },
  'confirm-assessment-mode': () => {
    const o = state.overlay;
    if (o?.type !== 'assessment-mode-picker' || !standardExerciseModeKeys('assessment').includes(o.mode)) return;
    const mode = o.mode;
    closeModal();
    changeSetupMode(mode);
  },
  'settings-hub-section': el => {
    if (!SETTINGS_RAIL_SECTIONS.some(item => item.id === el.dataset.section) || !settingsHubCardVisible(el.dataset.section)) return;
    visitTeamHub(el.dataset.section);
    $(`[data-action="settings-hub-section"][data-section="${el.dataset.section}"]`)?.focus();
  },
  'waiver-hub-tab': el => {
    if (state.actor !== 'coach' || !isTeamHubNav() || teamHubResolveCard() !== 'waiver') return;
    if (!WAIVER_HUB_TABS.some(item => item.id === el.dataset.tab)) return;
    state.waiverHubTab = el.dataset.tab;
    render();
    $(`[data-action="waiver-hub-tab"][data-tab="${el.dataset.tab}"]`)?.focus();
  },
  'settings-unit': el => {
    if (!hasJob('clinic-settings') || !exportForceUnits[el.dataset.unit] || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    teamSettings().forceUnit = el.dataset.unit;
    persistTeamSettings();
    render();
  },
  'settings-frame-tone': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    if (el.dataset.tone !== 'light' && el.dataset.tone !== 'dark') return;
    setTeamAppearance({frameTone: el.dataset.tone});
    render();
  },
  'settings-frame-legibility': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    const level = el.dataset.legibility;
    if (level !== 'off' && level !== 'blur' && level !== 'strong') return;
    setTeamAppearance({frameLegibility: level});
    render();
  },
  'settings-frame-blur-tone': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    if (el.dataset.blurTone !== 'light' && el.dataset.blurTone !== 'dark') return;
    setTeamAppearance({frameBlurTone: el.dataset.blurTone, frameToneAuto: false});
    render();
  },
  'settings-content-theme': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    if (el.dataset.theme !== 'light' && el.dataset.theme !== 'dark') return;
    setTeamAppearance({contentTheme: el.dataset.theme});
    render();
  },
  'settings-frame-bg': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    const type = el.dataset.bgType;
    if (type === 'preset' && appearancePreset(el.dataset.bgId)) {
      setTeamAppearance({background: {type: 'preset', presetId: el.dataset.bgId}});
    } else if (type === 'solid' && appearanceSolid(el.dataset.bgId)) {
      setTeamAppearance({background: {type: 'solid', solidId: el.dataset.bgId}});
    } else return;
    render();
  },
  'settings-frame-bg-kind': el => {
    if (!hasJob('clinic-settings') || !isTeamHubNav() || !['preferences', 'station'].includes(teamHubResolveCard())) return;
    const kind = el.dataset.kind;
    const app = teamAppearance();
    if (kind === 'photo') {
      const id = appearancePreset(app.lastPresetId) ? app.lastPresetId : APPEARANCE_STUDIO_PRESET_ID;
      setTeamAppearance({background: {type: 'preset', presetId: id}});
    } else if (kind === 'color') {
      const solidId = appearanceSolid(app.lastSolidId) ? app.lastSolidId : 'pearl';
      setTeamAppearance({background: {type: 'solid', solidId}});
    } else return;
    render();
  },
  'save-onboarding': () => {
    if (state.actor !== 'coach' || !hasJob('clinic-settings') || !isTeamHubNav() || teamHubResolveCard() !== 'onboarding') return;
    const selected = new Set($$('input[name="onboarding-field"]:checked').map(input => input.value));
    const team = teamSettings();
    TEAM_ONBOARDING_FIELDS.forEach(field => { team.onboarding[field.id] = selected.has(field.id); });
    toast('User setup preferences saved.');
  },
  'save-assessment-workspace': () => {
    if (state.actor !== 'coach' || !hasJob('edit-templates') || !isTeamHubNav() || teamHubResolveCard() !== 'assessments') return;
    if (assessmentWorkspaceView() !== 'editor') return;
    const tab = assessmentWorkspaceTab();
    if (tab === 'protocol') {
      if (state.stage === 'team-assessment-edit' && !setupIsValid()) {
        toast('Check tilt settings before saving.');
        return;
      }
      persistTeamAssessmentFromSetup();
    } else if (tab === 'rom') {
      if (state.stage === 'team-assessment-edit' && state.setup?.type === 'rom' && !setupIsValid()) {
        toast('Check limit settings before saving.');
        return;
      }
      persistTeamRomFromSetup();
    }
    render();
    toast('Assessment defaults saved.');
  },
  'save-session-workspace': () => {
    if (state.actor !== 'coach' || !hasJob('edit-templates') || !isTeamHubNav() || teamHubResolveCard() !== 'sessions') return;
    const sessions = Number($('#plan-sessions')?.value);
    const weeks = Number($('#plan-weeks')?.value);
    const templateId = $('#plan-template')?.value;
    if (![1, 2, 3, 4, 5].includes(sessions) || ![4, 5, 6, 7, 8].includes(weeks) || !sessionPlanTemplate(templateId)) return;
    teamSettings().sessionPlan = {sessionsPerWeek: sessions, weeks, templateId};
    render();
    toast('Session plan defaults saved.');
  }
};