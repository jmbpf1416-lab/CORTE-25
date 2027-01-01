// Simula origens externas e usa arquivos decodificados pelo navegador.
require('./app')(async(page,check)=>{
 const results=await page.evaluate(async()=>{
  write('auto19',false);tab(4)
  const ok={},realFetch=window.fetch
  const surface=document.createElement('canvas')
  surface.width=90;surface.height=160
  const pen=surface.getContext('2d')
  pen.fillStyle='#7460b4';pen.fillRect(0,0,90,160)
  const png=await new Promise(r=>surface.toBlob(r))
  const stream=surface.captureStream(20),recorder=new MediaRecorder(stream,{mimeType:'video/webm'}),parts=[]
  const result=new Promise(resolve=>{recorder.ondataavailable=e=>parts.push(e.data);recorder.onstop=()=>resolve(new Blob(parts,{type:'video/webm'}))})
  recorder.start()
  for(let j=0;j<14;j++){
   pen.fillStyle='white';pen.fillRect(j,0,1,20)
   await new Promise(r=>setTimeout(r,50))
  }
  recorder.stop();const webm=await result
  stream.getTracks().forEach(s=>s.stop())
  const open=path=>{write('netUrl','https://media.example/'+path);return NetMedia.preview()}
  let count=0,policy=true
  window.fetch=async(url,opt)=>{
   count++
   policy=policy&&opt.credentials==='omit'&&opt.referrerPolicy==='no-referrer'
   switch(new URL(url).pathname){
    case '/page':return new Response('<html>',{headers:{'Content-Type':'text/html'}})
    case '/empty':return new Response(new Blob([],{type:'image/png'}))
    case '/large':return new Response(png,{headers:{'Content-Length':'80000001'}})
    case '/blocked':throw new TypeError()
    case '/missing':return new Response(null,{status:404})
    case '/slow':return new Promise((_,no)=>opt.signal.addEventListener('abort',()=>no(opt.signal.reason)))
    case '/bad':return new Response('x',{headers:{'Content-Type':'image/jpeg'}})
    case '/short.webm':return new Response(webm)
    default:return new Response(png)
   }
  }
  try{
   const status=()=>$('netStatus').textContent
   const first=current()
   for(const url of ['javascript:void(0)','http://media.example/test','https://youtube.com/shorts/test']){
    write('netUrl',url);await NetMedia.preview()
    ok[url.split(':')[0]]=count===0&&$('netReady').hidden
   }
   for(const [path,msg] of [['page','página'],['empty','vazio'],['large','80 MB'],['blocked','CORS'],['missing','404'],['bad','incompatível']]){
    await open(path);ok[path]=status().includes(msg)&&$('netReady').hidden
   }
   const slow=open('slow');$('netCancel').click();await slow
   ok.cancel=status().includes('cancelada')&&first===current()
   await open('foto.png?private=teste')
   const link=$('netSave')
   ok.png=!$('netReady').hidden&&link.download==='foto.png'&&current()===first
   ok.bytes=link.href.startsWith('blob:')&&(await (await realFetch(link.href)).blob()).size===png.size
   await $('netUse').onclick()
   ok.insert=current().file?.name==='foto.png'&&!JSON.stringify(snapshot19()).includes('private=teste')
   current().line='Manter';const len=current().len
   await open('short.webm')
   ok.vertical=$('netInfo').textContent.includes('Vertical')
   write('netFormat','tall');write('netReplace',true)
   await $('netUse').onclick()
   ok.replace=scenes.length===1&&current().file?.type==='video/webm'&&current().len===len&&current().line==='Manter'&&c.width===720
   $('netClear').click();draw()
   ok.clear=$('netReady').hidden&&current().el.videoHeight===160
   await NetMedia.preview(null,new File([png],'local.png',{type:png.type}))
   ok.local=link.download==='local.png'
   await NetMedia.preview({title:'Foto',author:'Teste',source:'https://commons.wikimedia.org/wiki/File:Foto',url:'https://media.example/foto.png',lic:'CC0',license:''})
   await $('netUse').onclick()
   ok.credit=read('credits').includes('Foto — Teste')&&scenes.length===2
   ok.policy=policy
  }finally{window.fetch=realFetch}
  return ok
 })
 for(const [k,v] of Object.entries(results))check(k,v)
})
