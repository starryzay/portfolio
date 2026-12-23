(async()=>{
 const targets=[...document.querySelectorAll('.name,#board .note,.pc')];
 if(!targets.length||matchMedia('print').matches)return;
 const layer=document.createElement('div');
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:999;opacity:0;transition:opacity .32s';
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)layer.style.transition='none';
 const controller=new AbortController(),opts={signal:controller.signal};
 function end(){
  controller.abort();layer.style.opacity=0;
  setTimeout(()=>layer.remove(),340)
 }
 for(const event of ['pointerdown','keydown','click','scroll','beforeprint','pagehide'])window.addEventListener(event,end,{...opts,capture:true,once:true});
 if(document.readyState!=='complete')await new Promise(r=>window.addEventListener('load',r,{once:true}));
 await document.fonts.ready;
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 if(controller.signal.aborted)return;
 function draw(){
  const shapes=targets.map(el=>{
   const r=el.getBoundingClientRect(),m=new DOMMatrix(getComputedStyle(el).transform);
   const x=r.left+r.width/2,y=r.top+r.height/2,w=el.offsetWidth+12,h=el.offsetHeight+12;
   return '<rect transform="translate('+x+' '+y+') rotate('+Math.atan2(m.b,m.a)*180/Math.PI+')" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="13"/>'
  }).join('');
  const c=document.querySelector('.cal').getBoundingClientRect();
  const desk=c.right<innerWidth*.53 && c.top<innerHeight-60;
  layer.innerHTML='<svg width="100%" height="100%"><defs><mask id="guideCut"><rect width="100%" height="100%" fill="white"/><g fill="black">'+shapes+'</g></mask></defs><rect width="100%" height="100%" fill="#211c30" opacity=".40" mask="url(#guideCut)"/><g fill="none" stroke="#fff9ec" stroke-width="2">'+shapes+'</g></svg>'+
   '<span style="position:absolute;white-space:nowrap;transform:translate(-50%,-50%);font:bold clamp(15px,1.55vw,20px) system-ui;color:white;text-shadow:0 1px 3px #211c30,0 0 6px #211c30;'+(desk?'left:'+(c.left+c.width/2)+'px;top:'+Math.min(c.top+c.height*.46,innerHeight-40)+'px':'left:50%;top:calc(100% - 48px - env(safe-area-inset-bottom));background:#393348ed;padding:9px 18px;border-radius:24px')+'">點選亮起的區域，查看內容</span>';
 }
 draw();document.body.append(layer);
 window.addEventListener('resize',draw,opts);
 requestAnimationFrame(()=>{if(!controller.signal.aborted)layer.style.opacity=1});
 setTimeout(end,4200);
})();
