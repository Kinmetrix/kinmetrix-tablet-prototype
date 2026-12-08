/* Team session templates — list, create/edit dialog, steps workspace */

const SESSION_TEMPLATE_PRESETS = [
  { id: 'light', name: 'Light', proportion: 0.5, reps: 10 },
  { id: 'strength', name: 'Strength', proportion: 0.65, reps: 8 },
  { id: 'performance', name: 'Performance', proportion: 0.75, reps: 4 },
  { id: 'return-to-play', name: 'Return to Play', proportion: 0.4, reps: 12 },
  { id: 'in-season', name: 'In-Season Maintenance', proportion: 0.55, reps: 10 },
  { id: 'off-season', name: 'Off-Season Build', proportion: 0.7, reps: 6 },
  { id: 'deload', name: 'Deload', proportion: 0.45, reps: 10 }
];

const SESSION_STEP_MODES = ['strength', 'isokinetic'];

function sessionTemplateStepId() {
  return 'step-' + (crypto.randomUUID?.() || String(Date.now() + Math.random()));
}

function makeSessionTemplateStep({ type = 'isokinetic', proportion = 0.5, reps = 10, start = 1, end = 35, duration = null, rotator = 0 } = {}) {
  const isometric = type === 'strength';
  return {
    id: sessionTemplateStepId(),
    type,
    target_weight_proportion: proportion,
    start_arc_angle: start,
    final_arc_angle: isometric ? start : end,
    repetitions: isometric ? null : reps,
    duration: isometric ? (duration ?? 6) : null,
    ordinal: 0,
    rotator_angle: rotator
  };
}

function seedSessionTemplates() {
  return SESSION_TEMPLATE_PRESETS.map((preset, ordinal) => {
    const step = makeSessionTemplateStep({ type: 'isokinetic', proportion: preset.proportion, reps: preset.reps });
    return normalizeSessionTemplate({
      id: preset.id,
      name: preset.name,
      description: '',
      is_active: true,
      ordinal,
      steps: [step]
    });
  });
}

function normalizeSessionTemplate(raw) {
  const template = { ...raw };
  template.steps = (template.steps || []).map((step, index) => ({
    id: step.id || sessionTemplateStepId(),
    type: SESSION_STEP_MODES.includes(step.type) ? step.type : 'isokinetic',
    target_weight_proportion: Math.min(1.5, Math.max(0.1, Number(step.target_weight_proportion) || 0.5)),
    start_arc_angle: Number(step.start_arc_angle) ?? 1,
    final_arc_angle: Number(step.final_arc_angle) ?? 30,
    repetitions: step.repetitions != null ? Math.max(1, Math.min(20, Number(step.repetitions))) : null,
    duration: step.duration != null ? Math.max(2, Math.min(120, Number(step.duration))) : null,
    ordinal: Number(step.ordinal) ?? index,
    rotator_angle: Number(step.rotator_angle) ?? 0
  }));
  template.is_active = template.is_active !== false;
  template.ordinal = Number(template.ordinal) || 0;
  template.description = template.description || '';
  template.rangePercent = clampSessionRangePercent(template.rangePercent ?? 50);
  syncSessionTemplateDerived(template);
  return template;
}

function syncSessionTemplateDerived(template) {
  const summary = sessionTemplateSummary(template);
  template.detail = summary.detail;
  template.percent = summary.percent;
}

function sessionTemplateSummary(template) {
  const steps = template.steps || [];
  const proportions = steps.map(s => s.target_weight_proportion).filter(p => p != null);
  const reps = steps.map(s => s.repetitions).filter(r => r != null);
  const percent = proportions.length ? Math.round(Math.min(...proportions) * 100) : 50;
  const parts = [];
  if (proportions.length) {
    const min = Math.min(...proportions.map(p => Math.round(p * 100)));
    const max = Math.max(...proportions.map(p => Math.round(p * 100)));
    parts.push(min === max ? `${min}%` : `${min}–${max}%`);
  }
  if (reps.length) {
    const min = Math.min(...reps);
    const max = Math.max(...reps);
    parts.push(min === max ? (min === 1 ? '1 rep' : `${min} reps`) : `${min}–${max} reps`);
  }
  return { detail: parts.join(' · ') || '—', percent };
}

