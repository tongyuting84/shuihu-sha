const $=id=>document.getElementById(id)
let g,sel,target,ask,busy,msg,answer,arrow
const speeds=[1,0.5,2]
let rate=1
function cycleSpeed(){
 rate=speeds[(speeds.indexOf(rate)+1)%speeds.length]
 $('speed').textContent=rate+'×'
}
function eventDelay(event,turn){
 const action=event.card!==undefined||event.from!==undefined||event.msg.includes('发动')
 const duration=turn?(action?2200:1600):(action?900:1100)
 return duration/rate
}
const hearts=p=>'<em>'+'♥'.repeat(Math.max(0,p.hp))+'<i>'+'♥'.repeat(p.max-Math.max(0,p.hp))+'</i></em>'
const portrait=p=>'<span class="portrait" '+(p.id?'':'onclick="inspect(0)"')+' style="background-image:url(assets/'+p.img+'.jpg)"></span>'
const btn=(title,action,red=false,disabled=false)=>'<button class="'+(red?'red':'')+'" onclick="'+action+'" '+(disabled?'disabled':'')+'>'+title+'</button>'
function show(html){$('modal').querySelector('article').innerHTML=html;$('modal').showModal();$('modal').scrollTop=0}
function info(){show('<h2>战报 · 第 '+g.round+' 轮　'+levelName()+'</h2>'+g.log.slice().reverse().join('<br>'))}
let identity=true,difficulty='normal'
const levelKey='liangshan-difficulty'
try{difficulty=levelOf(localStorage.getItem(levelKey))}catch{}
function difficultyPanel(){
 const current=levels[difficulty]
 return '<div class="level-head"><span>电脑难度</span><strong>'+current.title+'</strong></div>'+
  '<div class="level-tabs" role="group" aria-label="电脑难度">'+Object.entries(levels).map(([key,l])=>
   '<button type="button" aria-pressed="'+(key===difficulty)+'" title="'+l.title+' · '+l.tip+'" onclick="setDifficulty(this.value)" value="'+key+'">'+l.name+'</button>'
  ).join('')+'</div><div class="level-tip">'+current.tip+'</div>'
}
function setDifficulty(key){
 if(g)return
 difficulty=levelOf(key)
 try{localStorage.setItem(levelKey,difficulty)}catch{}
 const panel=$('difficulty')
 panel.innerHTML=difficultyPanel()
 panel.querySelector('[aria-pressed="true"]').focus?.({preventScroll:true})
}
function levelName(){return levels[g.difficulty].name+' · '+levels[g.difficulty].title}
function setMode(on){
 identity=on
 $('modes').innerHTML=btn('身份模式','setMode(true)',on)+' '+btn('五人混战','setMode(false)',!on)
 $('modeHint').textContent=on?'开战揭晓身份':'独自存活获胜'
}
function mission(){
 show('<h2>你的身份 · '+g.me.role+'</h2><p class="gold">'+goals[g.me.role]+'</p><p>寨主体力上限和起始体力各加1。<br>公开寨主　'+g.leader.name+'　｜　其余身份在出局后公开。</p><p>寨主、义士、暗探各一名，反贼两名。濒死时先自动自救，再由其他人选择是否用金疮药救援。</p>'+Object.entries(goals).map(([r,t])=>'<p><span class="gold">'+r+'</span>　'+t+'</p>').join('')+btn('返回牌桌','modal.close()',true))
}
function results(){
 const title=g.identity?(g.winner==='平局'?'平局':g.winner+'阵营获胜 · '+(g.won?'你赢了':'你落败了')):(g.won?'梁山扬名 · 你赢了':g.me.name+'落败 · 本局结束')
 const reveal=g.identity?g.ps.map(p=>'<p><span class="gold">'+p.role+'</span>　'+p.name+(p.id?'':'（你）')+'　'+(p.hp?'存活':'出局')+'</p>').join(''):''
 show('<h2>'+title+'</h2><p>第 '+g.round+' 轮　剩余 '+g.alive.length+' 人　'+levelName()+'</p>'+reveal+g.log.slice(-5).join('<br>')+'<p>'+btn('再战一局','init()',true)+'</p>')
}
function guide(){show('<h2>梁山夜战 · '+(g.identity?'身份模式':'五人混战')+'</h2><p>V1.7 斗智斗勇　'+levelName()+'</p><p>36 将　·　37 种牌　·　144 张　'+btn('查看卡牌图鉴','gallery()',true)+'</p>你是'+g.me.name+'，'+(g.identity?g.me.role+' · '+goals[g.me.role]:'击败其余四人即可获胜。')+'<p>电脑难度 · '+levels[g.difficulty].tip+'。'+(g.identity?'电脑会参考公开的进攻、救援和反制来判断敌友。':'')+'</p>右上角点倍速切换 1×、0.5×、2×。打开战报可暂停结算。点头像或装备栏查看详情。火烧草料场的预告为基础效果，可能被技能改变。<p>金色文字提示当前状态。红色技能可主动发动，每回合限一次。武圣转换的斩消耗正常出斩次数。其他技能自动生效或在时机到来时询问。黑牌指黑桃和梅花，红牌指红桃和方块。蒙汗药只减少下回合的正常摸牌。强买遭拒时追加的斩不占常规次数。林娘子可在两种模式中用红牌救援。顾大嫂可弃两张手牌救援。安道全使用金疮药时治疗2点，包括濒死自救或救人。武器、防具、进攻坐骑、防御坐骑各一件。进攻坐骑缩短你到别人的距离，防御坐骑增加别人到你的距离。最小距离为1，戴宗神行仍视为1。</p><p class="gold">群英荟萃</p><p>史进的奋勇、呼延灼的双鞭按当前体力和武器计算，最多额外出一张斩。铁骑有坐骑即生效，两匹也只加一次。琴韵在反制前触发。仗势由目标选择弃置方式。征讨消耗2点义气，选择两名不同对手，无视距离，不占通常出斩次数，禁斩时不可发动。</p><p class="gold">奇谋妙计</p><p>将计就计逐人结算，能连续反制。「本次放弃」只跳过当前机会，「本张牌不再询问」会跳过这张计策剩余的全部反制机会。未领走的分金牌进入弃牌堆。连环可选自己，每人只连一人，任意一方出局即解除。伤害传导一次后解除，失去体力不触发。点击浑铁禅杖的「两牌化斩」可用两张手牌出斩。调虎离山限制主动使用斩，不影响在决斗或群攻时打出斩。棒打洪教头由目标先出斩。夺取的装备进入手牌。义气初始1点，每轮恢复1点，上限3。隐忍标记另计。</p><p>选择手牌，再按提示选择目标并确认。默认每回合可出一张斩，攻击相邻存活角色。濒死自动用药。五人各随机获得四张手牌，装备栏为空。你先手，从首回合起正常摸两张，摸牌技能照常生效。结束最多留五张。三档难度只改变电脑打法。换位后按新座次轮到尚未行动的人，第九轮起每轮开始前逆序各受1点伤害。</p>'+rules.map((r,i)=>'<p class="gold">'+names[i]+'　'+r+'</p>').join(''))}
function cardArt(k){
 return typeof previews!=='undefined' && previews[k] || 'assets/'+k+'.jpg'
}
function gallery(){
 const list=[...expansion.map((_,i)=>i+48),5,6,7,8,9,10,25,26,27,28,29,30,31,32,11,12,33,34,35,13,36,37,38]
 show('<h2>奇谋妙计 · 37 种牌</h2><p>前 14 种为「奇谋妙计」扩展牌，点牌查看效果。</p><div class="catalog">'+list.map(k=>'<button onclick="zoomCard('+k+')"><img src="'+cardArt(k)+'" alt="'+names[k]+'">'+names[k]+(k>=48?' ×'+expansion[k-48][2]:'')+'</button>').join('')+'</div>')
}
function zoomCard(k){
 show('<div class="zoom"><img src="'+cardArt(k)+'" alt="'+names[k]+'"><p>'+rules[k]+'</p>'+btn('返回图鉴','gallery()')+'</div>')
 if(typeof previews==='undefined')return
 const targetImage=$('modal').querySelector('.zoom img')
 const full=new Image()
 full.onload=()=>{if(targetImage.isConnected)targetImage.src=full.src}
 full.src='assets/'+k+'.jpg'
}
function restart(){show('<h2>重新开局？</h2><p>当前对局将结束。</p>'+btn('重新开局','init()',true)+' '+btn('继续对战','modal.close()'))}
// Keep random draft as the default. A manual choice replaces just one slot.
function roster(){
 const group=(start,end)=>'<div class="roster">'+heroes.slice(start,end).map(({name},i)=>{
  const h=start+i
  return btn('<span class="medallion" style="background-position:'+h%6*20+'% '+Math.floor(h/6)*20+'%"></span>'+name,'appoint('+h+')',h===picked)
 }).join('')+'</div>'
 show('<h2>点将 · '+heroes.length+' 将</h2><h3 class="gold">群英荟萃 · 12 位新将</h3>'+group(newHeroStart)+'<h3 class="gold">江湖群英 · '+newHeroStart+' 将</h3>'+group(0,newHeroStart))
}
function appoint(h){
 if(!draft.includes(h))draft[0]=h
 $('modal').close();previewHero(h)
}
let draft,picked
function init(){
 stopSound('voice');stopSound('fx');$('stage').innerHTML='' 
 $('modal').close();g=null;ask=null;answer=null;arrow=null;target=sel=null;busy=false;msg=''
 $('choices').hidden=true;$('draft').hidden=false;$('board').hidden=true
 setMode(identity);draft=heroPool().slice(0,3);pickHero(draft[0])
}
function pickHero(i){
 picked=i
 $('candidates').innerHTML=draft.map(h=>'<button class="candidate" aria-pressed="'+(i===h)+'" onclick="previewHero('+h+')"><img src="assets/'+heroes[h].img+'.jpg" alt="'+heroes[h].name+'"><span>'+heroes[h].name+'　'+(i===h?'◆':'◇')+'</span></button>').join('')
 let p=heroes[i]
 $('details').innerHTML='<h2>'+p.name+'　'+hearts({max:p.max,hp:p.max})+'</h2>'+p.skills.map(s=>'<p><span class="gold">'+s.split(' ')[0]+'</span>　'+s.split(' ')[1]+'</p>').join('')+ '<div class="quote">「'+quotes[i]+'」'+(voiced(i)?'':' · 仅文字')+'</div><div id="difficulty">'+difficultyPanel()+'</div>'+btn('选择'+p.name+' · 开战','startGame()',true)
}
function startGame(){
 if(g)return
 unlock();sound("drum");sound("v"+picked,true)
 g=new Match([picked,...heroPool().filter(i=>i!==picked).slice(0,4)],identity?shuffle(roles.slice()):null,difficulty)
 $('draft').hidden=true;$('board').hidden=false
 $('mission').hidden=!identity
 if(identity){
  g.log.push('寨主 · '+g.leader.name+'　你的身份 · '+g.me.role)
  $('mission').textContent='你的身份 · '+g.me.role+'　›'
 }
 g.log.push('第 1 轮 · 每人随机起手四张，'+g.me.name+'先手')
 if(identity)mission()
 run(g.begin(true))
}
function card(){return typeof sel==='string'?sel:g.me.hand[sel]}
function needs(){return g.needs(card())}
function inspect(id){
 let p=g.ps[id]
 show('<div style="width:30%;aspect-ratio:1;float:left;margin-right:4%;background:url(assets/'+p.img+'.jpg) center 10%/140%;border:2px solid #dba95f"></div><h2>'+p.name+'　'+hearts(p)+'</h2>'+(g.identity?'身份 · '+g.visibleRole(p)+'<p></p>':'')+'本局技能 · '+p.skills.join('<br>')+'<p>义气 '+p.qi+(p.h===0?'　隐忍 '+p.marks:'')+(p.trap.length?'　陷害待揭':'')+(p.noSlash||p===g.actor&&g.silenced?'　禁斩':'')+(p.link?'　连环 · '+p.link.name:'')+(p.skipDraw?'　跳过摸牌':p.drug?'　下回合少摸一张':'')+(p.ban||p===g.actor&&g.banned?'　封禁':'')+'</p>'+ '<p>'+(voiced(p.h)?btn('试听台词',"sound('v"+p.h+"',true,true)"):'台词')+'　'+quotes[p.h]+'</p>'+'<p>手牌 '+p.hand.length+'　'+(p.hp?'距离 '+g.distance(g.me,p)+'　攻击范围 '+(p.h===17?'不限':range(p)):'已出局')+'</p>'+['weapon','armor','mount','defMount'].map(slot=>'<p class="equipDetail">'+(slot==='weapon'?'武器':slot==='armor'?'防具':slot==='mount'?'进攻坐骑':'防御坐骑')+'　'+(p[slot]?names[p[slot]]+' · '+rules[p[slot]]:'无')+'</p>').join(''))
}
function choose(i){
 if(busy||g.over)return
 sound('card');target=null;sel=sel===i?null:i;msg='';render()
}
function aim(id){
 if(busy||sel===null||!needs())return inspect(id)
 if(!g.targets(card()).includes(g.ps[id])){target=null;msg='该目标不符合条件';render();return}
 target=id;msg='';render()
}
function cancel(){sel=null;target=null;msg='';render()}
function submit(){
 if(busy||sel===null||g.invalid(card())||(needs()&&target===null))return
 run(g.play(sel,g.ps[target]))
}
function chainBadge(p){
 return (p.link?'<span class="linked">⛓ '+p.link.name+'</span>':'')+(p.skipDraw?'<span class="noDraw">停摸</span>':'')
}
function drawLinks(){
 const board=document.querySelector('main').getBoundingClientRect()
 const point=id=>{
  const r=$(id?'p'+id:'hero').getBoundingClientRect()
  return [r.left-board.left+r.width*(id ? .5 : .18),r.top-board.top+r.height*.61]
 }
 let html=''
 for(const a of g.alive){
  if(!a.link||a.link.id<a.id)continue
  const [x,y]=point(a.id),[u,v]=point(a.link.id)
  const length=Math.hypot(u-x,v-y),size=Math.max(6,board.width*.008)
  const count=Math.max(1,Math.round(length/size))
  html+='<g transform="translate('+x+' '+y+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')">'
  for(let i=0;i<count;i++){
   const h=size*(i%2?.19:.37)
   html+='<rect x="'+(i*length/count)+'" y="'+(-h)+'" width="'+(size*1.42)+'" height="'+(2*h)+'" rx="'+h+'" stroke="'+(i%2?'#c58f45':'#ffe4a0')+'" fill="none" stroke-width="'+(size*.18)+'"/>'
  }
  html+='</g>'
 }
 if(drawLinks.last!==html){$('links').innerHTML=html;drawLinks.last=html}
}
function trace(){
 if(!g)return
 drawLinks()
 let pair=arrow||(!busy&&target!==null?[0,target]:null)
 let path=$('arc');path.removeAttribute('d')
 if(!pair||pair[0]===pair[1])return
 let a=$(pair[0]?'p'+pair[0]:'hero'),b=$(pair[1]?'p'+pair[1]:'hero')
 if(!busy)a=document.querySelector('.chosen')||a
 let r=document.querySelector('main').getBoundingClientRect()
 function center(el,ratio){let q=el.getBoundingClientRect();return [q.left-r.left+q.width*.5,q.top-r.top+q.height*ratio]}
 let [x,y]=center(a,!busy?.05:.5),[u,v]=center(b,.5)
 path.setAttribute('d','M'+x+' '+y+' Q'+((x+u)/2)+' '+((y+v)/2-r.height*.14)+' '+u+' '+v)
}
function fireResult(q){
 if(q.h===22&&q.used.block!==g.round&&q.hand.length)return '可能被贞烈抵消'
 if(q.h===12&&q.used.block!==g.round&&q.hand.length)return '可能被擅权抵消'
 const slot=g.fireSlot(q)
 return slot?'弃'+names[q[slot]]:'基础伤害 1 点'
}
function seat(q){
 const valid=!busy&&sel!==null&&needs()&&!g.invalid(card())&&g.targets(card()).includes(q)
 const state=q===g.dying?'target':!q.hp?'dead':target===q.id||arrow?.[1]===q.id?'target':g.actor===q?'active':''
 const preview=q.hp&&!busy&&[10,31,'夜盗'].includes(card())
 const gear=[q.weapon,q.armor,q.mount,q.defMount].filter(Boolean).map(k=>'<span>'+names[k]+'</span>').join('')
 const detail=q.hp?'<button class="loadout" aria-label="查看'+q.name+'的装备" onclick="inspect('+q.id+')">'+(gear||'<span class="empty">无装备</span>')+'</button>':''
 const outcome=preview?'<span class="outcome '+(g.fireSlot(q)?'strip':'damage')+'">'+(card()!==10?(equipment(q).length?'可夺取装备':'无装备'):fireResult(q))+'</span>':''
 return '<div class="position pos'+((g.order.indexOf(q)-g.order.indexOf(g.me)+5)%5)+'"><button id="p'+q.id+'" onclick="aim('+q.id+')" class="seat '+state+(valid?' legal':'')+'">'+portrait(q)+chainBadge(q)+(g.identity?'<span class="role '+(q===g.leader?'chief':'')+'">'+g.visibleRole(q)+'</span>':'')+'<span class="count">▥ '+q.hand.length+(q.trap.length?' · 陷':'')+(q.drug?' · 药':'')+(q.ban?' · 禁':'')+(q.noSlash?' · 封斩':'')+'</span>'+outcome+'<strong>'+q.name+(q===g.dying?'待救援':q.hp?hearts(q):'出局')+'</strong></button>'+detail+'</div>'
}
function explain(k){
 if(k==='浑铁禅杖')return rules[57]
 if(typeof k==='string')return g.me.skills.find(x=>x.startsWith(k+' '))+(k==='燃志'&&g.me.hp===1?' 仅剩1点体力，若无药将出局。':'')
 if(k===7&&g.me.h===31)return '金疮药 · 妙手可恢复2点体力，不超过上限。'
 if(k===6&&!busy)return '斩 · '+(g.me.h===17?'无视距离':'范围 '+g.range)+'，伤害 '+(g.power+Number(g.me.weapon===56&&target!==null&&!equipment(g.ps[target]).length&&!g.used.has('朴刀0'))+Number(g.me.h===29&&target!==null&&mounted(g.ps[target])))+' 点，剩余 '+g.slashes+' 次。'+({15:'需两张避抵消。',16:'可弃牌横扫第二人。',17:'可耗2义气发动穿杨。',23:'对方手牌更少时无视防具。',24:'宝刀无视防具。',25:g.me.hp<=2?'奋勇已生效。':'龙纹增加攻击范围。',26:!g.used.has('斩')&&g.me.hand.length>=3?'可再弃两牌发动霹雳。':'',28:g.me.weapon?'双鞭已生效。':'',29:'钩镰对有坐骑者伤害加1。'}[g.me.h]||'可被避抵消。')
 return names[k]+' · '+rules[k]
}
function render(){
 let p=g.me,c=card()
 $('phase').textContent='第 '+g.round+' 轮 · '+(ask?'响应阶段':g.turn?g.actor.name+' 行动':'出牌阶段')
 $('seats').innerHTML=g.ps.slice(1).map(seat).join('')
 const skills=p.skills.map(r=>{
  const s=r.split(' ')[0]
  return activeSkills.includes(s)?btn((sel===s?'◆':'')+s,"choose('"+s+"')",!g.invalid(s)&&!busy):btn(s,'inspect(0)')
 }).join(' ')
 $('hero').innerHTML=portrait(p)+chainBadge(p)+'<strong onclick="inspect(0)">'+p.name+'</strong>'+hearts(p)+'<div class="gold">义气 '+p.qi+(p.h===0?' · 隐忍 '+p.marks:'')+'</div><div>'+skills+'</div>'+btn((p.weapon?names[p.weapon]:'徒手')+(p.armor?' · 甲':'')+(p.mount?' · 攻骑':'')+(p.defMount?' · 防骑':''),'inspect(0)')+(p.weapon===57?btn('两牌化斩',"choose('浑铁禅杖')",!busy&&!g.invalid('浑铁禅杖')):'')
 let n=p.hand.length
 $('hand').style.setProperty('--offset',n>5?'min(0px,calc('+50/(n-1)+'vw - '+n/(n-1)+' * var(--w)))':'0px')
 $('hand').innerHTML=p.hand.map((k,i)=>'<button class="card '+(sel===i?'chosen':'')+'" onclick="choose('+i+')" title="'+rules[k]+'"><img draggable="false" src="'+cardArt(k)+'" alt="'+names[k]+'"></button>').join('')
 let actions='',notice=msg,description=''
 $('choices').hidden=!ask
 if(ask){
  const opts=ask.items.map((v,i)=>typeof v==='number'?'<button class="response" onclick="reply('+i+')"><img src="'+cardArt(v)+'" alt="'+names[v]+'"><span>'+names[v]+'</span></button>':btn(v,'reply('+i+')')).join('')
  $('choices').innerHTML='<div><h2>'+ask.ask+'</h2>'+(ask.note?'<p class="gold">'+ask.note+'</p>':'')+'<section>'+opts+'</section>'+(ask.optional?btn('放弃','reply(-1)'):'')+'</div>'
  notice='';actions='等待选择'
 }else if(busy)actions=g.over?btn('查看结算','results()'):!p.hp?'已出局 · 观战中':g.actor.name+' · 结算中'
 else if(sel!==null){
  let invalid=g.invalid(c)
  description=explain(c)
  notice=msg||invalid||(c===10&&target!==null?g.ps[target].name+' · '+fireResult(g.ps[target]):'')
  actions=(target!==null?'目标 · '+g.ps[target].name:needs()?c===50?(p.link?'选择第一人':btn('连自己','aim(0)')+' 或选对手'):(c==='炊饼'||c==='回春')?(p.hp<p.max?btn('选自己','aim(0)')+' 或选伤员':'请选择伤员'):c==='征讨'?'选择第一位对手':'请选择对手':names[c]||c)+btn(typeof c==='string'?'发动':'出牌','submit()',true,!!invalid||needs()&&target===null)+btn('取消','cancel()')
 }else actions=(g.wine?'烈酒 · 伤害 +1':g.silenced?'本回合禁斩':g.banned?'计策已封禁':'请选择手牌')+btn('结束回合','endTurn()',true)
 $('actions').innerHTML=actions;$('notice').innerHTML=description+(notice?'<span>'+notice+'</span>':'')
 trace()
}
function reply(i){if(answer){let resolve=answer;answer=null;resolve(i)}}
function endTurn(){if(!busy)run(g.next())}
async function run(gen){
 let match=g,context='';busy=true;target=null;sel=null;msg=''
 while(true){
  let input
  while(true){
   let step=gen.next(input);input=undefined
   if(step.done)break
   let e=step.value
   if(e.ask){
    ask=e;sel=null;arrow=null
    input=await new Promise(resolve=>{answer=resolve;render()})
    if(match!==g)return
    ask=null;sel=null;answer=null;$('choices').hidden=true
   }else{
    if(e.from!==undefined||e.msg.includes('的回合')||e.msg.startsWith('夜尽'))context=e.msg
    g.log.push(e.msg)
    const detail=e.card!==undefined&&!e.reveal?rules[e.card]:''
    msg=(context&&context!==e.msg?'<div class="prior">'+context+'</div>':'')+e.msg+(detail?'<div class="effect">'+detail+'</div>':'')
    arrow=e.to!==undefined?[e.from,e.to]:null
    render()
    stageEvent(e)
    do{await new Promise(r=>setTimeout(r,eventDelay(e,match.turn)));if(match!==g)return}while($('modal').open||document.hidden)
    arrow=null;$('hero').classList.remove('hit')
   }
  }
  if(g.over){
   render();sound(g.won?'jade':'drum');results();return
  }
  context=''
  if(!g.actor.hp){gen=g.next();continue}
  if(!g.turn){busy=false;msg='';render();return}
  let move=g.ai();gen=move?g.play(...move):g.next()
 }
}
window.addEventListener('resize',trace)
init()
