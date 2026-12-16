const phrases=`give up|あきらめる|It means to stop trying.
look for|探す|You do this when you lose your keys.
pick up|拾い上げる|You lift something from the ground.
try on|試着する|You check if clothes fit before buying them.
take out|取り出す|You remove something from a bag.
throw away|捨てる|You put something in the trash.
get off|降りる|You leave a bus at your stop.
stay up|起きている|You don't go to bed until late.
hang up|電話を切る|You end a phone call.
turn on|電源を入れる|You do this to a light when it gets dark.
get on|乗る|You board a train.
get along with|仲良くやっていく|You have a good relationship with someone.
get up|起きる|You leave your bed in the morning.
hear from|連絡をもらう|You receive a message from someone.
put away|片付ける|You return something to its usual place.
put on|身に着ける|You do this with a coat before going outside.
use up|使い切る|You finish something and none is left.
wake up|目を覚ます|You stop sleeping.
watch out|気をつける|You say this to warn someone of danger.
look after|世話をする|It means to take care of someone.
take care of|世話をする|It means to look after someone.
find out|知る・突き止める|You discover the truth.
take off|脱ぐ|You do this to your shoes at the door.
stand for|表す|The U in USA means United.
look up|調べる|You search for a word in a dictionary.
fall asleep|眠りに落ちる|You start sleeping.
catch a cold|風邪をひく|You get sick and start sneezing.
get lost|道に迷う|You can't find your way.
make a decision|決める|You choose between options.
take part in|参加する|It means to participate in something.`.split('\n').map(s=>{const [w,j,h]=s.split('|');return {w,j,h,k:'phrase'}})
const banks=[grade1,grade2].map(rows=>rows.map(([w,j,k,h])=>({w,j,k,h:'Think of '+h+'.'})))
banks.push(accounting,phrases)
const titles=['全商英検 1級','全商英検 2級','簿記・会計用語','まとまりで覚える表現']
let category=0,chosen=[],draft=0,picks=[]
const pool=()=>banks[category].filter((_,i)=>!chosen.length||chosen.includes(Math.floor(i/50)))
const summary=()=>titles[category]+(category<2?'　'+(!chosen.length?'全範囲':chosen.length<4?'B'+chosen.map(x=>x+1).join('・') :chosen.length+'ブロック'):'')
function closeMenu(){let x=document.querySelector('header button');x.textContent='閉じる';x.onclick=home}
function ranges(){
view('<div class="rangeTitle">出題範囲を選ぶ</div><div class="categories">'+titles.map((t,i)=>'<button class="'+(category===i?'selected':'')+'" onclick="choose('+i+')">'+t+'<small>'+banks[i].length+(i<2?'語　ブロック選択 ›':i===2?'問　帳簿・決算など':'問　英語表現')+'</small></button>').join('')+'</div>',btn('← ホーム','home()'),'ランダム出題')
closeMenu()}
function choose(i){draft=i;picks=i===category?chosen.slice():[];if(i<2)blocks();else applyRange()}
function applyRange(){category=draft;chosen=picks.slice().sort((a,b)=>a-b);home()}
function toggle(i){picks=i<0?[]:picks.includes(i)?picks.filter(v=>v!==i):picks.concat(i);if(picks.length===banks[draft].length/50)picks=[];blocks()}
function blocks(){
let size=banks[draft].length/50
view('<div class="rangeTitle">'+titles[draft]+'　<small>複数選択可</small></div><button class="all '+(!picks.length?'selected':'')+'" onclick="toggle(-1)">全ブロック</button><div class="blocks">'+Array.from({length:size},(_,i)=>'<button aria-pressed="'+picks.includes(i)+'" class="'+(picks.includes(i)?'selected':'')+'" onclick="toggle('+i+')">B'+(i+1)+'<small>'+(50*i+1)+'〜'+(50*i+50)+'</small></button>').join('')+'</div>',btn('← 戻る','ranges()')+btn((picks.length||size)*50+'語で決定','applyRange()','go'),'ランダム出題')
closeMenu()}