function clinicSessionTemplates() {
  if (!state.sessionTemplates) state.sessionTemplates = seedSessionTemplates();
  return state.sessionTemplates.map(normalizeSessionTemplate);
}

function clinicSessionTemplate(id) {
  return clinicSessionTemplates().find(item => item.id === id) || clinicSessionTemplates()[0];
}

function enabledSessionTemplateCount() {
  return clinicSessionTemplates().filter(t => t.is_active).length;
}

function defaultSessionTemplateEditorDraft() {
  return {
    name: '',
    description: '',
    is_active: true,
    step: {
      type: 'isokinetic',
      target_weight_proportion: 1,
      start_arc_angle: 1,
      final_arc_angle: 30,
      repetitions: 3,
      duration: 6
    }
  };
}

const SESSION_TEMPLATE_REP_OPTIONS = [1, 2, 3, 4, 5, 8, 10, 12];

function ensureSessionTemplateOverlayDraft(o) {
  const templates = clinicSessionTemplates();
  const existing = o.id ? templates.find(t => t.id === o.id) : null;
  if (o.editorDraft) return o.editorDraft;
  if (!existing) return defaultSessionTemplateEditorDraft();
  const step = existing.steps[0] || makeSessionTemplateStep();
  return {
    name: existing.name,
    description: existing.description || '',
    is_active: existing.is_active,
    step: {
      type: step.type,
      target_weight_proportion: step.target_weight_proportion,
      start_arc_angle: step.start_arc_angle,
      final_arc_angle: step.final_arc_angle,
      repetitions: step.repetitions,
      duration: step.duration
    }
  };
}

function sessionTemplatePickerKey() {
  return state.overlay?.type === 'session-template-editor' ? state.overlay.templatePicker ?? null : null;
}

function sessionTemplateValueFocus(key) {
  return `#stmpl-${key}-button`;
}

function syncSessionTemplateStepDom(draft) {
  const step = draft.step || {};
  const map = {
    'tilt-start': step.start_arc_angle,
    'tilt-end': step.final_arc_angle,
    reps: step.repetitions ?? 3,
    duration: step.duration ?? 6,
    weight: Math.round((step.target_weight_proportion ?? 1) * 100)
  };
  for (const [key, value] of Object.entries(map)) {
    const el = $(`#stmpl-${key}`);
    if (el && value != null) el.value = value;
  }
  const mode = $('#stmpl-mode');
  if (mode) mode.value = step.type || 'isokinetic';
}

function applySessionTemplateKeyValue(key, raw) {
  const o = state.overlay;
  if (o?.type !== 'session-template-editor') return false;
  const draft = o.editorDraft || defaultSessionTemplateEditorDraft();
  const step = draft.step || (draft.step = {});
  const n = Number(raw);
  if (!Number.isFinite(n)) return false;
  if (key === 'tilt-start') step.start_arc_angle = Math.max(0, Math.min(120, Math.round(n)));
  else if (key === 'tilt-end') step.final_arc_angle = Math.max(1, Math.min(120, Math.round(n)));
  else if (key === 'reps') step.repetitions = Math.max(1, Math.round(n));
  else if (key === 'duration') step.duration = Math.max(2, Math.min(120, Math.round(n)));
  else if (key === 'weight') step.target_weight_proportion = Math.max(0.1, Math.min(1.5, n / 100));
  else return false;
  o.editorDraft = draft;
  syncSessionTemplateStepDom(draft);
  return true;
}

function sessionTemplateNumericControl({id, key, label, current, unit = '', min, max, step = 1, values}) {
  const open = sessionTemplatePickerKey() === key;
  if (values) {
    return protocolValueListPickerMarkup({
      id, key, label, values, current, unit, isOpen: open,
      toggleAction: 'session-template-value-toggle',
      pickAction: 'session-template-value-pick'
    });
  }
  const steps = setupValueSteps(min, max, step);
  if (steps.length <= SETUP_VALUE_LIST_LIMIT) {
    return protocolValueListPickerMarkup({
      id, key, label, values: steps, current, unit, isOpen: open,
      toggleAction: 'session-template-value-toggle',
      pickAction: 'session-template-value-pick'
    });
  }
  return protocolValueNumberSheetMarkup({
    id, key, label, current, unit, min, max, step, isOpen: open,
    toggleAction: 'session-template-value-toggle',
    inputKeyAttr: 'data-session-template-value-key'
  });
}

