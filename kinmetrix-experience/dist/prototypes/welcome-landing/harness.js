const variants = [variantQuiet, variantEditorial, variantTwin, variantScanFirst, variantFoyer, variantRail, variantCompanion, variantCard, variantBrief, variantRange, variantHour, variantHost, variantLedger, variantStage, variantLane, variantMark, variantDesk, variantTicket, variantChamber, variantBeacon, variantBoard, variantWall, variantBanner, variantPlinth, variantLoop, variantTiles, variantBegin];
const stage = document.getElementById('stage');
const picker = document.querySelector('.proto-picker');
const highlight = picker.querySelector('.proto-picker-highlight');
const items = [...picker.querySelectorAll('.proto-picker-item:not(.proto-picker-replay)')];
const replay = picker.querySelector('.proto-picker-replay');
let current = 0;
let protoScreen = 'gate';
let protoClinicianWho = '';
let protoPinBuffer = '';
let pollTimer = 0;
let successTimer = 0;

function syncProtoPinPad() {
  protoSyncPinPad(stage, protoPinBuffer.length);
}

function resetProtoPinPad() {
  protoPinBuffer = '';
  const err = stage.querySelector('#pin-error');
  if (err) {
    err.hidden = true;
    err.textContent = '';
  }
  syncProtoPinPad();
}

function clearFlowTimers() {
  clearTimeout(pollTimer);
  clearTimeout(successTimer);
  pollTimer = 0;
  successTimer = 0;
}

function scaleStage() {
  const w = window.innerWidth - 48;
  const h = window.innerHeight - 104;
  const s = Math.min(1, w / 1180, h / 820);
  stage.style.transform = `scale(${s})`;
}

function moveHighlight() {
  const el = items[current];
  highlight.style.width = el.offsetWidth + 'px';
  highlight.style.transform = `translateX(${el.offsetLeft}px)`;
}

function setScreen(next) {
  protoScreen = next;
  if (next === 'waiting') {
    clearFlowTimers();
    pollTimer = setTimeout(() => setScreen('success'), 1600);
  } else if (next === 'success') {
    clearFlowTimers();
    successTimer = setTimeout(() => {
      protoScreen = 'gate';
      mount(current);
    }, 1100);
  } else {
    clearFlowTimers();
  }
  stage.innerHTML = variants[current]();
  if (next === 'identity') {
    stage.querySelector('#member-last')?.focus();
    wireProtoDobInputs(stage);
  }
  if (next === 'clinician') {
    protoClinicianWho = '';
    resetProtoPinPad();
    stage.querySelector('#clinician-select')?.focus();
  } else if (next === 'clinician-pin') {
    resetProtoPinPad();
  }
}

function mount(i) {
  clearFlowTimers();
  protoScreen = 'gate';
  stage.innerHTML = '';
  requestAnimationFrame(() => {
    stage.innerHTML = variants[i]();
  });
}

function setActive(i) {
  if (i < 0 || i >= variants.length) return;
  current = i;
  items.forEach((el, j) => {
    el.toggleAttribute('data-active', j === i);
    if (j === i) el.setAttribute('aria-current', 'true');
    else el.removeAttribute('aria-current');
  });
  moveHighlight();
  const url = new URL(location);
  url.searchParams.set('v', i + 1);
  history.replaceState(null, '', url);
  mount(i);
}

items.forEach((el, i) => el.addEventListener('click', () => setActive(i)));
replay?.addEventListener('click', () => mount(current));
window.addEventListener('resize', () => { scaleStage(); moveHighlight(); });

stage.addEventListener('click', (event) => {
  const el = event.target.closest('[data-proto]');
  if (!el) return;
  const action = el.dataset.proto;
  if (action === 'member' || action === 'gate') setScreen(action === 'member' ? 'member' : 'gate');
  else if (action === 'clinician') setScreen('clinician');
  else if (action === 'staff-pin-step') {
    const sel = stage.querySelector('#clinician-select');
    const err = stage.querySelector('#staff-pick-error');
    if (!sel?.value) {
      if (err) {
        err.hidden = false;
        err.textContent = 'Choose who is signing in.';
      }
      return;
    }
    if (err) {
      err.hidden = true;
      err.textContent = '';
    }
    protoClinicianWho = sel.options[sel.selectedIndex].text;
    setScreen('clinician-pin');
  }
  else if (action === 'phone-ready') setScreen('waiting');
  else if (action === 'identity') setScreen('identity');
  else if (action === 'confirm-identity') {
    const err = stage.querySelector('#auth-error');
    const last = stage.querySelector('#member-last')?.value;
    const month = stage.querySelector('#dob-month')?.value;
    const day = stage.querySelector('#dob-day')?.value;
    const year = stage.querySelector('#dob-year')?.value;
    if (!protoResolveMemberByDob(last, month, day, year)) {
      if (err) {
        err.hidden = false;
        err.textContent = 'No matching member. Check the name and date.';
      }
      return;
    }
    if (err) {
      err.hidden = true;
      err.textContent = '';
    }
    setScreen('success');
  } else if (action === 'confirm-pin') {
    if (protoPinBuffer.length < 4) {
      const err = stage.querySelector('#pin-error');
      if (err) {
        err.hidden = false;
        err.textContent = 'Enter your four-digit PIN.';
      }
      return;
    }
    setScreen('success');
  }
});
stage.addEventListener('click', (event) => {
  if (event.target.classList.contains('sheet-scrim')) setScreen('gate');
});
stage.addEventListener('click', (event) => {
  if (protoScreen !== 'clinician-pin') return;
  const digit = event.target.closest('[data-pin-digit]');
  const pinAction = event.target.closest('[data-pin-action]');
  if (digit) {
    if (protoPinBuffer.length >= 4) return;
    protoPinBuffer += digit.dataset.pinDigit;
    syncProtoPinPad();
    if (protoPinBuffer.length === 4) setScreen('success');
  } else if (pinAction) {
    if (pinAction.dataset.pinAction === 'clear') protoPinBuffer = '';
    else if (pinAction.dataset.pinAction === 'delete') protoPinBuffer = protoPinBuffer.slice(0, -1);
    syncProtoPinPad();
  }
});

document.addEventListener('keydown', (e) => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= variants.length) setActive(num - 1);
  else if (e.key === 'ArrowRight') setActive((current + 1) % variants.length);
  else if (e.key === 'ArrowLeft') setActive((current - 1 + variants.length) % variants.length);
  else if (e.key === 'r' || e.key === 'R') mount(current);
});

const requested = parseInt(new URLSearchParams(location.search).get('v'), 10);
setActive(requested >= 1 && requested <= variants.length ? requested - 1 : 0);
scaleStage();
requestAnimationFrame(() => requestAnimationFrame(() => picker.setAttribute('data-ready', '')));