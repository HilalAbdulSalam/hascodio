const time = document.querySelector('#time');
const start = document.querySelector('#start');
const options = document.querySelectorAll('[data-seconds]');
const statusText = document.querySelector('#status');
const bar = document.querySelector('#progress');
let lengthMs = 180000, remaining = lengthMs, end, interval;
function draw() {
  const s = Math.ceil(remaining / 1000);
  time.textContent = [Math.floor(s / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
  bar.style.transform = 'scaleX(' + remaining / lengthMs + ')';
}
function stop(label, message) {
  clearInterval(interval);
  interval = null;
  start.textContent = label;
  statusText.textContent = message;
  options.forEach(b => b.disabled = false);
}
function tick() {
  remaining = Math.max(0, end - Date.now());
  draw();
  if (!remaining) stop('Again', 'Round complete');
}
function reset() {
  stop('Start', 'Ready');
  remaining = lengthMs;
  draw();
}
options.forEach(b => b.onclick = () => {
  lengthMs = Number(b.dataset.seconds) * 1000;
  options.forEach(other => other.setAttribute('aria-pressed', String(other === b)));
  reset();
});
document.querySelector('#reset').onclick = reset;
start.onclick = () => {
  if (interval) {
    tick();
    if (remaining) stop('Resume', 'Round paused');
    return;
  }
  if (!remaining) reset();
  end = Date.now() + remaining;
  options.forEach(b => b.disabled = true);
  start.textContent = 'Pause';
  statusText.textContent = 'Round started';
  interval = setInterval(tick, 100);
};
