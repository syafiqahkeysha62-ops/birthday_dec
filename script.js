const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.getElementById('dots');
const prevBtn = document.getElementById('prevBtn');
const nextArrow = document.getElementById('nextArrow');
const progressFill = document.getElementById('progressFill');
const music = document.getElementById('bgMusic');
const soundLabel = document.getElementById('soundLabel');
const soundToggle = document.getElementById('soundToggle');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Buka slide ${i + 1}`);
  dot.addEventListener('click', () => showSlide(i));
  dotsWrap.appendChild(dot);
});

function showSlide(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
  [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle('active', i === current));
  prevBtn.disabled = current === 0;
  nextArrow.disabled = current === slides.length - 1;
  progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;
}
function next() { if (current < slides.length - 1) showSlide(current + 1); }
function previous() { if (current > 0) showSlide(current - 1); }

document.querySelectorAll('.next-btn').forEach(btn => btn.addEventListener('click', next));
prevBtn.addEventListener('click', previous);
nextArrow.addEventListener('click', next);
document.getElementById('openBtn').addEventListener('click', async () => {
  next();
  // Musik mulai setelah interaksi pengguna agar sesuai aturan autoplay browser/HP.
  try { await music.play(); soundLabel.textContent = 'Music on'; }
  catch { soundLabel.textContent = 'Tap ♫ for music'; }
});
soundToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); soundLabel.textContent = 'Music on'; }
    catch { soundLabel.textContent = 'Add lagu.mp3'; }
  } else {
    music.pause(); soundLabel.textContent = 'Music off';
  }
});
document.getElementById('restartBtn').addEventListener('click', () => showSlide(0));
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') previous();
});

const petals = document.getElementById('petals');
const symbols = ['✿', '✧', '❀', '♡'];
function makePetal() {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (10 + Math.random() * 13) + 'px';
  p.style.animationDuration = (7 + Math.random() * 7) + 's';
  petals.appendChild(p);
  setTimeout(() => p.remove(), 14500);
}
setInterval(makePetal, 850);
showSlide(0);
