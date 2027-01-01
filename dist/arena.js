// Cartazes estáticos. Ao inserir, o PNG passa a fazer parte do projeto.
;(()=>{
const {pins,maps,local}=BrawlCatalog
const board=$('arenaCanvas'),ctx=board.getContext('2d'),dialog=$('arena25')
const slots=[52002171,52000159,52000151],byId=new Map(pins.map(p=>[p[0],p]))
const count=()=>[3,3,1,0][$('arenaType').selectedIndex]
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const button=(text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
// O HTML reúne as imagens. O projeto aberto pelo servidor usa as pastas do ZIP.
function asset(kind,id){
 return 'data:image/webp;base64,'+BrawlCatalog.images[id]
}
const src=p=>local[p[0]]?asset('pin',p[0]):p[4]||'https://cdn.bsinfox.com/emote/'+p[0]+'.png'
const note=t=>$('arenaMsg').textContent=t
let slot=0,offset=0,revision=0,ready=false
const labels=['Minha composição','Top 3 do mapa','Brawler em destaque','Guia do mapa']
for(const mode of [...new Set(maps.map(x=>x[2]))].sort())$('arenaMode').add(new Option(mode,mode))
let matches=[],first=0
function tiles(follow=false){
 const selected=+read('arenaMap')
 if(follow)first=Math.max(0,Math.floor(matches.findIndex(m=>m[0]===selected)/4)*4)
 $('mapTiles').replaceChildren(...matches.slice(first,first+4).map(([id,name,mode])=>{
  const b=button(name,()=>{write('arenaMap',String(id));tiles();paint()})
  b.title=name+' · '+mode+' · '+id
  b.setAttribute('aria-pressed',id===selected)
  const image=new Image();image.alt=name;image.src=asset('map',id);b.prepend(image)
  const detail=document.createElement('small');detail.textContent=mode;b.append(detail)
  return b
 }))
 $('mapPrev').disabled=first===0;$('mapNext').disabled=first+4>=matches.length
 $('mapCount').textContent=matches.length?(first+1)+'–'+Math.min(matches.length,first+4)+' de '+matches.length:'Nenhum mapa'
}
$('mapPrev').onclick=()=>{first-=4;tiles()}
$('mapNext').onclick=()=>{first+=4;tiles()}
for(const [id,target] of [['jumpMaps','arenaMode'],['jumpPins','arenaTeam'],['jumpPreview','arenaResult']]){
 $(id).onclick=()=>$(target).scrollIntoView({block:'start'})
}
function filterMaps(){
 const q=clean(read('arenaSearch')),mode=read('arenaMode'),old=read('arenaMap')
 const list=maps.filter(m=>(!mode||m[2]===mode)&&clean(m.join(' ')).includes(q))
 $('arenaMap').replaceChildren(...list.map(([id,n,m])=>new Option(n+' · '+m+' · '+id,id)))
 if(list.some(x=>x[0]===+old))write('arenaMap',old)
 matches=list;tiles(true)
}
function team(){
 $('arenaTeam').hidden=$('jumpPins').hidden=!count()
 $('arenaSlots').replaceChildren(...slots.slice(0,count()).map((id,i)=>{
  const p=byId.get(id),b=button((i+1)+' · '+(p[2]||p[1]),()=>{slot=i;team()})
  const image=new Image();image.alt=p[1];image.src=src(p);b.prepend(image)
  b.setAttribute('aria-pressed',slot===i);return b
 }))
}
function gallery(reset=true){
 if(reset)offset=0
 const query=clean(read('pinSearch')).replace(/especial/g,'special').replace(/feliz/g,'happy').replace(/triste/g,'sad').replace(/raiva/g,'angry').replace(/palmas/g,'clap')
 const type=$('pinType').selectedIndex
 const list=pins.filter(p=>(type===0?p[3]:type===1||local[p[0]])&&query.split(/ +/).every(q=>clean(p[1]+' '+p[2]+' '+p[0]).includes(q))).sort((a,b)=>Number(!!local[b[0]])-Number(!!local[a[0]]))
 $('pinCount').textContent=list.length?(offset+1)+'–'+Math.min(offset+12,list.length)+' de '+list.length:'Nenhum pin'
 $('pinPrev').disabled=!offset;$('pinNext').disabled=offset+12>=list.length
 $('arenaPins').replaceChildren(...list.slice(offset,offset+12).map(p=>{
  const b=button(p[1].replace(/ Pin$/,''),()=>{slots[slot]=p[0];slot=(slot+1)%count();team();paint()})
  const img=new Image();img.alt=p[1];img.loading='eager'
  img.onerror=()=>{if(img.src.includes('cdn.bsinfox.com'))img.src=mirror(p);else img.alt='Sem imagem'}
  img.src=src(p);b.title=p[1]+' · '+p[0];b.prepend(img);return b
 }))
}
const mirror=p=>'https://raw.githubusercontent.com/lot-xq/BSInfo-CDN/main/emote/'+p[0]+'.png'
async function loadPin(p){
 try{return await loadImage(src(p))}
 catch{return loadImage(src(p)===mirror(p)?'https://cdn.bsinfox.com/emote/'+p[0]+'.png':mirror(p))}
}
async function loadImage(url){
 const img=new Image()
 if(url.startsWith('https:'))img.crossOrigin='anonymous'
 img.src=url;await img.decode();return img
}
function fit(img,x,y,w,h){
 const k=Math.min(w/img.width,h/img.height)
 ctx.drawImage(img,x-img.width*k/2,y-img.height*k/2,img.width*k,img.height*k)
}
function text(s,x,y,w,size,color='#fff'){
 ctx.fillStyle=color;ctx.font='900 '+size+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y,w)
}
async function paint(){
 const rev=++revision,map=maps.find(x=>x[0]===+read('arenaMap')),n=count(),selected=slots.slice(0,n).map(id=>byId.get(id))
 ready=false;$('arenaAdd').disabled=$('arenaSave').disabled=true
 const tall=c.height>c.width,w=board.width=tall?1080:1920,h=board.height=tall?1920:1080
 if(!map)return note('Nenhum mapa encontrado. Tente outro nome ou modo.')
 note('Carregando imagens…')
 try{
  const url=asset('map',map[0])
  const [field,...images]=await Promise.all([loadImage(url),...selected.map(loadPin)])
  if(rev!==revision)return
  const grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#104ba9');grad.addColorStop(1,'#050d32')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  text('★   DIAS DE BRAWL   ★',w/2,60,w*.86,36,'#ffde38')
  text(read('arenaTitle')||labels[$('arenaType').selectedIndex],w/2,151,w*.92,90)
  text(map[1]+'  ·  '+map[2],w/2,244,w*.9,48,'#85f4ff')
  fit(field,n&&!tall?470:w/2,n&&tall?796:(h+252)/2,n&&!tall?800:w*.9,n&&tall?970:h-360)
  images.forEach((im,i)=>{
   const x=tall?(i+.5)*w/n:940+(i+.5)*930/n,y=tall?1515:615
   const size=n===1?400:264
   ctx.fillStyle='#071942';ctx.beginPath();ctx.arc(x,y,size*.55,0,Math.PI*2);ctx.fill()
   fit(im,x,y,size,size)
   const name=selected[i][2]||selected[i][1].replace(/ Pin$/,'')
   text(($('arenaType').selectedIndex===1?(i+1)+'º  ':'')+name,x,y+size*.66+26,(tall?w:880)/n-12,48,'#ffde38')
  })
  ready=true;$('arenaAdd').disabled=$('arenaSave').disabled=false
  note('Pronto · '+w+' × '+h+' · Escolha '+(tall?'16:9':'9:16')+' no editor para mudar o formato.')
 }catch{if(rev===revision)note('Imagem indisponível. Verifique a conexão ou escolha um pin offline.')}
}
$('arenaOpen').onclick=()=>{
 stop();dialog.showModal();dialog.scrollTop=0;tiles(true);team();gallery();paint();update()
}
$('arenaClose').onclick=()=>dialog.close()
$('arenaType').onchange=()=>{slot=0;write('arenaTitle',labels[$('arenaType').selectedIndex]);team();paint()}
$('arenaSearch').oninput=$('arenaMode').onchange=()=>{filterMaps();paint()}
$('arenaTitle').oninput=paint
$('arenaMap').onchange=()=>{tiles(true);paint()}
$('pinSearch').oninput=()=>{gallery()}
$('pinType').onchange=()=>gallery()
$('pinPrev').onclick=()=>{offset-=12;gallery(false)}
$('pinNext').onclick=()=>{offset+=12;gallery(false)}
filterMaps();write('arenaMap','15000050');tiles(true)
async function output(add){
 if(!ready)return
 const rev=revision
 try{
  const blob=await new Promise(resolve=>board.toBlob(resolve))
  if(!blob||rev!==revision||!dialog.open)return
  const file=new File([blob],'Dias-de-Brawl-'+read('arenaMap')+'.png',{type:'image/png'})
  if(!add){
   const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
  }
  const el=await media(file)
  if(rev!==revision||!dialog.open)return
  const position=sel+1
  scenes.splice(position,0,scene({file,el,fit:'contain',len:+read('pace')}))
  demo=false;dialog.close();layout(position);tab(0)
 }catch{note('Não foi possível salvar o cartaz. Tente novamente.')}
}
$('arenaAdd').onclick=()=>output(true)
$('arenaSave').onclick=()=>output(false)
// As linhas sem nome continuam a entrada anterior e não consomem IDs.
function csv(source){
 const rows=[];let row=[],field='',quoted=false
 for(let i=0;i<source.length;i++){
  const ch=source[i]
  if(ch==='"'){
   if(quoted&&source[i+1]==='"'){field+='"';i++}else quoted=!quoted
  }else if(!quoted&&(ch===','||ch==='\n')){
   row.push(field);field=''
   if(ch==='\n'){rows.push(row);row=[]}
  }else if(ch!=='\r')field+=ch
 }
 if(field||row.length)rows.push([...row,field])
 const keys=rows.shift()
 return rows.slice(1).filter(r=>r[0]).map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i]])))
}
const key='corte25.arena.pins.v1',base=pins.length
function merge(rows){
 for(const [id,name,who,basic] of rows){
  if(!Number.isInteger(id)||id<52000000||id>=53000000||byId.has(id)||typeof name!=='string'||typeof who!=='string')continue
  const p=[id,name,who,basic===1?1:0,'https://raw.githubusercontent.com/lot-xq/BSInfo-CDN/main/emote/'+id+'.png']
  byId.set(id,p);pins.push(p)
 }
}
let lastCheck=0,busy=false
try{const cache=JSON.parse(localStorage.getItem(key));if(cache){merge(cache.rows);lastCheck=cache.time}}catch{}
const info=s=>$('pinSync').textContent=pins.length.toLocaleString('pt-BR')+' pins · '+s
async function update(force=false){
 if(busy)return
 if(!force&&Date.now()-lastCheck<6*3600000)return info('Verificado em '+new Date(lastCheck).toLocaleString('pt-BR'))
 busy=true;info('Procurando novos pins…')
 try{
  const get=async url=>{
   const r=await fetch(url,{signal:AbortSignal.timeout(15000),referrerPolicy:'no-referrer'})
   if(!r.ok)throw Error('Fonte indisponível')
   return r
  }
  const root='tailsjs/brawl-stars-assets'
  const tree=await (await get('https://api.github.com/repos/'+root+'/contents/')).json()
  const version=tree.map(x=>x.name).filter(n=>/^\d+\.\d+$/.test(n)).sort((a,b)=>b.localeCompare(a,'en',{numeric:true}))[0]
  if(!version)throw Error('Versão ausente')
  if(version.localeCompare('70.648','en',{numeric:true})>0){
   const file=async path=>csv(await (await get('https://raw.githubusercontent.com/'+root+'/master/'+version+'/'+path+'.csv')).text())
   const [emotes,characters,words]=await Promise.all(['csv_logic/emotes','csv_logic/characters','localization/texts'].map(file))
   if(emotes[2171]?.Name!=='emoji_meeple_special'||emotes.length<3388||!words[0]?.TID||!characters[0]?.Name)throw Error('Esquema mudou')
   const strings=new Map(words.map(r=>[r.TID,r.EN]))
   const names=new Map(characters.map(r=>[r.Name,strings.get(r.TID)||r.Name]))
   const extra=[]
   emotes.forEach((e,i)=>{
    if(byId.has(52000000+i)||/^[a-f0-9]{40}$/i.test(e.Name))return
    const name=names.get(e.Character)||e.Character||''
    const basic=e.EmoteType==='DEFAULT'&&!e.Skin&&!!name
    extra.push([52000000+i,(name+' '+(e.Skin||'')+' '+(basic?'':e.EmoteType||e.Name)+' Pin').trim(),name,+basic])
   })
   merge(extra)
   if(extra.length)gallery()
  }
  lastCheck=Date.now()
  try{localStorage.setItem(key,JSON.stringify({time:lastCheck,rows:pins.slice(base)}));info('Catálogo verificado · '+version)}
  catch{info('Disponível nesta sessão. Armazenamento indisponível.')}
 }catch{info('Sem atualização agora. Catálogo mantido.')}
 finally{busy=false}
}
$('pinUpdate').onclick=()=>update(true)
})()
