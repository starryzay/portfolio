// A repeatable tile of fine curled wool fibres with a short, directional nap.
(()=>{
let seed=5829;
const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
const tile=document.createElement('canvas'),s=640;tile.width=tile.height=s;
const c=tile.getContext('2d');c.lineCap='round';
for(let j=0;j<53000;j++){
const x=rand()*s,y=rand()*s,t=rand()*5+Math.sin(x*Math.PI/64)*.55+Math.cos(y*Math.PI/40)*.6,l=3+rand()*10,dx=l*Math.cos(t),dy=l*Math.sin(t),bend=rand()-.5;
c.lineWidth=.5+rand()*1.8;
c.strokeStyle=rand()>.47?'rgba(255,252,244,.41)':'rgba(118,72,35,.115)';
for(const a of [x,...(x<20?[x+s]:x>s-20?[x-s]:[])])for(const b of [y,...(y<20?[y+s]:y>s-20?[y-s]:[])]){
c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+dx*.5-dy*bend,b+dy*.5+dx*bend,a+dx,b+dy);c.stroke()
}}
document.documentElement.style.setProperty('--wool','url('+tile.toDataURL()+')')
})();
// Matte stock: fixed fine grain and sparse paper fibres.
(()=>{
let seed=39;const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
const tile=document.createElement('canvas');tile.width=tile.height=256;
const c=tile.getContext('2d'),img=c.createImageData(256,256);
for(let i=0;i<img.data.length;i+=4){
const v=rand()<.49?62:255;
img.data.set([v,v*.97,v*.94,rand()*24],i)
}
c.putImageData(img,0,0);
for(let i=0;i<2100;i++){
let x=rand()*256,y=rand()*256;
c.strokeStyle=rand()<.5?'#80583915':'#ffffff90';c.lineWidth=.8;
c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*9-4,y+rand()*5-2);c.stroke()
}
document.documentElement.style.setProperty('--paper','url('+tile.toDataURL()+')')
})();
// A separate embossed stock for the large memo sheets only.
(()=>{
const tile=document.createElement('canvas');tile.width=tile.height=256;
const ctx=tile.getContext('2d');let seed=89;
const rnd=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
for(let j=0;j<6200;j++){
const x=rnd()*256,y=rnd()*256,a=rnd()*Math.PI,r=.7+rnd()*2.4;
for(const light of [false,true]){
ctx.fillStyle=light?'rgba(255,255,255,.65)':'rgba(108,72,46,.14)';
ctx.beginPath();ctx.ellipse(x+(light?.46:0),y+(light?.86:0),r,r*.54,a,0,Math.PI*2);ctx.fill()
}}
document.documentElement.style.setProperty('--stock','url('+tile.toDataURL()+')')
})();
