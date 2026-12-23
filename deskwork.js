function deskDemo(print){
 const text='<p class="skill"><b>資料整合</b>為了讓同事核對人事費差額時不用來回翻找，我把三份資料整成一張總表，並排列出原薪、調整後金額與差額。</p><p class="skill"><b>資料辨識</b>我用不同底色區分案件資料、核銷與追蹤欄位，方便同事快速確認案件進度。</p><p class="skill"><b>作業效率</b>我用快捷鍵查找資料，再用 Excel 公式彙總每月差額，減少逐筆查找與重複計算。</p><p class="skill"><b>視覺輔助</b>查閱網頁時，我用瀏覽器外掛調整倍率。核對報表時，則用 Windows 放大鏡讓欄名、格線和數字一起放大。</p>';
 const key='<img class="shortcut" src="key.png" alt="Windows 鍵加上加號鍵">';
 if(print)return text+'<div class="sideBy"><div>一般畫面<img src="normal.jpg" alt="一般畫面"></div>'+key+'<div>放大後<img src="magnified.jpg" alt="放大後"></div></div>';
 return text+`<div class="deskDemo"><div class="screenShot"><img src="normal.jpg" alt="Excel 一般畫面"><img class="zoomed" src="magnified.jpg" alt="Windows 放大鏡畫面" hidden></div>
 <button class="switchZoom" aria-pressed="false" aria-label="切換 Windows 放大鏡示範">${key}<span>點按鍵帽，查看放大畫面</span></button><small aria-live="polite">一般畫面 · 實機拍攝節錄</small></div>`
}
function bindDesk(){
 const frame=bodyText.querySelector('.screenShot'),btn=bodyText.querySelector('.switchZoom'),img=frame.lastElementChild,info=bodyText.querySelector('.deskDemo small');
 let on=false,where=.5,drag;
 function move(v){where=Math.min(1,Math.max(0,v));frame.scrollLeft=where*(frame.scrollWidth-frame.clientWidth)}
 btn.onclick=()=>{on=!on;btn.setAttribute('aria-pressed',on);frame.firstElementChild.hidden=on;img.hidden=!on;frame.classList.toggle('pan',on);frame.tabIndex=on?0:-1;btn.querySelector('span').textContent=on?'再按一次，回到一般畫面':'點按鍵帽，查看放大畫面';info.textContent=on?'已放大 · 移動滑鼠或左右滑動查看欄位':'一般畫面 · 實機拍攝節錄';move(.5)};
 frame.onpointerdown=e=>{if(on){drag=[e.clientX,where];frame.setPointerCapture(e.pointerId)}};
 frame.onpointerup=frame.onpointercancel=()=>drag=null;
 frame.onpointermove=e=>{if(!on)return;if(drag)move(drag[1]+(drag[0]-e.clientX)/Math.max(1,frame.scrollWidth-frame.clientWidth));else if(e.pointerType==='mouse')move((e.clientX-frame.getBoundingClientRect().left)/frame.clientWidth)};
 frame.onkeydown=e=>{if(on&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();move(where+(e.key==='ArrowLeft'?-.18:.18))}}
}
