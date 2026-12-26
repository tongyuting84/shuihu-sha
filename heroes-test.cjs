const assert=require('node:assert/strict')
const {Match,heroes}=Function(require('fs').readFileSync('engine.js','utf8')+';return {Match,heroes}')()
assert.equal(heroes.length,36)
function scene(h,k=5){
 const game=new Match([h,k,6,8,10])
 for(const p of game.ps){p.hand=[];p.weapon=0}
 return [game,...game.ps]
}
function run(it,choose=()=>0){
 let step=it.next()
 while(!step.done)step=it.next(step.value.ask?choose(step.value):undefined)
 return step.value
}
{
 const [g,a,b]=scene(15)
 b.hp=3;a.hp=3;b.hand=[5,5]
 run(g.strike(a,b,1));assert.deepEqual(b.hand,[]);assert.equal(b.hp,3)
 b.hand=[5];run(g.strike(a,b,1));assert.equal(b.hp,2);assert.equal(a.hand.length,1)
 b.hp=3;run(g.strike(a,b,1));assert.equal(a.hand.length,1)
}
{
 const [g,a,b,c]=scene(16)
 a.weapon=35;a.hand=[5,8]
 run(g.play('武圣',b),()=>-1);assert.deepEqual(a.hand,[5,8]);assert.equal(g.slashes,1)
 run(g.play('武圣',b));assert.equal(b.hp,b.max-1);assert.equal(c.hp,c.max-1)
 assert.equal(a.hand.length,0);assert.equal(g.slashes,0)
 a.hand=[9];assert(run(g.respond(a,'决斗')));assert.equal(a.hand.length,0)
}
{
 const [g,a,b,c]=scene(17)
 a.hand=[6];a.qi=2;c.hand=[5]
 assert(g.targets(6).includes(c));run(g.play(0,c));assert.equal(a.qi,0)
 assert.deepEqual(c.hand,[5]);assert.equal(c.hp,c.max-1)
}
{
 const [g,a,b,c]=scene(18)
 assert.equal(g.distance(a,c),1);assert.equal(g.distance(c,a),2)
 a.hand=[5];run(g.play('传书',b));assert.equal(a.hand.length,1);assert.equal(b.hand.length,2)
 assert(g.invalid('传书'))
}
{
 const [g,a,b]=scene(19)
 b.hand=[6];b.mount=38;b.armor=36;run(g.play('飞檐',b))
 assert.deepEqual(a.hand,[6]);assert(g.invalid('夜盗'));a.qi=2
 run(g.play('夜盗',b),()=>-1);assert.equal(a.qi,2)
 run(g.play('夜盗',b));assert.deepEqual(a.hand,[6,36]);assert.equal(a.qi,0)
}
{
 const [g,a,b]=scene(20)
 a.hand=[5];assert(g.invalid('蒙汗药'));a.hand.push(6)
 run(g.play('蒙汗药',b));g.turn=1;run(g.begin());assert.equal(b.hand.length,1)
 run(g.begin());assert.equal(b.hand.length,3)
 run(g.hurt(a,1,b));run(g.hurt(a,1,b));assert.equal(b.hand.length,2)
}
{
 const [g,a,b]=scene(21)
 run(g.hurt(a,1,b));run(g.hurt(a,1,b));assert.equal(a.hand.length,2)
 run(g.play('炊饼',a),q=>q.ask.includes('2 / 2')?-1:0);assert.equal(a.hand.length,2)
 run(g.play('炊饼',a));assert.equal(a.hp,2);assert.equal(a.hand.length,0)
}
{
 const [g,a,b]=scene(22)
 a.hand=[5,9];run(g.scheme(b,25,a));assert(!a.noSlash)
 run(g.scheme(b,25,a));assert(a.noSlash)
 b.hp=1;run(g.hurt(b,1));assert.equal(b.hp,1);assert.equal(a.hand.length,0)
}
{
 const [g,a,b]=scene(23)
 a.hand=[9];b.armor=36
 run(g.play('强买',b));assert.equal(b.hp,b.max-1);assert.equal(g.slashes,1)
 g.reset();b.hand=[8];run(g.play('强买',b));assert.deepEqual(a.hand,[9,8])
}
console.log('36 heroes / previous expansion OK')
