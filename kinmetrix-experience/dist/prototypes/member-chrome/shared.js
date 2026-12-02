const MEMBER = {
  name: 'Alex Morgan',
  photo: '../../assets/profiles/alex-v1.png',
  detail: 'Varsity midfield',
  clinician: 'Sam Rivera',
  team: 'Northside clinic',
  teamMark: '../../assets/team-northside.png',
};

let protoView = 'home';

function resetProtoState() {
  protoView = 'home';
}

function avatarHtml(size) {
  return `<span class="avatar ${size || ''}"><img src="${MEMBER.photo}" alt=""></span>`;
}

function signOutIcon() {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v16h5m4-12 4 4-4 4m-5-4h13"/></svg>`;
}

function finishButton(cls) {
  return `<button type="button" class="btn btn-ghost btn-sm ${cls || ''}" data-proto-signout>${signOutIcon()} Finish</button>`;
}

function backButton(label) {
  return `<button type="button" class="btn btn-ghost btn-sm" data-proto-view="home">‹ ${label}</button>`;
}

function radialMock() {
  return `<div class="radial-mock" aria-hidden="true">
    <svg viewBox="0 0 300 290">
      <polygon points="150,28 222,78 222,178 150,228 78,178 78,78" fill="none" stroke="var(--plot-grid)" stroke-width="1.5"/>
      <polygon points="150,48 202,88 202,168 150,208 98,168 98,88" fill="oklch(0.646 0.222 41.116 / 0.14)" stroke="var(--plot)" stroke-width="2"/>
      <circle cx="150" cy="128" r="18" fill="var(--surface)" stroke="var(--plot)" stroke-width="2"/>
      <line x1="150" y1="128" x2="150" y2="48" stroke="var(--signal)" stroke-width="2.5"/>
    </svg>
  </div>`;
}

function spark(kind) {
  const paths = {
    today: 'M4 40 L24 36 L44 28 L64 30 L84 18 L104 22 L112 14',
    program: 'M4 38 L24 34 L44 32 L64 24 L84 22 L104 16 L112 12',
    last: 'M4 28 L24 22 L44 30 L64 18 L84 26 L104 14 L112 16',
  };
  return `<svg class="spark" viewBox="0 0 116 48" aria-hidden="true"><path d="${paths[kind]}" fill="none" stroke="var(--foreground)" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function historyList() {
  const rows = [
    ['Isometric session', 'Today · 4 directions', '34.2 kg'],
    ['Isometric assessment', '9 Nov · 4 directions', '31.8 kg'],
    ['Range of motion', '28 Oct · 4 directions', 'Reviewed'],
  ];
  return `<div class="card history-list v-enter">${rows.map((r) => `<button type="button" class="history-row" data-proto-view="session"><span><strong>${r[0]}</strong><br><small>${r[1]}</small></span><span>${r[2]}</span></button>`).join('')}</div>`;
}

function profileCard() {
  return `<div class="card v-enter">
    <p style="font-size:13px;color:var(--muted);margin-bottom:8px">Member details</p>
    <p><strong>${MEMBER.name}</strong></p>
    <p style="margin-top:8px;color:var(--muted)">${MEMBER.detail} · Assigned ${MEMBER.clinician}</p>
    <p style="margin-top:8px;color:var(--muted)">Waiver on file · Last visit today</p>
  </div>`;
}

function sessionPrep() {
  return `<div class="card v-enter">
    <p style="font-size:13px;color:var(--muted);margin-bottom:8px">Ready at this station</p>
    <h2 style="font-size:22px;letter-spacing:-.02em;margin-bottom:8px">Return-to-play · session 3 of 6</h2>
    <p style="color:var(--muted);margin-bottom:16px">Isometric · 4 directions · with ${MEMBER.clinician}</p>
    <div style="display:flex;gap:8px">
      <button type="button" class="btn btn-primary">Begin session</button>
      <button type="button" class="btn btn-outline" data-proto-view="home">Not now</button>
    </div>
  </div>`;
}

function secondaryRows() {
  return `<div class="row-stack">
    <button type="button" class="value-row" data-proto-view="history"><div><strong>All sessions</strong></div><span>3 on file <span class="chev">›</span></span></button>
    <button type="button" class="value-row" data-proto-view="profile"><div><strong>Member details</strong></div><span>${MEMBER.detail} <span class="chev">›</span></span></button>
  </div>`;
}

function drillBody() {
  if (protoView === 'history') return historyList();
  if (protoView === 'profile') return profileCard();
  if (protoView === 'session') return sessionPrep();
  return '';
}

function drillHeadLabel() {
  if (protoView === 'history') return 'Sessions';
  if (protoView === 'profile') return 'Details';
  if (protoView === 'session') return 'Session';
  return 'Home';
}