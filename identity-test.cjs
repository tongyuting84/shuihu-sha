const assert=require('node:assert/strict')
const {Match,shuffle,heroPool,roles}=Function(require('fs').readFileSync('engine.js','utf8')+';return {Match,shuffle,heroPool,roles}')()
function finish(gen){
 let step=gen.next()
 while(!step.done)step=gen.next(step.value.ask?0:undefined)
}
function sample(){return new Match([0,2,3,4,5],roles)}
for(let mask=0;mask<32;mask++){
 let g=sample()
 g.ps.forEach(p=>{if(!(mask&(1<<p.id)))p.hp=0})
 assert.equal(g.winner,!mask?'平局':mask&1?mask&28?null:'寨主':mask===16?'暗探':'反贼')
}
{
 let g=sample(),[chief,guard,rebel,other,spy]=g.ps
 for(let q of g.ps)q.hand=[]
 assert.equal(g.visibleRole(guard),'未知')
 g.observe(rebel,chief);assert(g.threat(guard,rebel)>g.threat(guard,other))
 guard.hand=[7];chief.hp=1
 finish(g.loss(chief,1,true,rebel));assert.equal(chief.hp,1);assert.equal(guard.hand.length,0)
 assert(guard.trust>0);assert(!g.over)
}
const counts={}
for(let i=0;i<1500;i++){
 const g=new Match(heroPool().slice(0,5),shuffle(roles.slice()),['easy','normal','hard'][i%3])
 finish(g.begin())
 let n=0
 while(!g.over){
  assert(++n<500)
  let move=g.actor.hp&&g.ai()
  finish(move?g.play(...move):g.next())
  assert.equal(g.deck.length+g.bin.length+g.ps.reduce((a,p)=>a+p.hand.length+p.trap.length+!!p.weapon+!!p.armor+!!p.mount+!!p.defMount,0),144)
 }
 counts[g.winner]=(counts[g.winner]||0)+1
}
console.log(counts)
{
 const g=new Match([0,2,3,4,5],['义士','寨主','反贼','反贼','暗探'])
 for(const p of g.ps)p.hand=[]
 g.me.hand=[7]
 for(const p of [g.leader,g.ps[2]]){
  g.me.hand=[7];p.hp=1
  const pending=g.loss(p,1)
  assert(pending.next().value.ask)
  assert(!g.over);assert.equal(g.visibleRole(g.ps[2]),'未知')
  pending.next(0);finish(pending)
  assert.equal(p.hp,1);assert.equal(g.visibleRole(g.ps[2]),'未知')
 }
}
for(let i=0;i<36;i++){
 const lineup=Array.from({length:5},(_,j)=>(i+j)%36)
 const normal=new Match(lineup)
 for(let k=0;k<5;k++){
  const m=new Match(lineup,roles.slice(k).concat(roles.slice(0,k)))
  for(let p of m.ps){
   assert.equal(p.max,normal.ps[p.id].max+Number(p.role==='寨主'))
   assert.equal(p.hp,p.max)
  }
 }
}
