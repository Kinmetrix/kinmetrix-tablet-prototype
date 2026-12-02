function readyHome() {
  return `<div class="ready-stage v-enter">
    <div class="ready-copy">
      <p style="font-size:13px;color:var(--muted);font-weight:500">At this station</p>
      <h1>Ready for session 3</h1>
      <p class="lede">Return-to-play · isometric · 4 directions. About 12 minutes with ${MEMBER.clinician}.</p>
      <div class="ready-actions">
        <button type="button" class="btn btn-primary" data-proto-view="session">Continue program</button>
        <button type="button" class="btn btn-outline" data-proto-view="session">New session</button>
      </div>
    </div>
    <div class="ready-art">
      ${radialMock()}
      <small>Last session · 34.2 kg · today</small>
    </div>
  </div>
  <div class="ready-foot">${secondaryRows()}</div>`;
}

function variantReady() {
  const drilling = protoView !== 'home';
  return `<div class="member-canvas variant-ready" data-variant="ready">
    <div class="pane">
      <header class="pane-head">
        ${drilling ? backButton(drillHeadLabel()) : `<div class="pane-head-who">${avatarHtml()}<div><strong>${MEMBER.name}</strong><small>${MEMBER.detail}</small></div></div>`}
        ${finishButton()}
      </header>
      <div class="pane-body" style="${drilling ? '' : 'padding:16px 16px 12px;gap:12px'}">${drilling ? drillBody() : readyHome()}</div>
    </div>
  </div>`;
}