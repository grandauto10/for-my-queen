// ====== EDIT THESE ======
const HER_NAME = "Tolulope Deborah Akande";
const DOB = { day: "02", month: "12", year: "2001" };
// ========================

const FULL = DOB.day + DOB.month + DOB.year;
const SHORT = DOB.day + DOB.month + DOB.year.slice(2);
const $ = s => document.querySelector(s);

document.querySelectorAll('.nm').forEach(e => e.textContent = HER_NAME);

/* ---------- Confetti ---------- */
const cv = $('#fx'), ctx = cv.getContext('2d');
let parts = [];
function size(){ cv.width = innerWidth; cv.height = innerHeight; }
size(); addEventListener('resize', size);
const COLORS = ['#e0415f','#ff9eb5','#ffd166','#ffffff','#c9b6ff'];
function burst(x = innerWidth/2, y = innerHeight/2, n = 140){
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, s = 4 + Math.random()*9;
    parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-6,w:6+Math.random()*6,h:4+Math.random()*6,
      r:Math.random()*6,vr:(Math.random()-.5)*.3,c:COLORS[Math.random()*COLORS.length|0],life:120+Math.random()*60});
  }
}
(function loop(){
  ctx.clearRect(0,0,cv.width,cv.height);
  parts = parts.filter(p => p.life > 0);
  for(const p of parts){
    p.vy += .25; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r);
    ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.life/40);
    ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
  }
  requestAnimationFrame(loop);
})();

/* ---------- Floating emojis ---------- */
const EM = ['🎈','💖','✨','🎀','🍓','🎉','🌸'];
for(let i=0;i<16;i++){
  const s = document.createElement('span');
  s.textContent = EM[i % EM.length];
  s.style.left = Math.random()*100 + '%';
  s.style.fontSize = (18 + Math.random()*26) + 'px';
  s.style.animationDuration = (9 + Math.random()*10) + 's';
  s.style.animationDelay = (-Math.random()*15) + 's';
  $('#floaters').appendChild(s);
}

/* ---------- Gate + music ---------- */
const bgm = $('#bgm'), musicBtn = $('#musicBtn');
bgm.volume = .6;
$('#enterBtn').addEventListener('click', () => {
  $('#gate').classList.add('hide');
  document.body.classList.add('entered');
  bgm.play().then(() => musicBtn.classList.add('on')).catch(() => {});
  setTimeout(() => burst(innerWidth/2, innerHeight/2.5), 500);
});
musicBtn.addEventListener('click', () => {
  if(bgm.paused){ bgm.play(); musicBtn.classList.add('on'); }
  else { bgm.pause(); musicBtn.classList.remove('on'); }
});

/* ---------- Card, DOB lock, letter ---------- */
let unlocked = false;
const lockM = $('#lockModal'), letterM = $('#letterModal');

$('#card').addEventListener('click', () => {
  if(unlocked) openLetter();
  else { lockM.classList.add('show'); setTimeout(() => $('#dob').focus(), 100); }
});
function openLetter(){
  lockM.classList.remove('show');
  letterM.classList.add('show');
  $('#card .card-label').textContent = '💌 Read again';
  burst();
}
$('#dob').addEventListener('input', e => {
  const d = e.target.value.replace(/\D/g,'').slice(0,8);
  let o = d.slice(0,2);
  if(d.length > 2) o += '/' + d.slice(2,4);
  if(d.length > 4) o += '/' + d.slice(4);
  e.target.value = o;
  $('#err').textContent = '';
});
function tryUnlock(){
  const d = $('#dob').value.replace(/\D/g,'');
  if(d === FULL || d === SHORT){ unlocked = true; openLetter(); }
  else {
    $('#err').textContent = "Hmm, that's not it 😜 Try again";
    const b = $('#lockModal .modal-box');
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
  }
}
$('#unlockBtn').addEventListener('click', tryUnlock);
$('#dob').addEventListener('keydown', e => { if(e.key === 'Enter') tryUnlock(); });
document.querySelectorAll('[data-close]').forEach(b =>
  b.addEventListener('click', () => document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'))));

/* ---------- Wish cake ---------- */
$('#cake').addEventListener('click', e => {
  const c = e.currentTarget;
  c.classList.toggle('out');
  const out = c.classList.contains('out');
  $('#wishText').textContent = out ? 'Wish made 💫 It will come true.' : 'Tap the candles to blow them out';
  if(out){ const r = c.getBoundingClientRect(); burst(r.left + r.width/2, r.top, 120); }
});

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));