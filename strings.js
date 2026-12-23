/* 검증 1·2·3 → 문제 정의 → 제안을 잇는 단서 선 */
(function(){
  var main=document.getElementById('top'); if(!main)return;
  var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
  svg.id='strings'; svg.setAttribute('aria-hidden','true'); main.appendChild(svg);
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide=[['p1','problem'],['p2','problem'],['p3','problem'],['problem','idea']];
  var narrow=[['p1','p2'],['p2','p3'],['p3','problem']];
  var seen={}, lines=[];
  function el(k){return document.querySelector('[data-knot="'+k+'"]');}
  // 나가는 선은 쪽지 아래 핀에서, 들어오는 선은 위쪽에서 시작해 글자를 가리지 않는다
  function pin(k,out){var m=main.getBoundingClientRect(),n=el(k),r=n.getBoundingClientRect(),y=out?r.bottom-9:r.top+(n.classList.contains('kn')?0:16);return [r.left-m.left+r.width/2,y-m.top];}
  function draw(){
    // 페이지 전체가 아니라 선이 지나는 구간만 그린다
    var top=pin('p1')[1]-40,h=pin('idea')[1]-top+40;
    svg.setAttribute('width',main.clientWidth); svg.setAttribute('height',h); svg.style.top=top+'px';
    svg.textContent=''; lines=[];
    (innerWidth>860?wide:narrow).forEach(function(p){
      var a=pin(p[0],1),b=pin(p[1]);a[1]-=top;b[1]-=top;var e=document.createElementNS(NS,'path');
      var sag=Math.min(26,Math.abs(b[0]-a[0])*.06);
      e.setAttribute('d','M'+a+'Q'+[(a[0]+b[0])/2,(a[1]+b[1])/2+sag]+' '+b);
      svg.appendChild(e);
      var id=p.join('-'),L=e.getTotalLength();
      if(!still&&!seen[id]){e.style.strokeDasharray=L;e.style.strokeDashoffset=L;}
      lines.push({id:id,e:e,y:a[1]+top});
    });
    show();
  }
  function show(){
    var bottom=innerHeight*.72-main.getBoundingClientRect().top;
    lines.forEach(function(l){if(!seen[l.id]&&l.y<bottom){seen[l.id]=1;l.e.getBoundingClientRect();l.e.style.strokeDashoffset=0;setTimeout(function(){l.e.style.strokeDasharray='none';},1300);}});
  }
  addEventListener('scroll',show,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(draw).observe(main); else addEventListener('resize',draw);
  addEventListener('load',draw); draw();
})();
