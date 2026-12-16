// Keep each original 50-word block intact when filtering the exam lists.
const meanings={hook:'釣り針',account:'口座',alarm:'警報',appointment:'予約',channel:'チャンネル',contact:'連絡',director:'映画監督',forehead:'額（ひたい）',globe:'地球儀',horn:'角（つの）',instrument:'楽器',performance:'公演',stock:'在庫',worm:'ミミズ',accent:'なまり',collection:'コレクション',flight:'飛行機の便',lock:'錠',patient:'患者',principal:'校長',relative:'親戚',rent:'家賃',thunder:'雷鳴'}
const clues={channel:'a number on your TV',globe:'a round model of Earth',instrument:'a guitar or a violin',horn:"a point on a rhino's head",customer:'a person buying something',marriage:'two people becoming a family',worm:'a long, thin creature in soil'}
const exams=[grade1,grade2]
const banks=exams.map(rows=>rows.flatMap(([w,j,k,h],index)=>{
 if(k!=='noun'||!nounHints.has(w))return []
 return [{w,j:meanings[w]||j,k,h:'Think of '+(clues[w]||h)+'.',block:Math.floor(index/50)}]
}))
banks.push(accounting)
const titles=['全商英検 1級','全商英検 2級','簿記・会計用語']
let category=0,chosen=[],draft=0,picks=[]
const blocksFor=i=>Math.ceil(exams[i].length/50)
const blockCount=(i,b)=>banks[i].filter(x=>x.block===b).length
const pool=(i=category,selected=chosen)=>banks[i].filter(x=>!selected.length||selected.includes(x.block))
const summary=()=>titles[category]+(category<2?'　'+(!chosen.length?'全範囲':chosen.length<4?'B'+chosen.map(x=>x+1).join('・') :chosen.length+'ブロック'):'')
function closeMenu(){let x=document.querySelector('header button');x.textContent='閉じる';x.onclick=home}
function ranges(){
view('<div class="rangeTitle">出題範囲を選ぶ　<small>名詞限定</small></div><div class="categories">'+titles.map((t,i)=>'<button class="'+(category===i?'selected':'')+'" onclick="choose('+i+')">'+t+'<small>'+banks[i].length+(i<2?'語　ブロック選択 ›':'問　帳簿・決算など')+'</small></button>').join('')+'</div>',btn('← ホーム','home()'),'ランダム出題')
closeMenu()}
function choose(i){draft=i;picks=i===category?chosen.slice():[];if(i<2)blocks();else applyRange()}
function applyRange(){category=draft;chosen=picks.slice().sort((a,b)=>a-b);home()}
function toggle(i){picks=i<0?[]:picks.includes(i)?picks.filter(v=>v!==i):picks.concat(i);if(picks.length===blocksFor(draft))picks=[];blocks()}
function blocks(){
let size=blocksFor(draft)
view('<div class="rangeTitle">'+titles[draft]+'　<small>複数選択可</small></div><button class="all '+(!picks.length?'selected':'')+'" onclick="toggle(-1)">全ブロック</button><div class="blocks">'+Array.from({length:size},(_,i)=>'<button aria-pressed="'+picks.includes(i)+'" class="'+(picks.includes(i)?'selected':'')+'" onclick="toggle('+i+')">B'+(i+1)+'<small>'+(50*i+1)+'〜'+(50*i+50)+' ・ '+blockCount(draft,i)+'語</small></button>').join('')+'</div>',btn('← 戻る','ranges()')+btn(pool(draft,picks).length+'語で決定','applyRange()','go'),'ランダム出題')
closeMenu()}
