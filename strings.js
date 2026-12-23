/* 단서판의 빨간 실. 구역의 data-lines="a>b b>c"를 읽어 data-knot 쪽지끼리 잇는다 */
(function(){
  var NS='http://www.w3.org/2000/svg',seen={},all=[];
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function make(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e;}
  // 마주 보는 가장자리에 핀을 꽂아 사진과 글을 가리지 않는다
  function ends(a,b){
    var side=b.left>=a.right-12?1:a.left>=b.right-12?-1:0, cy=function(r){return r.top+r.height/2;};
    if(side&&Math.abs(cy(a)-cy(b))<Math.max(a.height,b.height)*.6)
      return side>0?[[a.right-7,cy(a)],[b.left+7,cy(b)]]:[[a.left+7,cy(a)],[b.right-7,cy(b)]];
    return [[a.left+a.width/2,a.bottom-7],[b.left+b.width/2,b.top+7]];
  }
  function draw(){
    all.forEach(function(l){l.svg.remove();}); all=[];
    [].forEach.call(document.querySelectorAll('[data-lines]'),function(board){
      var list=(innerWidth<=860&&board.getAttribute('data-lines-sm'))||board.getAttribute('data-lines'), o=board.getBoundingClientRect();
      list.split(' ').forEach(function(id){
        var k=id.split('>'),A=board.querySelector('[data-knot="'+k[0]+'"]'),B=board.querySelector('[data-knot="'+k[1]+'"]');
        if(!A||!B)return;
        var e=ends(A.getBoundingClientRect(),B.getBoundingClientRect()),p=e[0],q=e[1];
        var x=Math.min(p[0],q[0])-20,y=Math.min(p[1],q[1])-20,w=Math.abs(p[0]-q[0])+40,h=Math.abs(p[1]-q[1])+60;
        var s=make('svg',{'class':'string',width:w,height:h,'aria-hidden':'true'},board);
        s.style.left=(x-o.left)+'px'; s.style.top=(y-o.top)+'px';
        var a=[p[0]-x,p[1]-y],b=[q[0]-x,q[1]-y],sag=Math.min(24,Math.abs(a[0]-b[0])*.08);
        var line=make('path',{d:'M'+a+'Q'+[(a[0]+b[0])/2,(a[1]+b[1])/2+sag]+' '+b},s);
        [a,b].forEach(function(c){make('circle',{cx:c[0],cy:c[1],r:6.5},s);make('circle',{cx:c[0]-2,cy:c[1]-2,r:1.8,'class':'shine'},s);});
        if(!still&&!seen[id]){var L=line.getTotalLength();line.style.strokeDasharray=L;line.style.strokeDashoffset=L;}
        all.push({id:id,svg:s,line:line});
      });
    });
    show();
  }
  function show(){
    all.forEach(function(l){
      if(seen[l.id]||l.svg.getBoundingClientRect().top>innerHeight*.8)return;
      seen[l.id]=1; l.line.getBoundingClientRect(); l.line.style.strokeDashoffset=0;
      setTimeout(function(){l.line.style.strokeDasharray='none';},1100);
    });
  }
  addEventListener('scroll',show,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(draw).observe(document.getElementById('top')); else addEventListener('resize',draw);
  addEventListener('load',draw); draw();
})();
