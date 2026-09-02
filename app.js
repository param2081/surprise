/* ------------------------------------------------------------------
   For Diksha — behaviour
   Everything is vanilla JS. No build step, no dependencies.
   Structure:
     1. config (screens, transition images, chips lines)
     2. screen navigation + full-screen transition
     3. one-off bits: stars, hearts, "future home" reveal, chips burst
------------------------------------------------------------------ */

/* ---------------- 1. config ---------------- */

const TOTAL = 7;

// shown full-screen between screens: fades in from the left, holds, exits right
const TRANSITIONS = [
  { src: 'img/kitchen.jpeg',      line: 'midnight fridge raids… someday 🍗' },
  { src: 'img/balcony-sun.jpeg',  line: 'slow mornings, chai, no plans ☀️' },
  { src: 'img/rain.gif',          line: 'rain outside, us inside 🌧️' },
  { src: 'img/dancing.jpeg',      line: "and sometimes we'll dance 💃" }
];

// screen 7: click 1 → first line, then "bass karrr", then "chal ro mat", then it loops
const CHIP_LINES = [
  'le le, tera packet. 🍟',
  'bass karrr 😤',
  'chal ro mat, le le 🍟🤍',
  'arre haan haan, ek aur. 😩',
  'poora carton mangwa dunga, bas theek ho ja. 🤍',
  'Jacku dekh raha hai, thoda usko bhi. 🐶'
];

const WIPE_MS = 4800;   // full length of the transition animation
const SWAP_MS = 2300;   // when the screen underneath changes (mid-transition)

/* ---------------- 2. navigation ---------------- */

const screens = [...document.querySelectorAll('.screen')];
const dotsHost = document.getElementById('dots');
const backBtn = document.getElementById('btn-back');
const wipeHost = document.getElementById('wipe-host');

let current = 1;
let wipeCount = 0;
let wiping = false;
let wipeTimer = null;
let swapTimer = null;

// progress dots
screens.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' is-active' : '');
  dot.title = 'screen ' + (i + 1);
  dot.addEventListener('click', () => goTo(i + 1));
  dotsHost.appendChild(dot);
});

function render() {
  screens.forEach(s => s.classList.toggle('is-active', +s.dataset.screen === current));
  [...dotsHost.children].forEach((d, i) => d.classList.toggle('is-active', i + 1 === current));
  backBtn.hidden = current === 1;
  document.body.classList.toggle('is-surprise', current === 7);
}

function clearWipe() {
  clearTimeout(wipeTimer);
  clearTimeout(swapTimer);
  wipeHost.innerHTML = '';
  wiping = false;
}

function goTo(n) {
  if (n === current || n < 1 || n > TOTAL) return;
  // if a transition is mid-flight, cancel it so one click always advances
  if (wiping) clearWipe();
  playWipe();
  swapTimer = setTimeout(() => {
    current = n;
    render();
    window.scrollTo({ top: 0 });
  }, SWAP_MS);
}

// the full-screen image transition
function playWipe() {
  wiping = true;
  const t = TRANSITIONS[wipeCount % TRANSITIONS.length];
  wipeCount++;

  const veil = document.createElement('div');
  veil.className = 'wipe';
  veil.innerHTML =
    '<div class="wipe-inner">' +
      '<img src="' + t.src + '" alt="" />' +
      '<p>' + t.line + '</p>' +
    '</div>';
  wipeHost.appendChild(veil);

  wipeTimer = setTimeout(() => {
    veil.remove();
    wiping = false;
  }, WIPE_MS);
}

document.querySelectorAll('[data-next]').forEach(b =>
  b.addEventListener('click', () => goTo(current + 1))
);
backBtn.addEventListener('click', () => goTo(current - 1));
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft') goTo(current - 1);
});

/* ---------------- 3. the small stuff ---------------- */

// ambient hearts scattered behind the card, on every screen
const HEART_COLORS = ['var(--confetti-rose)', 'var(--confetti-blue)', 'var(--confetti-gold)'];
const HEART_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path fill="currentColor" d="M12 20.8l-1.4-1.3C5.8 15.1 2.9 12.4 2.9 9c0-2.7 2.1-4.8 4.8-4.8 1.6 0 3.1.8 4.3 2 1.2-1.3 2.7-2 4.3-2 2.7 0 4.8 2.1 4.8 4.8 0 3.4-2.9 6.1-7.7 10.5L12 20.8z" />' +
  '</svg>';

