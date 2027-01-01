const path=require('node:path'),{pathToFileURL}=require('node:url')
require('./app')(async(page,check)=>{
 await page.context().setOffline(true)
 await page.goto(pathToFileURL(path.resolve(__dirname,'../Corte25-1.9.2.html')).href)
 await page.setViewportSize({width:390,height:844})
 await page.click('#channels button:last-child')
 await page.click('#arenaOpen')
 const visible=async()=>page.waitForFunction(()=>!$('arenaAdd').disabled&&[...document.querySelectorAll('#arenaPins img,#mapTiles img,#arenaSlots img')].every(i=>i.complete&&i.naturalWidth>0))
 await visible()
 check('4 mapas, 12 pins e 3 vagas com imagens',await page.locator('#arenaPins img,#mapTiles img,#arenaSlots img').count()===19)
 await page.click('#mapNext')
 await page.click('#mapTiles button:nth-child(2)')
 await page.click('#jumpPins')
 await page.fill('#pinSearch','Shelly')
 await page.click('#arenaPins button:first-child')
 await visible()
 check('mudança de mapa e pin offline',await page.evaluate(()=>read('arenaMap')!=='15000050'&&$('arenaSlots').firstChild.textContent.includes('Shelly')))
 await page.click('#jumpPreview')
 const [pic]=await Promise.all([page.waitForEvent('download'),page.click('#arenaSave')])
 check('PNG offline',!await pic.failure())
 await page.fill('#arenaSearch','Sneaky Fields')
 await page.selectOption('#arenaMap','15000050')
 await page.fill('#pinSearch','Meeple')
 await page.click('#arenaSlots button:first-child')
 await page.fill('#pinSearch','52002171')
 await page.click('#arenaPins button:first-child')
 await page.fill('#pinSearch','Meeple')
 await page.fill('#arenaSearch','')
 await page.setViewportSize({width:1430,height:900})
 await page.evaluate(()=>$('arena25').scrollTop=0)
 await visible()
 if(process.env.PREVIEW)await page.locator('#arena25').screenshot({path:'/tmp/galeria.png'})
 const r=await page.evaluate(async()=>{
 const ids=[...BrawlCatalog.pins.map(x=>'pin'+x[0]),...BrawlCatalog.maps.map(x=>'map'+x[0])]
 const bad=[]
 async function decode(){
 while(ids.length){
 const id=ids.pop(),img=new Image()
 try{img.src='data:image/webp;base64,'+BrawlCatalog.images[id.slice(3)];await img.decode();if(!img.naturalHeight)bad.push(id)}
 catch{bad.push(id)}
 }}
 await Promise.all(Array.from({length:5},decode))
 return bad
 })
 check('todas as 4.714 imagens decodificadas',r.length===0,r.slice(0,10))
})