function sessionTemplateValueRow(label, extraClass, rowId, pickerHtml, hiddenId, hiddenValue) {
  const cls = extraClass ? ` ${extraClass}` : '';
  const idAttr = rowId ? ` id="${rowId}"` : '';
  return `<div class="row${cls}"${idAttr}><span class="row-label">${escapeHTML(label)}</span>${pickerHtml}<input type="hidden" id="${hiddenId}" value="${hiddenValue}"></div>`;
}

function sessionTemplateDetailsMarkup(draft) {
  const nameRow = `<div class="row session-template-name-row"><label class="row-label" for="stmpl-name">Name</label><input class="session-template-field-input" id="stmpl-name" type="text" required maxlength="80" autocomplete="off" placeholder="e.g. Game day primer" value="${escapeHTML(draft.name)}"></div>`;
  const description = `<div class="protocol-template-description"><label class="row-label" for="stmpl-description">Description</label><textarea class="session-template-field-textarea" id="stmpl-description" rows="2" maxlength="240" placeholder="Optional">${escapeHTML(draft.description)}</textarea></div>`;
  const enabled = `<div class="row"><label class="check-label session-template-enabled-row"><input id="stmpl-active" type="checkbox" ${draft.is_active ? 'checked' : ''}><span>Enabled</span></label></div>`;
  return protocolGroupCard('Details', `${nameRow}${description}${enabled}`);
}

function sessionTemplateDefaultStepMarkup(draft, prefix = 'stmpl') {
  const step = draft.step || {};
  const type = SESSION_STEP_MODES.includes(step.type) ? step.type : 'isokinetic';
  const isometric = type === 'strength';
  const weightPct = Math.round((step.target_weight_proportion ?? 1) * 100);
  const modeRow = `<div class="row"><span class="row-label" id="${prefix}-mode-label">Mode</span><input type="hidden" id="${prefix}-mode" value="${type}"><div class="seg seg-row seg-2 segmented protocol-template-mode-seg" role="group" aria-labelledby="${prefix}-mode-label">${protocolSegThumb()}${SESSION_STEP_MODES.map(key => `<button type="button" class="${type === key ? 'active' : ''}" data-action="session-template-mode" data-value="${key}" aria-pressed="${type === key}">${escapeHTML(sessionModes[key].name)}</button>`).join('')}</div></div>`;
  const startPicker = sessionTemplateNumericControl({
    id: `${prefix}-tilt-start`, key: 'tilt-start', label: 'start angle in degrees',
    current: step.start_arc_angle ?? 1, unit: '°', min: 0, max: 120, step: 1
  });
  const endPicker = sessionTemplateNumericControl({
    id: `${prefix}-tilt-end`, key: 'tilt-end', label: 'end angle in degrees',
    current: step.final_arc_angle ?? 30, unit: '°', min: 1, max: 120, step: 1
  });
  const repsPicker = sessionTemplateNumericControl({
    id: `${prefix}-reps`, key: 'reps', label: 'reps per direction',
    current: step.repetitions ?? 3, values: SESSION_TEMPLATE_REP_OPTIONS
  });
  const durationPicker = sessionTemplateNumericControl({
    id: `${prefix}-duration`, key: 'duration', label: 'hold length in seconds',
    current: step.duration ?? 6, unit: 's', min: 2, max: 120, step: 1
  });
  const weightPicker = sessionTemplateNumericControl({
    id: `${prefix}-weight`, key: 'weight', label: 'target load percent of assessment',
    current: weightPct, unit: '%', min: 10, max: 150, step: 5
  });
  const body = [
    modeRow,
    sessionTemplateValueRow('Start angle', '', '', startPicker, `${prefix}-tilt-start`, step.start_arc_angle ?? 1),
    sessionTemplateValueRow('End angle', isometric ? 'hidden' : '', 'stmpl-tilt-end-wrap', endPicker, `${prefix}-tilt-end`, step.final_arc_angle ?? 30),
    sessionTemplateValueRow('Reps per direction', isometric ? 'hidden' : '', 'stmpl-reps-wrap', repsPicker, `${prefix}-reps`, step.repetitions ?? 3),
    sessionTemplateValueRow('Hold length', isometric ? '' : 'hidden', 'stmpl-duration-wrap', durationPicker, `${prefix}-duration`, step.duration ?? 6),
    sessionTemplateValueRow('Target load', '', '', weightPicker, `${prefix}-weight`, weightPct)
  ].join('');
  return protocolGroupCard('Default step', body, {note: 'First step for new templates. Add more steps from the list after saving.'});
}

