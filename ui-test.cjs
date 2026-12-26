const fs=require('fs'),assert=require('node:assert')
const nodes={}
function el(id){return nodes[id]??={style:{setProperty(){}},classList:{add(){},remove(){}},showModal(){this.open=true},close(){this.open=false},setAttribute(){},removeAttribute(){},querySelector:el,getBoundingClientRect(){return {width:200,height:200,left:5,top:5}}}}
global.document={getElementById:el,querySelector:el};global.window={addEventListener(){}}
global.setTimeout=cb=>cb()
const code=fs.readFileSync('../水浒杀-单机版.html','utf8').split('<script>')[1].split('</script>')[0]
eval(code+'\n'+`
;(async()=>{
 let seen=new Set
 gallery()
 assert.equal(($('modal').querySelector('article').innerHTML.match(/zoomCard/g)||[]).length,37)
 for(let i=48;i<=61;i++){
  zoomCard(i);assert(images[i].length>5000)
  assert($('modal').querySelector('article').innerHTML.includes(rules[i]))
 }
 for(let id of ['chain','bow','hoof','counter'])assert(clips[id].length>5000)
 $('modal').close()
 for(let j=0;j<144;j++){
 init();setMode(j<72);assert.equal(new Set(draft).size,3);assert(!$('candidates').innerHTML.includes('undefined'))
 roster();assert.equal(($('modal').querySelector('article').innerHTML.match(/appoint/g)||[]).length,36);assert($('modal').querySelector('article').innerHTML.includes('镇关西'))
 appoint(j%heroes.length);assert.equal(new Set(draft).size,3)
 assert.equal(Boolean(clips['v'+picked]),voiced(picked))
 assert(!$('details').innerHTML.includes('undefined'));startGame();assert.equal(g.identity,j<72);if(g.identity){assert.equal(g.ps.filter(p=>g.visibleRole(p)==='未知').length,g.leader===g.me?4:3);$('modal').close()}assert.equal(g.me.h,j%heroes.length)
 assert.equal(new Set(g.ps.map(p=>p.name)).size,5)
 for(let p of g.ps)assert(images[p.img].length>5000)
 inspect(1);$('modal').close()
 let n=0
 while(!$('modal').open){
  assert(++n<5000)
  if(ask){assert(ask.items.length);reply(0)}
  else if(!busy){
   let move=g.ai()
   if(move){
    choose(move[0]);if(move[1])aim(move[1].id)
    assert(!$('actions').innerHTML.includes('disabled'));submit()
   }else endTurn()
  }
  await Promise.resolve()
 }
 assert(g.over);seen.add(g.me.name)
 }
 assert.equal(seen.size,36);console.log('UI',seen.size)
})()`)
