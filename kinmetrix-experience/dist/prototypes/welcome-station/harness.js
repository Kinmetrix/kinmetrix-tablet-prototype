const stage = document.getElementById('stage');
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
  const s = Math.min(1, window.innerWidth / 1180, window.innerHeight / 820);
  stage.style.transform = `scale(${s})`;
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
      mount();
    }, 1100);
  } else {
    clearFlowTimers();
  }
  stage.innerHTML = variantStation();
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

function mount() {
  clearFlowTimers();
  protoScreen = 'gate';
  stage.innerHTML = variantStation();
}

stage.addEventListener('click', (event) => {
  const el = event.target.closest('[data-proto]');
  if (!el) return;
  const action = el.dataset.proto;
  if (action === 'identity' || action === 'scan') setScreen(action);
  else if (action === 'gate') setScreen('gate');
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
  else if (action === 'confirm-identity') {
    const err = stage.querySelector('#auth-error');
    const last = stage.querySelector('#member-last')?.value;
    const month = stage.querySelector('#dob-month')?.value;
    const day = stage.querySelector('#dob-day')?.value;
    const year = stage.querySelector('#dob-year')?.value;
    const memberId = protoResolveMemberByDob(last, month, day, year);
    if (!memberId) {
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

window.addEventListener('resize', scaleStage);
mount();
scaleStage();