// VAULT v1. Code = version, configuration, six seed digits, check digit.
const teams=['GREEN','ORANGE'],types=['GREEN','ORANGE','EMPTY','ALARM']
const levels=['全商英検 1級','全商英検 2級','1級 ＋ 2級']
const layouts=[[6,5],[9,8],[13,12]]
const costs={RETRY:1,RELAY:2,RECOVER:2,CONFIRM:3,SCAN:5,CLEAR:5}
function checksum(s){return [...s].reduce((a,b,i)=>a+Number(b)*(i%2?1:3),0)%10}
function codeFor(side,level,seed){
 const s='1'+((side-4)*3+level)+String(seed).padStart(6,'0')
 return s+checksum(s)
}
const familySets=`action active activity
applicant application apply
argue argument
combination combine
conclude conclusion
describe description
expense expensive
extend extension extent
freeze freezer
graduate graduation
image imagination
intend intention
luxury luxurious
permission permit
pronounce pronunciation
recognition recognize
satisfy satisfaction satisfactory
strong strength
technical technique technology
valuable value
variety various
buy buyer bought
sell seller sale sales
think thought
fly flight
speak speech speaker
choose choice
die death dead
grow growth
know knowledge
live life alive
long length
wide width
high height
deep depth
receive receipt receiver
believe belief
lose loss
produce product production
occupation occupy
poor poverty
able ability
true truth
young youth
wise wisdom
teach teacher
pay payment paid
decide decision
advise advice
succeed success
solve solution
permit permission
protect protection
prepare preparation
practice practical
compete competition competitive
economy economic economical
difficult difficulty
science scientist
politics politician political
communicate communication
explain explanation
repeat repetition
apply application applicant
invent inventor invention
perform performance
investigate investigation
religion religious
evidence evident
translate translation
imitation imitate
patient patience
respond response responsible responsibility
industry industrial
impress impression
independent independence
electric electricity electronic
consider consideration
employ employee employer employment
observe observation
nation national nationality native
cost costly
possible possibility
shortage short
differ difference different
compose composition
democracy democratic
necessary necessity
organize organization
operate operation
social society
act action active activity actor actress
serve service
create creature creative
educate education
risk risky
relate relation relative relationship
direct direction director
marry marriage
law lawyer
appear appearance disappear
sight eyesight sightseeing
depend independent independence
injury injure`.split('\n').map(line=>line.split(' '))
const relatives=new Map()
for(const group of familySets)for(const w of group){
 if(!relatives.has(w))relatives.set(w,new Set())
 group.forEach(x=>relatives.get(w).add(x))
}
function related(a,b){
 if(a.includes(b)||b.includes(a)||relatives.get(a)?.has(b))return true
 const stem=w=>w.replace(/(ations?|ments?|ness|able|ible|ous|ful|ies|ing|ity|ive|ion|ers?|ed|ly|al|y|e)$/,'')
 const x=stem(a),y=stem(b)
 return Math.min(x.length,y.length)>=4&&(a.startsWith(y)||b.startsWith(x))
}
function generate(code){
 if(!/^1[0-8]\d{7}$/.test(code)||checksum(code.slice(0,-1))!==+code[8])return null
 const side=4+Math.floor(code[1]/3),level=code[1]%3
 let seed=Number(code.slice(0,-1))
 function random(n){
  seed=(seed+0x6D2B79F5)|0
  let t=Math.imul(seed^(seed>>>15),1|seed)
  t=t+Math.imul(t^(t>>>7),61|t)^t
  return Math.floor(((t^(t>>>14))>>>0)/4294967296*n)
 }
 function shuffle(a){
  for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
 const first=random(2),targets=layouts[side-4].slice()
 if(first)targets.reverse()
 const roles=shuffle(Array.from({length:side*side},(_,i)=>i<targets[0]?0:i<targets[0]+targets[1]?1:i===side*side-1?3:2))
 const words=shuffle([grade1,grade2,grade1.concat(grade2)][level].filter(x=>/^[a-z]+$/.test(x[0])))
 const cells=[]
 for(const [w,j] of words){
  if(cells.some(c=>related(w,c.w)))continue
  cells.push({w,j,role:roles[cells.length]})
  if(cells.length===roles.length)break
 }
 return {code,side,level,first,targets,cells}
}
function fresh(code,minutes){
 const b=generate(code)
 return {...b,minutes,turn:b.first,round:1,pt:[0,0],opened:[],known:[],scanned:[],left:0,used:'',pending:null,deadline:0,done:false,note:''}
}
function totals(s){return teams.map((_,t)=>s.opened.filter(i=>s.cells[i].role===t).length)}
function finish(s,winner,reason){s.done=true;s.winner=winner;s.reason=reason;s.pending=null}
function timeout(s){
 const [a,b]=totals(s),d=a*s.targets[1]-b*s.targets[0]
 finish(s,d===0?-1:d>0?0:1,'時間終了 ・ 解錠率で判定')
}
function pass(s,msg=''){
 s.turn=1-s.turn;s.round++;s.left=0;s.used='';s.pending=null;s.note=msg
}
function revealCell(s,i){
 if(s.done||!s.left||s.pending!==null||s.opened.includes(i)||!s.cells[i])return
 const {w,role}=s.cells[i]
 s.opened.push(i);s.left--
 const line=w+' → '+types[role]
 if(role===3)return finish(s,1-s.turn,line+' ・ 警報作動')
 if(role<2&&totals(s)[role]===s.targets[role])return finish(s,role,line+' ・ 全金庫を解錠')
 if(role!==s.turn&&s.left&&!s.used&&s.pt[s.turn]>=costs[role===2?'RETRY':'RECOVER']){
  s.pending=i;s.note=line;return
 }
 if(!s.left||role!==s.turn)return pass(s,line+(role===s.turn?' ・ 回数終了':role===2?' ・ 空':' ・ 相手が獲得')+' → 交代')
 s.note=line+' ・ 解錠成功！'
}
function useSkill(s,key,i){
 const price=costs[key],p=s.pending
 if(!price||s.done||!s.left||s.used||s.pt[s.turn]<price)return false
 if(p!==null?(key!==(s.cells[p].role===2?'RETRY':'RECOVER')):['RETRY','RECOVER'].includes(key))return false
 if(['SCAN','CONFIRM'].includes(key)&&(!s.cells[i]||s.opened.includes(i)))return false
 if(key==='SCAN'){
  if(s.scanned.includes(i))return false
  s.scanned.push(i)
  s.note=s.cells[i].w+' ・ '+(s.cells[i].role===3?'警報！ 開けないで！':'警報なし')
 }
 if(key==='CLEAR'){
  const empty=s.cells.map((c,j)=>j).filter(j=>s.cells[j].role===2&&!s.opened.includes(j))
  if(!empty.length)return false
  const j=empty[Math.floor(Math.random()*empty.length)]
  s.opened.push(j);s.note=s.cells[j].w+' ・ 空の金庫を除去'
 }
 if(key==='RELAY')s.note='司令官から追加の英単語を1つ聞こう'
 if(key==='CONFIRM')s.note='司令官に確認 “Did you mean '+s.cells[i].w+'?” → Yes / No'
 if(p!==null)s.note='残りの回数で解錠を続けよう'
 s.pt[s.turn]-=price;s.used=key;s.pending=null
 return true
}
