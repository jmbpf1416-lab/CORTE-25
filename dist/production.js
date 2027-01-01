// Corte 25 1.9. Campos opcionais mantêm o comportamento dos projetos anteriores.
window.Production=(()=>{
const brands=[
 ['Blocksville','#ffdc60','system-ui','balão'],
 ['Mate em Mil','#89f2c0','Georgia','faixa'],
 ['Dias Geométricos','#cbb2ff','"Corte Barlow", sans-serif','caixa alta'],
 ['POP Story','#ff987e','Georgia','cinema'],
 ['Por Dentro da Lupa','#86e4ff','system-ui','destaque'],
 ['Dias de Brawl','#ffde38','"Corte Barlow", sans-serif','caixa alta']]
const say=(id,v)=>$(id).textContent=v
const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b}
const bound=(a,l,h)=>Math.max(l,Math.min(h,a))
const put=(s,props)=>Object.assign(s,props)
let channel=-1, batch=false
function describe(){
 const [name,color,font,style]=brands[+read('brand19')]
 say('brandInfo',name+' · '+style+' · '+font.split(',')[0]);$('brandInfo').style.color=color
}
brands.forEach(([name],i)=>$('brand19').add(new Option(name,i)))
$('brand19').onchange=describe
function apply(list){
 stop();for(const s of list)put(s,{brand19:+read('brand19'),words19:true,shortCaps:true})
 demo=false;sync();draw();say('msg19','Modelo aplicado a '+list.length+' cena(s).')
}
$('oneBrand').onclick=()=>apply([current()])
$('allBrand').onclick=()=>apply(scenes)
const fields={shadow19:false,strength19:55,words19:false,lip19:false,emotion19:'Do elenco'}
for(const k in fields)$(k).onchange=()=>{stop();current()[k]=k==='strength19'?+read(k):read(k);demo=false;sync();draw()}
$('strength19').oninput=()=>say('power19',read('strength19')+'%')
function sync(){
 if(channel!==active){say('autoNote','');channel=active;$('brand19').value=active;describe()}
 if(!locked&&!running)quality()
 if($('pro').hidden)return
 const s=current()
 say('proScene','Cena '+(sel+1));say('who19',people[s.who]?.name||'')
 for(const k in fields)write(k,s[k]??fields[k])
 say('power19',read('strength19')+'%')
 for(const k of ['shadow19','strength19','lip19','emotion19'])$(k).disabled=locked||!!(s.card||s.file)
 $('kt').max=s.len;now();showKeys()
}
$('proTab').onclick=()=>{tab(10);sync();loadCast();quality()}
function camera(s,i){return s.duo?'Geral':['Pular','Dançar','Comemorar'].includes(s.act)?'Geral':s.act==='Andar'?'Média':s.act==='Falar'?'Close':i%2?'Aproximar':'Média'}
$('direct19').onclick=()=>{stop();let n=0;scenes.forEach((s,i)=>{if(!s.file&&!s.card){s.shot=camera(s,i);n++}});if(n)demo=false;layout();say('msg19',n+' cenas 3D enquadradas.')}
function drawCaption(s,cap,u,w,h){
 const [,accent,font,style]=brands[s.brand19??active]
 const fs=Math.min(w,h)*(s.card?.047:.058)
 g.font='800 '+fs+'px '+font;g.textAlign='left'
 const words=(style==='caixa alta'?cap.txt.toUpperCase():cap.txt).trim().split(/\s+/)
 const start=cap.a-s.at,total=cap.duration??(s.shortCaps?Math.max(.01,s.len/Math.ceil(s.line.trim().split(/\s+/).length/4)):s.len)
 const ix=bound(Math.floor((u-start)*words.length/total),0,words.length-1)
 const gap=g.measureText(' ').width,lines=[{a:[],width:0}]
 words.forEach((word,i)=>{
 let row=lines.at(-1),width=Math.min(g.measureText(word).width,w*.84)
 if(row.width+width>w*.85){row={a:[],width:0};lines.push(row)}
 row.a.push({word,i,width});row.width+=width+gap
 })
 lines.reverse().forEach((row,j)=>{
 const y=h*(s.card?.91:.86)-j*fs*1.28
 let x=(w-row.width+gap)/2
 g.fillStyle=style==='cinema'?'#100a0be6':'#0b0a1cde'
 g.beginPath();g.roundRect(x-12,y-fs,row.width-gap+24,fs*1.24,style==='balão'?16:3);g.fill()
 for(const v of row.a){
 g.fillStyle=!s.words19||v.i===ix?accent:'#fff'
 g.fillText(v.word,x,y,w*.84);x+=v.width+gap
 }
 })
}
const ks=['x','y','z','r','a'],limits=[[-150,150],[-150,150],[10,400],[-720,720],[0,100]]
function point(s,p){
 const arr=s.keys19||[]
 if(!arr.length)return {x:0,y:0,z:100,r:0,a:100}
 const i=arr.findIndex(k=>k.p>=p)
 if(i<=0)return i===0?arr[0]:arr.at(-1)
 const a=arr[i-1],b=arr[i],q=(p-a.p)/(b.p-a.p)
 return Object.fromEntries(ks.map(k=>[k,a[k]+(b[k]-a[k])*q]))
}
function transform(s,w,h){
 if(!s.keys19?.length)return
 const v=point(s,(t-s.at)/s.len)
 g.globalAlpha=v.a/100;g.translate(w*(.5+v.x/100),h*(.5+v.y/100));g.rotate(v.r*Math.PI/180);g.scale(v.z/100,v.z/100);g.translate(-w/2,-h/2)
}
function splitKeys(s,l,r,at){
 if(!s.keys19?.length)return
 const p=at/s.len,mid={...point(s,p),p}
 l.keys19=[...s.keys19.filter(x=>x.p<p),mid].map(x=>({...x,p:x.p/p}))
 r.keys19=[mid,...s.keys19.filter(x=>x.p>p)].map(x=>({...x,p:(x.p-p)/(1-p)}))
}
function now(){
 const s=current(),p=bound((t-s.at)/s.len,0,1),v=point(s,p)
 write('kt',+(p*s.len).toFixed(4));ks.forEach(k=>write('k'+k,+v[k].toFixed(2)))
}
$('now19').onclick=now
function showKeys(){
 const s=current(),el=$('keys19');el.replaceChildren()
 for(const v of s.keys19||[]){
 const row=document.createElement('div')
 row.append(button((s.len*v.p).toFixed(2)+' s · '+Math.round(v.z)+'%',()=>{stop();t=s.at+Math.min(s.len-.000001,s.len*v.p);draw();now()}),button('Excluir',()=>{s.keys19=s.keys19.filter(a=>a!==v);showKeys();draw()}));el.append(row)
 }
}
$('set19').onclick=()=>{
 stop();let s=current(),p=bound(+read('kt')/s.len,0,1),v={p}
 ks.forEach((k,i)=>v[k]=bound(+read('k'+k),...limits[i]))
 s.keys19=[...(s.keys19||[]).filter(x=>Math.abs(x.p-p)*s.len>.0001),v].sort((a,b)=>a.p-b.p)
 demo=false;t=s.at+Math.min(s.len-.000001,p*s.len);draw();sync()
}
function quality(){
 const root=$('issues19');root.replaceChildren()
 const messages=[]
 const warn=(i,label)=>{
 if(i===sel&&/legenda/i.test(label))messages.push(label)
 root.append(button('Cena '+(i+1)+' · '+label,()=>{if(scenes[i])layout(i)}))}
 const w=c.width,h=c.height
 let offset=0
 g.save()
 scenes.forEach((s,i)=>{
 const styled=s.words19||s.brand19!=null,fs=Math.min(w,h)*(styled?(s.card?.047:.058):(s.card?.041:.052))
 g.font='800 '+fs+'px '+(styled?brands[s.brand19??active][2]:'sans-serif')
 const texts=Jax.get(s)?[]:caps.filter(k=>k.a<offset+s.len&&k.b>offset).map(k=>k.txt)
 if(!Jax.get(s))offset+=s.len
 if(s.line)texts.push(...(s.shortCaps?s.line.trim().split(/\s+/).reduce((a,w,j)=>{const n=Math.floor(j/4);a[n]=((a[n]||'')+' '+w).trim();return a},[]):[s.line]))
 let rows=0,wide=false
 for(const txt of texts){
 let width=0,count=1
 for(const word of txt.split(/\s+/)){const n=g.measureText(word+' ').width;if(n>w*.86)wide=true;if(width+n>w*.86){width=0;count++}width+=n}
 rows=Math.max(rows,count)
 }
 const y=h*(styled?(s.card?.91:.86):(s.card?.94:.87))
 if(rows&&(wide||y-rows*fs*1.28<0||y+fs*.24+(read('animated')&&!s.words19&&s.brand19==null?40:0)>h))warn(i,'Legenda pode ultrapassar a tela')
 if(rows&&s.overlay&&h*(s.yText||22)/100+Math.min(w,h)*(s.sizeText||7)/100>y-rows*fs*1.28)warn(i,'Possível sobreposição de texto e legenda')
 if(rows&&s.card&&y-rows*fs*1.28<h*(s.note?(s.line?.80:.84):.76))warn(i,'Confira a legenda sobre o texto do cartão')
 if((s.keys19||[]).some(k=>k.z<100||Math.abs(k.x)>20||Math.abs(k.y)>20||k.z>145)||s.scale>145||Math.abs(s.panX)>20||Math.abs(s.panY)>20)warn(i,'Confira as bordas e o enquadramento')
 if(s.bankLayers?.some(l=>l.delay+l.duration>s.len+.001))warn(i,'Som cortado no fim')
 if(s.file&&!s.el)warn(i,'Mídia ausente')
 })
 g.restore()
 const timed=caps.slice().sort((a,b)=>a.a-b.a)
 if(timed.some((v,i)=>i&&timed[i-1].b>v.a))warn(0,'Há intervalos de legendas SRT sobrepostos no projeto')
 const info=text=>{const p=document.createElement('p');p.textContent=text;root.append(p)}
 if(!buffers[0]&&!(buffers[1]&&+read('vol'))&&!scenes.some(s=>Jax.get(s)||s.bankLayers?.some(l=>l.volume)||s.sound!=='Sem efeito'||s.el?.play&&read('original')&&s.clipVol!==0))info('Projeto sem áudio ativo.')
 if(buffers[0]?.duration>offset+.15)info('A narração ultrapassa o tempo disponível.')
 if(!root.children.length)info('Nenhum risco detectado pelas verificações básicas.')
 say('caption19',messages.join(' · '))
 return root.querySelectorAll('button').length
}
$('check19').onclick=quality
const key='c25-cast-v1'
function cast(){return JSON.parse(localStorage.getItem(key)||'[]')}
function loadCast(){try{$('cast19').replaceChildren(...cast().map((p,i)=>new Option(p.name,i)))}catch{say('msg19','Memória local indisponível.')}}
function changeCast(fn){try{let a=cast();fn(a);localStorage.setItem(key,JSON.stringify(a));loadCast()}catch{say('msg19','Não foi possível guardar o elenco.')}}
$('remember19').onclick=()=>changeCast(a=>{let p=people[current().who];a.push({...p});say('msg19',p.name+' guardado.');})
$('forget19').onclick=()=>{if($('cast19').selectedIndex>=0)changeCast(a=>a.splice(+$('cast19').value,1))}
$('recall19').onclick=()=>{let p=cast()[read('cast19')];if(!p)return;let name=p.name,n=2;while(people.some(x=>x.name===name))name=p.name+' '+n++;people.push({...p,name});choose(people.length-1);say('msg19',name+' adicionado.')}

let track
SoundBank.instruments.forEach(i=>$('lead19').add(new Option(i.name,i.name)))
$('make19').onclick=async()=>{
 const btn=$('make19'),player=$('hear19')
 btn.disabled=true
 try{
  const style=$('genre19').selectedIndex,bpm=bound(+read('bpm19'),60,180),step=60/bpm
  write('bpm19',bpm)
  const ac=new OfflineAudioContext(1,Math.ceil(32*step*44100),44100)
  const scale=[[0,2,4,7,9],[0,3,5,7,10],[0,1,5,7,8]][style]
  const pick=n=>Math.floor(Math.random()*n),root=57+pick(6)
  const motif=Array.from({length:8},()=>pick(5))
  function play(instrument,note,beat,len,volume){
   SoundBank.schedule(ac,ac.destination,[{instrument,note,duration:step*len,volume,delay:0}],beat*step,(32-beat)*step,.46)
  }
  for(let j=0;j<32;j++){
   const shift=[0,3,2,0][Math.floor(j/8)]
   if(j%2===0)play('Baixo elétrico',root-24+scale[shift],j,1.45,53)
   if(style!==2||j%4===0)play(j%2?'Maracas':'Bumbo',39,j,.32,46)
   if(style===1)play('Chimbal fechado',65,j+.5,.19,36)
   if(style===2&&j%2)continue
   const n=j===31?0:(motif[j%8]+shift+(j%8===6?pick(3):0))%5
   play(read('lead19'),root+scale[n],j,style===2?1.6:.8,58)
  }
  const blob=SoundBank.encode(await ac.startRendering())
  track=new File([blob],'Trilha-'+bpm+'.wav',{type:blob.type})
  player.pause();URL.revokeObjectURL(player.src);player.src=URL.createObjectURL(track)
  player.hidden=$('use19').hidden=false;say('music19','8 compassos · '+(32*step).toFixed(1)+' s')
 }catch{say('music19','Não foi possível gerar a trilha neste navegador.')}finally{btn.disabled=locked}
}
$('use19').onclick=async()=>{
 stop();$('hear19').pause()
 try{await attach('music',track);demo=false;dirty();say('music19','Trilha aplicada. Ajuste o volume em Áudio.')}
 catch{say('music19','Não foi possível abrir a trilha.')}
}
let timer
function dirty(){
 if(locked||batch||!read('auto19'))return
 clearTimeout(timer)
 const id=active
 timer=setTimeout(async()=>{
  if(batch||locked||active!==id||!read('auto19'))return
  try{
   await op('put',{...snapshot19(),name:read('project'),json:read('aiJson'),date:Date.now()},['backup19',id])
   say('autoNote','Rascunho salvo às '+new Date().toLocaleTimeString())
  }catch{say('autoNote','Falha na recuperação automática. Confira o espaço disponível.')}
 },900)
}
for(const event of ['input','change','click'])document.addEventListener(event,e=>{
 if(e.target.closest('#net191,#queue19,#results19,#recover19,#auto19,#loadProject,#channels,#pos,#proTab'))return
 if(event==='click'&&!e.target.closest('#pro button,#thumbCanvas,#thumbDialog button'))return
 if(event==='change'&&!locked)quality()
 if(!demo||event!=='click'||e.target.closest('#thumbDialog'))dirty()
})
$('recover19').onclick=async()=>{
 try{
  const data=await op('get',['backup19',active])
  if(!data)return say('autoNote','Ainda não há rascunho deste canal.')
  if(!confirm('Abrir rascunho de '+new Date(data.date).toLocaleString()+' e sair da edição atual?'))return
  clearTimeout(timer);stop();lock(true);await open19(data,data.name)
  write('aiJson',data.json);$('aiJson').oninput();say('autoNote','Rascunho recuperado.')
 }catch{say('autoNote','Não foi possível recuperar o rascunho.')}finally{lock(false)}
}
$('refresh19').onclick=async()=>{
 const el=$('queue19');el.replaceChildren()
 try{
  for(const id of await op('getAllKeys')){
   if(typeof id!=='string')continue
   const row=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.value=id;row.append(box,id);el.append(row)
  }
  if(!el.children.length)el.textContent='Salve um projeto para começar.'
 }catch{el.textContent='Não foi possível ler os projetos.'}
}
const record=$('out').onclick
$('out').onclick=()=>{
 if(quality()&&!confirm([...$('issues19').children].map(e=>e.textContent).join('\n')+'\nContinuar a exportação?'))return
 return record()
}
$('batch19').onclick=async()=>{
 const ids=[...$('queue19').querySelectorAll(':checked')].map(e=>e.value)
 if(!ids.length)return say('msg19','Selecione projetos salvos para gravar.')
 if(locked||batch)return
 const old={people,scenes,sel,demo,files,buffers,caps,t,name:read('project'),data:snapshot19()}
 const root=$('results19')
 batch=true;stop();lock(true);files={};buffers=[];caps=[]
 try{
  await audio()
  for(const id of ids){
   const row=document.createElement('p');root.append(row);row.textContent='Gravando '+id
   try{
    lock(true);await open19(await op('get',id),id)
    const warnings=quality()
    $('save').hidden=true
    await new Promise(done=>setTimeout(done,160))
    await record()
    while(locked)await new Promise(done=>setTimeout(done,80))
    lock(true)
    if($('save').hidden)throw Error()
    const a=document.createElement('a')
    a.href=URL.createObjectURL(await (await fetch($('save').href)).blob())
    a.download=id.replace(/[^a-z0-9á-ú_-]/gi,'_')+'.'+read('format').toLowerCase()
    a.textContent='Baixar '+id;row.replaceChildren(a,warnings?' · '+warnings+' aviso(s)':'')
   }catch{row.textContent='Falha em '+id}
   finally{if(scenes!==old.scenes)for(const s of scenes)if(s.el)URL.revokeObjectURL(s.el.src)}
  }
 }finally{
  stop();({people,scenes,sel,demo,files,buffers,caps}=old)
  const data=old.data
  settings.forEach((k,i)=>write(k,data.settings[i]))
  for(const id of ['voice','music','sub'])$(id).previousElementSibling.textContent=files[id]?.name||''
  $('pct').textContent=read('vol')+'%';write('project',old.name);write('scriptText',data.script)
  restoreCredits(data);Thumbs.restore(data.thumb);loadWriter(data.writer);aspect(data.tall)
  t=old.t;draw();batch=false;lock(false);tab(10);sync();quality()
 }
}
return {brands,sync,transform,splitKeys,drawCaption,quality,camera,dirty}
})()
