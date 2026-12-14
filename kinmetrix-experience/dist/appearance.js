/* Team appearance: frame tone, frame background, content theme */
const TEAM_STORAGE_KEY = 'kinmetrix-team';
const LEGACY_THEME_KEY = 'kinmetrix-theme';

const APPEARANCE_STUDIO_PRESET_ID = 'studio';

/* Kinmetrix chamber welcome photo (Photos → Kinmetrix) */
const LANDING_FRAME_PHOTO = {
  image: 'assets/landing-chamber-bg-welcome.png',
  image2x: 'assets/landing-chamber-bg-welcome@2x.png',
  objectPosition: 'left center'
};

const APPEARANCE_PRESETS = [
  {
    id: APPEARANCE_STUDIO_PRESET_ID,
    label: 'Kinmetrix',
    surface: 'dark',
    objectPosition: LANDING_FRAME_PHOTO.objectPosition,
    image: LANDING_FRAME_PHOTO.image,
    image2x: LANDING_FRAME_PHOTO.image2x
  },
  {id: 'squat-platform', label: 'Gym', surface: 'dark', objectPosition: 'left center', image: 'assets/frame-squat-platform.png'},
  {id: 'rubber-speckle', label: 'Rubber', surface: 'dark', image: 'assets/frame-rubber-speckle.png'},
  {id: 'therapy-warm-glow', label: 'Glow', surface: 'light', image: 'assets/frame-therapy-warm-glow.png'},
  {id: 'clinic-gauze-soft', label: 'Gauze', surface: 'light', image: 'assets/frame-clinic-gauze-soft.png'},
  {id: 'clinic-frosted-glass', label: 'Frost', surface: 'light', image: 'assets/frame-clinic-frosted-glass.png'},
  {id: 'clinic-privacy-curtain', label: 'Curtain', surface: 'dark', image: 'assets/frame-clinic-privacy-curtain.png'},
  {id: 'lab-rubber-mat', label: 'Mat', surface: 'dark', image: 'assets/frame-lab-rubber-mat.png'},
  {id: 'lab-brushed-steel', label: 'Steel', surface: 'dark', image: 'assets/frame-lab-brushed-steel.png'},
  {id: 'lab-hood-glass', label: 'Hood', surface: 'dark', image: 'assets/frame-lab-hood-glass.png'},
  {id: 'lab-nitrile', label: 'Nitrile', surface: 'dark', image: 'assets/frame-lab-nitrile.png'},
  {id: 'lab-aluminum-tray', label: 'Aluminum', surface: 'light', image: 'assets/frame-lab-aluminum-tray.png'},
  {id: 'therapy-linen-wrap', label: 'Linen', surface: 'light', image: 'assets/frame-therapy-linen-wrap.png'},
  {id: 'therapy-yoga-mat', label: 'Sage', surface: 'light', image: 'assets/frame-therapy-yoga-mat.png'},
  {id: 'abstract-emerald', label: 'Emerald', surface: 'dark', image: 'assets/frame-abstract-emerald.png'},
  {id: 'abstract-indigo', label: 'Indigo', surface: 'dark', image: 'assets/frame-abstract-indigo.png'},
  {id: 'abstract-azure', label: 'Azure', surface: 'light', image: 'assets/frame-abstract-azure.png'},
  {id: 'turf-sage', label: 'Turf', surface: 'light', image: 'assets/frame-turf-sage.png'},
  {id: 'sports-hardwood-court', label: 'Hardwood', surface: 'dark', image: 'assets/frame-sports-hardwood-court.png'},
  {id: 'sports-locker-bench', label: 'Bench', surface: 'dark', image: 'assets/frame-sports-locker-bench.png'},
  {id: 'sports-court-line', label: 'Court', surface: 'light', image: 'assets/frame-sports-court-line.png'}
];

const APPEARANCE_SOLIDS = [
  {id: 'mist', label: 'Mist', color: 'rgba(255, 255, 255, 0.88)'},
  {id: 'pearl', label: 'Pearl', color: '#f0eeea'},
  {id: 'sand', label: 'Sand', color: '#d9cfc0'},
  {id: 'graphite', label: 'Graphite', color: '#4a4a50'},
  {id: 'charcoal', label: 'Charcoal', color: '#2a2a2e'},
  {id: 'navy', label: 'Navy', color: '#1c2840'}
];

