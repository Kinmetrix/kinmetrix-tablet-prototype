const variants = [variantReady, variantNextup, variantPlate];
const stage = document.getElementById('stage');
const picker = document.querySelector('.proto-picker');
const highlight = picker.querySelector('.proto-picker-highlight');
const items = [...picker.querySelectorAll('.proto-picker-item:not(.proto-picker-replay)')];
const replay = picker.querySelector('.proto-picker-replay');
let current = 0;

function scaleStage() {
  const w = window.innerWidth - 48;
  const h = window.innerHeight - 104;
  const s = Math.min(1, w / 1180, h / 820);
  stage.style.transform = `scale(${s})`;
}

function moveHighlight() {
  const el = items[current];
  highlight.style.width = `${el.offsetWidth}px`;
  highlight.style.transform = `translateX(${el.offsetLeft}px)`;
}

function remount() {
  stage.innerHTML = variants[current]();
}

function mount(i) {
  stage.innerHTML = '';
  requestAnimationFrame(() => {
    stage.innerHTML = variants[i]();
  });
}

function showToast(text) {
  const toast = document.getElementById('proto-toast');
  if (!toast) return;
  toast.hidden = false;
  toast.textContent = text;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toast.hidden = true; }, 1800);
}

function setActive(i) {
  if (i < 0 || i >= variants.length) return;
  current = i;
  resetProtoState();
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
replay?.addEventListener('click', () => {
  resetProtoState();
  mount(current);
});
window.addEventListener('resize', () => {
  scaleStage();
  moveHighlight();
});

stage.addEventListener('click', (event) => {
  const view = event.target.closest('[data-proto-view]');
  if (view) {
    protoView = view.dataset.protoView;
    remount();
    return;
  }
  if (event.target.closest('[data-proto-signout]')) {
    resetProtoState();
    remount();
    showToast('Finished — returns to welcome.');
  }
});

document.addEventListener('keydown', (e) => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const num = parseInt(e.key, 10);
  if (num >= 1 && num <= variants.length) setActive(num - 1);
  else if (e.key === 'ArrowRight') setActive((current + 1) % variants.length);
  else if (e.key === 'ArrowLeft') setActive((current - 1 + variants.length) % variants.length);
  else if (e.key === 'r' || e.key === 'R') {
    resetProtoState();
    mount(current);
  }
});

const requested = parseInt(new URLSearchParams(location.search).get('v'), 10);
setActive(requested >= 1 && requested <= variants.length ? requested - 1 : 0);
scaleStage();
requestAnimationFrame(() => requestAnimationFrame(() => picker.setAttribute('data-ready', '')));