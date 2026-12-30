(() => {
'use strict';
const topics = [
 ['🪟','光圈：相機的小窗戶','光圈像一扇小窗。窗開大，光跑進來比較多；窗開小，光跑進來比較少。','F 數字小，窗戶大；F 數字大，窗戶小。','F2.8 的開口比 F8 大。其他條件相近時，F2.8 也比較容易讓背景模糊。','F2.8 和 F8，誰的窗戶比較大？','F2.8！'],
 ['🐰','快門：相機眨眼睛','快快眨一下，比較容易拍清楚跑步的人；慢慢眨，動的東西可能留下拖影。','快快拍，動作停；慢慢拍，會拖影。','1/500 秒比 1/60 秒快。安全快門主要減少手震，不能保證移動的人清楚。','想拍清楚跑步的狗狗，要快還是慢？','先試快快的快門，例如 1/500 秒。'],
 ['☀️','ISO：照片的亮亮按鈕','光圈和快門不變時，ISO 調高，照片看起來會變亮；但也可能出現更多小點點。','ISO 調高高，照片亮亮，小點點可能變多。','ISO 400 → 800，畫面通常亮一檔；實際雜訊還跟相機和光線有關。','照片太暗，其他設定不變，ISO 可以怎麼調？','可以試著調高。'],
 ['🎨','白平衡：幫照片調顏色','在同一盞燈下，調整相機的 K 數字，就像調整照片的冷暖。','相機 K 調高，畫面偏暖；K 調低，畫面偏冷。','環境 5600K、相機設 3200K，畫面偏藍。相機設定接近光源時，白色較中性。','在一樣的燈光下，想讓照片更藍，K 調高還調低？','調低！'],
 ['⚖️','曝光換算：蹺蹺板','照片變暗一點，可以想辦法從別的地方補亮。少幾格，就試著補幾格。','少兩檔，想辦法補兩檔。','F5.6 → F11 少兩檔；1/125 → 1/60 補一檔，ISO 400 → 800 再補一檔。亮度相近，拖影與景深仍可能不同。','少兩檔，補一檔加一檔，補回幾檔？','兩檔。'],
 ['🎛️','拍攝模式：誰幫誰？','想管背景，就自己選光圈；想管跑步的人，就自己選快門。','想管背景用 A，想管動作用 S。','A／Av：自己選光圈，相機配快門。S／Tv：自己選快門，相機配光圈。M：自己控制光圈與快門。','想決定光圈，選 A 還是 S？','A／Av 光圈優先。'],
 ['🧩','解析度：照片有多少小格子','把畫面想成很多小格子拼起來。格子越多，通常可以記錄更多細節。','解析度，看畫面有多少小格。','HD：1280×720；Full HD：1920×1080；QHD：2560×1440；UHD 4K：3840×2160。考卷把 QHD 稱為 2K，實務上的 2K 也可能指 2048×1080。','Full HD 是 1920×1080 還是 1280×720？','1920×1080。'],
 ['📚','幀率與慢動作：翻翻書','一秒出現幾張畫面，就是幀率。60 fps 拍的影片，用 30 fps 一格一格播放，可以慢一半。','fps 看一秒幾張；60 用 30 播，慢一半。','1080 60p：1920×1080、每秒 60 格、逐行掃描。180° 快門時間約為 1 ÷（幀率×2）：30 fps 約 1/60 秒。','60 fps 用 30 fps 逐格播放，速度變多少？','變成一半！'],
 ['🚶','運鏡：先看腳有沒有走','想像相機是一個人。腳不動、頭左右轉叫 Pan；腳不動、頭上下轉叫 Tilt。','頭左右是 Pan；頭上下是 Tilt。','Dolly 是相機前後走；Truck 是左右走；Zoom 是相機不走、鏡頭改變焦距。','相機不移動，只從左轉向右，是什麼？','Pan，橫搖。'],
 ['🖼️','景別：畫面裝下多少東西','拍到很多環境是遠景；人從頭到腳是全身景；腰部以上是中景；只拍眼睛是大特寫。','遠景看環境，中景看人，特寫看細節。','第一人稱視角稱 POV；景別是在說畫面拍到多大範圍。','只拍眼睛的細節，像哪一種景別？','大特寫！'],
 ['💡','三點打燈：三盞燈幫忙','主光照亮臉；補光讓暗暗的那一邊亮一點；背光幫人物畫出輪廓。','主光照臉，補光補暗，背光畫輪廓。','補光通常比主光弱。燈的位置可依拍攝目的調整；試卷以遠側主光、約 45 度為示例。','哪盞燈幫忙照亮暗暗的一邊？','補光。'],
 ['🕶️','ND 與偏光鏡：鏡頭的好朋友','ND 像墨鏡，讓進來的光變少；偏光鏡可以在適當角度減少水面或玻璃的反光。','ND 減光；偏光鏡減少部分反光。','一體式攝錄影機的 GAIN 與 ISO 都和訊號增益、亮度有關，但單位與操作並不相同。','想讓進到鏡頭的光變少，要找誰？','ND 減光鏡。'],
 ['💾','記憶卡與白板：拍攝前先準備','格式化就像把記憶卡清空，所以要先把重要東西存到別的地方。','要清空，先備份；白板放在人物受光處。','拍攝前可依攝影機流程格式化；手動白平衡先調適當曝光，白板放在主體受光位置。麥克風插拔前關閉幻象電源並降低音量。','格式化記憶卡之前先做什麼？','先備份重要資料！'],
 ['🌊','圖片題：看畫面找線索','水像絲帶，可能是慢快門；背景糊糊的花，可能用大光圈；走廊的線往遠處聚在一起，叫引導線和消失點。','水變絲帶想慢快門，背景糊糊想大光圈。','圖片效果不能只靠單一設定確定；水流常用腳架，背景模糊還受到焦距及拍攝距離影響。','水流看起來像絲帶，先想快門快還是慢？','慢快門。']
];
const host=document.getElementById('friendly-tips');
host.innerHTML=topics.map(([icon,title,body,chant,exam,q,a])=>`<details class="study-card tip-card"><summary><span aria-hidden="true">${icon}</span> ${title}</summary><div class="study-body"><p>${body}</p><p class="tip-chant">💬 ${chant}</p><details class="recall-item"><summary>考試會怎麼考？</summary><p>${exam}</p></details><details class="recall-item"><summary>試著回答：${q}</summary><p><strong>${a}</strong></p></details></div></details>`).join('');
document.getElementById('cheat-list').innerHTML=topics.map(x=>`<li><strong>${x[0]} ${x[1].split('：')[0]}</strong>：${x[3]}</li>`).join('');
const list=document.getElementById('paper-list'),filter=document.getElementById('paper-filter'),progress=document.getElementById('paper-progress'),onlyWrong=document.getElementById('paper-wrong');
const storageKey='camtest-paper-40-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch(_){} let showWrong=false;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(saved));}catch(_){document.getElementById('paper-storage').textContent='目前無法儲存紀錄；這次仍可練習。'}}
function render(){const vals=Object.values(saved); progress.textContent=`已作答 ${vals.length}／${PAPER_QUESTIONS.length} 題・目前答對 ${vals.filter(v=>v.correct).length} 題`;onlyWrong.setAttribute('aria-pressed',String(showWrong));onlyWrong.textContent=showWrong?'顯示全部題目':'只看答錯的題目';const visible=PAPER_QUESTIONS.map((q,i)=>({q,i})).filter(({q,i})=>(filter.value==='全部'||q[0]===filter.value)&&(!showWrong||(saved[i]&&!saved[i].correct)));list.innerHTML=visible.length?visible.map(({q,i})=>{let s=saved[i];return `<article class="paper-question" id="paper-q-${i}"><p class="paper-label">${escapeHtml(q[0])} · 原卷第 ${q[1]} 題</p><h3>${escapeHtml(q[2])}</h3><div class="paper-options">${q[3].map((opt,j)=>`<button type="button" class="paper-option ${s?(j===q[4]?'is-correct':j===s.choice?'is-wrong':''):''}" data-question="${i}" data-choice="${j}">${'ABCD'[j]}. ${escapeHtml(opt)}</button>`).join('')}</div>${s?`<div class="paper-feedback" role="status"><strong>${s.correct?'答對了！':'再記一次'} 答案：${'ABCD'[q[4]]}</strong><p>${escapeHtml(q[5])}</p></div>`:''}</article>`}).join(''):'<p class="paper-empty">這裡目前沒有題目，先去做題目看看！</p>';}
list.addEventListener('click',e=>{const button=e.target.closest('button[data-question]');if(!button)return;const i=Number(button.dataset.question),j=Number(button.dataset.choice);saved[i]={choice:j,correct:j===PAPER_QUESTIONS[i][4]};persist();if(showWrong&&saved[i].correct){showWrong=false;}render();const current=document.getElementById(`paper-q-${i}`);if(current)current.scrollIntoView({block:'nearest'});});
filter.addEventListener('change',render);onlyWrong.addEventListener('click',()=>{showWrong=!showWrong;render()});document.getElementById('paper-reset').addEventListener('click',()=>{if(confirm('確定要清除這 40 題的作答紀錄嗎？')){saved={};persist();render()}});render();
})();
