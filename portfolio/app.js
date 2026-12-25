{
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* 의뢰 진행에서는 아래 버튼이 다음 단계로 넘긴다 */
const P=$$('.panel'),T=$('.steps'),now=()=>P.findIndex(p=>!p.hidden);
const label=()=>{const n=P[now()+1];N.textContent='다음: '+(n?n.dataset.n:'제작과 검토')};
/* 메뉴: 표지에서 고른 쪽만 보여 준다 */
let part='a';const G=$$('nav div'),W=$('#swap');
const S=$$('main>section'),A=$$('nav a'),N=$('#next');
const show=()=>{const k=Math.max(0,S.findIndex(s=>'#'+s.id===location.hash));
S.forEach((s,i)=>{s.hidden=i!==k;if(i!==k)$$('video',s).forEach(v=>v.pause())});
const s=S[k];document.body.classList.toggle('home',!k);part=s.dataset.p||part;G.forEach(g=>g.hidden=g.dataset.p!==part);
$('#pn').textContent=part==='a'?'역기획':'신규 콘텐츠';W.textContent=part==='a'?'신규 콘텐츠 보기':'역기획 보기';W.hash=part==='a'?'#idea':'#game';
A.forEach(a=>a.hash==='#'+S[k].id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
const n=$('nav'),a=$('nav [aria-current]');if(a)n.scrollLeft=a.offsetLeft-n.offsetLeft-20;
const t=S[k+1]||S[0];N.href='#'+t.id;N.textContent=!S[k+1]?'표지로 돌아가기':s.id==='result'?'이어서 신규 콘텐츠 보기':'다음: '+t.dataset.t;if(S[k].id==='play')label();scrollTo(0,0)};
/* 하나만 눌린 상태로 */
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
/* 엔딩 갈림길 */
const f1=$('#f1'),f2=$('#f2'),on=b=>$$('button',b).findIndex(x=>x.getAttribute('aria-pressed')==='true');
const fork=()=>{const v=on(f1)===0;$$('button',f2).forEach(b=>b.disabled=v);
const [a,b]=v?['일반 엔딩','보리스가 범인']:on(f2)?['진엔딩','배후의 죄인']:['일반 엔딩','배수진을 친 죄인'];
$('#fend').innerHTML=`<b>${a}</b>${b}`};
[f1,f2].forEach(x=>x.onclick=e=>{const b=e.target.closest('button');if(b){press(x,b);fork()}});fork();
/* 의견 막대 */
const bars=(id,d)=>$(id).innerHTML=d.map(([n,g,b])=>`<div><b>${n}</b><p><i class="g" style="width:${g*1.2}%"></i>${g}</p><p><i class="b" style="width:${b*1.2}%"></i>${b}</p></div>`).join('');
bars('#b1',[['커뮤니티',25,18],['구글 플레이',34,12],['유튜브',26,29]]);
bars('#b2',[['커뮤니티',18,65],['구글 플레이',12,26],['유튜브',6,60]]);
/* 의뢰 진행 단계 */
T.innerHTML=P.map((p,i)=>{p.id='p'+i;p.setAttribute('role','tabpanel');return `<button role="tab" id="t${i}" aria-controls="p${i}"><small>${p.dataset.w}</small>${p.dataset.n}</button>`}).join('');
const step=k=>{P.forEach((p,i)=>p.hidden=i!==k);$$('button',T).forEach((b,i)=>{b.setAttribute('aria-selected',i===k);b.tabIndex=i===k?0:-1});if(location.hash==='#play')label()};
N.onclick=e=>{if(location.hash==='#play'&&P[now()+1]){e.preventDefault();step(now()+1);T.scrollIntoView();$('#t'+now()).focus({preventScroll:true})}};
T.onclick=e=>{const b=e.target.closest('button');if(b)step(+b.id.slice(1))};
T.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const k=(P.findIndex(p=>!p.hidden)+d+P.length)%P.length;step(k);$('#t'+k).focus()}};step(0);
/* 표지: 고른 탐정에게 다가간 뒤 내용으로 넘어간다 */
const V=$('#cover'),L=$('#loop'),Z=$('#zoom'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const rest=()=>{V.classList.remove('zooming','leaving');Z.pause();if(!calm.matches&&document.body.classList.contains('home'))L.play().catch(()=>{});else L.pause()};
const H=$$('.half');let busy=0;
/* 영상을 미리 받아 두어 누르자마자 재생한다 */
if(!calm.matches)H.forEach(a=>fetch(a.dataset.v).then(r=>r.ok?r.blob():null).then(b=>{if(b)a.v=URL.createObjectURL(b)}).catch(()=>{}));
H.forEach((a,i)=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||calm.matches||!a.v)return;e.preventDefault();if(busy)return;busy=1;
const go=()=>{if(busy!==1)return;busy=2;V.classList.add('leaving');setTimeout(()=>{busy=0;location.hash=a.hash},300)};
const t=setTimeout(go,2200);Z.style.setProperty('--z',i?'78%':'24%');Z.src=a.v;Z.onplaying=()=>V.classList.add('zooming');Z.onended=()=>{clearTimeout(t);go()};Z.play().catch(()=>{clearTimeout(t);go()})});
addEventListener('hashchange',()=>{show();rest()});show();rest();
/* 책상 */
const C=[
{n:'사라진 목걸이',l:[
['저택의 하녀','저는 훔치지 않았어요. 그 시간에는 저택에 없었어요.','누명을 벗겨 주세요','자신이 다닌 길을 자세히 알려 준다. 대신 저택 사람들은 탐정을 경계한다.'],
['저택 주인','있던 목걸이가 20분 만에 사라졌소.','목걸이를 찾아 주시오','저택 안을 조사할 수 있다. 대신 하녀가 입을 닫는다.'],
['저택의 집사','그 시간에 저택에 있던 사람은 하녀뿐입니다.','하녀가 했다는 증거를 찾아 주십시오','처음부터 증거를 건네준다. 그 증거가 맞는지는 직접 확인해야 한다.']]},
{n:'돌아오지 않는 동생',l:[
['오빠라는 신사','여동생이 집을 나간 뒤로 소식이 없습니다.','동생이 있는 곳을 찾아 주십시오','동생의 물건을 건네준다. 대신 하숙집 사람들이 말을 아낀다.'],
['하숙집 주인','그 아가씨는 누가 찾아올까 봐 늘 겁을 냈어요.','찾아온 신사가 누구인지 알아봐 주세요','동생이 지내던 방을 볼 수 있다. 대신 신사가 만나 주지 않는다.']]},
{n:'피리 소리와 사라진 동물',l:[
['개를 잃은 아이','피리 소리가 난 날 우리 개가 없어졌어요.','개를 찾아 주세요','동물을 잃은 이웃들을 소개해 준다. 대신 악사가 경계한다.'],
['거리의 악사','저는 피리를 불었을 뿐인데 범인으로 몰렸습니다.','제가 아니라는 걸 밝혀 주세요','피리를 분 장소를 모두 알려 준다. 대신 이웃들이 협조하지 않는다.']]}];
const cb=$('#cases'),lb=$('#letters'),vb=$('#visit');let c=0;
cb.innerHTML=C.map(x=>`<button>${x.n}<small>의뢰서 ${x.l.length}통</small></button>`).join('');
const open=k=>{c=k;press(cb,cb.children[k]);lb.innerHTML=C[k].l.map(([w,s,q])=>`<button aria-pressed="false"><small>${w}</small><em>“${s}”</em><span>부탁: ${q}</span></button>`).join('');vb.textContent='의뢰서를 고르면 그 사람이 사무소로 찾아옵니다.'};
const pick=k=>{press(lb,lb.children[k]);const [w,,,r]=C[c].l[k];vb.innerHTML=`<b>찾아온 의뢰인: ${w}</b>${r}`};
cb.onclick=e=>{const b=e.target.closest('button');if(b)open([...cb.children].indexOf(b))};
lb.onclick=e=>{const b=e.target.closest('button');if(b)pick([...lb.children].indexOf(b))};open(0);pick(0);
/* 관찰 표식 비교 */
const M=$('#mk'),I=$$('.marks img');
M.onclick=e=>{const b=e.target.closest('button');if(!b)return;press(M,b);const k=$$('button',M).indexOf(b);I.forEach((x,i)=>x.hidden=i!==k);
$('#mkt').textContent=k?'표식도 남은 개수도 없다. 무엇이 이상한지, 단서가 충분한지 스스로 판단한다.':'눈 모양 표식이 살펴볼 곳을 알려 주고, 왼쪽 위에 남은 개수가 나온다.'};
/* 휴대폰 표 이름표 */
$$('.stack').forEach(t=>{const h=$$('thead th',t).map(x=>x.textContent);if(h.length>2)$$('tbody tr',t).forEach(r=>[...r.cells].forEach((d,i)=>{if(i)d.dataset.l=h[i]}))});
}
