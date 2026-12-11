/* Team appearance: frame tone, frame background, content theme */
const TEAM_STORAGE_KEY = 'kinmetrix-team';
const LEGACY_THEME_KEY = 'kinmetrix-theme';

const APPEARANCE_PRESETS = [
  {id: 'chamber', label: 'Chamber', image: 'assets/landing-chamber-bg-welcome.png'},
  {id: 'composite', label: 'Studio', image: 'assets/landing-chamber-bg-welcome-left-v3-composite.jpg'}
];

const APPEARANCE_SOLIDS = [
  {id: 'mist', label: 'Mist', color: 'rgba(255, 255, 255, 0.88)'},
  {id: 'graphite', label: 'Graphite', color: '#4a4a50'},
  {id: 'slate', label: 'Slate', color: '#2a3348'},
  {id: 'forest', label: 'Forest', color: '#2f4a3f'},
  {id: 'sand', label: 'Sand', color: '#d9cfc0'},
  {id: 'midnight', label: 'Midnight', color: '#151518'}
];

const APPEARANCE_DEFAULTS = {
  frameTone: 'light',
  contentTheme: 'light',
  background: {type: 'default'}
};

function appearancePreset(id) {
  return APPEARANCE_PRESETS.find(item => item.id === id) || null;
}

function appearanceSolid(id) {
  return APPEARANCE_SOLIDS.find(item => item.id === id) || null;
}

function normalizeAppearance(raw) {
  const base = structuredClone(APPEARANCE_DEFAULTS);
  if (!raw || typeof raw !== 'object') return base;
  if (raw.frameTone === 'dark') base.frameTone = 'dark';
  if (raw.contentTheme === 'dark') base.contentTheme = 'dark';
  const bg = raw.background;
  if (bg && typeof bg === 'object') {
    if (bg.type === 'preset' && appearancePreset(bg.presetId)) {
      base.background = {type: 'preset', presetId: bg.presetId};
    } else if (bg.type === 'solid' && appearanceSolid(bg.solidId)) {
      base.background = {type: 'solid', solidId: bg.solidId};
    }
  }
  return base;
}

function teamAppearance() {
  return normalizeAppearance(typeof teamSettings === 'function' ? teamSettings().appearance : null);
}

function setTeamAppearance(patch) {
  const current = teamAppearance();
  const merged = {
    frameTone: patch.frameTone ?? current.frameTone,
    contentTheme: patch.contentTheme ?? current.contentTheme,
    background: patch.background ? {...current.background, ...patch.background} : current.background
  };
  teamSettings().appearance = normalizeAppearance(merged);
  persistTeamSettings();
  applyAppearanceFromTeam();
}

function migrateLegacyTheme(team) {
  try {
    const legacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy !== 'dark' && legacy !== 'light') return;
    if (!team.appearance) team.appearance = {};
    if (team.appearance.contentTheme == null) team.appearance.contentTheme = legacy === 'dark' ? 'dark' : 'light';
    localStorage.removeItem(LEGACY_THEME_KEY);
  } catch {}
}

function loadPersistedTeamIntoState(appState) {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') appState.team = {...appState.team, ...parsed};
    }
  } catch {}
  if (typeof teamSettings === 'function') {
    const team = teamSettings();
    migrateLegacyTheme(team);
    team.appearance = normalizeAppearance(team.appearance);
    persistTeamSettings();
  }
}

function persistTeamSettings() {
  if (typeof state === 'undefined' || !state.team) return;
  try {
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(state.team));
  } catch {}
}

function frameBackgroundLabel(background = teamAppearance().background) {
  if (background.type === 'preset') return appearancePreset(background.presetId)?.label || 'Preset';
  if (background.type === 'solid') return appearanceSolid(background.solidId)?.label || 'Color';
  return 'Default';
}

function appearanceSettingsSummary() {
  const app = teamAppearance();
  const workspace = app.contentTheme === 'dark' ? 'Dark workspace' : 'Light workspace';
  const chrome = app.frameTone === 'dark' ? 'Dark chrome' : 'Light chrome';
  return `${workspace} · ${frameBackgroundLabel()} frame · ${chrome}`;
}

function appearanceSummaryLine() {
  const team = teamSettings();
  const unit = exportForceUnits[team.forceUnit]?.short || 'kg';
  return `${unit} · ${appearanceSettingsSummary()}`;
}

function appearanceBgOptionMarkup(bg, type, id, inner) {
  const active = type === 'default'
    ? appearanceBgOptionActive(bg, 'default')
  : type === 'preset'
    ? appearanceBgOptionActive(bg, 'preset', id)
    : appearanceBgOptionActive(bg, 'solid', id);
  const attrs = type === 'default'
    ? 'data-action="settings-frame-bg" data-bg-type="default"'
    : `data-action="settings-frame-bg" data-bg-type="${type}" data-bg-id="${id}"`;
  return `<button type="button" class="appearance-swatch${active ? ' active' : ''}" ${attrs} aria-pressed="${active}">${inner}</button>`;
}

function appearanceBgOptionActive(bg, type, id) {
  if (type === 'default') return bg.type === 'default';
  if (type === 'preset') return bg.type === 'preset' && bg.presetId === id;
  return bg.type === 'solid' && bg.solidId === id;
}

function appearanceShellExtraAttrs() {
  const app = teamAppearance();
  const bg = app.background;
  if (bg.type === 'preset') return `data-frame-bg="preset-${bg.presetId}"`;
  if (bg.type === 'solid') return `data-frame-bg="solid-${bg.solidId}"`;
  return 'data-frame-bg="default"';
}

function appearanceShellBackdropMarkup() {
  const bg = teamAppearance().background;
  if (bg.type !== 'preset' || typeof assetUrl !== 'function') return '';
  const preset = appearancePreset(bg.presetId);
  if (!preset) return '';
  const src = assetUrl(preset.image).replace(/"/g, '&quot;');
  const position = bg.presetId === 'chamber' ? 'left center' : 'center';
  return `<div class="shell-frame-backdrop" aria-hidden="true"><img src="${src}" alt="" style="object-position:${position}"></div>`;
}

function applyAppearanceFromTeam() {
  const app = teamAppearance();
  const root = document.documentElement;
  root.dataset.frameTheme = app.frameTone;
  root.dataset.contentTheme = app.contentTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = app.contentTheme === 'dark' ? '#151515' : '#f6f6f6';
}