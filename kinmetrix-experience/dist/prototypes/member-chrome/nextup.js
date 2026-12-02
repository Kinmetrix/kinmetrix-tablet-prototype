function nextHome() {
  return `
    <section class="card hero-card v-enter">
      <div>
        <p style="font-size:13px;color:var(--muted);font-weight:500">Next at this station</p>
        <h1>Continue return-to-play</h1>
        <p class="lede">Session 3 of 6 · isometric · about 12 minutes. ${MEMBER.clinician} is assigned.</p>
      </div>
      <button type="button" class="btn btn-primary" data-proto-view="session">Continue program</button>
    </section>
    <section class="card latest-split v-enter v-enter-2">
      ${radialMock()}
      <div>
        <h2>Latest results</h2>
        <p style="color:var(--muted);font-size:13px;margin-bottom:12px">Isometric · today</p>
        <div class="latest-metrics">
          <button type="button" class="metric" data-proto-view="history"><small>Peak force</small><strong>34.2 kg</strong></button>
          <button type="button" class="metric" data-proto-view="history"><small>Stability</small><strong>81%</strong></button>
        </div>
      </div>
    </section>
    ${secondaryRows()}`;
}

function variantNextup() {
  const drilling = protoView !== 'home';
  return `<div class="member-canvas variant-nextup" data-variant="nextup">
    <div class="pane">
      <header class="pane-head">
        ${drilling ? backButton(drillHeadLabel()) : `<div class="pane-head-who"><img class="team-mark" src="${MEMBER.teamMark}" alt="" width="28" height="28" style="border-radius:7px;border:1px solid var(--border)"><div><strong>${MEMBER.team}</strong><small>${MEMBER.name}</small></div></div>`}
        ${finishButton()}
      </header>
      <div class="pane-body">${drilling ? drillBody() : nextHome()}</div>
    </div>
  </div>`;
}