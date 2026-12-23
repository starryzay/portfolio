const lines=(count=2)=>'<div class="ink">'+Array.from({length:count},(_,j)=>'<i style="width:'+(j===count-1?'63':'100')+'%"></i>').join('')+'</div>';
const field=(s,n=1)=>'<div class="field"><span>'+s+'：</span>'+lines(n)+'</div>';
const topFile='<div class="refnum">檔　　號：　　　　　　<br>保存年限：　　　　　　</div>';
const form=(inner)=>'<div class="officialPaper"><div class="binding">裝<span>訂</span>線</div>'+topFile+inner+'<div class="pageMark">第 1 頁，共 1 頁</div></div>';
const samples=[
['簽',form('<div class="sigTitle"><span>簽</span>　於　業務單位 <small>日期：　年　月　日</small></div>'+field('主旨',3)+'<div>說明：</div>'+[1,2,3].map((n,i)=>'<div class="itemrow">'+'一二三'[i]+'、'+lines(i===1?3:2)+'</div>').join('')+field('擬辦',2)+'<div class="meet">會辦單位：</div><div class="approval"><div>承辦單位</div><div>會辦單位</div><div>決行</div></div>')],
['函稿',form('<div class="agency">○○○○　函（稿）</div><div class="contacts">'+['地址','承辦人','電話','電子信箱'].map(s=>field(s)).join('')+'</div>'+field('受文者')+'<div class="routing">'+['發文日期','發文字號','速別','密等及解密條件或保密期限','附件'].map(s=>field(s)).join('')+'</div>'+field('主旨',2)+'<div>說明：</div><div class="itemrow">一、'+lines(2)+'</div><div class="itemrow">二、'+lines(3)+'</div><div class="routing">'+field('正本')+field('副本')+'</div>')],
];
