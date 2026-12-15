/* Лендинг психолога: параллакс, панель звонка, слайдеры */
(function(){
 var ar=document.getElementById('ar');
 if(ar&&matchMedia('(hover:hover)').matches)document.addEventListener('mousemove',function(e){
  var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  ar.querySelectorAll('.arch').forEach(function(a){a.style.transform='translate('+x*a.dataset.d+'px,'+y*a.dataset.d+'px)'});
 });
 var bar=document.getElementById('bar');
 function sc(){bar.classList.toggle('on',scrollY>520)}addEventListener('scroll',sc,{passive:true});sc();
 document.querySelectorAll('[data-sl]').forEach(function(w){
  var t=w.querySelector('[data-trk]'),cs=t.children,d=w.querySelector('.dots'),p=w.querySelector('.pv'),n=w.querySelector('.nx');
  function pos(i){return cs[i].offsetLeft-4}
  function up(){var i=0,m=1e9;for(var k=0;k<cs.length;k++){var x=Math.abs(pos(k)-t.scrollLeft);if(x<m){m=x;i=k}}
   [].forEach.call(d.children,function(e,k){e.classList.toggle('on',k===i)});
   p.disabled=t.scrollLeft<4;n.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4}
  for(var i=0;i<cs.length;i++){(function(i){var s=document.createElement('button');s.setAttribute('aria-label','Слайд '+(i+1));s.onclick=function(){t.scrollTo({left:pos(i),behavior:'smooth'})};d.appendChild(s)})(i)}
  function st(){return cs[1].offsetLeft-cs[0].offsetLeft}
  p.onclick=function(){t.scrollBy({left:-st(),behavior:'smooth'})};n.onclick=function(){t.scrollBy({left:st(),behavior:'smooth'})};
  t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up();
 });
})();
