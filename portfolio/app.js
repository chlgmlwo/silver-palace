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
tv();const t=S[k+1]||S[0];N.href='#'+t.id;N.textContent=!S[k+1]?'표지로 돌아가기':s.id==='result'?'이어서 신규 콘텐츠 보기':'다음: '+t.dataset.t;if(S[k].id==='play')label();scrollTo(0,0)};
/* 큰 장면과 단계: [이름, 파일, 설명, 핵심, 금색 여부] */
const scene=(shot,line,D,sub,first)=>{const B=$(shot),K=$(line),R=B.parentElement.querySelector('.now');
B.innerHTML=D.map(d=>/mp4$/.test(d[1])?`<video src="img/${d[1]}" poster="img/${d[1].replace('mp4','jpg')}" controls muted loop playsinline preload="none" aria-label="${d[0]} 영상"></video>`:`<img src="img/${d[1]}" alt="${d[0]} 화면">`).join('');
K.innerHTML=D.map(d=>`<button class="${d[4]?'yes':''}">${d[0]}<small>${sub(d)}</small></button>`).join('');
const go=k=>{[...B.children].forEach((x,i)=>x.classList.toggle('on',i===k));$$('button',K).forEach((x,i)=>x.setAttribute('aria-pressed',i===k));
R.querySelector('h2').textContent=D[k][0];R.querySelector('p').textContent=D[k][2];const j=R.querySelector('.judge');j.querySelector('span').textContent=D[k][3];j.classList.toggle('yes',!!D[k][4]);tv()};
K.onclick=e=>{const b=e.target.closest('button');if(b)go($$('button',K).indexOf(b))};go(first)};
/* 보이는 장면의 영상만 재생 */
function tv(){$$('#s2 video').forEach(v=>v.classList.contains('on')&&location.hash==='#clue'&&!matchMedia('(prefers-reduced-motion:reduce)').matches?v.play().catch(()=>{}):v.pause())}
scene('#s1','#l1',[
['현장 조사','rc_scene.jpg','시신 주변 다섯 곳을 살피면 단서 두 장으로 묶입니다. 남은 개수가 화면에 나옵니다.','없음. 표시된 곳을 다 보면 됩니다'],
['추격과 심문','rc_talk.jpg','수상한 청년을 쫓아가 싸우고, 심문해서 ‘건달의 증언’을 얻습니다.','없음. 전투와 대화로 진행됩니다'],
['물건 관찰','rc_object.jpg','떨어진 하이힐을 돌려 보며 세 군데를 찾습니다. 시신에 있던 물질이 여기에도 묻어 있습니다.','어디를 볼지 직접 찾습니다',1],
['단서판','board_fill.jpg','빈칸 5개에 단서 5장을 넣으면 가설이 나옵니다. 다섯 장을 넣는 데 약 8초가 걸렸습니다.','없음. 칸과 단서의 수가 같습니다'],
['뒤집히는 가설','rc_hypo.jpg','부검과 실험으로 단서 세 장을 더 채우면 “시신은 그림이 아니다”로 가설이 바뀝니다. 그림은 죽은 줄 알았던 기자입니다.','없음. 빈칸이 다음 목표를 알려 줍니다'],
['사고 공간','rc_mind.jpg','골목을 다시 만들어 사건 순서를 되짚습니다. 틀리면 탐정이 이유를 말하고 다시 묻습니다.','세 답 중 하나를 고릅니다',1]],d=>d[4]?'직접 판단':'안내대로',2);
scene('#s2','#l2',[
['보물찾기 대리인','riddle_marker.mp4','암호문을 읽고 가리키는 장소를 찾는 퀘스트입니다. 암호문을 닫자마자 323m 앞에 마커가 뜨고, 탐정이 위치까지 설명합니다.','마커',1],
['진주의 암호','pearl_answer.mp4','암호가 가리키는 가게를 찾는 퀘스트입니다. 답을 생각하기 전에 탐정이 가게 이름을 말해 버립니다.','탐정의 대사',1],
['숨겨진 일화','werehound_track.mp4','“카페 윌리 대각선 방향의 골목”처럼 거리를 보며 찾는 좋은 힌트가 있습니다. 하지만 남은 거리가 계속 표시돼 숫자만 따라가면 됩니다.','남은 거리',1]],d=>d[3],0);
$('#cards').innerHTML=[['은화 도난',7],['기자의 죽음',10],['왕립 은행 도난',5],['신예 탐정 사망',6],['신데렐라 사건',12]].map(([n,k])=>`<div><b>${n}</b><span aria-hidden="true">${'<i></i>'.repeat(k)}</span><em>칸 ${k}개, 남은 단서 없음</em></div>`).join('');
/* 하나만 눌린 상태로 */
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
/* 엔딩 갈림길 */
const f1=$('#f1'),f2=$('#f2'),on=b=>$$('button',b).findIndex(x=>x.getAttribute('aria-pressed')==='true');
const fork=()=>{const v=on(f1)===0;$$('button',f2).forEach(b=>b.disabled=v);
const [a,b,d]=v?['일반 엔딩','보리스가 범인','첫 갈림길에서 끝나 두 번째 갈림길이 나오지 않는다']:on(f2)?['진엔딩','배후의 죄인','집사 지킬의 뒤에 에드가 남작이 있었다']:['일반 엔딩','배수진을 친 죄인','집사 지킬이 혼자 저지른 일이다'];
$('#fend').innerHTML=`<b>${a}</b><strong>${b}</strong><span>${d}</span>`};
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
/* 표지: 커서를 대면 그 탐정에게 다가가고, 누르면 내용으로 넘어간다 */
const V=$('#cover'),L=$('#loop'),X=$('#shots'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover)').matches;
const D={};/* 받아 둔 장면 */
const load=k=>fetch(`img/${k}.mp4?v=9`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.loop=k[0]==='h';v.src=URL.createObjectURL(b);X.append(v);v.oncanplay=()=>{v.oncanplay=null;D[k]=v;move()}}).catch(()=>{});
let at='',want='',run=null,leave='',seq=0;
/* 새 장면을 앞 장면 위에 올리고, 화면에 나온 것이 확실해진 뒤에 앞 장면을 치운다(바로 치우면 처음 한 번 빈 화면이 비친다) */
const play=(v,end)=>{const n=++seq;v.currentTime=0;v.playbackRate=1;v.onended=end||null;const on=()=>{if(n!==seq)return;$$('video',X).forEach(x=>{if(x===v){x.classList.remove('prev');x.classList.add('cur')}else{x.pause();if(x.classList.contains('cur'))x.classList.replace('cur','prev');else x.classList.remove('prev')}});setTimeout(()=>{if(n===seq)$$('.prev',X).forEach(x=>x.classList.remove('prev'))},200)};
v.requestVideoFrameCallback?v.requestVideoFrameCallback(on):v.onplaying=on;v.play().catch(()=>{if(n===seq&&end)end()})};
const out=()=>{const h=leave;if(!h||V.classList.contains('leaving'))return;V.classList.add('leaving');setTimeout(()=>{location.hash=h},300)};
const move=()=>{if(run){if(run.to!==want)run.v.playbackRate=1.8;return}
if(at===want){if(leave&&at)return out();if(at){const v=D['hold_'+at];if(v&&!v.classList.contains('cur'))play(v)}else{seq++;$$('video',X).forEach(v=>v.classList.remove('cur','prev'))}return}
const v=D[at&&want?'pick_'+at+want:at?'back_'+at:'pick_'+want];if(!v)return;
const to=want;run={v,to};if(to)V.dataset.on=to;else delete V.dataset.on;play(v,()=>{if(!run||run.v!==v)return;run=null;at=to;move()})};
const rest=()=>{seq++;at=want=leave='';run=null;delete V.dataset.on;V.classList.remove('leaving');$$('video',X).forEach(v=>{v.pause();v.classList.remove('cur','prev')});if(!calm&&document.body.classList.contains('home'))L.play().catch(()=>{});else L.pause()};
if(!calm)(mouse?['pick_a','pick_b','hold_a','hold_b','pick_ab','pick_ba','back_a','back_b']:['pick_a','pick_b']).forEach(load);
let tm;const aim=(k,ms)=>{clearTimeout(tm);tm=setTimeout(()=>{if(!leave){want=k;move()}},ms)};
$$('.half').forEach(a=>{const k=a.dataset.k;
/* 스쳐 지나갈 때는 움직이지 않도록 잠깐 기다린다 */
a.onpointerenter=e=>{if(e.pointerType==='mouse')aim(k,90)};a.onpointerleave=e=>{if(e.pointerType==='mouse')aim('',160)};
a.onfocus=()=>{if(a.matches(':focus-visible'))aim(k,0)};a.onblur=()=>aim('',160);
a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||calm||!D['pick_'+k])return;e.preventDefault();if(leave)return;clearTimeout(tm);leave=a.hash;want=k;
/* 이미 다가가 있으면 바로, 아니면 다가간 뒤 넘어간다 */
move();setTimeout(()=>{if(leave===a.hash)out()},2200)}});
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
