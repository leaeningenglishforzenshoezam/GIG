// key | classroom meaning | related words | collocation | gap | definition
const businessHints = Object.fromEntries(`account|口座|bank, savings, balance|open an ___|I put my salary into my bank ___.|You keep money in it at a bank.
advertisement|広告|poster, brand, attention|a newspaper ___|I saw an ___ for shoes online.|It's a message that promotes a product.
advertise|宣伝する|promote, TV, sales|___ online|We ___ our products on TV.|You tell the public about a product to sell it.
agent|代理人|client, deal, contract|a travel ___|Our travel ___ booked the flights.|This person acts for someone else.
agreement|合意|deal, terms, signature|reach an ___|Both sides signed the ___.|Both sides accept the same terms.
applicant|応募者|job, résumé, interview|a job ___|Each ___ must send a résumé.|This person wants a job and sends in a form.
application|応募・申請|form, job, deadline|an ___ form|Please submit your ___ by Friday.|It's a formal request for a job or place.
appointment|面会の予約|calendar, meeting, time|make an ___|I have an ___ with the manager at ten.|It's a fixed time to meet someone.
benefit|利点・福利厚生|advantage, job, insurance|an employee ___|Free lunch is one ___ of this job.|It's something good you get from a job.
buyer|買い手|money, shop, seller|a potential ___|The seller met the ___ yesterday.|This person pays for something.
cancel|取り消す|plan, stop, booking|___ a meeting|I had to ___ my trip because I was ill.|You decide a planned event will not happen.
career|職業・職歴|work, future, goals|a ___ path|She began her ___ as a teacher.|It's your working life over the years.
catalog|商品目録|pages, prices, goods|a product ___|Choose a gift from our ___.|It's a list of things you can order.
charge|料金|fee, cost, service|a service ___|There is an extra ___ for delivery.|It's the amount you must pay for a service.
commercial|テレビ・ラジオのCM|TV, brand, video|a TV ___|I saw a funny ___ for soda on TV.|It's an ad on TV or radio.
commodity|取引される商品|market, oil, wheat|a valuable ___|Coffee is a major export ___.|It's a basic good traded in large amounts.
competition|競争|rival, win, market|face strong ___|There is fierce ___ between the stores.|Businesses try to win the same customers.
consumer|消費者|use, goods, market|___ rights|The law protects the ___ from unfair sales.|This person buys goods for personal use.
contact|連絡する|email, call, message|___ us|Please ___ me by phone.|You get in touch with someone.
customer|客|shop, money, service|___ service|The ___ asked for a refund.|This person buys goods or services.
debt|借金|loan, bank, owe|pay off a ___|He borrowed money and is now in ___.|It's money you owe someone.
deliver|配達する|truck, door, package|___ a parcel|We ___ pizza to your home.|You bring an order to someone's door.
delivery|配達|parcel, address, driver|free ___|Your order is out for ___.|It's the act of bringing goods to someone.
demand|強く要求する|insist, ask, rights|___ a refund|Angry shoppers ___ their money back.|You ask firmly for something.
discount|割引|sale, price, coupon|a student ___|Show your student ID to get a ___.|It's a reduction in price.
employee|従業員|staff, office, salary|a full-time ___|Every ___ gets paid on Friday.|This person works for someone for pay.
employer|雇用主|company, wages, hire|a large ___|My ___ pays my salary.|This person or company pays people to work.
employment|雇用|job, work, hiring|an ___ contract|She found ___ at a hotel.|It's the state of having a paid job.
estimate|見積もる|cost, guess, amount|___ the cost|Can you ___ how much it will cost?|You calculate a number roughly.
exchange|交換する|return, size, swap|___ gifts|Can I ___ this shirt for a bigger one?|You give one thing and get another.
expense|費用|cost, bills, budget|a business ___|Rent is our biggest monthly ___.|It's a cost you have to pay.
export|輸出する|abroad, ship, sell|___ cars|We ___ tea from Japan to Canada.|You sell goods to another country.
firm|会社|business, office, partners|a law ___|She works for a small law ___.|It's a business such as a group of lawyers.
goods|商品|products, shop, sale|consumer ___|The store sells sports ___.|These are things made for sale.
hire|雇う|job, staff, interview|___ new staff|We plan to ___ two more workers.|You give someone a paid job.
import|輸入する|buy, abroad, customs|___ oil|We ___ coffee from Brazil.|You bring goods in from another country.
income|収入|earn, salary, tax|monthly ___|My salary is my only source of ___.|It's money you receive from work or other sources.
industry|産業|sector, companies, production|the travel ___|She works in the fashion ___.|It's a group of businesses in the same field.
interview|面接|questions, job, answers|a job ___|I wore a suit to my job ___.|It's a meeting to see if you fit a job.
investment|投資|money, future, risk|make an ___|Buying shares can be a risky ___.|You put money into something hoping to earn more.
invoice|請求書|bill, amount, due|send an ___|Please pay the ___ within thirty days.|This document lists what you owe a seller.
item|品目|list, cart, number|a single ___|There is only one ___ in my cart.|It's one thing on a list.
manage|管理する|lead, team, office|___ a team|She will ___ our new store.|You are in charge of running something.
manufacture|製造する|factory, machines, production|___ cars|We ___ parts in this factory.|You make goods in large numbers using machines.
payment|支払い|cash, card, bill|make a ___|We accept ___ by credit card.|It's money you give for goods or services.
product|製品|factory, sell, design|launch a new ___|Our best-selling ___ is a camera.|It's something made to be sold.
profit|利益|sales, costs, money|make a ___|The company made a large ___ last year.|It's the money left after paying all costs.
purchase|購入する|buy, store, money|___ tickets|You can ___ tickets online.|You pay to get something.
receipt|領収書|cashier, proof, paper|keep the ___|Please show your ___ for a refund.|It's proof that you paid.
reservation|予約|hotel, table, booking|make a ___|We have a ___ for two at seven.|A place is held for you in advance.`.split('\n').map(line=>{const [w,j,r,c,b,d]=line.split('|');return [w,{j,r,c,b,d}]}))
const labels={category:'カテゴリー',gesture:'ジェスチャー',related:'関連語',pair:'語の組み合わせ',scene:'使用場面',example:'具体例',definition:'英語での説明',blank:'穴埋め',synonym:'類義語',opposite:'反対語'}
const extras={
account:['You want to save money at a bank.','A savings one is an example.'],
advertisement:['You want more people to notice your store.','A poster promoting a new movie is one.'],
applicant:['You have sent your résumé and are waiting.'],
appointment:['You want to see a dentist at a set time.'],
buyer:['You are paying someone for a used bike.'],
cancel:['The trip is off because of a storm.'],
catalog:['You want to see everything a store offers.'],
customer:['You are asking a cashier for a refund.','A shopper in a bookstore is one.'],
discount:['You show a coupon at the register.','You pay $80 instead of $100.'],
employee:['You get a paycheck from your boss.','A paid shop assistant is one.'],
employer:['You pay ten people to work for you.'],
exchange:['Your new shoes are too small.'],
expense:['You are planning a monthly budget.','Office rent is one example.'],
goods:['You are filling shelves in a shop.','Books and clothes are examples.'],
industry:['Companies in this field compete.','Tourism is one example.'],
interview:['You are asked why you want this job.'],
invoice:['You need to tell a client how much to pay.'],
payment:['You have just received a bill.'],
product:['Your company is launching something new.','A phone made by a tech company is one.'],
profit:['Your shop earns more than it spends.','You spend $60 and sell for $90. Think of the $30.'],
purchase:['You want to own something in a store.'],
receipt:['You need proof that you paid.'],
reservation:['You want a table at a busy restaurant.']}
const syn={firm:'company',purchase:'buy',charge:'fee',advertisement:'ad',reservation:'booking',invoice:'bill',exchange:'swap',hire:'employ',manufacture:'produce',expense:'cost',manage:'run',income:'earnings',buyer:'purchaser',competition:'rivalry',cancel:'call off',contact:'get in touch with'}
const opp={profit:'loss',export:'import',import:'export',buyer:'seller',purchase:'sell',hire:'fire'}
Object.assign(syn,{opportunity:'chance',prevent:'stop something from happening',participate:'take part',persuade:'talk someone into something',select:'choose',repair:'fix',reliable:'dependable',reduce:'cut down',inquire:'ask',inquiry:'question',aid:'help',seldom:'rarely',brief:'short',merit:'advantage',resemble:'look like',majority:'more than half',minority:'less than half',necessary:'needed',essential:'absolutely necessary',decrease:'go down',available:'ready for use',recommend:'suggest',permit:'allow',refuse:'say no',receive:'get',previous:'earlier',benefit:'advantage',ordinary:'normal',practical:'useful',method:'way',rapid:'fast',fortunate:'lucky',improve:'make better',purchase:'buy',obtain:'get',freedom:'liberty',liberty:'freedom',seek:'look for',suggest:'propose',recent:'not long ago',certain:'sure',giant:'a huge person',comfort:'a feeling of ease',courage:'bravery',protect:'keep safe',enormous:'very large'})
Object.assign(opp,{absence:'presence',advantage:'disadvantage',artificial:'natural',bitter:'sweet',bold:'timid',cruel:'kind',decrease:'increase',increase:'decrease',failure:'success',frequent:'rare',guilty:'innocent',innocent:'guilty',harmful:'harmless',inferior:'superior',superior:'inferior',majority:'minority',minority:'majority',minimum:'maximum',maximum:'minimum',negative:'positive',positive:'negative',permanent:'temporary',poverty:'wealth',wealth:'poverty',shallow:'deep',accept:'refuse',refuse:'accept',active:'passive',ancient:'modern',arrival:'departure',enter:'leave',entrance:'exit',exit:'entrance',formal:'informal',informal:'formal',former:'latter',latter:'former',loose:'tight',tight:'loose',public:'private',private:'public',rough:'smooth',smooth:'rough',rude:'polite',seller:'buyer',sunrise:'sunset',sunset:'sunrise',usual:'unusual',unusual:'usual',victory:'defeat',defeat:'win'})
const people='agent applicant buyer consumer customer employee employer'.split(' ')
const verbs='advertise cancel contact deliver demand estimate exchange export hire import manage manufacture purchase'.split(' ')
const gestures='buyer customer deliver interview payment purchase exchange receipt'.split(' ')
const storageKey='gig.hs.hints.v3'
let recent={}
try{recent=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
const shortBlanks={
 aid:'first ___',ash:'volcanic ___',bar:'a metal ___',bud:'a flower ___',due:'The report is ___ tomorrow.',ray:'a ___ of sunlight',rid:'get ___ of',rob:'___ a bank',sum:'the ___ of two numbers',aim:'My ___ is to win.',bay:'Tokyo ___',bit:'a little ___',dam:'a ___ across a river',fit:'These shoes ___ me.',odd:'an ___ number',owe:'I ___ you ten dollars.',pan:'a frying ___',per:'twice ___ week',rub:'___ your hands together',sew:'___ a button on',tax:'sales ___',tip:'the ___ of a pencil',toe:'my big ___',ton:'a metric ___',
 apple:'an ___ pie',dog:'walk the ___',school:'go to ___',
 'give up':'Never ___ your dream.','look for':'I need to ___ my keys.','pick up':'Please ___ that piece of paper.','try on':'Can I ___ this jacket?', 'take out':'Please ___ your notebook.', 'throw away':"Don't ___ those old books.", 'get off':'We ___ at the next stop.', 'stay up':"Don't ___ too late.", 'hang up':"Please don't ___ the phone.", 'turn on':'Please ___ the lights.', 'get on':'Let’s ___ the bus.', 'get along with':'I ___ my classmates.', 'get up':'I ___ at seven every day.', 'hear from':'I hope to ___ you soon.', 'put away':'Please ___ your toys.', 'put on':'___ your coat before you go out.', 'use up':"Don't ___ all the paper.", 'wake up':'I ___ when my alarm rings.', 'watch out':'___! A car is coming!', 'look after':'Can you ___ my cat?', 'take care of':'Please ___ yourself.', 'find out':'Let’s ___ what happened.', 'take off':'Please ___ your shoes.', 'stand for':'What does USA ___?', 'look up':'___ this word in a dictionary.', 'fall asleep':'I often ___ on the train.', 'catch a cold':"I hope I don’t ___ this winter.", 'get lost':'Take a map so you don’t ___.', 'make a decision':'We must ___ by Friday.', 'take part in':'Will you ___ the contest?', 'intend to':'I ___ study abroad next year.', 'according to':'___ the forecast, it will rain.'
}
function grammarCard(q){
 const type=({per:'preposition',throughout:'preposition',unless:'conjunction',whenever:'conjunction',wherever:'conjunction',whatever:'pronoun',whoever:'pronoun',whichever:'pronoun',sake:'noun',spite:'noun'})[q.w]||({人:'noun',場所:'noun',動物:'noun',物:'noun'})[q.k]||q.k
 return {kind:'grammar',value:"It's "+(/^[aeiou]/.test(type)?'an ':'a ')+type+'.'}
}
function extraCard(w){
 const x=businessHints[w],group={}
 if(shortBlanks[w])group.blank=shortBlanks[w]
 if(x){group.pair=x.c;group.blank=x.b}
 if(extras[w])group.scene=extras[w][0]
 if(extras[w]?.[1])group.example=extras[w][1]
 if(syn[w])group.synonym='A similar expression is “'+syn[w]+'.”'
 if(opp[w])group.opposite="It's the opposite of “"+opp[w]+'.”'
 if(gestures.includes(w))group.gesture='Act it out!'
 if(!Object.keys(group).length){
   const start=Math.max(2,Math.floor((w.length-2)/2))
   const letters=w.slice(start,Math.min(w.length-1,start+2)).toUpperCase()
   return {kind:'inside',value:'It contains '+letters.split('').join(' followed by ')+'.'}
 }
 const keys=Object.keys(group),past=recent[w]||[]
 let pool=keys.filter(k=>!past.includes(k))
 if(!pool.length)pool=keys.filter(k=>k!==past.at(-1))
 if(!pool.length)pool=keys
 const kind=pool[Math.floor(Math.random()*pool.length)]
 return {kind,value:group[kind],limit:keys.length}
}
// Extra distractors are never added to the question pool.
const backupWords=`air airplane alive allow autumn automatic center central door double eye eyebrow eyelid garden game giant ghostly ghastly glass glad gold goal guide guest high hill idea identity island issue isolate Italian italic itself jacket jam join joke juice jump keep key luck lunch myth myself night nice number nurse omelet omega other otter ox oxide oxygen sky skate turn tunnel type typhoon uglier ugliness urban useful voice volume away award easy early else element erase era earth enter eraser ethics eternal ethnic gift give jelly jet know knife name nation odor odds oddly offer office outside output over overnight own owl rhyme rhino rhetoric smile small squeeze squirrel up update upstairs use user usual write wrong young your airport school schoolbag apple apply appear doctor dollar`.toLowerCase().split(' ')
const morePhrases=`give in|give away|look at|look forward to|pick out|pick on|try out|try again|take up|take over|throw out|throw up|think about|stay in|stay away|hang on|hand in|turn off|turn down|get in|get back|hear of|help out|put off|put down|use for|use as|walk away|wait for|watch over|wake up|find a way|figure out|stand up|fall down|fall behind|call back|carry out|make up|make sure|account for|act on|insist on|invest in`.split('|')
function choicesFor(word){
 const w=word.w,p=w.slice(0,2)
 const picks=[]
 function add(items){
   const list=[...new Set(items.filter(v=>v!==w&&v.startsWith(p)&&!picks.includes(v)))]
   while(picks.length<2&&list.length)picks.push(list.splice(Math.floor(Math.random()*list.length),1)[0])
 }
 if(word.alternatives)add(word.alternatives)
 else if(w.includes(' '))add([...phrases.map(x=>x.w),...morePhrases])
 else{
   const candidates=banks.slice(0,2).flat().filter(x=>x.w.startsWith(p)&&x.j!==word.j&&!x.w.includes(' '))
   const local=new Set(pool().map(x=>x.w))
   add(candidates.filter(x=>local.has(x.w)&&x.k===word.k).map(x=>x.w))
   add(candidates.filter(x=>x.k===word.k).map(x=>x.w))
   add(candidates.map(x=>x.w))
 }
 if(picks.length<2)add(backupWords)
 picks.splice(Math.floor(Math.random()*3),0,w)
 return picks
}
Object.assign(labels,{accounting:'簿記・会計',grammar:'品詞',inside:'途中のつづり',prefix:'最初の2文字',choices:'英語の3択'})
function draw(){
 q={...deck.shift()};age=0
 const w=q.w
 q.choices=choicesFor(q)
 const [categoryHint,related]=q.area?[
 {kind:'category',value:accountTopics[q.area]},
 {kind:'related',value:'Think of '+q.related+'.'}
 ]:topicCards(q)
 q.cards=[categoryHint,grammarCard(q),related,q.area?{kind:'accounting',value:q.subject}:extraCard(w),
 {kind:'prefix',value:'It starts with '+w[0].toUpperCase()+' and then '+w[1].toUpperCase()+'.'},
 {kind:'choices',value:q.choices.map((v,n)=>'<span>'+('ABC'[n])+' · '+v+'</span>').join('')}]
 q.opened=q.cards.map(()=>false)
 play()
}
function remember(card){
 if(!card.limit||card.seen)return
 card.seen=true
 const tracks=recent[q.w]??=[]
 if(tracks.length>=card.limit)tracks.length=0
 tracks.push(card.kind)
 try{localStorage.setItem(storageKey,JSON.stringify(recent))}catch{}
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
 remember(card)
 el.innerHTML='<small>'+title+'</small><div>'+card.value+'</div>'
}
