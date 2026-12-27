const fs=require('node:fs'),assert=require('node:assert/strict')
const {Match,heroPool,heroes}=Function(fs.readFileSync('engine.js','utf8')+';return {Match,heroPool,heroes}')()
const finish=(gen,select=()=>0)=>{
 let step=gen.next(),count=0
 while(!step.done){
  assert(++count<200)
  let e=step.value
  step=gen.next(e.ask?select(e):undefined)
 }
 return step.value
}
const lineup=i=>[i,...heroPool().filter(h=>h!==i).slice(0,4)]
let rounds=0,played=new Set()
for(let i=0;i<1500;i++){
 const g=new Match(lineup(i%heroes.length),null,['easy','normal','hard'][Math.floor(i/36)%3])
 finish(g.begin())
 let steps=0
 assert.equal(new Set(g.ps.map(p=>p.name)).size,5)
 while(!g.over){
  const move=g.actor.hp&&g.ai()
  if(++steps>500)throw Error(JSON.stringify([move,g.actor]))
  if(move)played.add(move[0])
  finish(move?g.play(...move):g.next(),e=>e.optional&&Math.random()<.25?-1:0)
  assert.equal(g.deck.length+g.bin.length+g.ps.reduce((a,p)=>a+p.hand.length+p.trap.length+!!p.weapon+!!p.armor+!!p.mount+!!p.defMount,0),144)
  for(const p of g.ps)assert(p.hp>=0&&p.hp<=p.max)
 }
 rounds+=g.round
}
console.log(1500,rounds,played)
function scenario(...ids){
 let g=new Match([...new Set([...ids,6,8,13,10,5])].slice(0,5))
 for(let q of g.ps){q.hand=[];q.weapon=0}
 return [g,...g.ps]
}
{
 const [g,p,b]=scenario(1);b.weapon=11;p.hand=[7,9]
 let n=0;finish(g.play('拔柳',b),()=>n++?-1:0)
 assert.deepEqual(p.hand,[7,9]);assert.equal(b.weapon,11)
 finish(g.play('拔柳',b));assert.equal(b.weapon,0)
 finish(g.hurt(b,1));assert.equal(p.hp,3);assert.equal(p.hand.length,1)
}
{
 const [g,p,b,c]=scenario(3);p.hand=[6,9]
 finish(g.play('呼风',b));assert.notEqual(g.order[1],b)
 finish(g.play(0));assert.equal(p.hand.length,4);assert.equal(p.qi,0)
 finish(g.next());assert.equal(g.actor,c)
}
{
 const [g,p,b]=scenario(4);p.hand=[6]
 finish(g.play('陷害',b));assert.equal(b.trap.length,1);finish(g.next());assert.equal(b.hp,b.max-1)
}
{
 const [g,p,b]=scenario(6);p.hand=[8,6];finish(g.play(0));assert.equal(p.hand.length,2)
 finish(g.play(0,b));assert.equal(b.hp,b.max-2);assert.equal(g.slashes,1)
}
{
 const [g,p,b]=scenario(10);p.hand=[9];b.weapon=12
 finish(g.play('套索',b));assert.equal(p.hand[0],12);finish(g.play(0));assert.equal(g.slashes,2)
}
{
 const [g,p,b]=scenario(0);finish(g.hurt(p,2,b));assert.equal(p.marks,2)
 finish(g.play('风雪夜',b));assert.equal(p.marks,0);assert.equal(g.slashes,1)
}
{
 const [g,p,b]=scenario(8);g.deck.push(9,7,5)
 finish(g.begin(),e=>e.items.length-1);assert.deepEqual(p.hand,[9,7]);assert.equal(g.deck.at(-1),5)
}
{
 const [g,p,b]=scenario(9);p.hand=[8,6];finish(g.strike(b,p,1));assert.equal(p.hp,p.max);assert.equal(b.hp,b.max-1)
}
{
 const [g,p,b]=scenario(13);finish(g.play('燃志'));assert.equal(g.power,2);assert.equal(p.hand.length,2)
}
{
 const [g,p,b]=scenario(12);p.hand=[9,10]
 finish(g.play('封禁',b));finish(g.next());assert(g.invalid(9));assert(g.invalid(10))
}
console.log('Targeted checks OK')
{
 const [g,p,b]=scenario(2);p.hand=[6,8,5];finish(g.play('毒酒',b));assert.equal(b.hp,b.max-1)
 finish(g.play('挑唆',b));assert.equal(g.ps[2].hp,g.ps[2].max-1)
}
{
 const [g,p,b]=scenario(5);p.hand=[9];finish(g.play('疏财',b));assert.equal(p.qi,2);finish(g.next());assert.equal(p.hand.length,2)
}
{
 const [g,p,b]=scenario(7);p.hand=[6,8];finish(g.play(0,b));assert.equal(b.hp,b.max-2)
 p.hand=[6];finish(g.hurt(p,1,b));assert.equal(b.hp,b.max-3)
}
{
 const [g,p,b]=scenario(11);p.hand=[8,5];b.armor=13
 finish(g.play('收买',b));assert.equal(b.armor,0);finish(g.hurt(p,1,b));assert.equal(p.hp,3);assert.equal(b.hp,b.max-1)
}
{
 const [g,p,b]=scenario(14);p.hand=[6];b.hand=[8,5]
 finish(g.play('霸市',b));assert.equal(p.hand.length,2);finish(g.play(0,b));assert.equal(b.hp,b.max-1);assert.equal(p.hp,3)
}
{
 const [g,p,b]=scenario(4);p.qi=2;finish(g.strike(b,p,1));assert.equal(p.qi,0);assert.equal(p.hp,3)
}
{
 const [g,p,b]=scenario(12);p.hand=[9];b.hand=[10];g.turn=1;finish(g.play(0,p));assert.equal(p.hp,3);assert.equal(p.hand.length,0)
}
console.log('Skill checks passed')
{
 const [g,a,b]=scenario(5);a.hand=[25];finish(g.play(0,b));finish(g.next());assert(g.invalid(6));g.reset();assert(!g.invalid(6))
}
{
 const [g,a,b]=scenario(5);a.hand=[26,26];b.hand=[5];finish(g.play(0,b));assert.equal(b.hp,b.max);finish(g.play(0,b));assert.equal(b.hp,b.max-1)
}
{
 const [g,a,b]=scenario(5);a.hand=[27];b.hand=[6];finish(g.play(0));assert(!b.hand.length);for(let q of g.ps)assert.equal(q.max-q.hp,Number(q.id>1))
}
{
 const [g,a,b]=scenario(5);a.hand=[28,29,8];a.hp--;finish(g.play(0));assert.equal(a.hp,a.max);assert.equal(a.hand.length,3)
 b.hand=[7];finish(g.play(0,b));assert.equal(b.hand[0],8);assert.equal(a.hand.at(-1),7)
}
{
 const [g,a,b]=scenario(5);a.hand=[30,6];b.hand=[6];finish(g.play(0,b));assert.equal(b.hp,b.max-1);assert(!a.hand.length)
}
{
 const [g,a,b]=scenario(5);a.hand=[31];b.weapon=33;b.mount=38;finish(g.play(0,b),()=>1);assert.equal(a.hand[0],38);assert.equal(b.mount,0)
}
{
 const [g,a,b]=scenario(5);g.turn=1;b.hand=[32];a.hand=[6];finish(g.play(0,a),()=>1);assert.equal(b.hand[0],6);assert.equal(a.hp,a.max-1)
}
{
 const [g,a,b]=scenario(5);a.hand=[33,6,8,8];b.hand=[5];finish(g.play(0));finish(g.play(0,b));assert.equal(b.hp,b.max-1);assert(!a.hand.length)
}
{
 const [g,a,b]=scenario(5);a.hand=[34,6,6,6];b.armor=36;g.slashes=3;finish(g.play(0))
 for(let i=0;i<3;i++)finish(g.play(0,b))
 assert.equal(b.hp,b.max-2)
}
{
 const [g,a,b]=scenario(5);a.hand=[35,6];b.hp=1;finish(g.play(0));finish(g.play(0,b));assert.equal(a.hand.length,2);assert.equal(b.hp,0)
}
{
 const [g,a,b,c]=scenario(5);a.hand=[38,36,35,6,9];b.armor=37
 for(let i=0;i<3;i++)finish(g.play(0))
 assert.equal(g.distance(a,c),1);assert.equal(g.distance(c,a),2);assert.equal(a.armor,36);assert.equal(a.weapon,35)
 finish(g.play(0,b));assert(!a.hand.length)
}
console.log('All 14 expansion cards passed')
