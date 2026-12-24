{
const $ = id => document.getElementById(id);
const deck = $('deck'), pages = [...document.querySelectorAll('.page')], toc = $('toc');
const phone = matchMedia('(max-width:640px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
let cur = 0;

// 맵 불만 이유 (진한 막대 = 할거리와 재미)
const why = [['이동, 조작 불편', 18], ['지도, 길 찾기 불편', 15], ['할거리 부족', 13, 1], ['퍼즐의 재미 부족', 6, 1], ['비행으로 탐험이 단순해짐', 6, 1], ['퍼즐 안내 부족', 5], ['보상 부족', 2, 1]];
$('why').innerHTML = why.map(([t, n, on]) => `<li class="${on ? 'on' : ''}">${t}<span><i style="width:${n * 4.6}%"></i>${n}</span></li>`).join('');

// PDF에는 영상 대신 정지 화면이 들어간다
document.querySelectorAll('video').forEach(v => {
  const i = new Image(); i.src = v.poster; i.alt = v.getAttribute('aria-label'); i.className = 'pr'; v.after(i);
  if (calm.matches) v.controls = true;
  v.onclick = e => { e.stopPropagation(); if (!v.controls) v.paused ? v.play() : v.pause(); };
});

toc.innerHTML = pages.map((p, i) => `<button data-i="${i}"><img src="t/${i + 1}.jpg" alt="" loading="lazy">${i + 1}. ${p.dataset.t}</button>`).join('');

function show() {
  $('num').textContent = `${cur + 1} / ${pages.length}`; $('now').textContent = pages[cur].dataset.t;
  $('prev').disabled = cur === 0; $('next').disabled = cur === pages.length - 1;
  [...toc.children].forEach((b, i) => i === cur ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  if (!phone.matches) pages.forEach((p, i) => p.querySelectorAll('video').forEach(v => i === cur && !calm.matches ? v.play().catch(() => {}) : v.pause()));
}
function go(i) {
  cur = Math.max(0, Math.min(pages.length - 1, i));
  deck.scrollTo({ left: cur * deck.clientWidth, behavior: 'instant' });
  try { history.replaceState(null, '', '#p' + (cur + 1)); } catch {}
  show();
}
function fit() {
  if (phone.matches) return;
  deck.style.setProperty('--k', Math.min(deck.clientWidth / 1920, deck.clientHeight / 1080));
  deck.scrollTo({ left: cur * deck.clientWidth, behavior: 'instant' });
}
function menu(open) { toc.hidden = !open; $('list').setAttribute('aria-expanded', open); if (open) toc.children[cur].focus(); else $('list').focus(); }

const ro = new ResizeObserver(fit); ro.observe(deck);
let t; deck.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const i = Math.round(deck.scrollLeft / deck.clientWidth); if (!phone.matches && i !== cur) go(i); }, 120); });
$('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
$('list').onclick = () => menu(toc.hidden);
toc.onclick = e => { const b = e.target.closest('button'); if (b) { menu(false); go(+b.dataset.i); deck.focus({ preventScroll: true }); } };
deck.onclick = e => { if (phone.matches || e.target.closest('a') || String(getSelection())) return; go(cur + (e.clientX < innerWidth * .25 ? -1 : 1)); };
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !toc.hidden) return menu(false);
  if (phone.matches || !toc.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ' && e.target.closest('button,a')) return;
  const to = { ArrowRight: cur + 1, ArrowDown: cur + 1, PageDown: cur + 1, ' ': cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, PageUp: cur - 1, Home: 0, End: pages.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); go(to); }
});
let last = 0; deck.addEventListener('wheel', e => {
  if (phone.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault(); const gap = e.timeStamp - last; last = e.timeStamp;
  if (gap > 180 && Math.abs(e.deltaY) > 3) go(cur + Math.sign(e.deltaY));
}, { passive: false });
const seen = new IntersectionObserver(es => { if (phone.matches && !calm.matches) es.forEach(({ target: v, isIntersecting: on }) => on ? v.play().catch(() => {}) : v.pause()); }, { threshold: .5 });
document.querySelectorAll('video').forEach(v => seen.observe(v));
addEventListener('hashchange', () => { const m = /^#p(\d+)$/.exec(location.hash); if (m && m[1] - 1 !== cur) go(m[1] - 1); });

// 아티팩트 안에서는 일반 다운로드가 막혀 있어 전용 저장 기능을 쓴다
if (window.claude?.use) {
  $('bar').style.paddingRight = '64px'; // 오른쪽 아래 댓글 버튼 자리
  const pdf = $('pdf'); pdf.hidden = true;
  window.claude.use('downloads').then(d => {
    if (!d) return; pdf.hidden = false;
    pdf.onclick = async e => {
      e.preventDefault();
      try { const r = await fetch(window.PDF_URL || pdf.getAttribute('href')); if (!r.ok) throw 0; await d.save({ filename: pdf.download, data: await r.blob() }); }
      catch { pdf.textContent = 'PDF를 받지 못했습니다'; setTimeout(() => pdf.textContent = 'PDF 받기', 3000); }
    };
  });
}
const m = /^#p(\d+)$/.exec(location.hash); fit(); go(m ? m[1] - 1 : 0); deck.focus({ preventScroll: true });
}
