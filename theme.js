(function(){
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var h=document.querySelector('.hero h1');
if(h){
 var t=document.createElement('div');t.className='typed';h.insertAdjacentElement('afterend',t);
 var roles=['AI Engineer','Data Engineer','LLM Evaluation','Python Builder'];
 if(rm){t.textContent=roles[0];}
 else{
  var ri=0,ci=0,del=false;
  (function tick(){
   var w=roles[ri];ci+=del?-1:1;t.textContent=w.slice(0,ci);
   var d=del?45:90;
   if(!del&&ci===w.length){del=true;d=1400;}
   else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300;}
   setTimeout(tick,d);
  })();
 }
}
var ov=document.getElementById('overview');
if(ov){
 var s=document.createElement('div');s.className='stats';
 var data=[[3,'+','years of experience'],[71913,'','job records cleaned in one pipeline'],[10000,'+','NLP samples prepared'],[50,'+','users on a live app']];
 s.innerHTML=data.map(function(d){return '<div class="stat"><b data-n="'+d[0]+'" data-s="'+d[1]+'">0</b><span>'+d[2]+'</span></div>';}).join('');
 ov.parentNode.insertBefore(s,ov);
}
function count(el){
 var n=+el.dataset.n,sfx=el.dataset.s;
 if(rm){el.textContent=n.toLocaleString()+sfx;return;}
 var st=null;
 function f(ts){if(!st)st=ts;var p=Math.min((ts-st)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString()+sfx;if(p<1)requestAnimationFrame(f);}
 requestAnimationFrame(f);
}
var els=document.querySelectorAll('.card,.grp,.job,.stat,h2,.lead');
els.forEach(function(e){e.classList.add('rv');});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add('in');var b=e.target.querySelector('[data-n]');if(b)count(b);io.unobserve(e.target);}
});},{threshold:.15});
els.forEach(function(e){
 if(rm){e.classList.add('in');var b=e.querySelector('[data-n]');if(b)count(b);}
 else io.observe(e);
});
if(!rm&&window.matchMedia('(hover:hover)').matches){
 document.querySelectorAll('.card').forEach(function(c){
  c.addEventListener('mousemove',function(e){
   var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform='perspective(800px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg) translateY(-4px)';
  });
  c.addEventListener('mouseleave',function(){c.style.transform='';});
 });
}
})();
