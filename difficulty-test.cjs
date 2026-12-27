const fs=require('node:fs'), assert=require('node:assert/strict')
const {Match,roles,heroes,levels,equipment}=Function(fs.readFileSync('engine.js','utf8')+';return {Match,roles,heroes,levels,equipment}')()
const finish=gen=>{
 let step=gen.next(),events=[]
 while(!step.done){
  events.push(step.value)
  assert(events.length<200)
  step=gen.next(step.value.ask?0:undefined)
 }
 return events
}
const game=(actor=2,level='hard',lineup=[0,24,6,8,15])=>{
 const g=new Match(lineup,roles,level)
 for(const p of g.ps)p.hand=[]
 g.turn=actor;g.reset()
 return g
}
function action(g){
 const move=g.ai()
 if(!move)return []
 return [typeof move[0]==='string'?move[0]:g.actor.hand[move[0]],move[1]]
}
{
 assert.equal(new Match([0,1,2,3,4]).difficulty,'normal')
 assert.equal(game(1,'invalid').difficulty,'normal')
 const rnd=Math.random
 try{
  for(const seed of [1,7,91,133]){
   let reference
   for(const level in levels){
    let state=seed
    Math.random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/2**32)
    const g=new Match([0,1,2,3,4],roles,level)
    assert.equal(g.deck.length,124)
    assert(g.ps.every(p=>!equipment(p).length&&p.hand.length===4))
    const stateAfterDeal=[g.deck,...g.ps.map(p=>[p.hand,p.hp,p.max,p.qi])]
    if(reference)assert.deepEqual(stateAfterDeal,reference)
    reference=stateAfterDeal
   }
  }
 }finally{Math.random=rnd}
 for(const h of [0,8,32]){
  const g=new Match([h,1,2,3,4],roles,'hard')
  const ev=finish(g.begin())
  assert.equal(g.me.hand.length,h===32?7:6)
  assert.equal(ev.filter(e=>e.ask).length,h===8?2:0)
  assert(g.ps.slice(1).every(p=>p.hand.length===4))
 }
}
// Refuse all private data to the decision code. Even a single illegal read fails.
for(const level in levels)for(let h=0;h<heroes.length;h++)for(let id=0;id<5;id++){
 const g=game(id,level,Array.from({length:5},(_,i)=>(h+i-id+36)%36))
 const a=g.actor
 a.hp--;a.qi=3
 for(const p of g.ps){
  if(p===a)continue
  p.weapon=11;p.armor=36;p.hp--;p.hand=[5,7,48]
  Object.defineProperty(p,'role',{get(){throw Error('hidden role')}})
  p.hand=new Proxy(p.hand,{get(h,k){
   if(k==='length')return h.length
   throw Error('hidden hand '+String(k))
  }})
 }
 Object.defineProperty(g,'deck',{get(){throw Error('hidden deck')}})
 for(let c=5;c<=61;c++){
  if(c>13&&c<25||c>38&&c<48)continue
  a.hand=[c,6,8]
  const move=g.ai()
  if(move?.[1])assert(move[1]!==a||['回春','炊饼'].includes(move[0]))
  g.shouldCounter(a,g.ps[(id+1)%5],c,g.ps[(id+2)%5],null,false,false)
 }
}
// Easy follows hand order. Hard removes armor before drinking and striking.
{
 const g=game(2,'easy');g.actor.hand=[6,9];assert.equal(action(g)[0],6)
 const n=game(2,'normal');n.actor.hand=[6,9];assert.equal(action(n)[0],9)
 const h=game();h.actor.hand=[6,8,31];h.actor.weapon=11;h.leader.armor=36
 h.ps[1].hp=1
 const start=h.leader.hp
 assert.deepEqual(action(h),[31,h.leader]);finish(h.play(...h.ai()))
 assert.equal(h.leader.armor,0)
 assert.equal(action(h)[0],36);finish(h.play(...h.ai()))
 assert.equal(action(h)[0],8);finish(h.play(...h.ai()))
 assert.deepEqual(action(h),[6,h.leader]);finish(h.play(...h.ai()))
 assert.equal(h.leader.hp,start-2)
 const h2=game();h2.actor.weapon=11;h2.actor.hand=[6,8,10];h2.leader.armor=36
 assert.deepEqual(action(h2),[10,h2.leader])
 const h3=game();h3.actor.hand=[8,6]
 for(const p of h3.ps)p.defMount=60
 assert.equal(h3.ai(),undefined)
}
// A guard saves the leader, refuses friendly fire and protects against chained damage.
{
 const g=game(1),a=g.actor
 a.hand=[27,7];g.leader.hp=1
 assert(!g.ai())
 finish(g.loss(g.leader,1));assert.equal(g.leader.hp,1);assert.deepEqual(a.hand,[27])
 g.ps[2].link=g.leader;g.leader.link=g.ps[2];a.hand=[6]
 assert(!g.ai())
 a.hand=[48]
 assert(!g.shouldCounter(a,g.ps[2],54,g.leader,null,false,true))
 assert(g.shouldCounter(a,g.ps[2],10,g.leader,null,false,false))
 finish(g.counter(g.ps[2],10,g.leader,{}));assert.equal(a.hand.length,0)
}
// A spy changes sides as the leader weakens, then fights the leader in a duel.
{
 const g=game(4),a=g.actor
 g.observe(g.ps[1],g.leader,true);g.observe(g.ps[2],g.leader)
 a.hand=[6];a.weapon=11
 assert.equal(action(g)[1],g.ps[1])
 g.leader.hp=1
 assert.equal(action(g)[1],g.ps[2])
 for(const p of g.ps.slice(1,4))p.hp=0
 a.link=g.leader;g.leader.link=a;a.hand=[6,7]
 assert.equal(action(g)[1],g.leader)
 finish(g.loss(g.leader,1));assert.equal(g.winner,'暗探')
}
// Avoid giving away the last defense and spending it on optional damage.
{
 const g=game(1,'hard',[0,7,6,8,15])
 g.actor.hand=[6,5,7,48]
 finish(g.play(0,g.ps[2]))
 assert.deepEqual(g.actor.hand,[5,7,48])
 const h=game(1,'hard',[0,32,6,8,15]);h.actor.hand=[5,7,48];assert(!h.ai())
 h.actor.hand.push(5);assert.equal(action(h)[0],'好客');finish(h.play(...h.ai()))
 assert.deepEqual([...h.actor.hand].sort((a,b)=>a-b),[5,7,48]);assert.deepEqual(h.leader.hand,[5])
}
// Upgrade to a piercing weapon against armor. A handless opponent cannot answer a duel.
{
 const g=game(2),a=g.actor
 for(const p of g.ps)if(p!==a&&p!==g.leader)p.hp=0
 g.leader.armor=36;a.weapon=56;a.hand=[34,6]
 assert.equal(action(g)[0],34);finish(g.play(...g.ai()))
 assert.equal(action(g)[0],6);finish(g.play(...g.ai()))
 assert.equal(g.leader.hp,g.leader.max-1)
 a.hand=[30];assert.deepEqual(action(g),[30,g.leader])
 g.leader.hand=[5];assert(!g.ai())
}
// Evidence from public actions changes target choice without a role reveal.
{
 const g=game(0);g.actor.hand=[6];g.actor.weapon=11
 g.observe(g.ps[1],g.leader);assert.equal(action(g)[1],g.ps[1])
 g.observe(g.ps[1],g.leader,true);g.observe(g.ps[2],g.leader)
 assert.equal(action(g)[1],g.ps[2])
}
console.log('V1.7 · equal starts, public-only AI, tactics, rescues, counters and endgames passed')
