window.Bridge=(()=>{
const fx=SoundBank.effects.map(x=>x.name)
const names=SoundBank.instruments.map(x=>x.name)
const channels=['Um dia médio em Bloxville','Mate em Mil','Dias Geométricos','POPStory','Por Dentro da Lupa','Dias de Brawl']
const message=(id,text)=>$(id).textContent=text
let plan=null
const demoPlan={titulo:'O último andar',formato:'9:16',cenas:[
 {segundos:3,visual:'Sala de um prédio ao anoitecer, dois amigos diante do elevador.',fala:'A porta só abre se você mentir.',destaque:'Último andar',local:'Sala',acao:'Falar',dupla:true,efeito:'Suspense curto',zoom:8},
 {segundos:2,visual:'Close no amigo de camiseta laranja, olhando para cima.',fala:'Eu nunca me atraso!',local:'Sala',acao:'Pular',camera:'Close',ator:2,efeito:'Salto'},
 {segundos:2,visual:'Um dos amigos desaparece em um brilho lilás.',fala:'A porta abriu. Ele sumiu.',local:'Sala',acao:'Sumir',transicao:'flash',efeito:'Portal'},
 {segundos:3,visual:'O amigo reaparece na rua, em frente ao mesmo prédio.',fala:'Cheguei a tempo… de ontem?',local:'Rua',acao:'Acenar',ator:2,luz:'Noite',destaque:'24 h antes',camadas:[{instrumento:'Celesta',nota:78,duracao:.35,volume:56,inicio:0},{instrumento:'Vibrafone',nota:65,duracao:.7,volume:45,inicio:.12}]}]}
function prompt(){
 const seconds=+$('aiSeconds').value
 return ['Crie um roteiro original em português brasileiro para o Corte 25. Canal '+channels[active]+'. Formato '+read('aiFormat')+', duração total de '+seconds+' segundos. Estilo: '+read('aiStyle')+'.',
 'Briefing do autor: '+read('aiTopic'),
 'Abra com uma pergunta ou ação concreta, desenvolva com clareza e entregue a resposta no final. Adapte o ritmo à duração. Em vídeos longos use capítulos e devolva no máximo 300 cenas. Use apenas fatos fornecidos ou verificados. Mantenha aparência e cenário consistentes. Sem prometer viralização.',
 'Responda só com JSON válido, sem comentários. Esquema de uma cena: '+JSON.stringify({titulo:'Título',formato:read('aiFormat'),cenas:[demoPlan.cenas[0]]}),
 'Cada cena exige segundos (0.3 a 120), fala (até 220 caracteres, pode ser vazia) e visual (descrição independente para criar ou filmar a imagem, até 900 caracteres). Some os segundos corretamente. Até 3 palavras por segundo. Destaque opcional de até 32 caracteres.',
 'Para Bloxville, local é Praça, Rua, Escola ou Sala. acao é Acenar, Andar, Pular, Falar, Sumir, Parar, Concordar, Negar, Aplaudir, Dançar ou Comemorar. camera é Média, Geral, Close, Órbita ou Aproximar. ator é 1 ou 2. dupla é booleano. Use closeDuplo true para mostrar os dois no Close. luz é Dia, Tarde ou Noite. Nos outros canais use destaque para o título da cartela.',
 'zoom opcional de 0 a 20. transicao opcional entre none, fade, flash e wipe. Use sons com moderação. efeito pode ser um destes: '+fx.join(', ')+'.',
 'Opcionais 1.9 por cena: expressao (Alegria, Espanto, Raiva, Tristeza, Sono), boca, sombra, palavras, modelo e cameraAuto (booleanos), forca (0–100). quadros: até 100 objetos com p (fração 0–1 única), x e y (deslocamento em %, -150 a 150), z (escala 10–400%), r (graus -720 a 720), a (opacidade 0–100%).',
 'Em vez de efeito pode usar camadas de até 8 instrumentos simultâneos ou defasados. Exemplo: '+JSON.stringify(demoPlan.cenas[3].camadas)+'. nota MIDI inteira 24–96, duracao 0.05–6 s, volume 0–100, inicio 0–8 s dentro da cena. Instrumentos: '+names.join(', ')+'.'].join('\n')
}
async function copy(text,id){
 try{await navigator.clipboard.writeText(text);message(id,'Copiado.')}catch{message(id,'Selecione e copie o texto manualmente.');return false}return true
}
$('aiFormat').onchange=()=>write('aiSeconds',read('aiFormat')==='9:16'?30:180)
$('aiDetails').ontoggle=()=>{if($('aiDetails').open)write('aiPrompt',prompt())}
$('bridge').addEventListener('input',()=>{if($('aiDetails').open)write('aiPrompt',prompt())})
$('aiCopy').onclick=async()=>{
 if(!read('aiTopic').trim()||!$('aiSeconds').checkValidity()||!+read('aiSeconds'))return message('aiReport','Escreva uma ideia e escolha de 5 a 3600 segundos.')
 const text=prompt();write('aiPrompt',text)
 if(await copy(text,'aiReport'))message('aiReport','Pedido copiado. Cole no Claude e traga o JSON para o campo abaixo.')
 else{$('aiDetails').open=true;$('aiPrompt').select()}
}
function validate(raw){
 let data
 try{data=JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''))}catch{throw Error('Confira as aspas e vírgulas. Cole apenas o JSON completo, sem a conversa.')}
 if(!['9:16','16:9'].includes(data?.formato)||!Array.isArray(data.cenas)||!data.cenas.length||data.cenas.length>300)throw Error('Informe formato 9:16 ou 16:9 e de 1 a 300 cenas.')
 const rows=data.cenas.map((o,i)=>{
 const fail=k=>{throw Error('Cena '+(i+1)+' — confira '+k+'.')}
 if(!o||typeof o!=='object')fail('os campos')
 const num=(v,a,b,k)=>{if(!Number.isFinite(v)||v<a||v>b)fail(k+' ('+a+' a '+b+')');return v}
 const str=(v,n,k)=>{if(typeof v!=='string'||v.length>n)fail(k+' (até '+n+' caracteres)');return v.trim()}
 const pick=(v,list,k)=>{if(v==null)return list[0];if(!list.includes(v))fail(k);return v}
 const len=num(o.segundos,.3,120,'segundos'),line=str(o.fala??'',220,'fala'),visual=str(o.visual,900,'visual'),heading=str(o.destaque??'',32,'destaque')
 if(!visual)fail('a descrição visual')
 let layers=[]
 if(o.camadas?.length){
 if(!Array.isArray(o.camadas)||o.camadas.length>8)fail('camadas (até 8)')
 layers=o.camadas.map(x=>{
 if(!names.includes(x?.instrumento)||!Number.isInteger(x.nota))fail('instrumento e nota')
 return {instrument:x.instrumento,note:num(x.nota,24,96,'nota'),duration:num(x.duracao,.05,6,'duracao'),volume:num(x.volume,0,100,'volume'),delay:num(x.inicio,0,Math.min(8,len-.001),'inicio')}
 })
 }else if(o.efeito&&o.efeito!=='Sem efeito'){
 if(!fx.includes(o.efeito))fail('o nome do efeito')
 layers=SoundBank.safeLayers(SoundBank.existing(o.efeito))
 }
 const item={len,line,visual,keyword:visual.slice(0,120),push:num(o.zoom??0,0,20,'zoom')/100,entry:pick(o.transicao,['none','fade','flash','wipe'],'transicao'),who:pick(o.ator,[1,2],'ator')-1,duo:o.dupla===true,pair:o.closeDuplo===true,place:pick(o.local,['Praça','Rua','Escola','Sala'],'local'),act:pick(o.acao,['Falar','Acenar','Andar','Pular','Sumir','Parar','Concordar','Negar','Aplaudir','Dançar','Comemorar'],'acao'),shot:pick(o.camera,['Média','Geral','Close','Órbita','Aproximar'],'camera'),time:pick(o.luz,['Dia','Tarde','Noite'],'luz')}
 for(const [k,dest] of Object.entries({sombra:'shadow19',boca:'lip19',palavras:'words19',modelo:'brand19',cameraAuto:'shot'})){
  if(!(k in o))continue
  if(typeof o[k]!=='boolean')fail(k)
  if(k==='modelo'){if(o[k])item.brand19=active}
  else if(k==='cameraAuto'){if(o[k])item.shot=Production.camera(item,i)}
  else item[dest]=o[k]
 }
 if(o.expressao!=null)item.emotion19=pick(o.expressao,['Alegria','Espanto','Raiva','Tristeza','Sono'],'expressao')
 if(o.forca!=null)item.strength19=num(o.forca,0,100,'forca')
 if(o.quadros!=null){
  if(!Array.isArray(o.quadros)||o.quadros.length>100)fail('quadros')
  item.keys19=o.quadros.map(k=>({p:num(k?.p,0,1,'p'),x:num(k.x??0,-150,150,'x'),y:num(k.y??0,-150,150,'y'),z:num(k.z??100,10,400,'z'),r:num(k.r??0,-720,720,'r'),a:num(k.a??100,0,100,'a')})).sort((a,b)=>a.p-b.p)
  if(item.keys19.some((k,j,v)=>j&&k.p===v[j-1].p))fail('tempos repetidos')
 }
 if(layers.length)item.bankLayers=layers
 if(active)Object.assign(item,{card:active+1,heading:heading||line.split(' ').slice(0,4).join(' ')||visual.slice(0,28),note:''})
 else Object.assign(item,{overlay:heading,motion:'rise',yText:17})
 return item
 })
 const total=rows.reduce((a,b)=>a+b.len,0)
 if(total>3600.001)throw Error('Divida o roteiro em partes de até uma hora.')
 return {rows,total,title:typeof data.titulo==='string'?data.titulo.slice(0,90):'Roteiro',tall:data.formato==='9:16',channel:active}
}
function invalidate(){plan=null;$('aiPlan').hidden=true;message('aiStatus','')}
$('aiJson').oninput=invalidate
function review(){
 invalidate()
 try{
 plan=validate(read('aiJson'))
 message('aiSummary',plan.title+' · '+plan.rows.length+' cenas · '+Number(plan.total.toFixed(2))+' s · '+(plan.tall?'9:16':'16:9'))
 $('aiList').replaceChildren()
 plan.rows.forEach((s,i)=>{
 const row=document.createElement('div'),p=document.createElement('p'),small=document.createElement('small')
 row.textContent=(i+1)+' · '+s.len+' s · '+(s.line||'Sem fala')
 p.textContent=s.visual;small.textContent=[s.bankLayers?.map(l=>l.instrument).join(' + '),s.line.split(/\s+/).length>s.len*3&&s.line?'Fala rápida':''].filter(Boolean).join(' · ')
 row.append(p,small);$('aiList').append(row)
 })
 $('aiPlan').hidden=false;$('aiAppend').checked=!demo
 message('aiStatus',(active?'A prévia usa cartelas do canal.':'A prévia usa o elenco e os cenários 3D.')+' Falas entram como legendas. Importe narração e visuais à parte.'+(Math.abs(plan.total-+read('aiSeconds'))>.5?' A duração difere do pedido.':''))
 }catch(e){message('aiStatus',e.message)}
}
$('aiReview').onclick=review
$('aiExample').onclick=()=>{if(read('aiJson').trim()&&!confirm('Trocar o texto do roteiro pelo exemplo?'))return;write('aiJson',JSON.stringify(demoPlan,null,2));review()}
$('aiMount').onclick=()=>{
 if(!plan||active!==plan.channel)return review()
 const append=read('aiAppend')
 if(!append&&!demo&&!confirm('Substituir todas as cenas atuais? Salve antes para preservar a montagem anterior.'))return
 if(append&&plan.tall!==(c.height>c.width)&&!confirm('Mudar o formato de todo o projeto para o do roteiro?'))return
 stop()
 const batch=plan.rows.map(s=>scene({...s,who:s.who<people.length?s.who:0,shortCaps:read('aiDynamic')}))
 sel=append?scenes.length:0;scenes=append?scenes.concat(batch):batch;demo=false
 aspect(plan.tall);$('aiAppend').checked=true
 message('aiStatus','Montagem pronta. Selecione uma cena para trocar o visual ou use Editar vídeo.')
 $('stage').scrollIntoView({block:'center'})
}
function refresh(){
 if(plan&&active!==plan.channel)invalidate()
 message('aiChannel',channels[active])
 message('aiVisual','Cena '+(sel+1)+' · '+(current().visual||'Selecione uma cena do roteiro para ver a descrição.'))
 $('aiVisualCopy').disabled=locked||!current().visual
 message('aiAssetStatus','')
}
$('aiTab').onclick=()=>{tab(9);refresh()}
$('aiVisualCopy').onclick=()=>copy(current().visual,'aiAssetStatus')
$('aiAsset').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 stop();lock(true)
 let ok=false
 try{
 const el=await media(file),s=current()
 const replacement={...s,file,el,fit:'cover',overlay:s.overlay||s.heading||''}
 delete replacement.card;delete replacement.heading;delete replacement.credit
 scenes[sel]=replacement;demo=false;layout();ok=true
 }catch{}finally{lock(false);e.target.value='';message('aiAssetStatus',ok?'Visual atualizado. Duração e sons preservados.':'Não consegui abrir a mídia.')}
}
$('aiScript').onclick=()=>{
 const body=scenes.map((s,i)=>[i+1+' · '+s.at.toFixed(2)+' – '+(s.at+s.len).toFixed(2)+' s',s.line||'',s.visual||''].join('\n')).join('\n\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.download='Corte25-roteiro.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function caption(s,u){
 if(!s.shortCaps)return {txt:s.line,a:s.at}
 const words=s.line.trim().split(/\s+/),n=Math.ceil(words.length/4),idx=Math.min(n-1,Math.floor(u*n/s.len))
 return {txt:words.slice(idx*4,idx*4+4).join(' '),a:s.at+idx*s.len/n}
}
refresh();return {refresh,caption}
})()
