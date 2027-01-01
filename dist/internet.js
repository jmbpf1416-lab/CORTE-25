// Corte 25 1.9.1 — transferência no navegador, sem servidor intermediário.
window.NetMedia=(()=>{
 const limit=80000000
 const formats={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/avif':'avif','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov','video/ogg':'ogv'}
 const say=text=>$('netStatus').textContent=text
 const size=n=>(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' MB'
 const tooBig='O arquivo ultrapassa 80 MB.'
 const page='Esse link abre uma página. Use o link direto do arquivo ou escolha uma cópia autorizada do aparelho.'
 const invalid='Formato incompatível. Tente JPG, PNG, WebP, GIF, AVIF, MP4 ou WebM.'
 let ready=null,job=null
 function clear(){
  if(ready){
   const el=ready.el
   el.pause?.();URL.revokeObjectURL(el.src);el.removeAttribute('src');el.load?.()
  }
  ready=null;$('netReady').hidden=true;$('netSave').removeAttribute('href')
  $('netPreview').replaceChildren();say('')
 }
 function cancel(){
  if(job)job.abort()
  job=null;$('netProgress').hidden=$('netCancel').hidden=true
 }
 function checkSize(n){if(n>limit)throw Error(tooBig)}
 function typeOf(type,path){
  if(type==='text/html'||type==='application/xhtml+xml')throw Error(page)
  if(!type||type==='application/octet-stream'){
   const ext=path.split('.').pop().toLowerCase()
   type=Object.keys(formats).find(k=>formats[k]===(ext==='jpeg'?'jpg':ext))
  }
  if(!Object.hasOwn(formats,type))throw Error(invalid)
  return type
 }
 function nameOf(path,type){
  let name=path.split('/').pop()
  try{name=decodeURIComponent(name)}catch{}
  const base=name.replace(/\.[^.]*$/,'').replace(/[^\p{L}\p{N} _-]/gu,'_').trim().slice(0,90)
  return (base||'Corte25')+'.'+formats[type]
 }
 function target(raw,local){
  let u
  try{u=new URL(raw,local?location.href:undefined)}catch{throw Error('Cole um link completo começando com https://')}
  if(u.username||u.password||!(u.protocol==='https:'||local&&u.origin===location.origin&&/^https?:$/.test(u.protocol)))
   throw Error('Use um endereço HTTPS sem usuário ou senha.')
  if(/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(u.hostname))throw Error(page)
  u.hash=''
  return u
 }
 async function transfer(url,signal){
  const r=await fetch(url.href,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal})
  if(!r.ok||r.status===206)throw Error('O servidor não forneceu o arquivo completo (HTTP '+r.status+').')
  const total=Number(r.headers.get('content-length'))
  checkSize(total)
  const type=typeOf((r.headers.get('content-type')||'').split(';')[0].trim().toLowerCase(),url.pathname)
  const reader=r.body?.getReader()
  if(!reader)throw Error('Não foi possível ler o arquivo.')
  let n=0,parts=[]
  if(total>0)$('netProgress').max=total
  while(true){
   const {value,done}=await reader.read()
   signal.throwIfAborted()
   if(done)break
   n+=value.byteLength;checkSize(n);parts.push(value)
   if(total>0)$('netProgress').value=n
   say('Recebido '+size(n)+(total>0?' de '+size(total):''))
  }
  if(!n)throw Error('O arquivo está vazio.')
  return new File(parts,nameOf(url.pathname,type),{type})
 }
 async function decode(file,signal){
  const video=file.type.startsWith('video/'),el=document.createElement(video?'video':'img')
  const src=URL.createObjectURL(file)
  if(video){el.controls=true;el.playsInline=true;el.preload='auto'}
  else el.alt='Prévia da imagem'
  try{
   await new Promise((resolve,reject)=>{
    const stop=()=>reject(signal.reason)
    signal.addEventListener('abort',stop,{once:true})
    el[video?'onloadeddata':'onload']=()=>{signal.removeEventListener('abort',stop);resolve()}
    el.onerror=()=>reject(Error(invalid))
    el.src=src
   })
   const w=video?el.videoWidth:el.naturalWidth,h=video?el.videoHeight:el.naturalHeight
   if(!w||!h||video&&(!Number.isFinite(el.duration)||el.duration<=0))throw Error(invalid)
   return {file,el,w,h,video}
  }catch(err){URL.revokeObjectURL(src);throw err}
 }
 async function preview(credit=null,local=null){
  if(locked)return
  cancel();clear()
  const controller=job=new AbortController(),signal=controller.signal
  const timeout=setTimeout(()=>controller.abort(),120000)
  $('netCancel').hidden=$('netProgress').hidden=false
  $('netProgress').removeAttribute('value')
  $('netHelp').open=false
  if(credit||local)write('netUrl','')
  say('Preparando a prévia…')
  try{
   let file
   if(local){
    checkSize(local.size)
    const type=typeOf(local.type,local.name)
    file=new File([local],nameOf(local.name,type),{type})
   }else{
    const url=target(credit?.full||credit?.url||read('netUrl').trim(),!!credit&&!credit.full)
    if(credit)checkSize(credit.bytes)
    file=await transfer(url,signal)
   }
   signal.throwIfAborted()
   const item=await decode(file,signal)
   if(job!==controller){URL.revokeObjectURL(item.el.src);return}
   ready={...item,credit}
   const {el,w,h,video}=item
   $('netPreview').replaceChildren(el)
   $('netInfo').textContent=[file.name,w+' × '+h,size(file.size),video?el.duration.toFixed(1)+' s':'Imagem',video&&h>w?'Vertical • opção Short 9:16':''].filter(Boolean).join(' · ')
   $('netSave').href=el.src;$('netSave').download=file.name
   write('netFormat','keep');write('netReplace',!!credit&&read('replace'))
   $('netReady').hidden=false
   say(credit?'Os créditos acompanham a inserção no projeto.':'Confira a licença e informe os créditos na aba Créditos.')
  }catch(e){
   if(job!==controller)return
   const msg=signal.aborted?'Tempo esgotado. Tente novamente.':e instanceof TypeError?'Confira a conexão. O servidor pode bloquear o acesso por outros sites (CORS).':e.message
   controller.abort();say(msg);$('netHelp').open=true
  }finally{clearTimeout(timeout);if(job===controller)cancel()}
 }
 async function use(){
  if(!ready||locked)return
  const {el,file,video,credit}=ready
  const format=read('netFormat'),replace=read('netReplace')
  const change=format!=='keep'&&((format==='tall')!==(c.height>c.width))
  if(change&&!demo&&!confirm('Mudar o formato de todo o projeto para '+(format==='tall'?'9:16':'16:9')+'?'))return
  stop();el.pause?.();lock(true)
  try{
   const node=await media(file)
   const s=replace?{...current(),overlay:current().overlay||current().heading||''}:scene({len:video?el.duration:+read('pace')})
   delete s.card;delete s.heading;delete s.credit;delete s.sourceIn;delete s.rate
   Object.assign(s,{file,el:node,fit:'contain'})
   if(credit)s.credit=credit
   if(replace)scenes[sel]=s
   else{if(demo)scenes=[];scenes.push(s);sel=scenes.length-1}
   demo=false
   if(change)aspect(format==='tall');else layout()
   say('Mídia inserida na cena '+(sel+1)+'. '+(credit?'Créditos adicionados.':'Revise os créditos.'))
  }catch{say('Falha ao inserir a mídia. Verifique o formato do arquivo.')}
  finally{lock(false);Production.dirty()}
 }
 $('netForm').onsubmit=e=>{e.preventDefault();return preview()}
 $('netUrl').oninput=()=>{cancel();clear()}
 $('netCancel').onclick=()=>{cancel();say('Transferência cancelada.')}
 $('netLocal').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)return preview(null,f)}
 $('netClear').onclick=()=>{clear();write('netUrl','')}
 $('netUse').onclick=use
 return {preview,pause:()=>ready?.el.pause?.()}
})()