function appearanceNormalizeHex(value) {
  if (typeof value !== 'string') return null;
  let raw = value.trim().toLowerCase();
  if (/^[0-9a-f]{6}$/.test(raw)) raw = `#${raw}`;
  if (/^[0-9a-f]{3}$/.test(raw)) raw = `#${raw}`;
  if (/^#[0-9a-f]{6}$/.test(raw)) return raw;
  if (/^#[0-9a-f]{3}$/.test(raw)) {
    return `#${raw.slice(1).split('').map(ch => ch + ch).join('')}`;
  }
  return null;
}

function appearanceSolidCssColor(solid) {
  return solid?.color || null;
}

function appearanceResolvedSolidColor(background) {
  if (!background || background.type !== 'solid') return null;
  const custom = appearanceNormalizeHex(background.solidColor);
  if (custom) return custom;
  return appearanceSolidCssColor(appearanceSolid(background.solidId));
}

function appearanceSolidColorForPicker(background = teamAppearance().background) {
  const color = appearanceResolvedSolidColor(background);
  if (!color) return '#f0eeea';
  if (color.startsWith('rgba')) {
    const parts = color.match(/[\d.]+/g).map(Number);
    const hex = n => Math.round(n).toString(16).padStart(2, '0');
    return `#${hex(parts[0])}${hex(parts[1])}${hex(parts[2])}`;
  }
  return appearanceNormalizeHex(color) || '#f0eeea';
}

function appearanceSolidSelection(background) {
  if (background.type !== 'solid') return {kind: 'none'};
  if (background.solidId && appearanceSolid(background.solidId)) {
    return {kind: 'preset', id: background.solidId};
  }
  if (appearanceResolvedSolidColor(background)) return {kind: 'custom'};
  return {kind: 'none'};
}

function appearanceSolidPresetForHex(hex) {
  const normalized = appearanceNormalizeHex(hex);
  if (!normalized) return null;
  return APPEARANCE_SOLIDS.find(solid => appearanceSolidColorForPicker({type: 'solid', solidId: solid.id}) === normalized) || null;
}

const FRAME_LEGIBILITY_LABELS = {
  off: 'None',
  blur: 'Blur',
  strong: 'Shadow'
};

/** frameTone storage: `light` = dark ink; `dark` = light ink */
const FRAME_TONE_TEXT_LABELS = {
  light: 'Dark',
  dark: 'Light'
};

function frameToneTextLabel(tone) {
  return FRAME_TONE_TEXT_LABELS[tone] || FRAME_TONE_TEXT_LABELS.light;
}

/** New-team vault: Kinmetrix photo, light frame text, shadow on photo, light workspace */
const APPEARANCE_DEFAULTS = {
  frameTone: 'dark',
  frameBlurTone: 'light',
  frameLegibility: 'strong',
  frameToneAuto: true,
  contentTheme: 'light',
  background: {type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID},
  lastPresetId: APPEARANCE_STUDIO_PRESET_ID,
  lastSolidId: 'pearl'
};

function appearanceFrameKind(background = teamAppearance().background) {
  return background?.type === 'solid' ? 'color' : 'photo';
}

function appearanceUpdateBackgroundMemory(target, background) {
  if (!target || !background || typeof background !== 'object') return target;
  if (background.type === 'preset' && appearancePreset(background.presetId)) {
    target.lastPresetId = background.presetId;
  }
  if (background.type === 'solid') {
    if (background.solidId && appearanceSolid(background.solidId)) {
      target.lastSolidId = background.solidId;
    } else if (background.solidColor) {
      const snap = appearanceSolidPresetForHex(background.solidColor);
      if (snap) target.lastSolidId = snap.id;
    }
  }
  return target;
}

function appearanceParseCssRgb(color) {
  if (typeof color !== 'string') return null;
  const hex = appearanceNormalizeHex(color);
  if (hex) {
    return [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16)
    ];
  }
  const rgba = color.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgba) return [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])];
  return null;
}