function scatterHearts() {
  const host = document.getElementById('hearts-bg');
  const count = window.innerWidth < 760 ? 30 : 58;

  for (let i = 0; i < count; i++) {
    // keep most of them out of the middle third, where the card sits
    const edge = Math.random() < 0.7;
    const x = edge
      ? (Math.random() < 0.5 ? Math.random() * 26 : 74 + Math.random() * 26)
      : Math.random() * 100;
    const size = 9 + Math.round(Math.random() * 21);

    const h = document.createElement('div');
    h.className = 'bg-heart';
    h.innerHTML = HEART_SVG;
    h.style.left = x.toFixed(2) + '%';
    h.style.top = (Math.random() * 98).toFixed(2) + '%';
    h.style.width = size + 'px';
    h.style.height = size + 'px';
    h.style.color = HEART_COLORS[i % HEART_COLORS.length];
    h.style.opacity = (0.3 + Math.random() * 0.55).toFixed(2);
    h.style.setProperty('--r', Math.round(-24 + Math.random() * 48) + 'deg');
    h.style.setProperty('--dx', (4 + Math.round(Math.random() * 12)) + 'px');
    h.style.setProperty('--dy', (8 + Math.round(Math.random() * 20)) + 'px');
    h.style.animationDuration = (7 + Math.random() * 7).toFixed(2) + 's';
    h.style.animationDelay = '-' + (Math.random() * 8).toFixed(2) + 's';
    host.appendChild(h);
  }
}
scatterHearts();

// every button press throws a few hearts out from where it was clicked
const popHost = document.getElementById('pop-host');

function popHearts(x, y) {
  for (let i = 0; i < 9; i++) {
    const a = (-160 + i * 20 + Math.random() * 12) * Math.PI / 180;
    const dist = 70 + Math.random() * 80;
    const size = 12 + Math.round(Math.random() * 14);

    const h = document.createElement('div');
    h.className = 'pop-heart';
    h.innerHTML = HEART_SVG;
    h.style.left = (x - size / 2) + 'px';
    h.style.top = (y - size / 2) + 'px';
    h.style.width = size + 'px';
    h.style.height = size + 'px';
    h.style.color = HEART_COLORS[i % HEART_COLORS.length];
    h.style.setProperty('--px', Math.round(Math.cos(a) * dist) + 'px');
    h.style.setProperty('--py', Math.round(Math.sin(a) * dist - 40) + 'px');
    h.style.setProperty('--pr', Math.round(-90 + Math.random() * 180) + 'deg');
    h.style.animationDelay = (i * 0.04).toFixed(2) + 's';
    h.addEventListener('animationend', () => h.remove());
    popHost.appendChild(h);
  }
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const r = btn.getBoundingClientRect();
  popHearts(r.left + r.width / 2, r.top + r.height / 2);
});

// twinkling stars on screen 6
const starHost = document.getElementById('stars');
for (let i = 0; i < 34; i++) {
  const s = document.createElement('div');
  const size = 2 + Math.round(Math.random() * 2);
  s.className = 'star';
  s.style.left = (1 + Math.random() * 97) + '%';
  s.style.top = (1 + Math.random() * 95) + '%';
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.animation = 'twinkle ' + (1.8 + Math.random() * 2.2).toFixed(2) + 's ease-in-out ' +
                      (Math.random() * 3).toFixed(2) + 's infinite';
  starHost.appendChild(s);
}

// floating hearts, started when she reaches the surprise
let heartsRunning = false;
function startHearts() {
  if (heartsRunning) return;
  heartsRunning = true;
  const host = document.getElementById('hearts-host');
  host.className = 'hearts';
  const glyphs = ['🤍', '🌷', '💗', '✨', '🏡'];
  for (let i = 0; i < 30; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = glyphs[i % glyphs.length];
    h.style.left = (1 + Math.random() * 95) + '%';
    h.style.fontSize = (14 + Math.round(Math.random() * 16)) + 'px';
    h.style.animation = 'floatUp ' + (4 + Math.random() * 4).toFixed(2) + 's linear ' +
                        (i * 0.22).toFixed(2) + 's infinite';
    host.appendChild(h);
  }
}

