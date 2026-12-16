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
const steps=[
 ['先に自分の金庫を全部開けよう','GREENとORANGEで対戦。各チームで司令官を1人決め、残りは解読者になります。','司令官が英語でヒントを出す → 解読者が金庫を選ぶ'],
 ['正解の地図は司令官だけ','端末Aで盤面を作り、端末Bに9桁のコードを入力。両チームの司令官がBを共有します。1台のときは解読者が目を閉じている間に地図を確認。','端末間の通信なし。開いた金庫はBでもタップして記録できます。'],
 ['英単語1語 ＋ 数字','司令官は関連する金庫の数を添えて、口頭で伝えます。盤面の語・その一部・派生語・訳・頭文字はヒントに使えません。','例　“Travel, two.” → flight と baggage<br>sunset に sun は使えません。'],
 ['英語で相談して解錠','司令官は指令後は沈黙。解読者が数字を入力し、候補を選んで解錠します。宣言数＋1回まで。途中で交代もできます。','“I think it’s flight.”<br>“Why?”　“Do you agree?”'],
 ['間違えたらどうなる？','自分の色なら続行。空なら交代。相手の色なら相手の解錠になり交代。警報を開けたら即敗北です。','時間切れは自分の金庫を開けた割合で勝負。同率は引き分け。'],
 ['知らない英語も学ぼう','金庫を選んで「意味を見る」と相手に1PT。同じ語の確認は2回目から無料。相手が日本語で相談したら、指摘した側の＋1を押します。','“English, please!”　指摘したチームに＋1PT'],
 ['PTで司令官に助けを求める','自分の番に能力は1つだけ。PTは次の番に持ち越せます。RETRYとRECOVERは間違えたときに残り回数があれば使えます。','1 PT　空でも続行<br>2 PT　追加の1語 ／ 相手色でも続行<br>3 PT　狙った語か確認<br>5 PT　警報チェック ／ 空を1つ除去']
]
function guide(i){
 const [t,d,e]=steps[i]
 show(`<div class="tag">HOW TO PLAY　${i+1} / ${steps.length}</div><h2>${t}</h2><p>${d}</p><div class="demo">${e}</div>`+row(btn('閉じる','pop.close()'),i?btn('戻る','guide('+(i-1)+')'):'',i<steps.length-1?btn('次へ →','guide('+(i+1)+')','gold'):btn('OK','pop.close()','gold')))
}
function home(){
 mode="home";viewing=false;closePopup();map=null;marks=[]
 app.innerHTML=`<section class="home"><div class="banner"><div><div class="tag">4–8 PLAYERS　 /　 1–2 DEVICES</div><h1>VAULT</h1><h2>英語の暗号で、金庫を開け。</h2>司令官のヒントは英単語1つと数字。<br>自分の色の金庫を先に全部開けたチームが勝利！</div><img src="dial.svg" alt=""></div><div><div class="actions">${btn('A　ゲーム盤を作る<small>みんなで見る端末 ・ 1台でもOK</small>','setup()','mint')}${btn('B　司令官の地図<small>2台目でコードを入力</small>','join()','gold')}</div>${s?btn(s.done?'前回の結果を見る':'続きから遊ぶ　'+format(s.code),'playBoard()','wide'):''}${btn('初めての人へ　遊び方 →','guide(0)','wide')}</div></section>`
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
 const team=t=>`<div class="r${t} ${s.turn===t&&!s.done?'now':''}"><strong>${teams[t]}　${count[t]} / ${s.targets[t]}</strong>　${s.pt[t]} PT ${s.done?'':btn('＋1','point('+t+')')}</div>`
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
 const hint=s.left?'あと '+s.left+' 回まで':'司令官から英単語と数字を聞こう'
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
 show('<h2>司令官が言った数字は？</h2>数字＋1回まで解錠できます。<div class="toolbar">'+Array.from({length:max},(_,j)=>btn(j+1,'setNumber('+(j+1)+')','mint')).join('')+'</div>'+back)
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