function appearanceColorRelativeLuminance(color) {
  const rgb = appearanceParseCssRgb(color);
  if (!rgb) return 0.5;
  const linear = rgb.map(channel => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

/** `light` / `dark` stored frameTone: dark ink vs light ink on the frame */
function appearanceRecommendedFrameTone(background) {
  if (!background || typeof background !== 'object') return APPEARANCE_DEFAULTS.frameTone;
  if (background.type === 'solid') {
    const color = appearanceResolvedSolidColor(background);
    if (!color) return 'light';
    return appearanceColorRelativeLuminance(color) >= 0.58 ? 'light' : 'dark';
  }
  if (background.type === 'preset') {
    const preset = appearancePreset(background.presetId);
    if (preset?.surface === 'light') return 'light';
    if (preset?.surface === 'dark') return 'dark';
    return 'dark';
  }
  return 'light';
}

function appearanceRecommendedBlurTone(frameTone) {
  return frameTone === 'dark' ? 'light' : 'dark';
}

function appearanceApplyAutoFrameTone(appearance) {
  if (!appearance || appearance.frameToneAuto === false) return appearance;
  const frameTone = appearanceRecommendedFrameTone(appearance.background);
  appearance.frameTone = frameTone;
  appearance.frameBlurTone = appearanceRecommendedBlurTone(frameTone);
  return appearance;
}

function appearancePreset(id) {
  return APPEARANCE_PRESETS.find(item => item.id === id) || null;
}

function appearanceSolid(id) {
  return APPEARANCE_SOLIDS.find(item => item.id === id) || null;
}

function normalizeAppearance(raw) {
  const base = structuredClone(APPEARANCE_DEFAULTS);
  if (!raw || typeof raw !== 'object') return base;
  if (raw.frameTone === 'light' || raw.frameTone === 'dark') base.frameTone = raw.frameTone;
  if (raw.frameBlurTone === 'dark') base.frameBlurTone = 'dark';
  else if (raw.frameBlurTone === 'light') base.frameBlurTone = 'light';
  else if (base.frameTone === 'dark') base.frameBlurTone = 'dark';
  else if (base.frameTone === 'light') base.frameBlurTone = 'light';
  const legibility = raw.frameLegibility === 'soft' ? 'blur' : raw.frameLegibility;
  if (legibility === 'off' || legibility === 'blur' || legibility === 'strong') {
    base.frameLegibility = legibility;
  }
  if (raw.frameToneAuto === false) base.frameToneAuto = false;
  if (raw.contentTheme === 'dark') base.contentTheme = 'dark';
  const bg = raw.background;
  if (bg && typeof bg === 'object') {
    if (bg.type === 'default') {
      base.background = {type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID};
    } else if (bg.type === 'preset' && (bg.presetId === 'chamber' || bg.presetId === 'composite')) {
      base.background = {type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID};
    } else if (bg.type === 'preset' && appearancePreset(bg.presetId)) {
      base.background = {type: 'preset', presetId: bg.presetId};
    } else if (bg.type === 'preset') {
      base.background = {type: 'preset', presetId: APPEARANCE_STUDIO_PRESET_ID};
    } else if (bg.type === 'solid') {
      const preset = bg.solidId && appearanceSolid(bg.solidId);
      const hex = appearanceNormalizeHex(bg.solidColor);
      if (preset) {
        base.background = {type: 'solid', solidId: preset.id};
      } else if (hex) {
        const snap = appearanceSolidPresetForHex(hex);
        base.background = snap ? {type: 'solid', solidId: snap.id} : {type: 'solid', solidColor: hex};
      }
    }
  }
  if (raw.lastPresetId && appearancePreset(raw.lastPresetId)) base.lastPresetId = raw.lastPresetId;
  if (raw.lastSolidId && appearanceSolid(raw.lastSolidId)) base.lastSolidId = raw.lastSolidId;
  appearanceUpdateBackgroundMemory(base, base.background);
  return appearanceApplyAutoFrameTone(base);
}

function teamAppearance() {
  return normalizeAppearance(typeof teamSettings === 'function' ? teamSettings().appearance : null);
}

/** Kinmetrix logo mark for QR center overlay — follows main screen content theme. */
function appearanceKinmetrixMarkAsset() {
  const file =
    teamAppearance().contentTheme === 'dark'
      ? 'assets/kinmetrix-mark-white.svg'
      : 'assets/kinmetrix-mark-black.svg';
  return typeof assetUrl === 'function' ? assetUrl(file) : file;
}

function setTeamAppearance(patch) {
  const current = teamAppearance();
  let frameToneAuto = patch.frameToneAuto ?? current.frameToneAuto;
  if (patch.frameTone !== undefined && patch.frameToneAuto === undefined) frameToneAuto = false;
  const merged = {
    frameTone: patch.frameTone ?? current.frameTone,
    frameBlurTone: patch.frameBlurTone ?? current.frameBlurTone,
    frameLegibility: patch.frameLegibility ?? current.frameLegibility,
    contentTheme: patch.contentTheme ?? current.contentTheme,
    background: patch.background ? structuredClone(patch.background) : current.background,
    frameToneAuto,
    lastPresetId: current.lastPresetId ?? APPEARANCE_DEFAULTS.lastPresetId,
    lastSolidId: current.lastSolidId ?? APPEARANCE_DEFAULTS.lastSolidId
  };
  if (merged.frameToneAuto !== false) appearanceApplyAutoFrameTone(merged);
  appearanceUpdateBackgroundMemory(merged, merged.background);
  teamSettings().appearance = normalizeAppearance(merged);
  persistTeamSettings();
  applyAppearanceFromTeam();
  applyAppearanceFrameToShell();
}

function applyTeamFrameColorFromInput(el) {
  if (!el || el.id !== 'appearance-frame-color-input') return;
  const hex = appearanceNormalizeHex(el.value);
  if (!hex) return;
  const snap = appearanceSolidPresetForHex(hex);
  setTeamAppearance({
    background: snap ? {type: 'solid', solidId: snap.id} : {type: 'solid', solidColor: hex}
  });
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
  if (background.type === 'solid') {
    return appearanceSolid(background.solidId)?.label || 'Custom color';
  }
  return appearancePreset(APPEARANCE_STUDIO_PRESET_ID)?.label || 'Kinmetrix';
}

function appearanceSettingsSummary() {
  const app = teamAppearance();
  const workspace = app.contentTheme === 'dark' ? 'Dark workspace' : 'Light workspace';
  const chrome = frameToneTextLabel(app.frameTone);
  const parts = [workspace, `${frameBackgroundLabel()} frame`, chrome];
  if (app.background.type === 'preset') {
    const legibility = FRAME_LEGIBILITY_LABELS[app.frameLegibility] || FRAME_LEGIBILITY_LABELS.strong;
    parts.push(legibility);
  }
  return parts.join(' · ');
}

function appearanceSummaryLine() {
  const team = teamSettings();
  const unit = exportForceUnits[team.forceUnit]?.short || 'kg';
  return `${unit} · ${appearanceSettingsSummary()}`;
}

function appearanceBgOptionMarkup(bg, type, id, inner) {
  const active = type === 'preset'
    ? appearanceBgOptionActive(bg, 'preset', id)
    : appearanceBgOptionActive(bg, 'solid', id);
  const attrs = `data-action="settings-frame-bg" data-bg-type="${type}" data-bg-id="${id}"`;
  return `<button type="button" class="appearance-swatch${active ? ' active' : ''}" ${attrs} aria-pressed="${active}">${inner}</button>`;
}

function appearanceBgOptionActive(bg, type, id) {
  if (type === 'preset') return bg.type === 'preset' && bg.presetId === id;
  const selection = appearanceSolidSelection(bg);
  return type === 'solid' && selection.kind === 'preset' && selection.id === id;
}

function appearanceShellFrameState() {
  const bg = teamAppearance().background;
  if (bg.type === 'preset') return {frameBg: `preset-${bg.presetId}`, shellBg: null};
  if (bg.type === 'solid') {
    const preset = bg.solidId && appearanceSolid(bg.solidId);
    if (preset) return {frameBg: `solid-${preset.id}`, shellBg: null};
    const color = appearanceResolvedSolidColor(bg);
    if (color) return {frameBg: 'solid-custom', shellBg: color};
  }
  return {frameBg: `preset-${APPEARANCE_STUDIO_PRESET_ID}`, shellBg: null};
}

function appearanceShellExtraAttrs() {
  const {frameBg, shellBg} = appearanceShellFrameState();
  if (shellBg) {
    const safe = shellBg.replace(/"/g, '');
    return `data-frame-bg="${frameBg}" style="--templates-shell-bg: ${safe}"`;
  }
  return `data-frame-bg="${frameBg}"`;
}

function applyAppearanceFrameToShell() {
  const {frameBg, shellBg} = appearanceShellFrameState();
  const surfaces = document.querySelectorAll('.templates-layered-shell, main.welcome.welcome-landing');
  if (!surfaces.length) return;
  surfaces.forEach(surface => {
    surface.dataset.frameBg = frameBg;
    if (shellBg) surface.style.setProperty('--templates-shell-bg', shellBg);
    else surface.style.removeProperty('--templates-shell-bg');
  });
}

function appearanceFrameSolidControlsMarkup(bg) {
  const selection = appearanceSolidSelection(bg);
  const pickerHex = appearanceSolidColorForPicker(bg);
  const presetButtons = APPEARANCE_SOLIDS.map(solid =>
    appearanceBgOptionMarkup(
      bg,
      'solid',
      solid.id,
      `<span class="appearance-swatch-media appearance-swatch-media--solid" style="background:${solid.color}"></span><span class="appearance-swatch-caption">${solid.label}</span>`
    )
  ).join('');
  const customActive = selection.kind === 'custom';
  return `<div class="appearance-frame-color">
    <div class="appearance-swatch-row appearance-swatch-row--frame-colors" role="group" aria-label="Frame color presets">${presetButtons}</div>
    <label class="appearance-color-picker${customActive ? ' is-active' : ''}">
      <input id="appearance-frame-color-input" type="color" class="appearance-color-picker-input" value="${pickerHex}" aria-label="Custom frame color">
      <span class="appearance-color-picker-label">Custom</span>
    </label>
  </div>`;
}

function appearanceFrameBackdropSpec(background = teamAppearance().background) {
  if (background.type === 'preset') {
    const preset = appearancePreset(background.presetId);
    if (!preset) return null;
    return {
      image: preset.image,
      image2x: preset.image2x,
      objectPosition: preset.objectPosition || 'center'
    };
  }
  return null;
}

function appearanceFrameUsesWelcomeChamberFx() {
  const bg = teamAppearance().background;
  return bg.type === 'preset' && bg.presetId === APPEARANCE_STUDIO_PRESET_ID;
}

function appearanceFrameBackdropImgMarkup(spec, options = {}) {
  const welcome = Boolean(options.welcome);
  const one = assetUrl(spec.image).replace(/"/g, '&quot;');
  const two = (spec.image2x ? assetUrl(spec.image2x) : assetUrl(spec.image)).replace(/"/g, '&quot;');
  const srcset = spec.image2x ? ` srcset="${one} 1x, ${two} 2x"` : '';
  const position = spec.objectPosition || 'center';
  const welcomeAttrs = welcome ? ' width="1180" height="820" fetchpriority="low"' : '';
  return `<img src="${one}"${srcset} alt="" decoding="async"${welcomeAttrs} style="object-position:${position}">`;
}

function appearanceWelcomeFramePhotoMarkup() {
  if (typeof assetUrl !== 'function') return '';
  const spec = appearanceFrameBackdropSpec();
  if (!spec) return '';
  return `<div class="landing-chamber-photo" aria-hidden="true">${appearanceFrameBackdropImgMarkup(spec, {welcome: true})}</div>`;
}

function appearanceShellBackdropMarkup() {
  if (typeof assetUrl !== 'function') return '';
  const spec = appearanceFrameBackdropSpec();
  if (!spec) return '';
  return `<div class="shell-frame-backdrop" aria-hidden="true">${appearanceFrameBackdropImgMarkup(spec)}</div>`;
}

function applyAppearanceFromTeam() {
  const app = teamAppearance();
  const root = document.documentElement;
  root.dataset.frameTheme = app.frameTone;
  root.dataset.frameBlurTone = app.frameBlurTone;
  root.dataset.frameLegibility = app.frameLegibility;
  root.dataset.contentTheme = app.contentTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = app.contentTheme === 'dark' ? '#151515' : '#f6f6f6';
}
