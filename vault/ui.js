const app=document.getElementById('app'),pop=document.getElementById('pop'),key='gig.vault.v1'
let s,side=5,level=1,minutes=15,mode='home',map,marks=[],viewing=false
try{s=JSON.parse(localStorage.getItem(key))}catch{}
const btn=(label,action,c='',disabled=false)=>`<button class="${c}" onclick="${action}" ${disabled?'disabled':''}>${label}</button>`
const row=(...xs)=>'<div class="row">'+xs.join('')+'</div>'
const closePopup=()=>pop.close()
const back=btn('閉じる','pop.close()','wide')
const format=c=>c.match(/.../g).join(' ')
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function show(h){pop.innerHTML=h;if(!pop.open)pop.showModal();pop.scrollTop=0}
function panel(h){closePopup();app.innerHTML='<section class="panel">'+h+'</section>'}
const lessonLine=(label,text,color='')=>`<div class="ruleLine"><b class="${color}">${label}</b><span>${text}</span></div>`
const sample=['flight','pillow','baggage','soil']
function miniBoard(open=[],secret=false){
 return '<div class="sample">'+sample.map((word,i)=>{
  const visible=secret||open.includes(i)
  const role=[0,1,0,2][i]
  const content=word+'<small>'+(visible?types[role]:'？')+'</small>'
  return secret?'<div class="r'+role+'">'+content+'</div>':btn(content,'tryVault('+i+')',visible?'r'+role:'sealed',visible)
 }).join('')+'</div>'
}
const steps=[
 ['ゲームの目的','自分の色の金庫を全部開けよう',
 '金庫に見えるのは英単語だけ。司令官のヒントを頼りに、仲間と相談して選びます。',
 '<div class="sample"><div class="r0">GREEN<small>緑チーム</small></div><div class="r1">ORANGE<small>オレンジチーム</small></div></div>'+
 '<p class="note">ヒントを聞く → 相談する → 金庫を開ける<br>両チームが交互に挑戦し、先に自分の色を全部開けたら勝ち！</p>'],
 ['準備','各チームで司令官を1人決める',
 '残りの人は解読者です。先攻はゲームが決めます。',
 lessonLine('端末 A','全員用。「ゲーム盤を作る」で金庫の数・出題範囲・時間を選びます。')+
 lessonLine('端末 B','両チームの司令官だけで共有。「司令官の地図」にAの9桁のコードを入力します。')+
 '<p>地図の準備ができたらAで「試合開始」。</p><details><summary>端末が1台のとき</summary>試合開始後、解読者は目を閉じます。司令官は「地図」を確認し、必ず「盤面に戻る」を押してから端末を渡します。</details>'],
 ['① 司令官の番','英単語1つと数字を伝える',
 '例として、緑の司令官の地図を一部見てみよう。緑の2語に共通するのは「旅行」です。',
 miniBoard([],true)+'<div class="utterance">“Travel, two.”</div><p>数字は、そのヒントで仲間に当ててほしい金庫の数。伝えたら司令官は黙ります。</p><small>盤面の語・その一部・派生語・和訳・頭文字は禁止。sunset に sun は使えません。</small>'],
 ['② 解読者の番','英語で相談し、1つずつ開ける',
 '“Travel, two.” と聞いたら、端末Aで「数字を入力」→「2」。開けられるのは数字＋1回、今回は最大3回です。',
 '<p class="utterance">“I think it’s flight. What do you think?”</p><div id="practice"></div><small>本番では単語を選び、「この金庫を開ける」で確定します。</small>'],
 ['③ 解錠の結果','続ける？　相手に交代？',
 '開けた金庫の色で、次に誰が動くかが決まります。',
 lessonLine('自分の色','自分のチームが1つ獲得。回数が残っていれば続けられます。','r0')+
 lessonLine('空','どちらも獲得せず、相手に交代。','r2')+
 lessonLine('相手の色','相手が1つ獲得し、相手に交代。','r1')+
 lessonLine('警報','開けたチームがその場で負け。','r3')+
 '<small>緑チームの例。空・相手色でも、条件がそろうとPTで続行できます。</small>'],
 ['④ ターン交代','次は相手の司令官から',
 'たとえば “Travel, two.” で緑を2つ開けたら、あと1回。自信がなければ「交代」を押してもOKです。',
 lessonLine('緑の番','flight と baggage を獲得して「交代」。','r0')+
 lessonLine('橙の番','橙の司令官が新しいヒントを出し、橙の解読者が相談します。','r1')+
 '<p class="note">回数を使い切ると自動で交代。開けた金庫はそのままにして、決着まで繰り返します。</p><small>端末Bは自動更新されません。開いた金庫をタップして印を付けます。</small>'],
 ['試合終了','このどれかで試合終了',
 '画面上の「5 / 6」は、自分の色6個のうち5個が開いたという意味です。',
 lessonLine('全解錠','自分の色が全部開いたチームの勝ち。相手が最後の1個を開けても同じです。')+
 lessonLine('警報','警報を開けたチームの負け。PTでは防げません。','r3')+
 lessonLine('時間切れ','自分の色を開けた割合が高いチームの勝ち。同率なら引き分け。')+
 '<div class="note">時間切れの例　緑 3 / 6（50%）・橙 3 / 5（60%）<br>同じ3個でも、割合が高い橙の勝ち！</div>']
]
const extras=[
 ['PTのルール','PTは能力を使うためのポイント','両チームとも0PTから。PTの多さは勝敗に影響しません。',
 lessonLine('意味を見る','未解錠の金庫で意味を調べると、相手に1PT。訳は残り、同じ語には再度かかりません。')+
 lessonLine('英語で！','相手が日本語で相談したら “English, please!” と声をかけ、指摘した側の「＋1」を押します。')+
 '<p class="note">自分の番に使える能力は1つだけ。残ったPTは次の番に持ち越せます。</p>'],
 ['PTのルール','開ける前に使う能力','数字を入力したら「能力」を選びます。司令官が話せるのは、追加ヒントや確認を求められたときだけです。',
 lessonLine('2 PT','RELAY　司令官から追加の英単語を1つ聞く。')+
 lessonLine('3 PT','CONFIRM　狙った金庫かを司令官に聞く。返事は Yes / No のみ。')+
 lessonLine('5 PT','SCAN　選んだ金庫が警報か調べる。')+
 lessonLine('5 PT','CLEAR　空の金庫をランダムに1つ除去する。')],
 ['PTのルール','間違えた後に続ける能力','残り回数とPTがあり、その番にまだ能力を使っていないときに選べます。',
 lessonLine('1 PT','RETRY　空の金庫を開けても続行。')+
 lessonLine('2 PT','RECOVER　相手の色を開けても続行。相手の獲得は取り消せません。')+
 '<p class="note">追加の回数はもらえません。試合が終了したときも使えません。</p>']
]
let trial=[]
function practice(message='練習　旅行に関係する金庫を2つタップしよう。',stop=false){
 const box=document.getElementById('practice')
 box.innerHTML=miniBoard(trial)+'<p role="status">'+message+'</p>'
 if(stop){
  box.querySelectorAll('button').forEach(b=>b.disabled=true)
  box.innerHTML+=btn('練習をやり直す','guide(3)','wide')
 }
}
function tryVault(i){
 if(trial.includes(i))return
 trial.push(i)
 if(i===1)return practice('橙の金庫！　橙が1つ獲得して、橙の番です。',true)
 if(i===3)return practice('空の金庫！　ここで橙に交代です。',true)
 if(trial.length===2)return practice('緑を2つ獲得！　あと1回開けるか、交代するか選べます。',true)
 practice('緑を1つ獲得！　もう1つ、旅行に関係する語を探そう。')
}
function guide(i,extra=false,origin=0){
 const pages=extra?extras:steps
 const [section,title,body,content]=pages[i]
 const move=j=>'guide('+j+','+extra+','+origin+')'
 const last=i===pages.length-1
 const nav=row(i?btn('← 戻る',move(i-1)):'',last?btn(extra?'基本ルールに戻る':'遊び方を閉じる',extra?'guide('+origin+')':'pop.close()','mint'):btn('次へ →',move(i+1),'gold'))
 const links=extra?btn('基本ルール','guide('+origin+')'):(last?btn('最初から','guide(0)'):btn('試合終了','guide(6)'))+btn('PT・能力','guide(0,true,'+i+')')
 show(`<section class="lesson"><div class="lessonTop"><b>${section}　${i+1} / ${pages.length}</b>${btn('閉じる','pop.close()')}</div>
 <progress max="${pages.length}" value="${i+1}"></progress>
 <div class="lessonBody"><h2>${title}</h2><p>${body}</p>${content}</div>
 ${nav}<div class="quick">${links}</div></section>`)
 if(!extra&&i===3){trial=[];practice()}
}
function home(){
 mode="home";viewing=false;closePopup();map=null;marks=[]
 app.innerHTML=`<section class="home"><div class="banner"><div><div class="tag">4–8 PLAYERS　 /　 1–2 DEVICES</div><h1>VAULT</h1><h2>英語の暗号で、金庫を開け。</h2>英語のヒントを聞いて、仲間と金庫を選ぼう。<br>自分の色を先に全部開けたチームが勝利！</div><img src="dial.svg" alt=""></div><div><div class="actions">${btn('A　ゲーム盤を作る<small>みんなで見る端末 ・ 1台でもOK</small>','setup()','mint')}${btn('B　司令官の地図<small>2台目でコードを入力</small>','join()','gold')}</div>${s?btn(s.done?'前回の結果を見る':'続きから遊ぶ　'+format(s.code),'playBoard()','wide'):''}${btn('初めての人へ　遊び方 →','guide(0)','wide')}</div></section>`
}
function setup(){
 mode='setup'
 const choose=(opts,k,x)=>row(...opts.map(([v,label])=>btn(label,k+'='+v+';setup()',v===x?'chosen':'')))
 panel('<div class="tag">A　 /　 GAME BOARD</div><h2>金庫の数</h2>'+choose(layouts.map(([a,b],i)=>[i+4,(i+4)**2+'個<small>先攻 '+a+' ・ 後攻 '+b+'</small>']),'side',side)+
 '<h3>出題範囲</h3>'+choose(['1級','2級','MIX'].map((v,i)=>[i,v]),'level',level)+'<small>全商英検の単語をランダムに配置します。</small><h3>制限時間</h3><select aria-label="制限時間" onchange="minutes=+this.value">'+[5,10,15,20,30,0].map(v=>'<option value="'+v+'" '+(minutes===v?'selected':'')+'>'+(v?v+'分':'時間無制限')+'</option>').join('')+'</select>'+
 (s&&!s.done?'<p>作成すると進行中の盤面は置き換わります。</p>':'')+row(btn('戻る','home()'),btn('盤面を作る →','createBoard()','gold')))
}
function createBoard(){
 s=fresh(codeFor(side,level,crypto.getRandomValues(new Uint32Array(1))[0]%1000000),minutes)
 s.started=false;save();playBoard()
}
function lobby(){
 mode='lobby'
 panel(`<div class="tag">GAME CODE　 /　 ${s.side**2} VAULTS</div><h2>司令官の地図を準備しよう</h2><div class="code">${format(s.code)}</div><p>2台目でVAULTの「B　司令官の地図」を開き、上のコードを入力。左上の単語が同じか確認しよう。</p><div class="note">左上　${s.cells[0].w}　／　先攻　${teams[s.first]}<br>${levels[s.level]}　・　${s.minutes?s.minutes+'分':'時間無制限'}</div>1台なら、そのまま開始して「地図」を司令官だけで確認します。`+btn('試合開始 →','begin()','mint wide')+btn('ホーム','home()','wide'))
}
function begin(){s.started=true;s.deadline=s.minutes?Date.now()+s.minutes*60000:0;playBoard()}
function join(){
 mode='join'
 panel('<div class="tag">B　 /　 COMMAND</div><h2>ゲームコードを入力</h2><form id="join"><input aria-label="ゲームコード" inputmode="numeric" autocomplete="off" placeholder="000 000 000" maxlength="11" required><p id="err"></p><button class="gold wide">地図を準備する →</button></form>'+btn('戻る','home()','wide'))
 document.getElementById('join').onsubmit=e=>{
  e.preventDefault()
  const code=e.target.querySelector('input').value.normalize('NFKC').replace(/\s/g,'')
  map=generate(code)
  if(!map){document.getElementById('err').textContent='コードが違います。9桁の数字を確認してください。';return}
  marks=[];mode='remote';shield()
 }
}
function shield(){
 viewing=false
 panel('<div class="tag">COMMAND　 /　 '+format(map.code)+'</div><h2>司令官だけで見てください</h2><p>解読者から画面を隠してください。</p>'+btn('地図を表示','secretMap()','gold wide')+btn(mode==='remote'?'ホームに戻る':'ゲーム盤に戻る',mode==='remote'?'home()':'playBoard()','wide'))
}
function grid(b,secret=false){
 return '<div class="scroll"><div class="grid" style="--n:'+b.side+'">'+b.cells.map((c,i)=>{
  const open=secret?(mode==='remote'?marks:s.opened).includes(i):s.opened.includes(i)
  const known=!secret&&s.known.includes(i)
  const visible=secret||s.done||open
  const label=visible?types[c.role]:s.scanned.includes(i)?(c.role===3?'⚠ ALARM':'SAFE'):''
  const classes='cell '+(visible?'r'+c.role:'')+((secret||s.done)&&open?' marked':'')
  return btn('<small>'+String(i+1).padStart(2,'0')+'　'+label+'</small>'+c.w+((secret||known||s.done)?'<span>'+c.j+'</span>':''),secret?'mark('+i+')':'selectCell('+i+')',classes)
 }).join('')+'</div></div>'
}
function secretMap(){
 viewing=true
 app.innerHTML=row(btn('隠す','shield()','gold'),'<b>'+format(map.code)+'</b>',btn(mode==='remote'?'終了':'盤面に戻る',mode==='remote'?'home()':'playBoard()'))+
 '<div class="status">先攻 '+teams[map.first]+'　／　緑 '+map.targets[0]+'　橙 '+map.targets[1]+'　灰＝空　赤＝警報</div>'+grid(map,true)+
 '<footer>英単語1語 ＋ 数字だけを口頭で。盤面の語・部分・派生語は禁止。<br>'+(mode==='remote'?'解錠済みの金庫はタップで印を付けます。もう一度押すと解除。':'解読者に渡す前に盤面に戻してください。')+'</footer>'
}
function mark(i){if(mode!=='remote')return;marks=marks.includes(i)?marks.filter(x=>x!==i):marks.concat(i);secretMap()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&viewing)shield()})
function clock(){
 if(!s.deadline||s.done)return 'T'+s.round
 const t=Math.max(0,Math.ceil((s.deadline-Date.now())/1000))
 return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function expired(){
 if(!s||!s.started||s.done||!s.deadline||Date.now()<s.deadline)return false
 timeout(s);playBoard();return true
}
setInterval(()=>{
 if(!['board','local'].includes(mode)||expired())return
 const t=document.querySelector('time');if(t)t.textContent=clock()
},300)
function scores(){
 const count=totals(s)
 const team=t=>`<div class="r${t} ${s.turn===t&&!s.done?'now':''}"><strong>${teams[t]}　${count[t]} / ${s.targets[t]}</strong>　${s.done?(100*count[t]/s.targets[t]).toFixed(1)+'%':s.pt[t]+' PT'} ${s.done?'':btn('＋1','point('+t+')')}</div>`
 return '<div class="scores">'+team(0)+'<time>'+clock()+'</time>'+team(1)+'</div>'
}
function playBoard(){
 closePopup();viewing=false;mode='board'
 if(!s.started)return lobby()
 if(expired())return
 save()
 if(s.done){
  app.innerHTML='<h2>'+(s.winner<0?'DRAW ・ 引き分け':teams[s.winner]+' WINS!')+'</h2>'+s.reason+scores()+row(btn('ホーム','home()'),btn('新しい盤面','setup()','mint'))+'<p>答え合わせ　／　線が付いた金庫は解錠済み</p>'+grid(s)
  return
 }
 const hint=s.left?'あと '+s.left+' 回まで ・ 金庫を選ぶか「交代」':'司令官のヒントを聞いて「数字を入力」'
 app.innerHTML=scores()+'<div class="status"><strong>'+teams[s.turn]+' の番</strong>　'+hint+(s.used?' ・ '+s.used+' 使用済み':'')+(s.note?'<b>'+s.note+'</b>':'')+'</div>'+
 grid(s)+'<div class="toolbar">'+(s.left?btn('能力　'+s.pt[s.turn]+' PT','skills()','',!!s.used):btn('数字を入力','numberPicker()','gold'))+
 btn('地図','localMap()')+btn('英語表現','english()')+btn('交代','endTurn()')+btn('メニュー','menu()')+'</div>'
 if(s.pending!==null)offer()
}
function localMap(){mode='local';map=s;shield()}
function menu(){show('<h2>ゲームコード</h2><div class="code">'+format(s.code)+'</div><p>2台目の「司令官の地図」に入力できます。時間は進み続けます。</p>'+btn('ホームに戻る','home()','wide')+back)}
function english(){show('<h2>英語で相談しよう</h2><p>What about this one?　これはどう？</p><p>I think it’s … because …　…だと思う。理由は…</p><p>I agree. / I’m not sure.　賛成。／どうかな。</p><p>Let’s open it!　開けよう！</p><p>Let’s stop here.　ここまでにしよう。</p><p>English, please!　英語で話そう！</p>'+back)}
function numberPicker(){
 const max=s.targets[s.turn]-totals(s)[s.turn]
 show('<h2>司令官が言った数字は？</h2>数字＋1回まで開けられます。例　two → 2を押すと最大3回。<div class="toolbar">'+Array.from({length:max},(_,j)=>btn(j+1,'setNumber('+(j+1)+')','mint')).join('')+'</div>'+back)
}
function setNumber(v){s.left=v+1;s.note='';playBoard()}
function point(t){
 show('<h2>'+teams[t]+' に1PT？</h2><p>相手の日本語を “English, please!” と指摘した側に加点します。</p>'+btn('＋1 PT を確定','s.pt['+t+']++;playBoard()','mint wide')+back)
}
function selectCell(i){
 const c=s.cells[i],open=s.opened.includes(i)
 if(s.done||open)return show('<h2>'+c.w+'</h2><p>'+types[c.role]+'　'+c.j+'</p>'+back)
 if(s.pending!==null)return offer()
 show('<div class="tag">VAULT '+(i+1)+'</div><h2>'+c.w+'</h2>'+
 (s.known.includes(i)?'<p>'+c.j+'</p>':btn('意味を見る　相手に＋1 PT','learn('+i+')','wide'))+
 (s.left?btn('この金庫を開ける','unlock('+i+')','gold wide')+(!s.used?btn('能力を使う','skills('+i+')','wide'):''):btn('先に指令の数字を入力','numberPicker()','mint wide'))+back)
}
function learn(i){
 if(!s.known.includes(i)){s.known.push(i);s.pt[1-s.turn]++}
 playBoard();if(!s.done)selectCell(i)
}
function unlock(i){if(expired())return;revealCell(s,i);playBoard()}
function endTurn(){show('<h2>相手に交代しますか？</h2>'+btn('交代する','pass(s);playBoard()','gold wide')+back)}
const descriptions={RETRY:'空でも続行',RECOVER:'相手の解錠は残して続行',RELAY:'司令官からもう1語',CONFIRM:'狙った金庫か Yes / No',SCAN:'警報かチェック',CLEAR:'空をランダムに1つ除去'}
function offer(){
 const k=s.cells[s.pending].role===2?'RETRY':'RECOVER'
 show('<h2>'+s.note+'</h2><p>'+descriptions[k]+'できます。残り '+s.left+' 回。</p>'+btn(k+'　'+costs[k]+' PT','activate(\''+k+'\')','mint wide')+btn('交代する','pass(s,s.note);playBoard()','wide'))
}
function skills(i){
 show('<h2>能力　／　'+s.pt[s.turn]+' PT</h2><p>1ターン1回。使わなかったPTは持ち越します。</p><div class="skills">'+Object.keys(costs).map(k=>{
 const reactive=['RETRY','RECOVER'].includes(k),target=['SCAN','CONFIRM'].includes(k)
 const disabled=reactive||costs[k]>s.pt[s.turn]||(k==='CLEAR'&&!s.cells.some((c,j)=>c.role===2&&!s.opened.includes(j)))||(k==='SCAN'&&s.scanned.includes(i))
 return btn('<b>'+k+'　'+costs[k]+' PT</b><small>'+descriptions[k]+(reactive?'（失敗時）':'')+'</small>',target&&i==null?'targetFor(\''+k+'\')':'confirmSkill(\''+k+'\','+i+')','',disabled)
 }).join('')+'</div>'+back)
}
function targetFor(k){show('<h2>'+k+'　金庫を選択</h2><div class="toolbar">'+s.cells.map((c,i)=>s.opened.includes(i)||k==='SCAN'&&s.scanned.includes(i)?'':btn(c.w,'confirmSkill(\''+k+'\','+i+')')).join('')+'</div>'+back)}
function confirmSkill(k,i){
 show('<h2>'+k+'　'+costs[k]+' PT</h2><p>'+descriptions[k]+'</p>'+(['SCAN','CONFIRM'].includes(k)?'<h2>'+s.cells[i].w+'</h2>':'')+btn('使用する','activate(\''+k+'\','+i+')','mint wide')+back)
}
function activate(k,i){if(expired())return;useSkill(s,k,i);playBoard()}
pop.oncancel=e=>{if(mode==='board'&&s?.pending!=null)e.preventDefault()}
home()
