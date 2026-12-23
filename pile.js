const pile=document.getElementById('pile');
const arrangement=[
[0,2,11,24,8,-10],[1,62,28,-20,67,12],[3,36,78,-16,42,16],[0,75,60,13,74,-8],
[1,2,56,7,-18,36],[0,47,0,16,34,-6],[1,77,3,10,61,0],[0,11,38,-12,1,61],
[2,7,73,10,6,84],[3,81,72,-9,76,80],[2,25,4,-8,3,0],[0,67,81,8,48,86]];
let lastMode=-1;
function scatterPapers(){
const rand=(a,b)=>a+Math.random()*(b-a);
const mode=lastMode<0?Math.floor(rand(0,3)):(lastMode+1+Math.floor(rand(0,2)))%3;
lastMode=mode;
const jitter= [6,12,19][mode];
const pools=[[0,0,0,0,0,1,1,1],[2,2,3,3]];
const group=document.createDocumentFragment();
arrangement.forEach(([type,x,y,a,mx,my],i)=>{
const pool=pools[type<2?0:1];
const kind=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
const el=document.createElement('div');
el.className='loosePage type'+kind;
const flipped=mode===1;
const left=flipped? (type<2?70:84)-x:x;
const mobileLeft=flipped?(type<2?35:61)-mx:mx;
const angle=(flipped?-a:a)*(mode===0?.52:1)+rand(-jitter,jitter);
el.style.cssText='--x:'+(left+rand(-4,4))+'%;--y:'+(y+rand(-5,4))+'%;--angle:'+angle+'deg;--mobilex:'+(mobileLeft+rand(-6,6))+'%;--mobiley:'+(my+rand(-4,3))+'%;--delay:'+Math.round(rand(0,260))+'ms;--fly:'+(left<40?-1:1)*rand(32,92)+'px;z-index:'+((type<2?0:10)+Math.floor(rand(0,8)));
el.innerHTML=kind<2?samples[kind][1]:kind===2?'<div style="height:9em"></div>':'<div class="blank tall"></div>';
group.append(el);
});
pile.replaceChildren(group);
}
function fan(dir){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
Array.from(pile.children).forEach((el,i)=>{
if(i%3===1)return;
el.animate([{translate:'0px 0px'},{translate:(dir*(i%2?12:-15))+'px -6px'},{translate:'0px 0px'}],{duration:390,delay:i*11,easing:'ease-in-out'})
})
}
