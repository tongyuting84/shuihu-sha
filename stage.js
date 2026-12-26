const quotes=["风雪再大，也挡不住我！","看不得这等事！","你敢喝吗？","风来，雨至！","由本官做主。","皆是兄弟！","好酒！再来一碗！","吃俺铁牛一斧！","正合我意。","想抓我？还早呢！","双刀在手，谁敢当先！","有钱，万事好商量。","老夫自有安排。","弟兄们，随我破阵！","我说了算！","枪出如龙，谁敢当先！","大刀在此，来战！","看箭，百步穿杨！","千里传书，转瞬便到！","嘿，你的钱袋呢？","客官，吃碗酒再走！","热炊饼嘞，趁热吃！","别怕，我来救你。","这条街，听我的！"]
quotes.push('这口宝刀，谁敢小看！','来，接我一棍！','挡路的，吃我一棒！','且听我弹完这一曲。','双鞭开路，铁骑随我！','钩镰一转，人马俱倒！','这江里，我说了算！','莫慌，老夫有方。','四海豪杰，皆是座上宾。','谁敢欺负我家兄弟！','在京城，谁敢拦我？','军令在此，即刻出兵！')
const voiced=h=>h<15||h>=18&&h<24
const preferences={voice:true,fx:true,motion:true}
try{Object.assign(preferences,JSON.parse(localStorage.getItem('liangshan-av')||'{}'))}catch{}
const channels={}
let mixer
function unlock(){
 if(typeof window.AudioContext!=='function')return
 try{
  mixer??=new AudioContext()
  if(mixer.state==='suspended')mixer.resume().catch(()=>{})
 }catch{}
}
const buffers=new Map()
function stopSound(key){
 let ch=channels[key]
 if(ch){ch.cancelled=true;ch.node?.stop();delete channels[key]}
}
async function sound(file,voice=false,preview=false){
 const key=voice?'voice':'fx'
 if(voice&&!voiced(Number(file.slice(1))))return
 if(!preferences[key]||!mixer||document.hidden)return
 if(voice&&!preview&&channels.voice)return
 stopSound(key)
 const ch=channels[key]={}
 try{
  if(!buffers.has(file)){
   const url=typeof clips!=='undefined'?clips[file]:'audio/'+file+'.wav'
   const data=url.startsWith('data:')?Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer:await (await fetch(url)).arrayBuffer()
   buffers.set(file,mixer.decodeAudioData(data))
  }
  const buf=await buffers.get(file)
  if(ch.cancelled)return
  const src=ch.node=mixer.createBufferSource()
  src.buffer=buf
  const gain=mixer.createGain()
  gain.gain.value=voice?.86:.42
  src.connect(gain).connect(mixer.destination)
  src.onended=()=>{if(channels[key]===ch)delete channels[key]}
  src.start()
 }catch{buffers.delete(file);if(channels[key]===ch)delete channels[key]}
}
function toggleSetting(k){
 unlock()
 preferences[k]=!preferences[k]
 if(k!=='motion'&&!preferences[k])stopSound(k)
 if(k==='fx')sound('steel')
 if(k==='voice')sound('v'+(g?.me.h??picked),true,true)
 try{localStorage.setItem('liangshan-av',JSON.stringify(preferences))}catch{}
 settings()
}
function settings(){
 show('<h2>声音与动画</h2>'+Object.entries({fx:'对战音效',voice:'人物语音',motion:'战斗动画'}).map(([k,title])=>'<p>'+btn(title+'　'+(preferences[k]?'开':'关'),"toggleSetting('"+k+"')",preferences[k])+'</p>').join('')+'<p>有配音的角色触发技能时播放台词，每人每轮最多一次。</p>')
}
function previewHero(h){
 unlock();pickHero(h);sound('v'+h,true,true)
}
function stageEvent(e){
 const speaker=g.ps.find(p=>e.msg.startsWith(p.name)&&p.skills.some(s=>e.msg.includes(s.split(' ')[0])))
 if(speaker&&voiced(speaker.h)&&speaker.spoken!==g.round&&!channels.voice){
  speaker.spoken=g.round;sound('v'+speaker.h,true)
 }
 const victim=g.ps[e.hit],healed=g.ps[e.heal]
 const fallen=victim&&!victim.hp
 const cue=e.fx||({48:'counter',49:'steel',50:'chain',51:'drum',52:'jade',53:'jade',54:'jade',55:'dodge',56:'steel',57:'chain',58:'bow',59:'counter',60:'hoof',61:'hoof'})[e.card]||(fallen?'drum':victim?'impact':healed?'jade':e.card===5?'dodge':e.card===6?'steel':speaker?'drum':e.card?'card':null)
 if(cue)sound(cue)
 if(!preferences.motion||!document.createElement||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 const layer=$('stage')
 const pos=id=>{
  const box=$(id?'p'+id:'hero').getBoundingClientRect(),root=layer.getBoundingClientRect()
  return [box.left-root.left+box.width*.5,box.top-root.top+box.height*.5]
 }
 const duration=Math.min(1100,eventDelay(e,g.turn)*.94)
 function float(id,txt,type){
  const [x,y]=pos(id),node=document.createElement('div')
  node.className='burst '+type;node.textContent=txt
  Object.assign(node.style,{left:x+'px',top:y+'px',animationDuration:duration+'ms'})
  layer.append(node);setTimeout(()=>node.remove(),duration+40)
 }
 if(e.card){
  const [x,y]=pos(e.from??g.turn)
  const el=document.createElement('img')
  el.className='flying';el.src=cardArt(e.card);el.alt=''
  layer.append(el)
  const dx=x-layer.clientWidth*.5,dy=y-layer.clientHeight*.32
  const anim=el.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale(.25) rotate(-20deg)',opacity:0},
   {transform:'scale(1.05) rotate(3deg)',opacity:1,offset:.32},
   {transform:'scale(1)',opacity:1,offset:.8},
   {transform:'scale(.9) translateY(8%)',opacity:0}
  ],{duration,easing:'ease-out'})
  anim.onfinish=()=>el.remove()
 }
 if(e.card===48&&!e.reveal)float(e.to,'反制','ability')
 if(e.card===55&&!e.reveal)float(e.from,'疑兵','ability')
 if(e.fx==='chain'||e.fx==='bow'){
  const [x,y]=pos(e.from),[u,v]=pos(e.to)
  const spark=document.createElement('div')
  spark.className='spark';spark.style.left=x+'px';spark.style.top=y+'px';layer.append(spark)
  const travel=spark.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+(u-x)+'px,'+(v-y)+'px)',opacity:0}],{duration:duration*.85,easing:'ease-out'})
  travel.onfinish=()=>spark.remove()
 }
 if(speaker)float(speaker.id,speaker.skills.map(s=>s.split(' ')[0]).find(n=>e.msg.includes(n)),'ability')
 if(victim){
  const box=$(victim.id?'p'+victim.id:'hero')
  box.animate([{filter:'brightness(1)'},{filter:'sepia(.9) brightness(1.8)',translate:'-.6vw 0'},{translate:'.45vw 0'},{translate:'0 0'}],{duration:duration*.48})
  float(victim.id,fallen?'出局':('−'+e.amount+(e.selfHeal?'  自救':'')),fallen?'fallen':'wound')
 }
 if(healed)float(healed.id,'+'+(e.amount||1),'recover')
}
