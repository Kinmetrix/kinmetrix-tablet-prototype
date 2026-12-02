function plateTask() {
  return `<div class="plate-task v-enter">
    <section class="card">
      <p style="font-size:13px;color:var(--muted)">This visit</p>
      <h2>Continue program</h2>
      <p style="color:var(--muted);margin-bottom:16px">Return-to-play · session 3 of 6 · isometric</p>
      <button type="button" class="btn btn-primary" data-proto-view="session">Continue program</button>
    </section>
    <section class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center">
      ${radialMock()}
      <p style="font-size:13px;color:var(--muted);margin-top:8px">Last session · 34.2 kg</p>
    </section>
  </div>
  ${secondaryRows()}`;
}

function variantPlate() {
  const drilling = protoView !== 'home';
  return `<div class="member-canvas variant-plate" data-variant="plate">
    <aside class="plate-col">
      <div class="plate-id">
        ${avatarHtml('lg')}
        <div>
          <h1>${MEMBER.name}</h1>
          <p style="color:var(--muted);margin-top:4px">${MEMBER.detail}</p>
        </div>
      </div>
      <dl class="plate-meta">
        <div><dt>Clinician</dt><dd>${MEMBER.clinician}</dd></div>
        <div><dt>Last visit</dt><dd>Today</dd></div>
        <div><dt>Waiver</dt><dd>On file</dd></div>
      </dl>
      <div style="margin-top:auto">${finishButton()}</div>
    </aside>
    <div class="plate-main">
      <div class="pane">
        <header class="pane-head">
          ${drilling ? backButton(drillHeadLabel()) : `<p style="font-size:13px;color:var(--muted);font-weight:500">Workspace</p>`}
        </header>
        <div class="pane-body">${drilling ? drillBody() : plateTask()}</div>
      </div>
    </div>
  </div>`;
}