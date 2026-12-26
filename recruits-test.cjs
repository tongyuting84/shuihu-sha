const assert=require('node:assert/strict')
const {Match,heroes,roles}=Function(require('fs').readFileSync('engine.js','utf8')+';return {Match,heroes,roles}')()
function scene(...ids){
 const g=new Match([...new Set([...ids,5,8,6,10,13])].slice(0,5))
 for(const p of g.ps){p.hand=[];p.weapon=0}
 return [g,...g.ps]
}
function run(it,choice=()=>0){
 const events=[]
 for(let s=it.next();!s.done;){
  const e=s.value
  events.push(e)
  const i=e.ask?choice(e):undefined
  if(e.ask)assert((e.optional&&i===-1)||(i>=0&&i<e.items.length))
  s=it.next(i)
 }
 return events
}
assert.equal(new Set(heroes.map(h=>h.name)).size,36)
assert.equal(new Set(heroes.map(h=>h.img)).size,36)
{
 const [g,a,b]=scene(24,10);g.deck.push(6,6,6,6)
 a.hand=[6,8];b.armor=37
 run(g.play(0,b));assert.equal(b.hp,3);assert.deepEqual(a.hand,[8])
 b.armor=36;run(g.strike(a,b,1));assert.equal(b.hp,2)
 a.weapon=11;b.hand=[31];g.turn=1;g.reset()
 run(g.play(0,a));assert.equal(a.weapon,0);assert.equal(a.hand.length,3);assert.deepEqual(b.hand,[11])
 a.mount=38;b.hand=[6];run(g.play('套索',a));assert.equal(a.hand.length,5)
 a.armor=13;b.hand=[10];run(g.play(0,a));assert.equal(a.hand.length,5)
}
{
 const [g,a,b,c]=scene(25)
 assert(!g.targets(6).includes(c));a.hp=2;assert.equal(g.range,3);assert.equal(g.slashes,2)
 a.hand=[6,7,6];run(g.play(0,c));run(g.play(0));assert(g.invalid(6))
 run(g.hurt(a,1,b));assert.equal(g.slashes,1);run(g.play(0,b));assert(g.invalid(6))
 a.hp=4;a.hp=1;assert(g.invalid(6))
}
{
 const [g,a,b]=scene(26)
 a.hand=[6,9,10];b.hand=[8,8]
 run(g.play(0,b));assert.equal(b.hp,1);assert.equal(b.hand.length,1);assert(!a.hand.length)
 run(g.hurt(b,1,a));assert.equal(b.hp,0)
 g.reset();a.hand=[6,9,10];run(g.play(0,g.ps[4]),e=>e.ask.includes('2 / 2')?-1:0)
 assert.deepEqual(a.hand,[9,10]);assert.equal(g.ps[4].hp,3)
}
{
 const [g,a,b,c]=scene(27)
 b.hand=[7,6,5];run(g.play('倾城',b));assert.deepEqual(a.hand,[5]);assert(!b.noSlash)
 assert(g.invalid('倾城'));g.reset();run(g.play('倾城',c));assert(c.noSlash)
 g.turn=c.id;g.reset();assert(g.invalid(6));g.reset();assert(!g.invalid(6))
 g.deck.push(48);run(g.scheme(c,25,a));assert(!a.noSlash);assert.deepEqual(a.hand,[5])
 run(g.scheme(c,25,a));assert(a.noSlash);assert.equal(a.hand.length,1)
 g.round++;g.deck.push(6);run(g.scheme(c,25,a));assert.equal(a.hand.length,2)
}
{
 const [g,a,b,c]=scene(28,18)
 a.hand=[6,11,6,12];run(g.play(0,b));assert.equal(g.slashes,0);run(g.play(0));assert.equal(g.slashes,1)
 run(g.play(0,b));run(g.play(0));assert.equal(g.slashes,0)
 a.mount=38;assert.equal(g.distance(c,a),3);a.defMount=60;assert.equal(g.distance(c,a),4);assert.equal(g.distance(b,a),1)
}
{
 const [g,a,b]=scene(29)
 b.mount=38;b.defMount=60;run(g.strike(a,b,1));assert.equal(b.hp,1)
 run(g.strike(b,a,1));assert.equal(a.hp,4);run(g.strike(b,a,1));assert.equal(a.hp,3)
 g.round++;a.armor=37;run(g.strike(b,a,1));assert.equal(a.hp,2)
}
{
 const [g,a,b]=scene(30,15)
 a.hand=[5,9];g.deck.push(6,6)
 run(g.strike(b,a,1));assert.deepEqual(a.hand,[6,6]);assert.equal(a.hp,3)
 a.hand=[9];run(g.strike(g.ps[2],a,1));assert.equal(a.hp,2);assert.deepEqual(a.hand,[9])
 g.round++;run(g.strike(g.ps[2],a,1));assert.equal(a.hp,2);assert.equal(a.hand.length,1)
}
{
 const [g,a,b]=scene(31)
 a.hp=1;a.hand=[7];run(g.play(0));assert.equal(a.hp,3)
 a.hp=1;a.hand=[7];run(g.hurt(a,1));assert.equal(a.hp,2)
 a.hand=[9,6];run(g.play('回春',a));assert.equal(a.hp,3);assert.deepEqual(a.hand,[6])
 b.hp=1;assert(g.invalid('回春'));g.reset();a.hand=[5];run(g.play('回春',b));assert.equal(b.hp,2)
 const m=new Match([31,5,8,6,10],roles);for(const p of m.ps)p.hand=[]
 m.me.hand=[7];m.ps[1].hp=1;run(m.hurt(m.ps[1],1));assert.equal(m.ps[1].hp,2)
}
{
 const [g,a,b]=scene(32)
 run(g.begin());assert.equal(a.hand.length,3)
 run(g.play('好客',b));assert.equal(a.qi,2);assert.equal(b.hand.length,1);assert(g.invalid('好客'))
 a.drug=true;run(g.begin());assert.equal(a.hand.length,4);a.skipDraw=true;run(g.begin());assert.equal(a.hand.length,4)
}
{
 const [g,a,b]=scene(33)
 b.hand=[6,6];run(g.hurt(a,1,b));run(g.hurt(a,1,b));assert.equal(b.hand.length,1)
 a.hand=[5,8];b.hp=1;run(g.hurt(b,1));assert.equal(b.hp,1);assert(!a.hand.length)
}
{
 const [g,a,b]=scene(34)
 a.hand=[6];b.hand=[8];assert(!g.targets('仗势').includes(b))
 b.weapon=11;run(g.play('仗势',b));assert(!b.weapon);assert.equal(b.hand.length,1)
 run(g.hurt(a,1,b));run(g.hurt(a,1,b));assert.equal(a.hand.length,1)
 g.reset();b.hand=[6,8];run(g.play('仗势',b));assert(!b.hand.length)
}
{
 const [g,a,b,c]=scene(35)
 assert(g.invalid('征讨'));a.qi=2;run(g.play('征讨',b),()=>-1);assert.equal(a.qi,2);assert(!g.invalid('征讨'))
 b.hp=1;run(g.play('征讨',b));assert.equal(b.hp,0);assert.equal(c.hp,c.max-1)
 assert.equal(a.hand.length,1);assert.equal(a.qi,0);assert.equal(g.slashes,1)
 g.reset();a.qi=2;g.silenced=true;assert(g.invalid('征讨'))
 g.reset();g.ps[3].hp=g.ps[4].hp=0;assert(g.invalid('征讨'))
}
// A first dodge can draw the second one even against 卢俊义.
{
 const [g,a,b]=scene(30,15)
 a.hand=[5];g.deck.push(6,5)
 run(g.strike(b,a,1))
 assert.deepEqual(a.hand,[6]);assert.equal(a.hp,a.max)
}
// AI gifts only to a likely ally, and never cancels its own two-target attack.
{
 const g=new Match([5,32,35,20,10],roles)
 const [,gift,general]=g.ps
 g.turn=1;g.reset();g.leader.hand=[];gift.hand=[5]
 const move=g.ai();assert.equal(move[0],'好客');assert.equal(move[1],g.leader)
 run(g.play(...move));assert.equal(gift.qi,2)
 g.turn=2;g.reset();general.qi=2;general.hand=[]
 const attack=g.ai();assert.equal(attack[0],'征讨')
 run(g.play(...attack));assert.equal(general.qi,0)
}
console.log('12 recruits, 24 skills and interactions passed')