function sessionTemplatePropertyFields(draft) {
  return sessionTemplateDefaultStepMarkup(draft);
}

function captureSessionTemplateEditorDraft(prefix = 'stmpl', draft = {}) {
  const base = draft.step ? draft : {...draft, step: {...defaultSessionTemplateEditorDraft().step, ...draft?.step}};
  const type = $('#' + prefix + '-mode')?.value || base.step?.type;
  const isometric = type === 'strength';
  return {
    ...base,
    name: $('#' + prefix + '-name')?.value ?? base.name ?? '',
    description: $('#' + prefix + '-description')?.value ?? base.description ?? '',
    is_active: $('#' + prefix + '-active')?.checked ?? base.is_active !== false,
    step: {
      type: SESSION_STEP_MODES.includes(type) ? type : 'isokinetic',
      target_weight_proportion: Number($('#' + prefix + '-weight')?.value ?? Math.round((base.step?.target_weight_proportion ?? 1) * 100)) / 100,
      start_arc_angle: Number($('#' + prefix + '-tilt-start')?.value ?? base.step?.start_arc_angle ?? 1),
      final_arc_angle: Number($('#' + prefix + '-tilt-end')?.value ?? base.step?.final_arc_angle ?? 30),
      repetitions: isometric ? null : Number($('#' + prefix + '-reps')?.value ?? base.step?.repetitions ?? 3),
      duration: isometric ? Number($('#' + prefix + '-duration')?.value ?? base.step?.duration ?? 6) : null
    }
  };
}

function mergeSessionTemplateOverlayDraftFromDom() {
  const o = state.overlay;
  if (o?.type !== 'session-template-editor') return;
  o.editorDraft = captureSessionTemplateEditorDraft('stmpl', o.editorDraft || defaultSessionTemplateEditorDraft());
}

function sessionTemplateEditorDialog(o) {
  const templates = clinicSessionTemplates();
  const existing = o.id ? templates.find(t => t.id === o.id) : null;
  const metaOnly = o.metaOnly === true;
  const draft = {
    ...defaultSessionTemplateEditorDraft(),
    ...ensureSessionTemplateOverlayDraft(o),
    step: {...defaultSessionTemplateEditorDraft().step, ...ensureSessionTemplateOverlayDraft(o).step}
  };
  if (state.overlay?.type === 'session-template-editor') state.overlay.editorDraft = draft;
  const title = existing ? 'Edit session template' : 'New session template';
  const intro = `<p class="directory-dialog-intro">${existing ? 'Changes apply to future session plans and protocol intensity pickers.' : 'Name the template and set the default step. Add more steps from the list after saving.'}</p>`;
  const stack = `<div class="protocol-session-stack protocol-editor-stack">${sessionTemplateDetailsMarkup(draft)}${metaOnly ? '' : sessionTemplatePropertyFields(draft)}</div>`;
  const footer = `<footer class="directory-dialog-footer session-template-editor-footer">${button('Cancel', 'close-modal')}${button(existing ? 'Save changes' : 'Create template', 'save-session-template', 'primary', 'type="submit" form="session-template-form"')}</footer>`;
  const form = `<form id="session-template-form" class="session-template-form">${stack}</form>`;
  return `<div class="modal-backdrop"><section class="dialog directory-dialog session-template-editor-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><header class="dialog-header"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></header>${intro}${form}${footer}</section></div>`;
}

function placeSessionTemplateValuePopover() {
  placeProtocolValuePopover(sessionTemplatePickerKey, sessionTemplateValueFocus);
}

function sessionTemplateEditorRender(focusSelector) {
  mergeSessionTemplateOverlayDraftFromDom();
  renderOverlay();
  syncSessionTemplateModeFields();
  placeSessionTemplateValuePopover();
  if (focusSelector) $(focusSelector)?.focus({preventScroll: true});
}

function syncSessionTemplateModeFields() {
  const type = $('#stmpl-mode')?.value;
  const isometric = type === 'strength';
  $('#stmpl-tilt-end-wrap')?.classList.toggle('hidden', isometric);
  $('#stmpl-reps-wrap')?.classList.toggle('hidden', isometric);
  $('#stmpl-duration-wrap')?.classList.toggle('hidden', !isometric);
}

