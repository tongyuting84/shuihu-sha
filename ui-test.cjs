const fs=require('fs'),assert=require('node:assert')
const nodes={}
function el(id){return nodes[id]??={style:{setProperty(){}},classList:{add(){},remove(){}},showModal(){this.open=true},close(){this.open=false},setAttribute(){},removeAttribute(){},querySelector:el,getBoundingClientRect(){return {width:200,height:200,left:5,top:5}}}}
global.document={getElementById:el,querySelector:el};global.window={addEventListener(){}}
global.setTimeout=cb=>cb()
const code=fs.readFileSync('../水浒杀-单机版.html','utf8').split('<script>')[1].split('</script>')[0]
eval(code+'\n'+`
;(async()=>{
 let seen=new Set
 assert.equal(difficulty,'normal')
 assert($('details').innerHTML.includes('绿林好汉'))
 const saved=new Map()
 global.localStorage={getItem:key=>saved.get(key),setItem:(key,val)=>saved.set(key,val)}
 const lineup=draft.slice()
 setDifficulty('hard')
 assert.equal(saved.get(levelKey),'hard')
 assert.deepEqual(lineup,draft)
 assert($('difficulty').innerHTML.includes('梁山豪杰'))
 init();assert.equal(difficulty,'hard')
 assert($('details').innerHTML.includes('梁山豪杰'))
 setDifficulty('invalid');assert.equal(difficulty,'normal')
 gallery()
 assert.equal(($('modal').querySelector('article').innerHTML.match(/zoomCard/g)||[]).length,37)
 for(let i=48;i<=61;i++){
  zoomCard(i);assert(images[i].length>5000)
  assert($('modal').querySelector('article').innerHTML.includes(rules[i]))
 }
 for(let id of ['chain','bow','hoof','counter'])assert(clips[id].length>5000)
 $('modal').close()
 // Check actual embedded data once. Keep fake DOM markup small in the match loop.
 assert(images.every(src=>src.startsWith('data:image/jpeg')&&src.length>5000))
 images.forEach((_,i)=>images[i]='image-'+i)
 for(let j=0;j<216;j++){
 if(j%36===0)console.log('UI runs',j)
 init()
 const level=['easy','normal','hard'][Math.floor(j/36)%3]
 setDifficulty(level);setMode(j<108);assert.equal(new Set(draft).size,3);assert(!$('candidates').innerHTML.includes('undefined'))
 roster();assert.equal(($('modal').querySelector('article').innerHTML.match(/appoint/g)||[]).length,36);assert($('modal').querySelector('article').innerHTML.includes('镇关西'))
 appoint(j%heroes.length);assert.equal(new Set(draft).size,3)
 assert.equal(Boolean(clips['v'+picked]),voiced(picked))
 assert(!$('details').innerHTML.includes('undefined'));startGame();assert.equal(g.identity,j<108);if(g.identity){assert.equal(g.ps.filter(p=>g.visibleRole(p)==='未知').length,g.leader===g.me?4:3);$('modal').close()}assert.equal(g.me.h,j%heroes.length)
 assert.equal(g.difficulty,level)
 assert($('details').innerHTML.includes(levels[level].title))
 setDifficulty(level==='hard'?'easy':'hard');assert.equal(g.difficulty,level)
 guide();assert($('modal').querySelector('article').innerHTML.includes(levelName()));$('modal').close()
 assert(g.ps.every(p=>!p.weapon&&p.hand.length===4))
 let first=true
 assert.equal(new Set(g.ps.map(p=>p.name)).size,5)
 for(let p of g.ps)assert(images[p.img]==='image-'+p.img)
 inspect(1);$('modal').close()
 let n=0
 while(!$('modal').open){
  assert(++n<5000)
  if(ask){assert(ask.items.length);reply(0)}
  else if(!busy){
   if(first){
    assert.equal(g.me.hand.length,g.me.h===32?7:6)
    first=false
   }
   let move=g.ai()
   if(move){
    choose(move[0]);if(move[1])aim(move[1].id)
    assert(!$('actions').innerHTML.includes('disabled'));submit()
   }else endTurn()
  }
  await Promise.resolve()
 }
 assert(!first);assert(g.over);seen.add(g.me.name)
 }
 assert.equal(seen.size,36);console.log('UI',seen.size)
})()`)