// screen 7: the chips burst — packet flies in from the left, chips pop out
const stage = document.getElementById('chips-stage');
const chipsMsg = document.getElementById('chips-msg');
let chipRun = 0;

function playChips() {
  stage.innerHTML = '';

  const packet = document.createElement('img');
  packet.className = 'chips-packet';
  packet.src = 'img/superyou.jpeg';
  packet.alt = 'a packet of SuperYou Super Masala multigrain chips';
  stage.appendChild(packet);

  for (let i = 0; i < 10; i++) {
    const a = (-140 + i * 28) * Math.PI / 180;
    const size = 16 + (i % 3) * 6;
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.style.width = size + 'px';
    chip.style.height = size + 'px';
    chip.style.marginLeft = (-size / 2) + 'px';
    chip.style.marginTop = (-size / 2) + 'px';
    chip.style.setProperty('--cx', Math.round(Math.cos(a) * (90 + (i % 3) * 26)) + 'px');
    chip.style.setProperty('--cy', Math.round(Math.sin(a) * (60 + (i % 4) * 18)) + 'px');
    chip.style.setProperty('--cr', Math.round(-160 + i * 34) + 'deg');
    chip.style.animationDelay = (0.9 + i * 0.07).toFixed(2) + 's';
    stage.appendChild(chip);
  }

  chipsMsg.textContent = chipRun <= 2 ? CHIP_LINES[chipRun] : CHIP_LINES[3 + ((chipRun - 3) % 3)];
}

document.getElementById('btn-surprise').addEventListener('click', () => {
  chipRun = 0;
  startHearts();
  goTo(7);
  setTimeout(playChips, SWAP_MS + 100);
});

document.getElementById('btn-chips').addEventListener('click', () => {
  chipRun++;
  playChips();
});

render();

/* ---------------- background music ---------------- */
/* autoplay is blocked — the enter gate starts it inside a real user gesture */

const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('btn-music');
const enterGate = document.getElementById('enter-gate');
const enterBtn = document.getElementById('btn-enter');

music.volume = 0.6;
try { music.load(); } catch (_) {}

let musicReady = false;
let musicMuted = false;

function setMusicUi(playing) {
  musicBtn.hidden = false;
  musicBtn.classList.toggle('is-waiting', !playing && !musicMuted);
  musicBtn.classList.toggle('is-muted', musicMuted || !playing);
  musicBtn.title = musicMuted ? 'unmute' : (playing ? 'mute' : 'play music');
  musicBtn.setAttribute('aria-label', musicBtn.title);
}

function playMusic() {
  if (musicMuted) return Promise.resolve(false);
  // some browsers need currentTime nudge after a failed autoplay
  const kick = music.play();
  if (!kick || typeof kick.then !== 'function') {
    musicReady = !music.paused;
    setMusicUi(musicReady);
    return Promise.resolve(musicReady);
  }
  return kick.then(() => {
    musicReady = true;
    setMusicUi(true);
    return true;
  }).catch(err => {
    console.warn('music play blocked:', err && err.message);
    musicReady = false;
    setMusicUi(false);
    return false;
  });
}

function pauseMusic() {
  music.pause();
  setMusicUi(false);
}

function openSite() {
  playMusic().finally(() => {
    enterGate.classList.add('is-gone');
    musicBtn.hidden = false;
    setTimeout(() => enterGate.remove(), 500);
  });
}

enterBtn.addEventListener('click', openSite);
enterGate.addEventListener('click', e => {
  if (e.target === enterGate) openSite();
});

musicBtn.addEventListener('click', e => {
  e.stopPropagation();
  if (!musicReady || music.paused) {
    musicMuted = false;
    playMusic();
    return;
  }
  musicMuted = true;
  pauseMusic();
});

// also re-try whenever she presses a story button
document.querySelectorAll('.btn, .btn-back, .dot').forEach(el => {
  el.addEventListener('click', () => {
    if (!musicMuted && music.paused) playMusic();
  });
});
