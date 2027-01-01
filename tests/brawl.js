require('./app')(async(page,check)=>{
 await page.goto(require("url").pathToFileURL(require("path").resolve(__dirname,"../Corte25-1.9.2.html")).href)
 await page.click('#channels button:last-child')
 const results=await page.evaluate(()=>{
  const results={}
  results.perfil=active===5&&read('profile')==='Dias de Brawl'&&$('brand19').value==='5'&&$('aiChannel').textContent==='Dias de Brawl'
  results.cenas=scenes.map(s=>s.brawlBg).join()==='0,1,2'
  results.efeitos=SoundBank.effects.filter(e=>e.category==='Dias de Brawl'&&e.layers.length).length===5
  for(let j=0;j<3;j++)for(let k=0;k<3;k++){
   write('base',j);$('shape').selectedIndex=k;exampleDraft();$('mount').click()
   results['modelo '+j+' formato '+k]=scenes.length>=4&&scenes.every(s=>s.card===6&&s.brawlBg===j&&s.brand19===5&&s.line&&!s.line.includes('undefined'))&&(c.height>c.width)===(k===0)
  }
  $('brawlBg').selectedIndex=1;$('brawlBg').onchange()
  const text=read('draft')
  for(let i=0;i<=5;i++)switchChannel(i)
  results.retorno=current().brawlBg===1&&read('draft')===text
  write('aiJson',JSON.stringify({formato:'9:16',cenas:[{segundos:3,visual:'Arena',fala:'Qual rota?',modelo:true,efeito:'Super pronto'}]}))
  $('aiJson').oninput();$('aiReview').onclick();write('aiAppend',false);$('aiMount').onclick()
  results.IA=current().card===6&&current().brand19===5&&current().line==='Qual rota?'
  $('openThumb').click()
  return results
 })
 for(const key in results)check(key,results[key])
 for(const id of ['thumbWide','thumbTall']){
  await page.evaluate(id=>$(id).click(),id)
  await page.waitForFunction(()=>!$('thumbDownload').disabled)
  const [download]=await Promise.all([page.waitForEvent('download',{timeout:5000}),page.evaluate(()=>$('thumbDownload').click())])
  check(id,!await download.failure())
  if(process.env.PREVIEW)await download.saveAs('/tmp/'+id+'.jpg')
 }
 await page.evaluate(()=>{$('thumbDialog').close();$('out').click()})
 await page.waitForFunction(()=>!locked&&!$('exported').hidden&&$('exported').videoWidth>0)
 check('exportação vertical',await page.evaluate(()=>$('exported').videoHeight>$('exported').videoWidth))
})
