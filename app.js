{
const pages = [...document.querySelectorAll('article')], links = [...document.querySelectorAll('nav a')], more = document.getElementById('more');

const bars = (id, rows, max) => document.getElementById(id).innerHTML = rows.map(([t, n, on]) => `<div class="${on ? 'on' : ''}">${t}<span><i style="width:${n / max * 85}%"></i>${n}</span></div>`).join('');
bars('why1', [['안내가 너무 많음', 10], ['비중, 깊이 부족', 7], ['진행 불편', 1]], 18);
bars('why2', [['이동, 조작 불편', 18], ['지도, 길 찾기 불편', 15], ['할거리 부족', 13, 1], ['퍼즐의 재미 부족', 6, 1], ['비행으로 단순해짐', 6, 1], ['퍼즐 안내 부족', 5], ['보상 부족', 2, 1]], 18);
document.getElementById('sum').innerHTML = [['추리 43개', 25, 18], ['맵 83개', 18, 65]].map(([t, a, b]) => `<div>${t}<span><i style="width:${a / (a + b) * 100}%">긍정 ${a}</i><i class="neg" style="width:${b / (a + b) * 100}%">부정 ${b}</i></span></div>`).join('');

function show(first) {
  const i = Math.max(0, pages.findIndex(p => '#' + p.id === location.hash));
  pages.forEach((p, k) => { p.hidden = k !== i; if (k !== i) p.querySelectorAll('video').forEach(v => v.pause()); });
  links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const nav = links[i].parentElement; nav.scrollLeft = links[i].offsetLeft - nav.offsetLeft - 20;
  const link = (p, t) => p ? `<a href="#${p.id}">${t}: ${p.dataset.t}</a>` : '<span></span>';
  more.innerHTML = link(pages[i - 1], '이전') + link(pages[i + 1], '다음');
  if (!first || location.hash) scrollTo(0, 0);
}
addEventListener('hashchange', () => show());
show(true); addEventListener('load', () => scrollTo(0, 0), { once: true });
}
