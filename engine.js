const names=['林冲','鲁智深','潘金莲','公孙胜','高俅','避','斩','金疮药','烈酒','智取生辰纲','火烧草料场','丈八蛇矛','水磨禅杖','雁翎锁子甲']
const rules=[,,,,,
'受到斩时打出，抵消本次攻击。','每回合限一次，对范围内一人造成1点伤害。','回复1点体力。濒死时自动使用自救。','本回合下一张斩伤害加1。每回合限一次。','摸两张牌。','目标弃一件装备，否则受到1点伤害。','攻击范围3。对距离2的目标出斩时摸一张牌。','攻击范围2。斩被避抵消后，可弃一张手牌追击一次。','每轮首次将受到伤害时，可弃一张手牌减少1点伤害。']
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const heroes=[
 [0,4,'隐忍 每受1点伤害，积攒1枚标记，上限3。','风雪夜 消耗2枚标记，向任意对手发动一次不计次数的攻击。'],
 [1,4,'拔柳 弃两张手牌，拆除对手一件装备。','不平 每轮一次，可替距离1的其他角色承担伤害，然后摸一张牌。'],
 [2,3,'毒酒 给对手一张黑牌，令其弃两张牌或失去1点体力。','挑唆 弃两张手牌，令一人攻击指定目标或交给你一张牌。'],
 [3,3,'呼风 弃一张黑色手牌，交换两名其他角色的座位。','唤雨 每轮一次，使用计策后可耗1点义气，令一人摸两张牌。'],
 [4,3,'陷害 暗置一张手牌于对方面前，其回合开始翻出黑牌须弃两张牌或失去1点体力。','弄权 每轮一次，消耗2点义气，将对你的攻击转给另一名合法目标。'],
 [15,3,'疏财 将一张手牌交给其他人，获得1点义气。','聚义 回合结束时，可消耗2点义气摸两张牌。'],
 [16,4,'豪饮 使用烈酒后，摸一张牌。','连斩 每回合一次，斩造成伤害后，可额外使用一张斩。'],
 [17,4,'狂斧 出牌阶段限一次，出斩时可弃一张手牌，令伤害加1。','怒返 每轮一次，受伤后可对伤害来源使用一张斩。'],
 [18,3,'运筹 摸牌阶段前，查看牌堆顶三张牌，按任意顺序放回。','妙计 每回合首次使用计策后，摸一张牌。'],
 [19,3,'轻身 每轮一次，可将一张黑色手牌当避打出。','回射 打出避后，可弃一张牌，对攻击者造成1点伤害。'],
 [20,4,'套索 弃一张手牌，夺取一名对手的一件装备。','双刀 每回合首次装备武器后，可额外使用一张斩。'],
 [21,3,'收买 给对手一张牌，拿走其一件装备。','嫁祸 每轮一次，弃两张手牌，将所受1点伤害转给另一名对手。'],
 [22,3,'擅权 每轮一次，可弃一张计策牌，令对你使用的计策失效。','封禁 弃两张手牌，令对手下回合不能使用计策。'],
 [23,4,'燃志 失去1点体力，摸两张牌。','烽起 本回合已失去体力时，第一张斩伤害加1。'],
 [24,4,'霸市 令一名手牌比你多的对手交给你一张牌。','斗狠 每回合一次，斩被避抵消后，可与目标各失去1点体力。']
].map(([img,max,...skills],i)=>({img,max,skills,name:(names.concat(['','宋江','武松','李逵','吴用','燕青','扈三娘','西门庆','蔡京','方腊','蒋门神']))[img]}))
heroes.push(
 {"name":"卢俊义","img":39,"max":4,"skills":["无双 你使用的「斩」需要两张「避」才能抵消。","麒麟 每回合首次击伤体力不低于你的角色，摸一张牌。"]},
 {"name":"关胜","img":40,"max":4,"skills":["横扫 每回合一次，弃一张手牌，使「斩」额外指定一名目标。","武圣 可以将红色手牌当作「斩」使用。"]},
 {"name":"花荣","img":41,"max":3,"skills":["神射 使用「斩」无视距离限制。","穿杨 消耗2点义气，使本次「斩」无法被「避」抵消。"]},
 {"name":"戴宗","img":42,"max":3,"skills":["神行 你与其他角色的距离视为1。","传书 每回合一次，将一张手牌交给其他角色，双方各摸一张牌。"]},
 {"name":"时迁","img":43,"max":3,"skills":["飞檐 每回合一次，随机偷取一名角色的一张手牌。","夜盗 消耗2点义气，直接获得其他角色的一件装备。"]},
 {"name":"孙二娘","img":44,"max":3,"skills":["蒙汗药 弃一张黑色手牌，令一名角色下回合少摸一张牌。","黑店 每轮一次，受到伤害后，随机获得伤害来源的一张手牌。"]},
 {"name":"武大郎","img":45,"max":3,"skills":["炊饼 每回合一次，弃两张手牌，令自己或其他角色恢复1点体力。","忍辱 每轮首次受到伤害后，摸两张牌。"]},
 {"name":"林娘子","img":46,"max":3,"skills":["贞烈 每轮一次，可弃一张红色手牌，抵消对自己使用的计策。","守望 其他角色濒死时，可将红色手牌当作「金疮药」使用。"]},
 {"name":"镇关西","img":47,"max":4,"skills":["强买 每回合一次，指定一名角色交给你一张手牌，否则你对其发动一次「斩」。","横行 攻击手牌少于自己的角色时，无视其防具。"]}
)
const newHeroStart=heroes.length
const recruits=[
 ["杨志", 4, "宝刀 使用「斩」时，无视目标的防具。", "押运 装备被其他角色夺走时，摸两张牌。"],
 ["史进", 4, "龙纹 每损失1点体力，攻击范围增加1。", "奋勇 体力不超过2时，每回合可额外使用一张「斩」。"],
 ["秦明", 4, "霹雳 每回合首次使用「斩」时，可弃两张牌使伤害加1。", "震慑 每回合一次，击伤目标后令其弃一张手牌。"],
 ["李师师", 3, "倾城 每回合一次，令一人交出一张红牌，否则其下回合不能使用「斩」。", "琴韵 每轮首次成为计策目标时，摸一张牌。"],
 ["呼延灼", 4, "双鞭 装备武器时，每回合可额外使用一张「斩」。", "铁骑 装备坐骑时，其他角色到你的距离增加1。"],
 ["徐宁", 4, "钩镰 对装备坐骑的目标使用「斩」时，伤害加1。", "金甲 没有防具时，每轮首次受到的「斩」伤害减1。"],
 ["张顺", 3, "潜水 每轮一次，可将一张红色手牌当「避」打出。", "浪击 打出「避」后，摸一张牌。"],
 ["安道全", 3, "回春 每回合一次，可弃一张红牌，令一名角色恢复1点体力。", "妙手 使用「金疮药」时，额外恢复1点体力。"],
 ["柴进", 3, "富甲 正常摸牌阶段，额外摸一张牌。", "好客 每回合一次，可交给其他角色一张手牌，获得1点义气。"],
 ["顾大嫂", 4, "泼辣 每轮首次受到伤害后，令伤害来源弃一张手牌。", "护短 其他角色濒死时，可弃两张手牌救援。"],
 ["高衙内", 3, "仗势 每回合一次，可弃一张牌，令对手弃一件装备或两张手牌。", "胆怯 每轮首次受到伤害后，摸一张牌。"],
 ["童贯", 3, "征讨 消耗2点义气，对两名不同角色各发动一次「斩」。", "监军 其他角色阵亡时，摸一张牌。"]
]
recruits.forEach(([name,max,...skills],i)=>heroes.push({name,max,skills,img:62+i}))
const mounted=p=>!!(p.mount||p.defMount)
const medicine=p=>p.h===31?2:1
const red=c=>['♥','♦'].includes(suit(c))
const slashCard=(p,c)=>c===6||p.h===16&&red(c)
const activeSkills=['倾城','回春','好客','仗势','征讨','武圣','传书','飞檐','夜盗','蒙汗药','炊饼','强买','风雪夜','拔柳','毒酒','挑唆','呼风','陷害','疏财','套索','收买','封禁','燃志','霸市']
const suitsByCard={5:'♦',6:'♠',7:'♥',8:'♣',9:'♥',10:'♠',11:'♠',12:'♣',13:'♦'}
const additions=[["调虎离山","♣3","令一名对手下回合不能使用斩。"],["请君入瓮","♦5","目标打出避，否则受到1点伤害。"],["大闹野猪林","♠9","其他角色依次打出斩，否则受到1点伤害。"],["雪夜上梁山","♥6","回复1点体力，摸一张牌。"],["偷天换日","♦J","与一名对手交换一张手牌。"],["棒打洪教头","♣Q","双方轮流打出斩，先无法出斩者受到1点伤害。"],["智取大名府","♠4","获得一名对手的一件装备。"],["反间计","♥J","抽取对手一张手牌，若其猜错花色，受到1点伤害。"],["双板斧","♠5","攻击范围2。斩被抵消后，可弃两张牌造成1点伤害。"],["戒刀","♦8","攻击范围2。每回合首次出斩无视防具。"],["青龙偃月刀","♣K","攻击范围3。击败角色后摸两张牌。"],["麒麟黄金甲","♥K","每轮首次受到伤害时，伤害减1。"],["软猬甲","♣2","受到距离1的斩攻击时，攻击者弃一张牌。"],["踢雪乌骓","♠J","你到其他角色的距离减少1，最小为1。"]]
additions.forEach(([name,rank,rule],i)=>{names[i+25]=name;rules[i+25]=rule;suitsByCard[i+25]=rank[0]})
// Slots 39–47 are portraits. Keep the card numbers aligned with their artwork.
const expansion=[
 ['将计就计','♣Q',6,'响应计策，抵消对一人的效果。可反制另一张将计就计。'],
 ['借刀杀人','♣6',3,'令持武器的对手对其攻击范围内的另一人出斩，否则将武器交给你。'],
 ['连环计','♠8',3,'关联两人（可选自己）。一方受伤时另一方受1点伤害，解除关联。'],
 ['兵马未动','♠10',3,'令对手跳过下一次正常摸牌阶段。'],
 ['美人计','♥7',2,'查看一名对手的所有手牌并拿走一张。'],
 ['大宴聚义厅','♥9',2,'每名存活角色恢复1点体力，不超过体力上限。'],
 ['梁山分金','♦6',2,'按存活人数亮牌，从使用者开始，每人依次选取一张。'],
 ['草船疑兵','♣7',3,'响应对你的斩，抵消本次攻击，你与攻击者各摸一张牌。'],
 ['朴刀','♠7',2,'攻击范围2。每回合首次出斩攻击无装备目标时，伤害加1。'],
 ['浑铁禅杖','♠K',1,'攻击范围3。可将任意两张手牌当一张斩使用或打出。'],
 ['落日弓','♦A',1,'攻击范围4。斩造成伤害后可弃置目标的一匹坐骑。'],
 ['燕翎甲','♦10',2,'每轮首次受到计策伤害时减免1点。'],
 ['照夜玉狮子','♥Q',1,'防御坐骑。其他角色到你的距离增加1。'],
 ['风火赤兔马','♦K',1,'进攻坐骑。你到其他角色的距离减1，斩命中后可耗1点义气摸一张牌。']
]
expansion.forEach(([name,rank,count,rule],i)=>{names[i+48]=name;rules[i+48]=rule;suitsByCard[i+48]=rank[0]})
const suit=c=>suitsByCard[c]
const black=c=>['♠','♣'].includes(suit(c))
const slotOf=c=>c===60?'defMount':[38,61].includes(c)?'mount':[13,36,37,59].includes(c)?'armor':[11,12,33,34,35,56,57,58].includes(c)?'weapon':null
const equipment=p=>['armor','weapon','mount','defMount'].filter(k=>p[k])
const trick=c=>c===9||c===10||c>=25&&c<=32||c>=48&&c<=55
const others=(g,p)=>g.alive.filter(x=>x!==p)
const range=p=>(({11:3,12:2,33:2,34:2,35:3,56:2,57:3,58:4})[p.weapon]||1)+(p.h===25?p.max-p.hp:0)
const heroPool=()=>shuffle(heroes.map((_,i)=>i))
const roles=['寨主','义士','反贼','反贼','暗探']
const goals={
 寨主:'活到最后，消灭两名反贼和暗探。',
 义士:'保护寨主，消灭反贼和暗探。即使出局也能随寨主获胜。',
 反贼:'击败寨主，防止暗探独活。出局后仍可随同伴获胜。',
 暗探:'先除掉其余三人，最后击败寨主，独自存活。'
}
const team=role=>role==='义士'?'寨主':role
const skillCosts={回春:1,好客:1,仗势:1,炊饼:2,蒙汗药:1,传书:1,拔柳:2,挑唆:2,封禁:2,呼风:1,毒酒:1,疏财:1,套索:1,收买:1,陷害:1}
const gifts=['好客','传书','疏财']
const heals=['炊饼','回春']
const attacks=[6,'武圣','浑铁禅杖']
const defenses=[5,7,48,55]
const levels={
 easy:{name:'简单',title:'初入江湖',tip:'按手牌顺序出招，较少配合'},
 normal:{name:'普通',title:'绿林好汉',tip:'善用装备和技能，判断敌友'},
 hard:{name:'困难',title:'梁山豪杰',tip:'留牌防守，伺机拆甲连攻'}
}
const levelOf=key=>Object.hasOwn(levels,key)?key:'normal'
class Match{
 constructor(lineup,identities=null,difficulty='normal'){
  this.difficulty=levelOf(difficulty)
  this.ps=lineup.map((h,id)=>({...heroes[h],h,id,hp:heroes[h].max,hand:[],armor:0,weapon:0,mount:0,defMount:0,link:null,skipDraw:false,guard:0,qi:1,marks:0,used:{},trap:[],ban:false}))
  this.identity=!!identities
  this.ps.forEach((p,i)=>{p.role=identities?.[i];p.trust=0})
  this.leader=this.ps.find(p=>p.role==='寨主')
  if(this.identity){this.leader.max++;this.leader.hp=this.leader.max}
  this.order=this.ps.slice()
  // Shuffle all 144 cards together, including the six formerly reserved for seat 0.
  this.deck=shuffle([16,32,8,6,6,5,3,2,3,2,3,2,3,2,3,2,2,2,2,2,2,2,2].flatMap((n,i)=>Array(n).fill(i<9?i+5:i+16)).concat(expansion.flatMap((entry,i)=>Array(entry[2]).fill(i+48))))
  this.bin=[];this.round=1;this.turn=0;this.log=[];this.done=new Set()
  for(const p of this.ps)this.draw(p,4)
  this.reset()
 }
 // Re-evaluate conditional bonuses when a weapon or HP changes mid-turn.
 get slashBonus(){return Number(this.actor.h===25&&this.actor.hp<=2||this.actor.h===28&&!!this.actor.weapon)}
 get slashes(){return Math.max(0,this.baseSlashes+this.slashBonus)}
 set slashes(n){this.baseSlashes=n-this.slashBonus}
 reset(){this.baseSlashes=1;this.wine=false;this.used=new Set();this.lost=false;this.silenced=this.actor.noSlash;this.actor.noSlash=false;this.banned=this.actor.ban;this.actor.ban=false}
 get hard(){return this.difficulty==='hard'}
 get easy(){return this.difficulty==='easy'}
 get me(){return this.ps[0]}
 get actor(){return this.ps[this.turn]}
 get alive(){return this.order.filter(p=>p.hp>0)}
 get winner(){
  if(!this.identity||this.dying||this.pairedLoss)return null
  const live=this.alive
  if(!live.length)return '平局'
  if(!this.leader.hp)return live.length===1&&live[0].role==='暗探'?'暗探':'反贼'
  return live.every(p=>team(p.role)==='寨主')?'寨主':null
 }
 get over(){return this.identity?!!this.winner:this.me.hp<=0||this.alive.length<=1}
 get won(){return this.identity?this.winner===team(this.me.role):!!this.me.hp}
 visibleRole(p){
  if(!this.identity)return ''
  return p===this.me||p===this.leader||(!p.hp&&p!==this.dying)||this.over?p.role:'未知'
 }
 // Only public actions affect the estimate. Positive values indicate support for the leader.
 observe(a,b,help=false){
  if(!this.identity||!a||!b||a===b||a===this.leader)return
  const weight=b===this.leader?3:Math.sign(b.trust)*Math.min(1.5,Math.abs(b.trust)/2)
  a.trust=Math.max(-6,Math.min(6,a.trust+(help?weight:-weight)))
 }
 // A decision can see its own role, the public leader and public actions.
 // During rescue the dying player is already absent from this.alive.
 threat(a,b){
  if(!this.identity)return 0
  if(b===this.leader){
   if(a.role==='反贼')return this.hard?12:this.easy?1:6
   if(a.role==='暗探'&&!this.alive.some(p=>p!==a&&p!==b))return 12
   return -10
  }
  // A live duel against the leader cannot contain a surviving guard.
  if(this.hard&&a===this.leader&&this.alive.length===2&&b.hp>0)return 9
  if(this.easy)return 0
  if(a.role==='暗探'){
   if(!this.hard)return this.leader.hp<=2?-b.trust:b.trust*.55
   const rivals=others(this,a).filter(p=>p!==this.leader)
   if(!rivals.length||rivals.length===1&&rivals[0]===b)return 9
   // Keep the leader alive. When safe, weaken whichever camp is stronger.
   const strength=p=>p.hp+Math.min(5,p.hand.length)*.4+(p.armor?1:0)
   const balance=rivals.reduce((n,p)=>n+Math.sign(p.trust)*strength(p),strength(this.leader))
   const defend=this.leader.hp<=2||balance<=0
   return (defend?-1:1)*b.trust+strength(b)*.25
  }
  // There is only one guard. The guard knows all non-leaders are opponents.
  if(this.hard&&a.role==='义士')return Math.max(1,-b.trust)
  const trust=a.role==='反贼'?b.trust:-b.trust
  return this.hard?trust*1.35:trust
 }
 ally(a,b){return a===b||this.threat(a,b)<-1}
 enemyTarget(a,b){
  if(a===b)return false
  if(!this.hard)return this.threat(a,b)>-8
  return !this.ally(a,b)
 }
 safeHit(a,b){
  if(!this.enemyTarget(a,b))return false
  if(!b.link||!this.ally(a,b.link))return true
  // A link to oneself must not block both players from acting in a duel.
  return b.link===a&&(this.alive.length===2||a.hp>2)
 }
 *rescue(p){
  for(const q of this.alive){
   const canSave=c=>this.identity&&c===7||q.h===22&&red(c)
   while(p.hp<=0){
    if(q.id&&!(this.threat(q,p)<=-2&&(q.hp>1||p===this.leader)))break
    if(q.id&&this.easy&&q.role!=='义士')break
    const guard=q.h===33&&q.hand.length>=2, normal=q.hand.some(canSave)
    if(!normal&&!guard)break
    let pair=guard&&!normal
    if(guard&&normal){
     const k=yield* this.option(q,p.name+' 濒死 · 选择救援方式',['使用金疮药','护短 · 弃两张手牌'],0,true)
     if(k<0)break
     pair=k===1
    }
    const action=pair?'护短':q.h===22?'守望':q.h===31?'妙手':'金疮药'
    if(!(yield* this.pay(q,pair?2:1,p.name+' 濒死 · '+action+'救援'+(pair?'，弃两张手牌':''),pair?()=>true:canSave,true)))break
    const amount=pair?1:medicine(q)
    p.hp+=amount;this.observe(q,p,true)
    yield {heal:p.id,amount,msg:q.name+' 使用'+action+'救援'+p.name+'，恢复'+amount+'点体力'}
   }
   if(p.hp>0)return
  }
 }
 get range(){return range(this.actor)}
 get power(){return 1+Number(this.wine)+Number(this.actor.h===13&&this.lost&&!this.used.has('斩'))}
 distance(a,b){let list=this.alive,d=Math.abs(list.indexOf(a)-list.indexOf(b));return a===b?0:a.h===18?1:Math.max(1,Math.min(d,list.length-d)+Number(b.h===28&&mounted(b))+(b.defMount?1:0)-(a.mount?1:0))}
 replenish(n){if(this.deck.length<n)this.deck.unshift(...shuffle(this.bin.splice(0)))}
 draw(p,n){this.replenish(n);while(n--&&this.deck.length)p.hand.push(this.deck.pop())}
 remove(p,k){if(p[k])this.bin.push(p[k]);p[k]=0}
 fireSlot(p){return p.weapon?'weapon':p.armor?'armor':p.mount?'mount':p.defMount?'defMount':null}
 // Discard the cheapest legal card. A last copy can be worth more than duplicates.
 value(p,c){
  if(this.hard){
   // In a duel, an unused link or a borrowed blade cannot set up a second foe.
   if(this.alive.length===2&&[49,50,53].includes(c))return 1
   if(c===7)return p.hp<=2?16:12
   if(c===5)return p.hand.filter(k=>k===5).length<2?11:6
   if(c===48)return 10
   if(c===55)return 9
   if(c===6&&this.actor===p&&this.slashes&&!this.silenced)return 7
  }
  if(c===48||c===55)return 8;if(c>=25)return slotOf(c)?(p[slotOf(c)]?1:5):c===28?8:6;return ({5:6,6:5,7:9,8:p.h===6?6:2,9:9,10:7,11:p.weapon?1:3,12:p.weapon?1:4,13:p.armor?1:5})[c]}
 // Optional costs must leave a reserve. Forced losses and rescue stay legal.
 reserve(p,c,hand){
  if(defenses.includes(c))return true
  if(this.actor!==p||this.silenced||!this.slashes)return false
  if(c===6)return true
  return c===8&&!this.wine&&!this.used.has('烈酒')&&hand.includes(6)
 }
 spare(p,n,filter=()=>true,hand=p.hand){
  const keep=new Set()
  let count=0
  for(const c of hand){
   if(this.reserve(p,c,hand)&&!keep.has(c)){keep.add(c);continue}
   if(filter(c))count++
  }
  return count>=n
 }
 spend(p,n,filter){
  return !p.id||!this.hard||this.spare(p,n,filter)
 }
 *option(p,title,items,auto=0,optional=false){
  if(!items.length)return -1
  if(p.id)return auto
  return yield {ask:title,items,optional}
 }
 *yes(p,title,auto=true){return (yield* this.option(p,title,['发动'],auto?0:-1,true))===0}
 *pay(p,n,title,filter=()=>true,optional=false,dest=this.bin){
  let ids=p.hand.map((c,i)=>i).filter(i=>filter(p.hand[i]))
  if(ids.length<n)return false
  const chosen=[]
  while(chosen.length<n){
   const price=i=>{
    const c=p.hand[i]
    if(this.hard&&this.reserve(p,c,p.hand)){
     if(ids.some(j=>j!==i&&p.hand[j]===c))return 5
     return this.value(p,c)+(defenses.includes(c)?10:8)
    }
    return this.value(p,c)
   }
   const best=ids.reduce((a,b)=>price(a)<=price(b)?a:b)
   const k=yield* this.option(p,title+(n>1?' · '+(chosen.length+1)+' / '+n:''),ids.map(i=>p.hand[i]),ids.indexOf(best),optional)
   if(k<0)return false
   chosen.push(ids.splice(k,1)[0])
  }
  for(let i of chosen.sort((a,b)=>b-a))dest.push(p.hand.splice(i,1)[0])
  return true
 }
 *pick(p,title,list,optional=false,prefer=null){
  if(p.id&&this.hard&&optional&&!prefer)list=list.filter(q=>this.safeHit(p,q))
  let best=prefer||list.slice().sort((a,b)=>this.threat(p,b)-this.threat(p,a)+a.hp-b.hp||a.hand.length-b.hand.length)[0]
  const k=yield* this.option(p,title,list.map(q=>q.name+' · '+q.hp+'血'),list.indexOf(best),optional)
  return list[k]
 }
 *penalty(p,title,source){
  if(p.hand.length>=2&&(!p.id||p.hp<=2||p.hand.length>=4)){
   if(yield* this.pay(p,2,title+' · 弃两张牌，放弃则失去1点体力',()=>true,true)){yield {msg:p.name+' 弃置两张牌'};return}
  }
  yield* this.loss(p,1,false,source)
 }
 *loss(p,n,damage=false,src=null){
  if(!p.hp||!n)return
  if(p===this.actor)this.lost=true
  if(damage&&p.h===0)p.marks=Math.min(3,p.marks+n)
  p.hp-=n
  let meds=0
  while(p.hp<=0&&p.hand.includes(7)){p.hand.splice(p.hand.indexOf(7),1);this.bin.push(7);p.hp+=medicine(p);meds++}
  if((this.identity||this.alive.some(x=>x.h===22||x.h===33))&&p.hp<=0){this.dying=p;yield* this.rescue(p);this.dying=null}
  p.hp=Math.max(0,p.hp)
  if(!p.hp){this.bin.push(...p.hand.splice(0),...p.trap.splice(0));this.remove(p,'weapon');this.remove(p,'armor');this.remove(p,'mount');this.remove(p,'defMount');this.unlink(p)}
  if(!p.hp){
   const governor=this.alive.find(q=>q.h===35)
   if(governor){this.draw(governor,1);yield {msg:'童贯发动监军，'+p.name+'出局，摸一张牌'}}
  }
  if(!p.hp&&src?.hp&&src!==p&&src.weapon===35){this.draw(src,2);yield {msg:src.name+' 以青龙偃月刀击败'+p.name+'，摸两张牌'}}
  yield {msg:p.name+(damage?' 受到'+n+'点伤害':' 失去'+n+'点体力')+(meds?(p.h===31?' · 妙手，金疮药自救 ×':' · 金疮药自救 ×')+meds:'')+(!p.hp?' · 出局'+(this.identity?' · '+p.role:''):''),hit:p.id,amount:n,selfHeal:meds}
 }
 unlink(p){
  if(p.link){p.link.link=null;p.link=null}
 }
 *hurt(p,n,src,redirect=false,pierce=false,kind='normal'){
  if(!p.hp||this.over)return 0
  let lu=this.alive.find(x=>x.h===1&&x.used.save!==this.round&&this.distance(x,p)===1)
  if(!redirect&&lu&&(yield* this.yes(lu,'不平 · 替'+p.name+'承担'+n+'点伤害并摸一张牌',lu!==src&&lu.hp>n&&n===1&&this.alive.length>2&&this.ally(lu,p)))){
   lu.used.save=this.round;this.observe(lu,p,true);yield {msg:'鲁智深发动不平，替'+p.name+'挡下伤害'}
   const hit=yield* this.hurt(lu,n,src,true,false,kind);if(lu.hp)this.draw(lu,1);return hit
  }
  if(kind==='slash'&&p.h===29&&!p.armor&&p.used.gold!==this.round){
   p.used.gold=this.round;n--;yield {msg:'徐宁发动金甲，斩伤害减1',fx:'counter'}
  }
  if(kind==='scheme'&&p.armor===59&&p.used.feather!==this.round){
   p.used.feather=this.round;n--
   yield {msg:p.name+'发动燕翎甲，计策伤害减1',fx:'counter',to:p.id,from:p.id}
  }
  if(!pierce&&[13,36].includes(p.armor)&&p.guard!==this.round){
   p.guard=this.round
   if(p.armor===36){n--;yield {msg:p.name+' 发动麒麟黄金甲，伤害减1'}}
   else if(yield* this.pay(p,1,'锁子甲 · 弃一张牌减免1点伤害',()=>true,true)){n--;yield {msg:p.name+' 发动锁子甲，伤害减1'}}
  }
  if(!n)return 0
  let hit=0
  if(!redirect&&p.h===11&&p.used.blame!==this.round&&p.hand.length>=2&&(n>=p.hp||this.spend(p,2))){
   const q=yield* this.pick(p,'嫁祸 · 选择转移1点伤害的目标',others(this,p),true)
   if(q&&(yield* this.pay(p,2,'嫁祸 · 弃两张手牌',()=>true,true))){
    p.used.blame=this.round;n--;yield {msg:'西门庆嫁祸给'+q.name};hit=yield* this.hurt(q,1,src,true,false,kind)
   }
  }
  if(!n||this.over)return hit
  const reward=src?.h===15&&src.hp>0&&p!==src&&p.hp>=src.hp&&!this.used.has('麒麟')
  const partner=kind==='chain'?null:p.link
  if(partner)this.unlink(p)
  yield* this.loss(p,n,true,src)
  if(!this.over&&p.hp&&p.h===33&&p.used.spicy!==this.round){
   p.used.spicy=this.round
   if(src?.hp&&src!==p&&src.hand.length){
    yield* this.pay(src,1,'泼辣 · 弃一张手牌')
    yield {msg:'顾大嫂发动泼辣，'+src.name+'弃一张手牌',from:p.id,to:src.id}
   }
  }
  if(p.hp&&p.h===34&&p.used.fear!==this.round){
   p.used.fear=this.round;this.draw(p,1);yield {msg:'高衙内发动胆怯，摸一张牌'}
  }
  if(!this.over&&src?.hp&&src.h===26&&p!==src&&p.hp&&p.hand.length&&!this.used.has('震慑')){
    this.used.add('震慑')
    yield* this.pay(p,1,'震慑 · 弃一张手牌')
    yield {msg:'秦明发动震慑，'+p.name+'弃一张手牌',from:src.id,to:p.id}
  }
  if(partner?.hp&&!this.over){
   yield {msg:'连环计 · '+p.name+'传导至'+partner.name+'，锁链解除',from:p.id,to:partner.id,fx:'chain'}
   yield* this.hurt(partner,1,src,false,false,'chain')
  }
  if(reward&&src.hp){this.used.add('麒麟');this.draw(src,1);yield {msg:'卢俊义发动麒麟，摸一张牌'}}
  if(p.hp&&p.h===21&&p.used.endure!==this.round){
   p.used.endure=this.round;this.draw(p,2);yield {msg:'武大郎发动忍辱，摸两张牌'}
  }
  if(p.hp&&p.h===20&&src?.hp&&src!==p&&src.hand.length&&p.used.inn!==this.round){
   p.used.inn=this.round;yield* this.steal(p,src,'黑店')
  }
  if(!this.over&&p.hp&&p.h===7&&src?.hp&&p!==src&&(!p.id||!this.hard||this.safeHit(p,src))&&p.used.ret!==this.round&&
    (yield* this.respond(p,'怒返 · 对'+src.name+'出斩','不反击'))){
   p.used.ret=this.round;yield {msg:'李逵发动怒返',from:p.id,to:src.id};yield* this.strike(p,src,1)
  }
  return n+hit
 }
 *steal(a,b,label){
  const c=b.hand.splice(Math.floor(Math.random()*b.hand.length),1)[0]
  a.hand.push(c)
  yield {msg:a.name+' 发动'+label+'，取走'+b.name+'的'+(!a.id||!b.id?names[c]:'一张手牌'),from:a.id,to:b.id}
 }
 *escort(p){
  if(p.h===24){this.draw(p,2);yield {msg:'杨志发动押运，摸两张牌'}}
 }
 canDodge(p,c){
  return c===5||p.used.light!==this.round&&(p.h===9&&black(c)||p.h===30&&red(c))
 }
 *strike(a,b,n,again=false,unlimited=false,scheme=false,pierce=false){
  if(!scheme&&b.h===4&&b.qi>=2&&b.used.turn!==this.round){
   const t=yield* this.pick(b,'弄权 · 消耗2点义气转移攻击',others(this,a).filter(p=>p!==b&&(unlimited||a.h===17||this.distance(a,p)<=range(a))),true)
   if(t){b.used.turn=this.round;b.qi-=2;yield {msg:'高俅发动弄权，转向'+t.name,from:a.id,to:t.id};b=t}
  }
  if(!scheme&&a.weapon===56&&!equipment(b).length&&!this.used.has('朴刀'+a.id)){
   this.used.add('朴刀'+a.id);n++
   yield {msg:a.name+'发动朴刀，伤害加1',fx:'steel'}
  }
  if(!scheme&&a.h===24&&b.armor){pierce=true;yield {msg:'杨志发动宝刀，无视'+b.name+'的防具',fx:'steel'}}
  if(!scheme&&a.h===29&&mounted(b)){n++;yield {msg:'徐宁发动钩镰，伤害加1',fx:'steel'}}
  if(!scheme&&a.h===23&&b.armor&&b.hand.length<a.hand.length){
   pierce=true;yield {msg:'镇关西发动横行，无视'+b.name+'的防具'}
  }
  if(!scheme&&!pierce&&b.armor===37&&this.distance(a,b)===1&&a.hand.length){
   yield* this.pay(a,1,'软猬甲 · 弃置一张手牌')
   yield {msg:b.name+' 的软猬甲令'+a.name+'弃一张牌'}
  }
  if(!scheme&&a.weapon===11&&this.distance(a,b)===2)this.draw(a,1)
  if(!scheme&&b.hand.includes(55)&&this.canRespond(b)&&
    (yield* this.yes(b,'草船疑兵 · 抵消'+a.name+'的斩（'+n+'点），双方各摸一张牌',!b.hand.includes(5)||a.h===15||a.h===17||b.hp<=n))){
   this.bin.push(b.hand.splice(b.hand.indexOf(55),1)[0])
   yield {msg:b.name+'使用草船疑兵抵消斩',card:55,from:b.id,to:a.id}
   if(!(yield* this.counter(b,55,b,{}))){
    this.draw(a,1);this.draw(b,1);yield {msg:'草船疑兵生效，双方各摸一张牌'};return 0
   }
  }
  if(!scheme&&a.h===17&&a.qi>=2&&(yield* this.yes(a,'穿杨 · 消耗2点义气，令'+b.name+'不能出避',b.hand.length>0))){
   a.qi-=2;yield {msg:'花荣发动穿杨，此斩不能闪避'}
   return yield* this.hit(a,b,n,scheme,pierce)
  }
  const need=!scheme&&a.h===15?2:1
  if(need===2){
   yield {msg:'卢俊义发动无双，需连续打出两张避'}
   const available=b.hand.filter(c=>c===5).length+Number(b.hand.some(c=>c!==5&&this.canDodge(b,c)))
   if(available<2&&b.h!==30){yield {msg:b.name+'不足两张避，无法抵消'};return yield* this.hit(a,b,n,scheme,pierce)}
  }
  for(let j=0;j<need;j++){
  let opts=b.hand.map((c,i)=>i).filter(i=>this.canDodge(b,b.hand[i]))
  const k=yield* this.option(b,a.name+' 攻击你 · '+n+'点伤害，打出避'+(need===2?'（无双 '+(j+1)+'/2）':'')+(b.h===9?'或用轻身':b.h===30&&b.used.light!==this.round?'或用潜水':''),opts.map(i=>b.hand[i]),Math.max(0,opts.indexOf(b.hand.indexOf(5))),true)
  if(k<0)return yield* this.hit(a,b,n,scheme,pierce)
  let card=b.hand.splice(opts[k],1)[0];this.bin.push(card)
  if(card!==5)b.used.light=this.round
  yield {msg:b.name+(card===5?' 打出避':' 发动'+(b.h===30?'潜水':'轻身')+'，将'+names[card]+'当避'),card:5,from:b.id}
  if(b.h===30){this.draw(b,1);yield {msg:'张顺发动浪击，摸一张牌'}}
  }
  if(b.h===9&&this.spend(b,1)&&(!b.id||!this.hard||this.safeHit(b,a))&&(yield* this.pay(b,1,'回射 · 弃一张牌对'+a.name+'造成1点伤害',()=>true,true))){
   yield {msg:'燕青发动回射'};yield* this.hurt(a,1,b)
  }
  if(scheme||!a.hp||!b.hp||this.over)return 0
  if(a.weapon===33&&this.spend(a,2)&&(yield* this.pay(a,2,'双板斧 · 弃两张手牌追加1点伤害',()=>true,true))){
   yield {msg:a.name+' 发动双板斧'};return yield* this.hurt(b,1,a)
  }
  if(a.h===14&&!this.used.has('斗狠')&&(yield* this.yes(a,'斗狠 · 你与'+b.name+'各失去1点体力',a.hp>1&&a.hp>=b.hp))){
   this.used.add('斗狠');yield {msg:'蒋门神发动斗狠'};this.pairedLoss=true;yield* this.loss(a,1);yield* this.loss(b,1,false,a);this.pairedLoss=false
  }
  if(a.hp&&b.hp&&!this.over&&!again&&a.weapon===12&&this.spend(a,1)&&(yield* this.pay(a,1,'水磨禅杖 · 弃一张牌追击',()=>true,true))){
   yield {msg:a.name+' 挥杖追击',from:a.id,to:b.id};return yield* this.strike(a,b,1,true)
  }
  return 0
 }
 *hit(a,b,n,scheme,pierce){
  const damage=yield* this.hurt(b,n,a,false,pierce,scheme?'scheme':'slash')
  if(!damage||scheme||!a.hp||this.over)return damage
  if(a.weapon===58&&b.hp){
   const slots=['mount','defMount'].filter(k=>b[k])
   const pick=yield* this.option(a,'落日弓 · 弃置'+b.name+'的一匹坐骑',slots.map(k=>b[k]),slots.indexOf('defMount')>=0?slots.indexOf('defMount'):0,true)
   if(pick>=0){const k=slots[pick],item=b[k];this.remove(b,k);yield {msg:'落日弓射落'+names[item],from:a.id,to:b.id,fx:'bow'}}
  }
  if(a.mount===61&&a.qi&&(yield* this.yes(a,'风火赤兔马 · 消耗1点义气摸一张牌'))){
   a.qi--;this.draw(a,1);yield {msg:a.name+'发动风火赤兔马，摸一张牌',fx:'hoof'}
  }
  return damage
 }
 targets(c){
  const a=this.actor
  if(c===50){
   const free=this.alive.filter(p=>!p.link)
   return free.length>=2?free:[]
  }
  if(c==='炊饼'||c==='回春')return this.alive.filter(p=>p.hp<p.max)
  return others(this,a).filter(p=>{
   if(c==='仗势')return equipment(p).length||p.hand.length>=2
   if(c==='倾城')return !p.noSlash
   if(c===49)return p.weapon&&this.victims(p).length
   if(c===51)return !p.skipDraw
   if(c===52)return p.hand.length
   if(c===6||c==='武圣'||c==='浑铁禅杖')return a.h===17||this.distance(a,p)<=range(a)
   if(c==='飞檐')return p.hand.length
   if(c==='蒙汗药')return !p.drug
   if(c==='夜盗')return equipment(p).length
   if([31,'套索','收买','拔柳'].includes(c))return equipment(p).length
   if([29,32].includes(c))return p.hand.length>0
   if(c==='霸市')return p.hand.length>a.hand.length
   if(c==='挑唆')return p.hand.length
   return true
  })
 }
 needs(c){return [6,10,25,26,29,30,31,32,49,50,51,52].includes(c)||typeof c==='string'&&c!=='燃志'}
 invalid(c){
  const a=this.actor
  if(c===48)return '计策生效前可响应'
  if(c===55)return '对你出斩时可响应'
  if(c==='浑铁禅杖')return a.weapon!==57?'未装备浑铁禅杖':a.hand.length<2?'需要两张手牌':this.invalid(6)
  if(c===6&&this.silenced)return '本回合不能使用斩'
  if(c===29&&a.hand.length<2)return '需要另一张手牌交换'
  if(typeof c==='number'&&this.needs(c)&&!this.targets(c).length)return '没有符合条件的目标'
  if(c===5)return '受到斩时才能使用避'
  if(c===6&&!this.slashes)return '本回合已用完斩'
  if(c===7&&a.hp===a.max)return '体力已满'
  if(c===8&&this.silenced)return '本回合无法出斩'
  if(c===8&&(this.wine||this.used.has('烈酒')||!this.slashes))return '本回合无法再饮酒'
  if(this.banned&&trick(c))return '蔡京封禁中，本回合不能使用计策'
  if(typeof c==='string'){
   if(!a.skills.some(s=>s.startsWith(c+' '))||!activeSkills.includes(c))return '被动技能'
   if(c==='武圣')return this.invalid(6)||(!a.hand.some(red)?'需要红色手牌':'')
   if(c==='强买'&&this.silenced)return '调虎离山 · 本回合不能发动强买'
   if(c==='征讨'){
    if(this.silenced)return '禁斩期间不能发动征讨'
    if(this.alive.length<3)return '需要两名其他角色'
    if(a.qi<2)return '需要2点义气'
   }
   if(c==='回春'&&!a.hand.some(red))return '缺少红色手牌'
   if((c==='仗势'||c==='好客')&&!a.hand.length)return '缺少手牌'
   if(c==='夜盗'&&a.qi<2)return '需要2点义气'
   if(c==='炊饼'&&a.hand.length<2)return '需要两张手牌'
   if(c==='传书'&&!a.hand.length)return '缺少手牌'
   if(c==='蒙汗药'&&!a.hand.some(black))return '缺少黑色手牌'
   if(this.used.has(c))return '本回合已使用'
   if(c==='风雪夜'&&a.marks<2)return '需要2枚隐忍标记'
   if(['毒酒','呼风'].includes(c)&&!a.hand.some(black))return '缺少黑色手牌'
   if(['挑唆','呼风'].includes(c)&&this.alive.length<3)return '需要两名其他角色'
   if(['拔柳','挑唆','封禁'].includes(c)&&a.hand.length<2)return '需要两张手牌'
   if(['疏财','收买','套索','陷害'].includes(c)&&!a.hand.length)return '缺少手牌'
   if(this.needs(c)&&!this.targets(c).length)return '没有符合条件的目标'
  }
  return ''
 }
 *skill(s,b){
  const a=this.actor
  let t,key
  if(s==='浑铁禅杖'){
   if(!(yield* this.pay(a,2,'浑铁禅杖 · 选择两张牌当斩',()=>true,true)))return
   this.observe(a,b);yield {msg:a.name+'发动浑铁禅杖，对'+b.name+'出斩',from:a.id,to:b.id,card:6}
   yield* this.slash(a,b);return
  }
  if(s==='武圣'){
   if(!(yield* this.pay(a,1,'武圣 · 选择一张红牌当斩',red,true)))return
   this.observe(a,b)
   yield {msg:'关胜发动武圣，对'+b.name+'出斩',card:6,from:a.id,to:b.id}
   yield* this.slash(a,b);return
  }
  if(s==='征讨'){
   const list=others(this,a).filter(q=>q!==b&&(!a.id||(this.hard?this.safeHit(a,q):this.threat(a,q)>-1)))
   t=yield* this.pick(a,'征讨 · 另选一人，与'+b.name+'各受一斩',list,true)
   if(!t)return
   a.qi-=2
  }
  if(['挑唆','呼风'].includes(s)){
   const list=others(this,a).filter(x=>x!==b)
   const prefer=a.id&&this.hard&&s==='呼风'?this.swapTarget(a):null
   t=yield* this.pick(a,s+' · '+(s==='呼风'?'与'+b.name+'交换座位':'让'+b.name+'攻击谁'),list,true,prefer)
   if(!t)return
  }
  if(['夜盗','拔柳','收买','套索'].includes(s)){
   let slots=equipment(b)
   key=slots.length===1?slots[0]:slots[yield* this.option(a,s+' · 选择装备',slots.map(k=>b[k]),0,true)]
   if(!key)return
  }
  const cost=skillCosts[s]
  let dest=s==='陷害'?b.trap:['好客','传书','疏财','收买','毒酒'].includes(s)?b.hand:this.bin
  let filter=s==='回春'?red:['蒙汗药','毒酒','呼风'].includes(s)||s==='陷害'&&a.id&&a.hand.some(black)?black:()=>true
  if(cost&&!(yield* this.pay(a,cost,s+' · '+(dest===this.bin?'弃置':s==='陷害'?'暗置':'交出')+cost+'张牌',filter,true,dest)))return
  if(s!=='呼风')this.observe(a,s==='挑唆'?t:b,['好客','回春','传书','炊饼','疏财'].includes(s))
  this.used.add(s)
  if(s==='夜盗')a.qi-=2
  if(s==='飞檐'){yield* this.steal(a,b,s);return}
  yield {msg:a.name+(b?' 对'+b.name:'')+' 发动「'+s+'」',from:a.id,to:b?.id}
  if(s==='征讨'){
   this.observe(a,t)
   for(const q of [b,t]){
    if(!a.hp||this.over)break
    if(!q.hp)continue
    yield {msg:'童贯征讨，对'+q.name+'出斩',from:a.id,to:q.id,card:6}
    yield* this.strike(a,q,1,false,true)
   }
  }
  if(s==='回春'){b.hp++;yield {heal:b.id,msg:b.name+'恢复1点体力'}}
  if(s==='好客'){a.qi=Math.min(3,a.qi+1);yield {msg:b.name+'获得一张手牌，柴进当前义气'+a.qi}}
  if(s==='倾城'){
   const give=!b.id||this.spend(b,1,red)&&b.hand.some(c=>slashCard(b,c))&&b.hand.some(c=>red(c)&&c!==7)
   if(give&&(yield* this.pay(b,1,'倾城 · 交给李师师一张红牌，放弃则下回合禁斩',red,true,a.hand))){
    yield {msg:b.name+'交给李师师一张红牌'}
   }else{b.noSlash=true;yield {msg:b.name+'下回合不能使用斩'}}
  }
  if(s==='仗势'){
   const slots=equipment(b)
   let gear=slots.length>0
   if(gear&&b.hand.length>=2)gear=(yield* this.option(b,'仗势 · 选择弃置方式',['弃一件装备','弃两张手牌'],b.hand.length>=5?1:0))===0
   if(gear){
    const pick=slots.length===1?0:yield* this.option(b,'仗势 · 选择失去的装备',slots.map(k=>b[k]))
    const slot=slots[pick],item=b[slot];this.remove(b,slot)
    yield {msg:b.name+'弃置'+names[item]}
   }else{yield* this.pay(b,2,'仗势 · 弃两张手牌');yield {msg:b.name+'弃置两张手牌'}}
  }
  if(s==='传书'){this.draw(a,1);this.draw(b,1);yield {msg:'戴宗与'+b.name+'各摸一张牌'}}
  if(s==='蒙汗药'){b.drug=true;yield {msg:b.name+'下回合少摸一张牌'}}
  if(s==='炊饼'){b.hp++;yield {heal:b.id,msg:b.name+'吃下炊饼，恢复1点体力'}}
  if(s==='强买'){
   const give=!b.id||b.hp<=1||!b.hand.includes(5)&&this.spend(b,1)
   if(give&&(yield* this.pay(b,1,'强买 · 交一张手牌给镇关西，放弃则受到斩',()=>true,true,a.hand))){
    yield {msg:b.name+'交出一张牌'}
   }else{
    yield {msg:'镇关西对'+b.name+'追加一斩',card:6,from:a.id,to:b.id}
    yield* this.strike(a,b,1,false,true)
   }
  }
  if(key){
   const item=b[key];b[key]=0
   if(s==='拔柳')this.bin.push(item);else a.hand.push(item)
   yield {msg:a.name+(s==='拔柳'?'拆除':'获得')+names[item]}
   if(s!=='拔柳')yield* this.escort(b)
  }
  if(s==='风雪夜'){a.marks-=2;yield* this.strike(a,b,1,false,true)}
  if(s==='毒酒')yield* this.penalty(b,'毒酒',a)
  if(s==='挑唆'){
   if(b.id&&this.hard&&!this.safeHit(b,t))yield* this.pay(b,1,'挑唆 · 交出一张手牌',()=>true,false,a.hand)
   else if(b.weapon===57){
    if(yield* this.respond(b,'挑唆 · 攻击'+t.name,'交出一张手牌'))yield* this.strike(b,t,1,false,true)
    else yield* this.pay(b,1,'挑唆 · 交出一张牌',()=>true,false,a.hand)
   }else if(b.h===16&&(yield* this.pay(b,1,'挑唆 · 出斩或以武圣攻击'+t.name+'，放弃则交牌',c=>slashCard(b,c),true))){
    yield {msg:'关胜响应挑唆，对'+t.name+'出斩',card:6,from:b.id,to:t.id};yield* this.strike(b,t,1,false,true)
   }else if(b.h!==16&&b.hand.includes(6)&&(yield* this.yes(b,'挑唆 · 对'+t.name+'出斩，放弃则交一张牌给潘金莲'))){
    this.bin.push(b.hand.splice(b.hand.indexOf(6),1)[0])
    yield {msg:b.name+' 对'+t.name+'出斩',from:b.id,to:t.id};yield* this.strike(b,t,1,false,true)
   }else yield* this.pay(b,1,'挑唆 · 交一张手牌给潘金莲',()=>true,false,a.hand)
  }
  if(s==='呼风'){
   let x=this.order.indexOf(b),y=this.order.indexOf(t)
   this.order[x]=t;this.order[y]=b
   yield {msg:b.name+' 与'+t.name+'交换座位'}
  }
  if(s==='疏财')a.qi=Math.min(3,a.qi+1)
  if(s==='封禁')b.ban=true
  if(s==='燃志'){yield* this.loss(a,1);if(a.hp)this.draw(a,2)}
  if(s==='霸市')yield* this.pay(b,1,'霸市 · 交给蒋门神一张手牌',()=>true,false,a.hand)
 }
 *play(i,b){
  let a=this.actor,c=typeof i==='string'?i:a.hand[i]
  if(c===undefined||this.invalid(c)||this.needs(c)&&!this.targets(c).includes(b))return
  if(typeof c==='string'){yield* this.skill(c,b);return}
  let second
  if(c===49||c===50){
   let candidates=c===49?this.victims(b):this.targets(50).filter(p=>p!==b)
   if(a.id)candidates=candidates.filter(p=>this.enemyTarget(a,p))
   second=yield* this.pick(a,c===49?'借刀杀人 · 让'+b.name+'攻击谁':'连环计 · 与'+b.name+'关联的另一人',candidates,true)
   if(!second)return
  }
  if(c!==29)this.observe(a,c===49?second:b)
  a.hand.splice(i,1);if(!slotOf(c))this.bin.push(c)
  yield {msg:a.name+(b?' 对'+b.name:'')+' 使用「'+names[c]+'」',card:c,from:a.id,to:b?.id}
  if(c===6)return yield* this.slash(a,b)
  yield* this.otherPlay(a,c,b,second)
 }
 *slash(a,b){
   let extra
   if(a.h===16&&a.hand.length&&!this.used.has('横扫')){
    const list=this.targets(6).filter(q=>q!==b&&(!a.id||this.threat(a,q)>=0))
    const q=yield* this.pick(a,'横扫 · 选择第二个目标，须再弃一张手牌',list,true)
    if(q&&this.spend(a,1)&&(yield* this.pay(a,1,'横扫 · 选择弃牌',()=>true,true))){
     extra=q;this.used.add('横扫');this.observe(a,q)
     yield {msg:'关胜发动横扫，额外攻击'+q.name,from:a.id,to:q.id}
    }
   }
   if(a.h===17&&this.distance(a,b)>range(a))yield {msg:'花荣发动神射，无视距离'}
   const thunder=a.h===26&&!this.used.has('斩')&&a.hand.length>=2
   let pierce=a.weapon===34&&!this.used.has("斩");let n=this.power;this.slashes--;this.used.add('斩')
   if(this.wine){this.used.add('烈酒');this.wine=false}
   if(thunder&&this.spend(a,2)&&(!a.id||a.hand.filter(c=>this.value(a,c)<8).length>=2||b.hp===2)&&
      (yield* this.pay(a,2,'霹雳 · 弃两张手牌，本次斩伤害加1',()=>true,true))){
    n++;yield {msg:'秦明发动霹雳，斩伤害加1',fx:'drum'}
   }
   if(a.h===7&&!this.used.has('狂斧')&&this.spend(a,1)&&(yield* this.pay(a,1,'狂斧 · 弃一张牌，伤害加1',()=>true,true))){this.used.add('狂斧');n++;yield {msg:'李逵发动狂斧'}}
   let hit=yield* this.strike(a,b,n,false,false,false,pierce)
   if(extra?.hp&&a.hp&&!this.over){
    yield {msg:'关胜横扫，结算对'+extra.name+'的斩',from:a.id,to:extra.id}
    yield* this.strike(a,extra,n,false,false,false,pierce)
   }
   if(a.h===6&&hit&&!this.used.has('连斩')){this.slashes++;this.used.add('连斩');yield {msg:'武松发动连斩，可再出一张斩'}}
  }
 *otherPlay(a,c,b,second){
  const ctx={second}
  if(c===7){const amount=Math.min(medicine(a),a.max-a.hp);a.hp+=amount;yield {heal:a.id,amount,msg:a.name+(a.h===31?'发动妙手，':' ' )+'恢复'+amount+'点体力'}}
  if(c===8){this.wine=true;if(a.h===6){this.draw(a,1);yield {msg:'武松豪饮，摸一张牌'}}}
  if(c===9&&!(yield* this.counter(a,c,a,ctx)))this.draw(a,2)
  if(c>=49&&c<=54)yield* this.newScheme(a,c,b,ctx)
  if(c>=25&&c<=32)yield* this.scheme(a,c,b,ctx)
  if(c===10&&!(yield* this.stopped(a,c,b,ctx))){
   if(equipment(b).length){
    let key=this.fireSlot(b),slots=equipment(b)
    if(!b.id&&slots.length>1)key=slots[yield* this.option(b,'火烧草料场 · 选择弃置的装备',slots.map(k=>b[k]))]
    const item=b[key];this.remove(b,key);yield {msg:b.name+' 弃置「'+names[item]+'」'}
   }else yield* this.hurt(b,1,a,false,false,'scheme')
  }
  if(trick(c)&&!this.over&&a.hp){
   if(a.h===8&&!this.used.has('妙计')){this.used.add('妙计');this.draw(a,1);yield {msg:'吴用发动妙计，摸一张牌'}}
   if(a.h===3&&a.qi&&a.used.rain!==this.round){
    const q=yield* this.pick(a,'唤雨 · 消耗1点义气，令谁摸两张牌',this.alive,true,a)
    if(q){this.observe(a,q,true);a.qi--;a.used.rain=this.round;this.draw(q,2);yield {msg:'公孙胜唤雨，'+q.name+'摸两张牌'}}
   }
  }
  if(slotOf(c)){
   const key=slotOf(c);this.remove(a,key);a[key]=c
   if(a.h===10&&key==='weapon'&&!this.used.has('双刀')){this.used.add('双刀');this.slashes++;yield {msg:'扈三娘发动双刀，可额外出一张斩'}}
  }
 }
 // A low score is a better target. Only hand SIZE is public.
 targetScore(a,p,c){
  if(this.easy)return Math.random()
  const support=gifts.includes(c)||heals.includes(c)
  if(support)return this.threat(a,p)+(heals.includes(c)?p.hp:p.hand.length*.4)
  let score=p.hp-this.threat(a,p)
  if(!this.hard)return score+Math.random()*2+(c===10&&this.fireSlot(p)?1:0)-(c==='封禁'?p.hand.length:0)-(c===6&&a.h===29&&mounted(p)?2:0)
  const slash=attacks.includes(c)
  const pierce=a.h===24||a.weapon===34&&!this.used.has('斩')
  const armored=!pierce&&p.guard!==this.round&&(p.armor===36||p.armor===13&&p.hand.length)
  if(slash){
   const damage=this.power+Number(a.h===29&&mounted(p))+Number(a.weapon===56&&!equipment(p).length&&!this.used.has('朴刀'+a.id))
   score+=Math.min(4,p.hand.length)*.45+(armored?2:0)
   if(p.hp<=damage-Number(!!armored))score-=3
   if(p.link)score-=1.5
  }
  if(c===10){
   if(!equipment(p).length)score-=p.hp===1?4:1
   else if(p.armor&&equipment(p).length===1&&this.targets(6).includes(p)&&a.hand.includes(6))score-=2
   else score++
  }
  if([31,'夜盗','拔柳','套索','收买'].includes(c)&&p.armor&&this.targets(6).includes(p))score-=3
  if(['封禁',25,51,'蒙汗药'].includes(c))score-=Math.min(4,p.hand.length)*.5
  if([30,26].includes(c)&&!p.hand.length)score-=2
  return score
 }
 swapTarget(a){
  return others(this,a).filter(p=>this.distance(a,p)>this.range&&!p.defMount&&this.safeHit(a,p))
   .sort((x,y)=>this.targetScore(a,x,6)-this.targetScore(a,y,6))[0]
 }
 aiTargets(c){
  const a=this.actor
  let list=this.targets(c)
  if(gifts.includes(c))return list.filter(p=>this.ally(a,p)&&p.hand.length<5)
  if(heals.includes(c))return list.filter(p=>this.ally(a,p))
  if(c==='呼风'){
   const far=this.swapTarget(a)
   if(!far)return []
   const near=list.filter(p=>this.distance(a,p)===1).sort((x,y)=>this.targetScore(a,y,6)-this.targetScore(a,x,6))
   return near.length&&this.targetScore(a,far,6)<this.targetScore(a,near[0],6)?[near[0]]:[]
  }
  // Multi-target skills must still have a valid second choice after the first is selected.
  const damage=attacks.includes(c)||[10,26,30,32,49,'风雪夜','强买','征讨','挑唆'].includes(c)
  const hostile=p=>this.hard&&damage?this.safeHit(a,p):this.enemyTarget(a,p)
  list=list.filter(hostile)
  if(c===49)list=list.filter(p=>this.victims(p).some(hostile))
  if(c==='挑唆'&&this.hard)list=list.filter(p=>others(this,a).some(q=>q!==p&&hostile(q)))
  if(c==='征讨'&&!this.hard)list=list.filter(p=>this.threat(a,p)>-1)
  if((c===50||c==='征讨')&&list.length<2)return []
  if(c===25)list=list.filter(p=>!p.noSlash)
  if(c==='封禁')list=list.filter(p=>!p.ban)
  if(c==='蒙汗药')list=list.filter(p=>!p.skipDraw)
  return list
 }
 canAfford(a,c){
  if(!this.hard)return true
  const cost=skillCosts[c]||(c==='武圣'?1:c==='浑铁禅杖'?2:0)
  if(!cost)return true
  const filter=['毒酒','呼风','蒙汗药','陷害'].includes(c)?black:['武圣','回春'].includes(c)?red:()=>true
  return this.spare(a,cost,filter)
 }
 readyToStrike(a,hand){
  if(this.invalid(6)||!this.aiTargets(6).length)return false
  if(hand.includes(6))return true
  if(a.h===16&&this.spare(a,1,red,hand))return true
  return a.weapon===57&&this.spare(a,2,()=>true,hand)
 }
 groupWorthwhile(a,c){
  const live=this.alive
  if(c===27){
   if(!this.identity)return true
   if(!this.hard)return a===this.leader||this.threat(a,this.leader)>0||this.leader.hp>2
   return others(this,a).every(p=>this.safeHit(a,p))
  }
  if(c===53){
   const wounded=live.filter(p=>p.hp<p.max)
   if(!this.hard)return wounded.some(p=>this.ally(a,p))
   return wounded.reduce((score,p)=>score+(this.ally(a,p)?1:-1)*(p.hp===1?3:1),0)>0
  }
  if(c===54&&this.hard){
   const allies=live.filter(p=>this.ally(a,p)).length
   return allies*2>=live.length||a.hp<=2&&a.hand.length<=2
  }
  return true
 }
 upgrade(a,c,slot){
  if(slot==='weapon'&&a.h===10&&!this.used.has('双刀'))return true
  if(!this.hard||a[slot]===c)return false
  if(slot==='armor')return c===36
  if(slot!=='weapon'||this.alive.length!==2)return false
  const opponent=others(this,a)[0]
  const distance=this.distance(a,opponent)
  const rank=weapon=>{
   if(range({...a,weapon})<distance)return 0
   if(weapon===34&&opponent.armor)return 6
   if(weapon===56&&!equipment(opponent).length)return 5
   if(weapon===12||weapon===33)return 4
   if(weapon===57||weapon===11&&distance===2)return 3
   return 1
  }
  return rank(c)>rank(a.weapon)
 }
 ai(){
  const a=this.actor,h=a.hand
  const normal=[7,28,9,'回春','倾城','仗势','征讨',54,53,60,61,59,58,57,56,52,49,51,50,'飞檐','夜盗','传书','炊饼','强买',31,36,37,38,35,34,33,'霸市','风雪夜','套索','收买','燃志','毒酒','陷害',13,12,11,'拔柳','呼风',25,26,27,32,29,30,8,10,6,'武圣','浑铁禅杖','蒙汗药','挑唆','封禁','疏财','好客']
  // Play the cards as dealt on easy. On hard, draw, equip, disarm, then commit to a strike.
  const hard=[28,7,9,'飞檐',52,'夜盗',31,36,13,37,59,60,61,38,58,56,34,35,12,57,11,33,
   '回春','炊饼','霸市','套索','收买','拔柳','呼风','燃志',50,32,10,26,'强买','风雪夜','征讨',
   8,...attacks,49,30,51,25,'仗势','倾城','毒酒','陷害','蒙汗药','挑唆','封禁',27,53,54,29,'传书','疏财','好客']
  const options=this.easy?[...new Set(h),'风雪夜','武圣','浑铁禅杖']:this.hard?(this.wine?[...attacks,...hard]:hard):normal
  for(const c of options){
   if(typeof c==='number'&&!h.includes(c)||this.invalid(c)||!this.canAfford(a,c))continue
   if([27,53,54].includes(c)&&!this.groupWorthwhile(a,c))continue
   const slot=slotOf(c)
   if(slot&&a[slot]&&!this.upgrade(a,c,slot))continue
   if(a.h===29&&slot==='armor'&&c!==36)continue
   if(c==='浑铁禅杖'&&h.length===2&&h.includes(7)&&a.hp<3)continue
   if(c===8&&!this.readyToStrike(a,h.filter((_,i)=>i!==h.indexOf(8))))continue
   if(c===29&&(h.length<=2||this.hard&&!this.spare(a,1,k=>k!==29)))continue
   if(c==='燃志'&&a.hp<=(this.hard?2:1)||c==='陷害'&&!h.some(black)||c==='疏财'&&a.qi>=3||c==='呼风'&&this.range>1)continue
   let b
   if(this.needs(c)){
    let list=this.aiTargets(c)
    if(c===30&&!h.some(k=>slashCard(a,k))&&!(a.weapon===57&&h.length>=3)){
     if(!this.hard)continue
     list=list.filter(p=>!p.hand.length)
    }
    if(!list.length)continue
    b=list.map(p=>[p,this.targetScore(a,p,c)]).sort((x,y)=>x[1]-y[1])[0][0]
   }
   return [typeof c==='string'?c:h.indexOf(c),b]
  }
 }
 *begin(opening=false){
  this.reset()
  const a=this.actor
  yield {msg:a.name+' 的回合'+(opening?' · 起手四张，'+(a.h===8?'运筹后摸两张':a.h===32?'富甲摸三张':'先手摸两张'):this.banned?' · 计策已封禁':'')}
  while(a.trap.length){
   let c=a.trap.pop();this.bin.push(c)
   yield {msg:'陷害翻出'+names[c]+(black(c)?' · 黑牌':' · 红牌无效')}
   if(black(c))yield* this.penalty(a,'陷害',this.alive.find(q=>q.h===4))
   if(!a.hp||this.over)return
  }
  if(a.skipDraw){
   a.skipDraw=false;a.drug=false
   yield {msg:a.name+'受兵马未动影响，跳过摸牌阶段'};return
  }
  const count=(a.drug?1:2)+Number(a.h===32)
  if(a.drug){a.drug=false;yield {msg:a.name+'受蒙汗药影响，本回合少摸一张牌'}}
  if(a.h===8){
   this.replenish(3)
   const top=this.deck.slice(-3).reverse(),order=[]
   while(top.length>1){
    let best=top.findIndex(c=>this.value(a,c)===Math.max(...top.map(k=>this.value(a,k))))
    let i=yield* this.option(a,'运筹 · 选择第'+(order.length+1)+'张，前'+count+'张将摸入手中',top.slice(),best)
    order.push(top.splice(i,1)[0])
   }
   this.deck.splice(-3,3,...order.concat(top).reverse())
   yield {msg:'吴用运筹，重排牌堆顶'}
  }
  this.draw(a,count)
  if(a.h===32)yield {msg:'柴进发动富甲，本次共摸'+count+'张牌'}
 }
 victims(p){return others(this,p).filter(q=>p.h===17||this.distance(p,q)<=range(p))}
 canRespond(p){return p.hp>0&&!(p===this.actor&&this.banned)}
 // A pass applies to the current counter window. Muting lasts only for this play.
 *counter(a,c,b,ctx){
  // Being targeted precedes the counter window, even if the scheme is negated.
  if(b.h===27&&b.used.song!==this.round){
   b.used.song=this.round;this.draw(b,1);yield {msg:'李师师发动琴韵，摸一张牌'}
  }
  let cancelled=false,last=a,first=true
  const helpful=[9,28,53,54,55].includes(c)
  const detail=ctx.second?' · '+(c===49?'攻击':'关联')+ctx.second.name:''
  const effect=c===10?(equipment(b).length?'弃一件装备':'受到1点伤害'):rules[c]
  while(true){
   const start=this.order.indexOf(last)
   let next
   // The original caster may also deny a different recipient their share.
   const canDenyShare=first&&a!==b&&(c===53||c===54)
   for(let i=1;i<this.order.length+Number(canDenyShare);i++){
    const q=this.order[(start+i)%this.order.length]
    if(!q.hand.includes(48)||!this.canRespond(q)||(!q.id&&ctx.mute))continue
    if(q.id){
     if(!this.shouldCounter(q,a,c,b,ctx.second,cancelled,helpful))continue
    }else{
     const state=cancelled?'当前已抵消，再反制将恢复效果':'当前将生效，反制可抵消效果'
     const answer=yield {ask:a.name+' → '+b.name+' · '+names[c]+detail,
      note:effect+'<br>'+(last!==a?last.name+'使用了将计就计 · ':'')+state,
      items:['打出将计就计','本次放弃','本张牌不再询问']}
     if(answer!==0){if(answer===2)ctx.mute=true;continue}
    }
    next=q;break
   }
   if(!next)break
   next.hand.splice(next.hand.indexOf(48),1);this.bin.push(48)
   cancelled=!cancelled;last=next;first=false
   this.observe(next,b,cancelled!==helpful)
   yield {card:48,from:next.id,to:b.id,msg:next.name+'打出将计就计，'+names[c]+'对'+b.name+(cancelled?'暂时失效':'恢复生效')}
  }
  if(cancelled)yield {msg:names[c]+'对'+b.name+'已被抵消'}
  return cancelled
 }
 shouldCounter(q,a,c,b,second,cancelled,helpful){
  if(this.easy)return !cancelled&&!helpful&&q===b&&q!==a
  const ally=this.ally(q,b)||q===second||!!(this.hard&&second&&this.ally(q,second))
  const enemy=this.threat(q,b)>1||!this.identity
  if(q===a&&!cancelled&&!(this.hard&&helpful&&enemy&&!ally))return false
  if(!cancelled&&c===29&&q!==b)return false
  if(this.hard){
   const last=q.hand.filter(k=>k===48).length===1
   if(last){
    // Save a counter for a dangerous scheme, an ally in trouble or a finishing blow.
    if(c===54||c===29||c===25&&b.hp>2&&this.alive.length>2)return false
    if(this.alive.length===2&&b===q&&c===10&&equipment(q).length>1)return false
    if(c===9&&q!==b&&b.hp>2)return false
    if(c===27&&b===q&&q.hand.includes(6))return false
    if(c===26&&b===q&&q.hand.includes(5))return false
   }
   if(helpful)return cancelled?ally:enemy&&!ally
   if(cancelled)return !ally&&(q===a||enemy)
   return ally
  }
  return cancelled?q===a||(helpful?ally:enemy&&!ally):helpful?enemy&&!ally:ally
 }
 *stopped(a,c,b,ctx){
  if(yield* this.counter(a,c,b,ctx))return true
  return yield* this.blocked(b)
 }
 *newScheme(a,c,b,ctx){
  const t=ctx.second
  if(b&&(yield* this.stopped(a,c,b,ctx)))return
  if(c===49){
   const ok=!b.id||(this.hard?this.safeHit(b,t):this.threat(b,t)>-2)
   if(ok&&(yield* this.respond(b,'借刀杀人 · 攻击'+t.name,'将武器交给'+a.name))){
    this.observe(b,t);yield {msg:b.name+'受借刀杀人驱使，攻击'+t.name,from:b.id,to:t.id}
    yield* this.strike(b,t,1)
   }else{
    const item=b.weapon;b.weapon=0;a.hand.push(item)
    yield {msg:b.name+'将'+names[item]+'交给'+a.name}
    yield* this.escort(b)
   }
  }
  if(c===50){
   if(yield* this.stopped(a,c,t,{...ctx,second:b}))return
   b.link=t;t.link=b;this.observe(a,t)
   yield {msg:b.name+'与'+t.name+'结成连环',from:b.id,to:t.id,fx:'chain'}
  }
  if(c===51){b.skipDraw=true;yield {msg:b.name+'将跳过下次摸牌阶段'}}
  if(c===52){
   if(!b.hand.length){yield {msg:b.name+'已无手牌'};return}
   const best=b.hand.reduce((i,k,j)=>this.value(a,k)>this.value(a,b.hand[i])?j:i,0)
   const index=yield* this.option(a,'美人计 · 选择获得'+b.name+'的一张手牌',b.hand.slice(),best)
   const item=b.hand.splice(index,1)[0];a.hand.push(item)
   yield {msg:a.name+'从'+b.name+'处取得'+(!a.id||!b.id?names[item]:'一张手牌')}
  }
  if(c===53||c===54){
   const idx=this.order.indexOf(a)
   const list=this.order.slice(idx).concat(this.order.slice(0,idx)).filter(p=>p.hp)
   const pool=[]
   if(c===54){
    this.replenish(list.length)
    while(pool.length<list.length&&this.deck.length)pool.push(this.deck.pop())
    yield {msg:'梁山分金 · '+pool.map(k=>names[k]).join('、')}
   }
   for(const p of list){
    if(c===53?p.hp===p.max:!pool.length)continue
    if(yield* this.counter(a,c,p,ctx))continue
    if(c===53){p.hp++;yield {msg:p.name+'赴宴，恢复1点体力',heal:p.id}}
    else{
     const best=pool.reduce((i,k,j)=>this.value(p,k)>this.value(p,pool[i])?j:i,0)
     const k=yield* this.option(p,'梁山分金 · 选取一张牌',pool.slice(),best)
     const item=pool.splice(k,1)[0];p.hand.push(item)
     yield {msg:p.name+'分得'+names[item],card:item,from:p.id,fx:'card',reveal:true}
    }
   }
   this.bin.push(...pool)
  }
 }
 *blocked(p){
  if(p.h===22&&p.used.block!==this.round&&(yield* this.pay(p,1,'贞烈 · 弃一张红牌抵消计策',red,true))){
   p.used.block=this.round;yield {msg:'林娘子发动贞烈，计策失效'};return true
  }
  if(p.h!==12||p.used.block===this.round)return false
  if(!(yield* this.pay(p,1,'擅权 · 弃计策抵消本次效果',trick,true)))return false
  p.used.block=this.round
  yield {msg:'蔡京发动擅权，计策对其失效'}
  return true
 }
 *respond(p,title,penalty='受伤'){
  title+=' · 放弃则'+penalty
  if(p.weapon===57&&p.hand.length>=2){
   const normal=p.hand.some(c=>slashCard(p,c))
   const how=yield* this.option(p,title,normal?['直接出斩','浑铁禅杖 · 弃两张牌']:['浑铁禅杖 · 弃两张牌'],0,true)
   if(how<0)return false
   if(!normal||how===1){
    if(!(yield* this.pay(p,2,'浑铁禅杖 · 选择两张牌当斩',()=>true,true)))return false
    yield {from:p.id,card:6,msg:p.name+'以浑铁禅杖打出斩'};return true
   }
  }
  if(p.h===16){
   const cards=[]
   if(!(yield* this.pay(p,1,title+' · 打出斩或用武圣',c=>slashCard(p,c),true,cards)))return false
   this.bin.push(cards[0]);yield {from:p.id,card:6,msg:'关胜'+(cards[0]===6?'打出斩':'发动武圣，打出斩')};return true
  }
  if(!p.hand.includes(6)||!(yield* this.yes(p,title+' · 打出斩')))return false
  this.bin.push(p.hand.splice(p.hand.indexOf(6),1)[0])
  yield {from:p.id,card:6,msg:p.name+' 打出斩'}
  return true
 }
 *scheme(a,c,b,ctx={}){
  if(b&&(yield* this.stopped(a,c,b,ctx)))return
  if(c===28&&(yield* this.counter(a,c,a,ctx)))return
  if([29,32].includes(c)&&(!b.hand.length||c===29&&!a.hand.length)){yield {msg:'手牌不足，'+names[c]+'失效'};return}
  if(c===25){
   b.noSlash=true
   yield {msg:b.name+' 下回合不能使用斩'}
  }
  if(c===26)yield* this.strike(a,b,1,false,false,true)
  if(c===27){
   let idx=this.order.indexOf(a)
   for(let p of [...this.order.slice(idx+1),...this.order.slice(0,idx)]){
    if(!p.hp||this.over||!a.hp)continue
    yield {msg:'大闹野猪林 · 轮到'+p.name,from:a.id,to:p.id}
    if(!(yield* this.stopped(a,c,p,ctx))&&!(yield* this.respond(p,'大闹野猪林')))yield* this.hurt(p,1,a,false,false,'scheme')
   }
  }
  if(c===28){const healed=a.hp<a.max;a.hp=Math.min(a.max,a.hp+1);this.draw(a,1);yield {heal:healed?a.id:undefined,msg:a.name+' 体力 '+a.hp+'/'+a.max+'，摸一张牌'}}
  if(c===29){
   let offer=[]
   yield* this.pay(a,1,'偷天换日 · 选择交出的牌',()=>true,false,offer)
   yield* this.pay(b,1,'偷天换日 · 选择交出的牌',()=>true,false,a.hand)
   b.hand.push(offer[0])
   yield {msg:a.name+' 与'+b.name+'交换一张手牌'+(!a.id||!b.id?' · 获得'+names[this.me.hand.at(-1)]:'')}
  }
  if(c===30){
   let p=b,q=a
   while(yield* this.respond(p,'棒打洪教头 · 对阵'+q.name)){[p,q]=[q,p]}
   yield* this.hurt(p,1,q,false,false,'scheme')
  }
  if(c===31){
   const slots=equipment(b)
   let slot=slots.length===1?slots[0]:slots[yield* this.option(a,'智取大名府 · 选择装备',slots.map(k=>b[k]))]
   const item=b[slot];b[slot]=0;a.hand.push(item)
   yield {msg:a.name+' 获得'+names[item]}
   yield* this.escort(b)
  }
  if(c===32){
   const suits=['♠ 黑桃','♥ 红桃','♣ 梅花','♦ 方块']
   let scores=suits.map(s=>b.hand.filter(k=>s[0]===suit(k)).length)
   let guess=yield* this.option(b,'反间计 · 猜对方将抽到的花色',suits,scores.indexOf(Math.max(...scores)))
   const item=b.hand.splice(Math.floor(Math.random()*b.hand.length),1)[0];a.hand.push(item)
   const ok=suits[guess][0]===suit(item)
   yield {msg:b.name+' 猜'+suits[guess]+'，抽到'+suit(item)+names[item]+(ok?' · 猜中':' · 猜错')}
   if(!ok)yield* this.hurt(b,1,a,false,false,'scheme')
  }
 }
 *next(){
  const p=this.actor
  if(p.hp&&p.h===5&&p.qi>=2&&(yield* this.yes(p,'聚义 · 消耗2点义气摸两张牌'))){p.qi-=2;this.draw(p,2);yield {msg:'宋江聚义，摸两张牌'}}
  while(p.hand.length>5)yield* this.pay(p,1,'手牌上限5 · 还需弃'+(p.hand.length-5)+'张')
  this.done.add(p)
  let next=this.alive.find(q=>!this.done.has(q))
  if(!next){
   this.round++;this.done.clear()
   for(let q of this.alive)q.qi=Math.min(3,q.qi+1)
   if(this.round>=9){
    yield {msg:'夜尽 · 逆序各受1点伤害'}
    for(let q of this.alive.slice().reverse()){yield* this.hurt(q,1);if(this.over)return}
   }
   next=this.alive[0]
  }
  this.turn=next.id;yield* this.begin()
 }
}
