require('./app')(async(page,check)=>{
 const result=await page.evaluate(async()=>{
  const ok={}
  const run=quadros=>{
   write('aiJson',JSON.stringify({formato:'9:16',cenas:[{segundos:.8,visual:'Teste',fala:'Olá mundo',acao:'Dançar',sombra:true,forca:70,expressao:'Alegria',boca:true,modelo:true,palavras:true,cameraAuto:true,efeito:'Água',quadros}]}))
   $('aiJson').oninput();$('aiReview').onclick()
  }
  run([{p:0},{p:0}]);ok.invalid=$('aiPlan').hidden
  run([{p:0},{p:1,z:120}]);write('aiAppend',false);$('aiMount').onclick()
  const s=current()
  ok.plan=s.act==='Dançar'&&s.shot==='Geral'&&s.strength19===70&&s.keys19.length===2&&s.bankLayers.length===6
  $('proTab').onclick();ok.panel=!$('pro').hidden&&read('shadow19')
  const left={},right={};Production.splitKeys(s,left,right,.4)
  ok.keys=left.keys19?.at(-1).z===110&&right.keys19[0].z===110
  s.shadow19=false;draw();const before=c.toDataURL()
  s.shadow19=true;draw();ok.shadow=before!==c.toDataURL()
  s.shadow19=false;draw();ok.off=before===c.toDataURL()
  s.overlay='Título';s.yText=86;ok.alert=Production.quality()>0
  s.overlay='';s.line='a'.repeat(150);ok.long=Production.quality()>0;s.line='Olá'
  ok.effects=SoundBank.effects.slice(-7).every(v=>SoundBank.safeLayers(v.layers).length===v.layers.length)
  await $('make19').onclick();await $('use19').onclick()
  ok.track=buffers[1]?.duration>16&&buffers[1].getChannelData(0).some(n=>n>.001)
  $('remember19').onclick();const n=people.length;$('recall19').onclick();ok.actor=people.length===n+1;$('forget19').onclick()
  Production.dirty();await new Promise(r=>setTimeout(r,1250))
  ok.draft=(await op('get',['backup19',active]))?.scenes[0].keys19.length===2
  const tone=ctx.createBuffer(1,44100,44100)
  tone.getChannelData(0).fill(.12,0,11025);buffers[0]=tone
  ok.lips=Jax.amplitude(.1)>1&&!Jax.amplitude(.6);buffers[0]=null
  $('openThumb').onclick()
  for(let j=0;j<80&&$('thumbDownload').disabled;j++)await new Promise(r=>setTimeout(r,50))
  write('anchor19','top');$('anchor19').onchange()
  const preview=$('thumbCanvas'),rect=preview.getBoundingClientRect()
  $('mark19').onclick()
  preview.onpointerdown({clientX:rect.left+rect.width*.5,clientY:rect.top+rect.height*.1})
  ok.thumb=$('risk19').textContent.includes('marcada')
  write('anchor19','bottom');$('anchor19').onchange()
  ok.bottom=!$('risk19').textContent&&Thumbs.snapshot().short.anchor==='bottom'
  $('thumbClose').onclick()
  const draft=await op('get',['backup19',active])
  const names=['Teste A','Teste B'].map(k=>k+Date.now())
  try{
   for(const k of names)await op('put',snapshot19(),k)
   await $('refresh19').onclick()
   for(const b of $('queue19').querySelectorAll('input'))b.checked=names.includes(b.value)
   await $('batch19').onclick()
   ok.batch=$('results19').querySelectorAll('a').length===2&&current()===s
  }finally{for(const k of names)await op('delete',k)}
  await open19(draft,'Rascunho')
  ok.restore=current().keys19.length===2&&buffers[1].duration>16
  const legacy={...draft,scenes:[scene({len:1,line:'Versão antiga'})],files:{}}
  await open19(legacy,'Antigo');aspect(false)
  ok.legacy=!current().shadow19&&current().line==='Versão antiga'&&!buffers[1]
  
  return ok
 })
 for(const [name,value] of Object.entries(result))check(name,value)
})
