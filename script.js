(function(){var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img');
document.querySelectorAll('.gallery img,.p-hero img').forEach(function(i){i.addEventListener('click',function(){im.src=i.src;im.alt=i.alt;lb.hidden=false;document.body.style.overflow='hidden';});});
function close(){lb.hidden=true;im.src='';document.body.style.overflow='';}
lb.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});})();
(function(){var el=document.getElementById('intro');if(!el)return;var seen=false;
try{seen=sessionStorage.getItem('introSeen')==='1';}catch(e){}
function done(){el.classList.add('gone');document.body.style.overflow='';try{sessionStorage.setItem('introSeen','1');}catch(e){}setTimeout(function(){el.remove();},900);}
if(seen){el.remove();return;}
document.body.style.overflow='hidden';
var v=el.querySelector('video');v.addEventListener('ended',done);el.querySelector('.intro-skip').addEventListener('click',done);
setTimeout(done,9000);})();
(function(){
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var reveals=[].slice.call(document.querySelectorAll('.reveal'));
var stack=document.querySelector('.stack'), simgs=stack?[].slice.call(stack.querySelectorAll('img')):[];
var pb=document.querySelector('.pbanner'), pc=pb&&pb.querySelector('.pb-card');
var tilts=[[-3,0,0],[4,10,-6],[-6,-12,8]];
function clamp(v){return Math.max(0,Math.min(1,v));}
function tick(){
  var vh=innerHeight;
  reveals.forEach(function(r){var b=r.getBoundingClientRect();var t=rm?1:clamp((vh*0.85-b.top)/(b.height+vh*0.35));
    var ws=r.querySelectorAll('.w'),n=Math.round(t*ws.length);for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',i<n);});
  if(simgs.length){var b=stack.getBoundingClientRect();var t=clamp((vh*0.9-b.top)/(vh*1.1));var front=Math.min(simgs.length-1,Math.floor(t*simgs.length));
    simgs.forEach(function(im,i){var d=i-front;var tl=tilts[i%tilts.length];
      if(d<0){im.style.opacity=0;im.style.transform='translate(-8%,-30%) rotate(-12deg)';im.style.zIndex=0;}
      else{im.style.opacity=1;im.style.zIndex=10-d;im.style.transform='translate('+(d*tl[1]*.4)+'px,'+(d*tl[2])+'px) rotate('+(d===0?tl[0]*.4:tl[0])+'deg)';}});}
  if(pc){var b=pb.getBoundingClientRect();var t=rm?1:clamp(-b.top/(b.height-vh));
    var w=50+50*clamp(t*1.6);pc.style.setProperty('--w',w+'%');pc.style.setProperty('--h',(52+33*clamp(t*1.6))+'vh');
    pc.style.borderRadius=(22-12*clamp(t*1.6))+'px';pc.style.setProperty('--o',clamp((t-0.35)*2.5));}
}
var q=false;addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(function(){q=false;tick();});}},{passive:true});
addEventListener('resize',tick);tick();
})();