function saveSessionTemplateFromEditor() {
  if (state.actor !== 'coach' || state.overlay?.type !== 'session-template-editor') return;
  mergeSessionTemplateOverlayDraftFromDom();
  const form = $('#session-template-form');
  const nameEl = $('#stmpl-name');
  nameEl?.setCustomValidity(nameEl.value.trim() ? '' : 'Enter a template name.');
  if (!form?.reportValidity()) return;
  const draft = captureSessionTemplateEditorDraft('stmpl', state.overlay.editorDraft);
  const templates = state.sessionTemplates || (state.sessionTemplates = seedSessionTemplates());
  const existing = state.overlay.id ? templates.find(t => t.id === state.overlay.id) : null;
  const nextActive = draft.is_active;
  if (existing && existing.is_active && !nextActive && enabledSessionTemplateCount() <= 1) {
    toast('Keep at least one enabled template.');
    return;
  }
  if (!existing && !nextActive && !templates.some(t => t.is_active)) {
    toast('The first template must stay enabled.');
    draft.is_active = true;
  }
  const stepPayload = draft.step;
  const step = makeSessionTemplateStep({
    type: stepPayload.type,
    proportion: stepPayload.target_weight_proportion,
    reps: stepPayload.repetitions ?? 3,
    start: stepPayload.start_arc_angle,
    end: stepPayload.final_arc_angle,
    duration: stepPayload.duration,
    rotator: 0
  });
  if (existing) {
    Object.assign(existing, {
      name: draft.name.trim(),
      description: draft.description.trim(),
      is_active: draft.is_active
    });
    if (!state.overlay.metaOnly) {
      if (existing.steps?.length) Object.assign(existing.steps[0], step, { id: existing.steps[0].id, ordinal: 0 });
      else existing.steps = [step];
    }
    normalizeSessionTemplate(existing);
  } else {
    const created = normalizeSessionTemplate({
      id: 'stmpl-' + Date.now(),
      name: draft.name.trim(),
      description: draft.description.trim(),
      is_active: draft.is_active,
      ordinal: 0,
      steps: [step]
    });
    templates.unshift(created);
  }
  clinicSessionTemplates();
  state.overlay = null;
  Object.assign(directoryUI().programs, { library: 'sessions', sessionTab: 'templates' });
  visitTeamHub('sessions');
  render();
  $('[data-action="new-session-template"]')?.focus();
  toast(existing ? 'Session template saved.' : 'Session template created.');
}

function sessionTemplatesTableMarkup() {
  const rows = clinicSessionTemplates();
  if (!rows.length) {
    return `<div class="directory-empty"><h2>No session templates</h2><p>Create a reusable load preset for sessions and follow-up plans.</p>${button('New template', 'new-session-template', 'primary', 'aria-label="New session template"')}</div>`;
  }
  return `<div class="directory-table-scroll" tabindex="0" role="region" aria-label="Session templates">
   <table class="data-table directory-table session-template-grid"><caption class="sr-only">Session templates</caption>
    <thead><tr><th scope="col">Template</th><th scope="col">Load</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
    <tbody>${rows.map(row => `<tr>
      <th scope="row"><button class="program-name-button" data-action="open-session-template" data-id="${row.id}">${escapeHTML(row.name)}${icon('chevron', 'icon-sm')}</button>${row.description ? `<small class="session-template-desc">${escapeHTML(row.description)}</small>` : ''}</th>
      <td>${escapeHTML(row.detail)}</td>
      <td>${row.is_active ? 'Active' : 'Inactive'}</td>
      <td class="session-template-actions">${button('Edit', 'edit-session-template', 'small-button', `data-id="${row.id}" aria-label="Edit ${escapeHTML(row.name)}"`)}${button('Duplicate', 'duplicate-session-template', 'small-button', `data-id="${row.id}"`)}${rows.length > 1 ? button('Delete', 'delete-session-template', 'small-button', `data-id="${row.id}" aria-label="Delete ${escapeHTML(row.name)}"`) : ''}</td>
    </tr>`).join('')}</tbody>
   </table>
  </div>
  <p class="directory-footnote">Load presets for sessions, protocol intensity, and follow-up plans after assessment. Row opens the step list.</p>`;
}

