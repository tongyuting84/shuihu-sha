const assert=require('node:assert/strict')
const {Match,expansion,slotOf,names,suit}=Function(require('fs').readFileSync('engine.js','utf8')+';return {Match,expansion,slotOf,names,suit}')()
function run(it,reply=()=>0){
 let next=it.next(),events=[]
 while(!next.done){
  assert(events.length<100)
  const e=next.value
  events.push(e)
  next=it.next(e.ask?reply(e):undefined)
 }
 return events
}
function scene(){
 const g=new Match([5,6,10,8,2])
 for(const p of g.ps){p.hand=[];p.weapon=0}
 return [g,...g.ps]
}
{
 const g=new Match([5,6,10,8,2])
 assert(g.ps.every(p=>p.hand.length===4&&!p.weapon&&!p.armor&&!p.mount&&!p.defMount))
 const cards=g.deck.concat(...g.ps.map(p=>p.hand))
 assert.equal(cards.length,144);assert.equal(new Set(cards).size,37)
 for(let [i,[name,rank,count]] of expansion.entries()){
  assert.equal(cards.filter(c=>c===48+i).length,count)
  assert.equal(names[48+i],name);assert.equal(suit(48+i),rank[0])
  assert.equal(!!slotOf(48+i),i>=8)
 }
}
for(const count of [1,2,3]){
 const [g,a,b]=scene()
 a.hand=count===1?[10]:[10,48];b.hand=count===3?[48,48]:[48]
 const events=run(g.play(0,b))
 assert.equal(events.filter(e=>e.card===48).length,count)
 assert.equal(b.hp,b.max-Number(count===2))
}
{
 const [g,a,b,c]=scene();g.turn=1;b.hand=[27];a.hand=[48]
 let ask=0
 run(g.play(0),e=>{if(e.note){ask++;return 2}return 0})
 assert.equal(ask,1);assert.deepEqual(a.hand,[48]);assert.equal(c.hp,c.max-1)
}
{
 const [g,a,b,c]=scene();a.hand=[49];b.weapon=11
 run(g.play(0,b),()=>-1);assert.deepEqual(a.hand,[49])
 run(g.play(0,b));assert.deepEqual(a.hand,[11]);assert.equal(b.weapon,0)
 a.hand=[49];b.weapon=57;b.hand=[8,8]
 run(g.play(0,b),()=>1);assert.equal(c.hp,c.max-1);assert.equal(b.weapon,57)
}
{
 const [g,a,b,c]=scene();a.hand=[50,50]
 run(g.play(0,b));assert.equal(a.link,b);assert.equal(b.link,a);assert(!g.targets(50).includes(a))
 b.armor=36;run(g.hurt(b,1,a));assert.equal(b.link,a)
 run(g.hurt(b,2,c));assert.equal(a.hp,a.max-1);assert.equal(b.hp,b.max-2);assert.equal(b.link,null)
 run(g.play(0,a));b.hp=1;run(g.loss(b,1));assert.equal(a.link,null)
}
{
 const [g,a,b]=scene();a.hand=[51];b.drug=true;run(g.play(0,b));run(g.next())
 assert.equal(b.hand.length,0);assert(!b.drug&&!b.skipDraw);run(g.begin());assert.equal(b.hand.length,2)
}
{
 const [g,a,b]=scene();a.hand=[52];b.hand=[5,9]
 run(g.play(0,b),()=>1);assert.deepEqual(a.hand,[9]);assert.deepEqual(b.hand,[5])
}
{
 const [g,a,b,c]=scene();a.hand=[53,54];b.hp--;c.hp=0;run(g.play(0))
 assert.equal(a.hp,a.max);assert.equal(b.hp,b.max);assert.equal(c.hp,0)
 g.deck=[8,7,9,5];run(g.play(0));assert.deepEqual(a.hand,[5]);assert.equal(c.hand.length,0);assert.equal(g.deck.length,0)
}
{
 const [g,a,b]=scene();a.hand=[54,48];g.deck=[5,6,7,8,9]
 run(g.play(0));assert.equal(b.hand.length,0);assert.equal(g.bin.length,3)
}
{
 const [g,a,b]=scene();a.hand=[6];b.hand=[55];run(g.play(0,b))
 assert.equal(b.hp,b.max);assert.equal(a.hand.length,1);assert.equal(b.hand.length,1)
 a.hand=[6,48];b.hand=[55];run(g.strike(a,b,1));assert.equal(b.hp,b.max-1)
}
{
 const [g,a,b]=scene();a.weapon=56
 run(g.strike(a,b,1));assert.equal(b.hp,b.max-2)
 run(g.strike(a,b,1));assert.equal(b.hp,b.max-3)
}
{
 const [g,a,b]=scene();a.weapon=57;a.hand=[5,9]
 run(g.play('浑铁禅杖',b),e=>e.ask.includes('2 / 2')?-1:0);assert.equal(a.hand.length,2);assert.equal(g.slashes,1)
 run(g.play('浑铁禅杖',b));assert.equal(b.hp,b.max-1);assert.equal(g.slashes,0);assert.equal(a.hand.length,0)
}
{
 const [g,a,b,c]=scene();a.hand=[38,60,61,58,6]
 for(let i=0;i<4;i++)run(g.play(0))
 assert.equal(a.defMount,60);assert.equal(a.mount,61);assert(g.bin.includes(38))
 assert.equal(g.distance(a,c),1);assert.equal(g.distance(c,a),3);assert.equal(g.range,4)
 b.mount=38;b.defMount=60;run(g.play(0,b),e=>e.ask.includes('落日弓')?1:0)
 assert.equal(b.mount,38);assert.equal(b.defMount,0);assert.equal(a.qi,0);assert.equal(a.hand.length,1)
}
{
 const [g,a,b]=scene();a.hand=[26,27];b.armor=59
 run(g.play(0,b));assert.equal(b.hp,b.max);run(g.play(0));assert.equal(b.hp,b.max-1)
}
console.log('V1.5 · 37 card types, 144 cards, tactics and equipment checks passed')
