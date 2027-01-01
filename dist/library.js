const titles=['Bloxville','Xadrez','Geometry Dash','Histórias','Origem dos objetos','Dias de Brawl'],themes=['#ffdf81','#a6f4c9','#c9a2ff','#ffab93','#93dfff','#ffde38']
const examples=[[],[['Qual é o melhor lance?','Observe a posição'],['Encontre o ataque','Pense antes de jogar'],['A sua vez','O que você jogaria?']],[['Meu novo desafio','Do treino à primeira tentativa'],['A parte mais difícil','Tentativas e progresso'],['Até o fim','Meu melhor resultado']],[['O dia em que tudo mudou','Uma história em três partes'],['Antes da virada','O que ninguém esperava'],['O desfecho','Como tudo terminou']],[['De onde vem o tecido?','O caminho até a sua roupa'],['Da fibra ao fio','Como começa a fabricação'],['Do tecido à camiseta','Corte e costura']],[['Quem domina a arena?','A escolha do Brawler'],['Um passe ou um chute?','Olhe a posição do goleiro'],['Última gema','Avançar ou recuar?']]]
const drafts=new Map(),buttons=[...document.querySelectorAll('#channels button')]
let active=0
const brawlColors=['#154de1','#00836e','#7725ce']
$('brawlBg').onchange=()=>{
 stop();current().brawlBg=$('brawlBg').selectedIndex;demo=false;draw()
}
function drawArena(bg,p){
 const polygon=(n,r,inner=r)=>{
  g.beginPath()
  for(let j=0;j<n;j++){
   const angle=j*2*Math.PI/n-Math.PI/2, radius=j%2?inner:r
   g.lineTo(radius*Math.cos(angle),radius*Math.sin(angle))
  }
  g.closePath();g.fill();g.stroke()
 }
 g.strokeStyle='#031039';g.lineWidth=6;g.lineJoin='round'
 g.translate(0,5*Math.sin(p*6.28))
 g.fillStyle='#042456';g.beginPath();g.arc(0,0,99,0,2*Math.PI);g.fill()
 g.strokeStyle='#40deff';g.stroke();g.strokeStyle='#031039'
 g.rotate(.15*Math.sin(p*6.28))
 if(bg===1){
  g.beginPath();g.arc(0,0,80,0,Math.PI*2);g.fillStyle='white';g.fill();g.stroke()
  g.fillStyle='#081332';polygon(5,32)
  for(let j=0;j<5;j++){
   g.rotate(2*Math.PI/5);g.beginPath();g.moveTo(0,-32);g.lineTo(0,-78);g.stroke()
   g.save();g.translate(0,-65);polygon(5,14);g.restore()
  }
 }else if(bg===2){
  g.scale(.78,1);g.fillStyle='#cf46ff';polygon(6,89)
  g.fillStyle='#ffadff';polygon(6,54);g.fillStyle='white';polygon(8,36,10)
 }else{
  g.fillStyle='#ffad00';polygon(10,92,51)
  g.fillStyle='#ffed51';polygon(10,68,38)
 }
}
function renderCard(s,p,w,h){
let i=s.card-1,brand=window.Production?.brands[s.brand19],font=brand?.[2]||'system-ui',col=brand?.[1]||themes[i],short=w<h,m=Math.min(w,h),x=w/2,y=h*(short?.35:.32),sz=m*.41
g.save();let bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,i===5?brawlColors[s.brawlBg]||brawlColors[0]:['#492859','#104038','#4c2385','#812f43','#0d4d72','#1148c8'][s.brand19??i]);bg.addColorStop(1,'#090915');g.fillStyle=bg;g.fillRect(0,0,w,h)
g.globalAlpha=.12;g.strokeStyle=col;g.lineWidth=2;for(let k=-20;k<35;k++){g.beginPath();g.moveTo(k*65+p*42,0);g.lineTo(k*65+p*42-h*.33,h);g.stroke()}g.globalAlpha=1
g.translate(x,y);g.scale(sz/200,sz/200);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle'
if(i==1){g.rotate((p-.5)*.14);for(let a=0;a<8;a++)for(let b=0;b<8;b++){g.fillStyle=(a+b)%2?'#30705c':col;g.fillRect(a*25-100,b*25-100,25,25)}
g.shadowColor='#000';g.shadowBlur=10;g.fillStyle='#17272b';g.font='bold 155px serif';g.fillText('♞',0,4);g.shadowBlur=0;g.strokeStyle='white';g.lineWidth=1.2;g.strokeText('♞',0,4)}
else if(i==2){g.lineWidth=12;g.strokeStyle=col;g.beginPath();for(let a=0;a<9;a++)g.lineTo(-180+a*45,Math.sin(a*2+p*6)*65);g.stroke();g.rotate(p*3.14);g.fillStyle='#ffe782';g.fillRect(-36,-36,72,72);g.fillStyle='#231840';g.fillRect(-21,-21,42,42)}
else if(i===5)drawArena(s.brawlBg,p)
else if(i==4){g.rotate(-.2+p*.4);g.strokeStyle=col;g.lineWidth=19;g.beginPath();g.arc(-22,-22,68,0,7);g.moveTo(26,26);g.lineTo(96,96);g.stroke();g.font='bold 90px system-ui';g.fillText('?',-22,-27)}
else{g.rotate(.1*Math.sin(p*6));for(let a=0;a<3;a++){g.fillStyle=['#a34660','#da796c',col][a];g.fillRect(-87+a*13,-82-a*7,149,183)}g.fillStyle='#572544';for(let a=0;a<4;a++)g.fillRect(-36,-49+27*a,86-a*6,9)}
g.restore();g.save();g.textAlign='center';g.fillStyle=col;g.font='bold '+m*.033+'px '+font;g.fillText((brand?.[0]||titles[i]).toUpperCase(),x,h*.62);g.fillStyle='white';g.font='900 '+m*.082+'px '+font;g.fillText(s.heading,x,h*(s.line?.71:.74),w*.91);g.fillStyle=col;g.font='500 '+m*.041+'px '+font;g.fillText(s.note,x,h*(s.line?.767:.82),w*.88);g.restore()
}
function mark(){$('arenaOpen').hidden=active!==5;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===active));$('title').textContent=read('project');$('save').hidden=$('exported').hidden=true;$('exported').pause();statusMsg('')}
function switchChannel(i){
if(i===active)return
stop();drafts.set(active,{thumb:Thumbs.snapshot(),writer:writerData(),people,scenes,files,caps,buffers,demo,sel,settings:settings.map(read),misc:['project','scriptText','introText','extras'].map(read),tall:c.height>c.width})
active=i;let z=drafts.get(i)
if(z){({people,scenes,files,caps,buffers,demo,sel}=z);settings.forEach((k,j)=>write(k,z.settings[j]));['project','scriptText','introText','extras'].forEach((k,j)=>write(k,z.misc[j]))}
else{people=[make('Léo'),make('Nina',1)];files={};caps=[];buffers=[];sel=0;demo=true;$('profile').selectedIndex=i;$('profile').onchange({target:$('profile')});write('project',titles[i]);write('introText','');write('extras','');write('scriptText','[PESQUISAR: '+['Bloxville','Hikaru Nakamura','teclado','cidade','tecido','Brawl Stars'][i]+']');scenes=i===0?bloxvilleDemo():examples[i].map(([heading,note],j)=>scene({card:i+1,heading,note,...(i===5?{brawlBg:j,brand19:5,words19:true}:{})}))}
for(let id of ['voice','music','sub'])$(id).previousElementSibling.textContent=files[id]?.name||''
$('pct').textContent=read('vol')+'%';$('replace').checked=false;mark();Thumbs.restore(z?.thumb);loadWriter(z?.writer);tab(0);aspect(z?.tall||false)
}
buttons.forEach((b,i)=>b.onclick=()=>switchChannel(i));mark()
function restoreCredits(data){active=$('profile').selectedIndex;write('introText',data.intro||'');write('extras',data.extra||'');mark()}
for(let id of ['cardTitle','cardNote'])$(id).onchange=()=>{current()[id=='cardTitle'?'heading':'note']=read(id);demo=false;layout()}
$('card').onclick=()=>{demo=false;scenes.splice(sel+1,0,scene({card:active+1,heading:'Título',note:'Subtítulo'}));layout(sel+1);tab(0)}
function refreshCredits(){
let used=new Map()
for(let s of scenes)if(s.credit)used.set(s.credit.source,s.credit)
let lines=[...used.values()].map(m=>[m.title+' — '+m.author,m.source,m.lic+' '+m.license].join('\n'))
let section=lines.length?'Créditos de mídia • Wikimedia Commons\n'+lines.join('\n\n')+'\n\nMídias incorporadas à montagem com ajuste de enquadramento ou duração.':''
let body=[read('introText').trim(),section,read('extras').trim()].filter(Boolean).join('\n\n')
write('credits',body);$('count').textContent=used.size+(used.size===1?' fonte única • ':' fontes únicas • ')+body.length+' caracteres';$('creditState').textContent=''
}
refreshCredits();$('introText').oninput=$('extras').oninput=refreshCredits
$('copyDesc').onclick=async()=>{if(!read('credits'))return $('creditState').textContent='Adicione uma mídia ou escreva a descrição.';try{await navigator.clipboard.writeText(read('credits'));$('creditState').textContent='Descrição copiada. Cole no YouTube Studio.'}catch{$('credits').focus();$('credits').select();$('creditState').textContent='Texto selecionado. Use Copiar ou baixe o arquivo.'}}
$('txt').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([read('credits')],{type:'text/plain;charset=utf-8'}));a.download='descricao-corte25.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const samples=[
{title:'Hikaru Nakamura Civitanova Marche Italy 2015..jpg',author:'Giordano Macellari',source:'https://commons.wikimedia.org/wiki/File:Hikaru_Nakamura_Civitanova_Marche_Italy_2015..jpg',lic:'CC BY-SA 4.0',license:'https://creativecommons.org/licenses/by-sa/4.0/',url:'hikaru.jpg',video:false},
{title:'Joaquin Perkins blitz chess vs USCF expert.webm',author:'Keleperkins',source:'https://commons.wikimedia.org/wiki/File:Joaquin_Perkins_blitz_chess_vs_USCF_expert.webm',lic:'CC BY-SA 3.0',license:'https://creativecommons.org/licenses/by-sa/3.0/',url:'blitz.webm',video:true}]
const say=v=>$('notice').textContent=v
function plain(v){let a=document.createElement('textarea');a.innerHTML=(v?.value||'').replace(/<\/li>/gi,' • ').replace(/<[^>]*>/g,' ');return a.value.replace(/\s+/g,' ').trim().replace(/ •$/,'')}
function normalize(p){
let a=p.imageinfo?.[0],e=a?.extmetadata;if(!e)return
let lic=plain(e.LicenseShortName),author=plain(e.Attribution)||plain(e.Artist),license=plain(e.LicenseUrl),video=a.mime.startsWith('video/'),url=(video?a.url:a.thumburl||a.url).split('?')[0]
if(!/^CC (BY|BY-SA) [0-9.]+$|^CC0|^Public domain$/i.test(lic)||!author||(/BY/i.test(lic)&&!license)||!/^https:\/\/[\w.-]+\.wikimedia\.org\//.test(url)||!a.descriptionurl.startsWith('https://commons.wikimedia.org/'))return
return {title:p.title.replace(/^File:/,''),source:a.descriptionurl,author,lic,license,video,url,thumb:a.thumburl,bytes:a.size,full:a.url}
}
async function insert(m){
stop();lock(true);say('Carregando a mídia…')
try{
if(m.video&&m.bytes>80000000)throw Error()
let res=await fetch(m.url,{signal:AbortSignal.timeout(30000)})
if(!res.ok&&m.full&&m.bytes<20000000)res=await fetch(m.full)
if(!res.ok)throw Error()
let blob=await res.blob(),file=new File([blob],m.title,{type:blob.type}),el=await media(file)
let replace=read('replace'),s=scene({file,el,credit:m,len:replace?current().len:+read('pace'),line:replace?current().line:''})
if(replace)scenes[sel]=s;else{if(demo)scenes=[];scenes.push(s);sel=scenes.length-1}demo=false;layout();say('Mídia inserida. Os créditos já estão na aba Créditos.');$('creditState').textContent=''
}catch{say('Não foi possível importar. Abra a fonte para conferir o formato e o tamanho. Vídeos de até 80 MB.')}finally{lock(false)}}
function show(list){
let root=$('results');root.replaceChildren()
for(let m of list){let fig=document.createElement('figure'),img=document.createElement(m.video?'video':'img'),name=document.createElement('p'),meta=document.createElement('small'),btn=document.createElement('button'),a=document.createElement('a')
if(m.video){img.controls=true;img.preload='none';img.playsInline=true;if(m.thumb)img.poster=m.thumb}else img.loading='lazy'
img.src=m.url;name.textContent=m.title;meta.textContent=m.author+' • '+m.lic+(m.bytes?' • '+(m.bytes/1e6).toFixed(1)+' MB':'');btn.textContent='＋ Usar na montagem';btn.onclick=()=>insert(m);a.href=m.source;a.textContent='Ver fonte';a.target='_blank';a.rel='noopener noreferrer';const download=document.createElement('button')
download.textContent='Prévia e download'
download.onclick=()=>{ $('net191').scrollIntoView({block:'nearest'});window.NetMedia.preview(m) }
fig.append(img,name,meta,btn,download,a);root.append(fig)}
root.scrollTop=0}
let request=0
function sample(){request++;show(samples);say('Exemplos disponíveis no editor')}
$('samples').onclick=sample;sample()
async function search(q){
q=q.trim();if(!q)return;let id=++request;write('query',q);say('Buscando no Wikimedia Commons…');let video=read('type')=='video',fallback=samples.filter(m=>m.video===video&&norm(m.title+' xadrez').includes(norm(q)))
show(fallback)
let params=new URLSearchParams({action:'query',format:'json',origin:'*',generator:'search',gsrsearch:q+' filetype:'+read('type'),gsrnamespace:6,gsrlimit:12,prop:'imageinfo',iiprop:'url|extmetadata|mime|size',iiurlwidth:1280})
try{let r=await fetch('https://commons.wikimedia.org/w/api.php?'+params,{signal:AbortSignal.timeout(16000)}),data=await r.json();if(id!==request)return;if(data.error)throw Error()
let all=Object.values(data.query?.pages||{}).sort((a,b)=>a.index-b.index).map(normalize).filter(Boolean),list=[...new Map([...all,...fallback].map(m=>[m.source,m])).values()]
show(list);say(list.length?list.length+' resultados com dados de licença. Confira a fonte antes de usar.':'Nenhum resultado compatível. Tente outro termo ou pesquise em inglês.')}
catch{if(id===request)say('Busca online indisponível agora. '+(fallback.length?'Mostrando exemplos locais.':'Tente novamente ou use um exemplo.'))}}
$('lookup').onsubmit=e=>{e.preventDefault();search(read('query'))}
$('searchScene').onclick=()=>{tab(4);$('replace').checked=true;search(current().keyword||current().heading)}
$('findScript').onclick=()=>{let words=[...new Set([...read('scriptText').matchAll(/\[PESQUISAR:\s*([^\]\n]+)\]/gi)].map(m=>m[1].trim()))];if(!words.length)return $('report').textContent='Inclua [PESQUISAR: assunto] no roteiro.';tab(4);$('keywords').replaceChildren();for(let q of words){let b=document.createElement('button');b.textContent=q;b.onclick=()=>search(q);$('keywords').append(b)}search(words[0])}