function formatSessionStepArc(step) {
  if (step.type === 'strength') return `${step.start_arc_angle}°`;
  const end = step.final_arc_angle ?? step.start_arc_angle;
  return `${step.start_arc_angle}° – ${end}°`;
}

function formatSessionStepDuration(step) {
  if (step.type === 'strength' && step.duration != null) return `${step.duration}s`;
  return '—';
}

function formatSessionStepReps(step) {
  if (step.type === 'strength') return '—';
  return step.repetitions ?? '—';
}

function sessionTemplateStepsMarkup(templateId) {
  const template = clinicSessionTemplate(templateId);
  const steps = [...(template.steps || [])].sort((a, b) => a.ordinal - b.ordinal);
  return `<header class="session-template-steps-head">
    ${backNavButton('Templates', 'session-template-list-back', 'aria-label="Back to session templates"')}
    <div class="settings-pane-head-row">
      <div class="settings-pane-head-text"><h2>${escapeHTML(template.name)}</h2><p class="settings-pane-desc">${escapeHTML(template.detail)} · ${steps.length} step${steps.length === 1 ? '' : 's'}</p></div>
      <div class="settings-pane-head-actions">${button('Edit details', 'edit-session-template-meta', 'pane-control', `data-id="${template.id}"`)}${button('Add step', 'add-session-template-step', 'pane-control primary', `data-id="${template.id}"`)}</div>
    </div>
  </header>
  <div class="directory-table-scroll" tabindex="0" role="region" aria-label="Session template steps">
    <table class="data-table directory-table session-template-steps-grid"><caption class="sr-only">Steps for ${escapeHTML(template.name)}</caption>
      <thead><tr><th scope="col">Step</th><th scope="col">Type</th><th scope="col">Duration</th><th scope="col">Reps</th><th scope="col">Weight</th><th scope="col">Arc</th><th scope="col">Rotator</th></tr></thead>
      <tbody>${steps.map((step, index) => `<tr>
        <th scope="row">Step ${index + 1}</th>
        <td>${sessionModes[step.type]?.name || step.type}</td>
        <td>${formatSessionStepDuration(step)}</td>
        <td>${formatSessionStepReps(step)}</td>
        <td>${Math.round((step.target_weight_proportion ?? 0) * 100)}%</td>
        <td>${formatSessionStepArc(step)}</td>
        <td>${step.rotator_angle ?? 0}°</td>
      </tr>`).join('')}</tbody>
    </table>
  </div>
  <p class="directory-footnote">Step editing uses the same fields as create.</p>`;
}

function sessionTemplatesWorkspaceBody() {
  if (state.sessionTemplateFocusId && clinicSessionTemplates().some(t => t.id === state.sessionTemplateFocusId)) {
    return sessionTemplateStepsMarkup(state.sessionTemplateFocusId);
  }
  return sessionTemplatesTableMarkup();
}

function openSessionTemplateEditor(extra = {}) {
  openModal('session-template-editor', {editorDraft: defaultSessionTemplateEditorDraft(), templatePicker: null, ...extra});
  syncSessionTemplateModeFields();
  requestAnimationFrame(() => placeSessionTemplateValuePopover());
}

