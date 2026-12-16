const labels={category:'カテゴリー',scene:'場面',related:'関連語',blank:'穴埋め',prefix:'最初の2文字',choices:'英語の3択'}
// Extra nouns are distractors only. Never change the two-letter prefix.
const extraNouns=`ability abstract academy accident action address album alphabet autumn auto
center cell curtain culture cup doctor door dream driver duck duty
elephant elevator eyebrow eye eyelid fence ferry future furniture garden game
animal answer bicycle bird game genius gesture glass glove goal gold hero heat gift girl jacket jam
jelly jet job journey music museum night nickname owl ownership oxygen oxide oxen
pencil person phone photo place plate river ring rule ruler sleep slide
swing sweater voice volcano water wall whale winter wood wolf`.trim().split(/\s+/)
const byPrefix=new Map()
for(const word of [...exams.flat().filter(row=>row[2]==='noun').map(row=>row[0]),...extraNouns]){
 const key=word.slice(0,2)
 if(!byPrefix.has(key))byPrefix.set(key,new Set())
 byPrefix.get(key).add(word)
}
function choicesFor({w,alternatives}){
 const prefix=w.slice(0,2)
 const options=[...new Set([...(alternatives||[]),...(byPrefix.get(prefix)||[])])]
   .filter(x=>x!==w&&x.startsWith(prefix))
 const picks=[]
 while(picks.length<2&&options.length){
  const limit=alternatives?1:options.length
  picks.push(options.splice(Math.floor(Math.random()*limit),1)[0])
 }
 picks.splice(Math.floor(Math.random()*3),0,w)
 return picks
}
function draw(){
 q={...deck.shift()};age=0
 const w=q.w, hints=q.area?q:nounHints.get(w)
 q.choices=choicesFor(q)
 q.cards=[
  {kind:'category',value:q.area?accountTopics[q.area]:"It's about "+hints.topic+"."},
  {kind:'scene',value:hints.scene},
  {kind:'related',value:'Think of '+hints.related+'.'},
  {kind:'blank',value:hints.blank},
  {kind:'prefix',value:'It starts with '+w[0].toUpperCase()+' and then '+w[1].toUpperCase()+'.'},
  {kind:'choices',value:q.choices.map((v,n)=>'<span>'+('ABC'[n])+' · '+v+'</span>').join('')}
 ]
 q.opened=q.cards.map(()=>false)
 play()
}
function openHint(i){
 if(!active||i!==q.opened.indexOf(false)||!q.cards[i])return
 cancelAnimationFrame(frame)
 const spend=left-(performance.now()-last)/1000>3
 if(spend){q.opened[i]=true;left-=3}
 tick()
 if(active&&spend){
   const clock=document.getElementById('clock')
   clock.classList.remove('spent')
   void clock.offsetWidth
   clock.classList.add('spent')
 }
}
function reveal(el,i,state){
 const card=q.cards[i],number='①②③④⑤⑥'[i],title=number+' '+labels[card.kind]
 if(state!=='open'){
   const msg=state==='blocked'?'時間不足':state==='locked'?'未解放':'開く −3秒'
   el.innerHTML='<button class="hintBtn" onclick="openHint('+i+')" '+(state==='ready'?'':'disabled')+'>'+title+'<small>'+msg+'</small></button>'
   return
 }
 el.className='on'
 el.innerHTML='<small>'+title+'</small><div>'+card.value+'</div>'
}