const sessionTemplateActions = {
  'new-session-template': () => {
    if (state.actor !== 'coach' || !hasJob('edit-templates')) return;
    openSessionTemplateEditor();
    $('#stmpl-name')?.focus();
  },
  'edit-session-template': el => {
    if (state.actor !== 'coach' || !hasJob('edit-templates')) return;
    const template = clinicSessionTemplate(el.dataset.id);
    if (!template) return;
    openSessionTemplateEditor({ id: template.id });
  },
  'edit-session-template-meta': el => {
    if (state.actor !== 'coach') return;
    const template = clinicSessionTemplate(el.dataset.id);
    if (!template) return;
    openSessionTemplateEditor({ id: template.id, metaOnly: true });
  },
  'open-session-template': el => {
    if (state.actor !== 'coach' || !clinicSessionTemplates().some(t => t.id === el.dataset.id)) return;
    state.sessionTemplateFocusId = el.dataset.id;
    Object.assign(directoryUI().programs, { library: 'sessions', sessionTab: 'templates' });
    render();
    $('[data-action="session-template-list-back"]')?.focus();
  },
  'session-template-list-back': () => {
    state.sessionTemplateFocusId = null;
    render();
    $('[data-action="open-session-template"]')?.focus();
  },
  'duplicate-session-template': el => {
    if (state.actor !== 'coach') return;
    const source = clinicSessionTemplate(el.dataset.id);
    if (!source) return;
    const copy = normalizeSessionTemplate({
      ...(typeof structuredClone === 'function' ? structuredClone(source) : JSON.parse(JSON.stringify(source))),
      id: 'stmpl-' + Date.now(),
      name: source.name + ' copy',
      ordinal: 0,
      steps: source.steps.map(s => ({ ...s, id: sessionTemplateStepId() }))
    });
    state.sessionTemplates.unshift(copy);
    toast('Template duplicated.');
    render();
  },
  'delete-session-template': el => {
    if (state.actor !== 'coach') return;
    const templates = state.sessionTemplates;
    if (!templates || templates.length <= 1) {
      toast('Keep at least one session template.');
      return;
    }
    const target = templates.find(t => t.id === el.dataset.id);
    if (!target) return;
    if (target.is_active && enabledSessionTemplateCount() <= 1) {
      toast('Cannot delete the last enabled template.');
      return;
    }
    const plan = teamSettings().sessionPlan;
    state.sessionTemplates = templates.filter(t => t.id !== el.dataset.id);
    if (plan.templateId === target.id) plan.templateId = clinicSessionTemplates()[0].id;
    if (state.sessionTemplateFocusId === target.id) state.sessionTemplateFocusId = null;
    clinicSessionTemplates();
    toast('Template removed.');
    render();
  },
  'session-template-mode': el => {
    if (state.overlay?.type !== 'session-template-editor' || !SESSION_STEP_MODES.includes(el.dataset.value)) return;
    mergeSessionTemplateOverlayDraftFromDom();
    state.overlay.editorDraft.step.type = el.dataset.value;
    state.overlay.templatePicker = null;
    const mode = $('#stmpl-mode');
    if (mode) mode.value = el.dataset.value;
    sessionTemplateEditorRender(`#${el.id || 'stmpl-mode-label'}`);
  },
  'session-template-value-toggle': el => {
    if (state.overlay?.type !== 'session-template-editor') return;
    const key = el.dataset.key;
    if (!key) return;
    mergeSessionTemplateOverlayDraftFromDom();
    state.overlay.templatePicker = sessionTemplatePickerKey() === key ? null : key;
    sessionTemplateEditorRender(sessionTemplateValueFocus(key));
  },
  'session-template-value-pick': el => {
    if (state.overlay?.type !== 'session-template-editor') return;
    const key = el.dataset.key;
    if (!key || !applySessionTemplateKeyValue(key, el.dataset.value)) return;
    state.overlay.templatePicker = null;
    sessionTemplateEditorRender(sessionTemplateValueFocus(key));
  },
  'add-session-template-step': el => {
    if (state.actor !== 'coach') return;
    const template = clinicSessionTemplate(el.dataset.id);
    if (!template) return;
    const steps = template.steps || [];
    const last = steps[steps.length - 1];
    const step = makeSessionTemplateStep({
      type: last?.type || 'isokinetic',
      proportion: last?.target_weight_proportion ?? 0.5,
      reps: last?.repetitions ?? 8,
      start: last?.start_arc_angle ?? 1,
      end: last?.final_arc_angle ?? 30
    });
    step.ordinal = steps.length;
    steps.push(step);
    normalizeSessionTemplate(template);
    render();
    toast('Step added.');
  }
};

document.addEventListener('click', event => {
  if (!sessionTemplatePickerKey()) return;
  if (event.target.closest?.('.protocol-value-anchor,.protocol-value-popover,[data-action="session-template-value-toggle"],[data-action="session-template-value-pick"]')) return;
  state.overlay.templatePicker = null;
  sessionTemplateEditorRender();
});

document.addEventListener('input', event => {
  const el = event.target;
  const key = el.dataset?.sessionTemplateValueKey;
  if (!key || state.overlay?.type !== 'session-template-editor') return;
  if (!applySessionTemplateKeyValue(key, el.value)) return;
  state.overlay.templatePicker = null;
  sessionTemplateEditorRender(sessionTemplateValueFocus(key));
});

document.addEventListener('submit', event => {
  if (event.target.id === 'session-template-form') {
    event.preventDefault();
    saveSessionTemplateFromEditor();
  }
});