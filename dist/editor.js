const $=id=>document.getElementById(id),c=$('cv'),g=c.getContext('2d'),statusMsg=s=>$('busy').textContent=s;
let scenes=[],caps=[],t=0,d=12,step=4,running=false,start=0,ctx,dest,tracks=[],buffers=[],rec,locked=false,last=-1,dirty=false;
const presets=[[4,0,true],[6,1,false],[2,1,false],[3,0,true],[4,0,false],[3,1,true]],colors=['#ffdf81','#a6f4c9','#bba2ff','#ffab93','#93dfff','#ffde38'];
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
function stop(){window.NetMedia?.pause();SoundBank.stopPreview();Jax.stopPreview();cancelAnimationFrame(raf);running=false;tracks.forEach(x=>{x.stop();x.disconnect()});tracks=[];scenes.forEach(s=>s.el?.pause?.());$('play').textContent='▶';if(rec?.state=='recording')rec.stop()}
async function audio(){if(!ctx){ctx=new AudioContext();dest=ctx.createMediaStreamDestination()}await ctx.resume()}
let gain;
function stamp(s){let [a,b,f]=s.replace(',','.').split(':').map(Number);return a*3600+b*60+f}
let people=[],sel=0,files={},demo=true,raf=0,links=new WeakMap()
const current=()=>scenes[sel],fields='place time act shot angle city trees traffic floors len line duo pair sound who'.split(' '),attrs='skin hair shirt pants face size acc'.split(' '),settings='profile pace fx zoom vol original animated eco tone format'.split(' ')
const make=(name,n=0)=>({name,skin:n%2?'#995733':'#edab7c',hair:n%2?'#28203a':'#54294a',shirt:['#7644fc','#ff6749','#1ca785','#3879df'][n%4],pants:'#27396b',size:1,face:0,acc:n%3})
function scene(data={}){return {place:'Praça',time:'Dia',act:'Acenar',shot:'Média',angle:0,city:'#7460b4',trees:true,traffic:true,floors:6,who:0,duo:false,pair:false,line:'',len:+$('pace').value,sound:'Sem efeito',...data}}
function read(id){let a=$(id);return a.type=='checkbox'?a.checked:['who','face','acc'].includes(id)?a.selectedIndex:a.value}
function write(id,v){let a=$(id);if(a.type=='checkbox')a.checked=v;else if(['who','face','acc'].includes(id))a.selectedIndex=+v;else a.value=v}
function options(){for(let id of ['who','actorId'])$(id).replaceChildren(...people.map(a=>new Option(a.name)))}
function fill(){let s=current();$('pairWrap').hidden=!(s.duo&&s.shot==='Close');$('sceneName').textContent='Cena '+(sel+1);$('kind').textContent=s.card?'Título':s.file?'Mídia':'3D';$('threeControls').hidden=!!(s.file||s.card);$('templateControls').hidden=!s.card;write('cardTitle',s.heading||'');write('cardNote',s.note||'');$('brawlWrap').hidden=s.card!==6;$('brawlBg').selectedIndex=s.brawlBg??0;options();fields.forEach(k=>write(k,s[k]));$('deg').textContent=s.angle+'°';$('actorId').selectedIndex=s.who;let a=people[s.who];$('nickname').value=a.name;attrs.forEach(k=>write(k,a[k]));$('del').disabled=locked||scenes.length==1;Jax.refresh();SoundBank.refresh();window.Cut?.sync();window.Bridge?.refresh();window.Production?.sync()}
function layout(i=sel,seek=true){window.refreshCredits?.();if(!demo)window.Production?.dirty();
stop();Jax.arrange();last=-1;sel=i;d=0;$('timeline').replaceChildren()
scenes.forEach((s,j)=>{s.at=d;d+=s.len;let b=document.createElement('button');b.append((j+1)+' · '+(s.heading||s.file?.name||s.place));let sub=document.createElement('small');sub.textContent=(s.bankLayers?.length?'♫ · ':'')+(Jax.get(s)?'Jax · ':'')+(s.card?'Título':s.file?'Mídia':s.act)+' · '+Number(s.len.toFixed(2))+'s';b.append(sub);b.onclick=()=>layout(j);$('timeline').append(b)})
$('pos').max=d;if(seek)t=current().at;fill();$('info').textContent=(demo?'Demonstração • ':'')+scenes.length+' cenas • '+c.width+' × '+c.height+' • '+(renderer?'3D':'3D básico')
window.Cut?.build();draw()}
function draw(){
let i=Math.max(0,scenes.findLastIndex(s=>s.at<=t)),s=scenes[i],u=t-s.at,p=u/s.len,w=c.width,h=c.height
if(i!=last){scenes[last]?.el?.pause?.();last=i;sel=i;if(!locked)fill();let bar=$('timeline');[...bar.children].forEach((b,j)=>b.classList.toggle('on',j==i));let b=bar.children[i];bar.scrollLeft=b.offsetLeft-bar.children[0].offsetLeft-40
if(s.el?.play&&running){s.el.playbackRate=s.rate||1;s.el.volume=s.clipVol??1;s.el.currentTime=((s.sourceIn||0)+u*(s.rate||1))%s.el.duration;s.el.play().catch(()=>statusMsg('Falha ao reproduzir o clipe.'))}}
g.fillStyle='#0e0d18';g.fillRect(0,0,w,h)
window.Cut?.before(s,w,h);if(s.card)renderCard(s,p,w,h);else if(!s.el)frame3(s,p,u,w,h);else{let e=s.el;if(e.play&&!running&&!e.seeking){let target=((s.sourceIn||0)+Math.min(u,Math.max(0,s.len-.001))*(s.rate||1))%e.duration;if(Math.abs(e.currentTime-target)>.001)e.currentTime=target;}let sw=e.videoWidth||e.width,sh=e.videoHeight||e.height,r=(s.fit==='cover'?Math.max:Math.min)(w/sw,h/sh)*(e.play||!$('zoom').checked?1:1+.07*p);g.drawImage(e,(w-sw*r)/2,(h-sh*r)/2,sw*r,sh*r)}
window.Cut?.after(s,u,w,h);if(!s.entry&&!$('fx').selectedIndex){let fade=Math.min(i?u:1,i<scenes.length-1?s.len-u:1);if(scenes[i+1]?.entry)fade=i?u:1;if(fade>0&&fade<.18){g.fillStyle='rgba(12,9,28,'+(1-fade/.18)+')';g.fillRect(0,0,w,h)}}
let cap=Jax.subtitle(s,u)||(s.line?(window.Bridge?.caption(s,u)||{txt:s.line,a:s.at}):null)
g.save();if(cap&&s.brand19==null&&!s.words19&&$('animated').checked)g.translate(0,Math.max(0,1-(t-cap.a)*5)**2*40)
if(cap&&s.brand19!=null||cap&&s.words19){window.Production.drawCaption(s,cap,u,w,h)}else if(cap){let fs=Math.min(w,h)*(s.card?.041:.052);g.font='bold '+fs+'px sans-serif';g.textAlign='center';let lines=[''];for(let word of cap.txt.split(/\s+/)){if(g.measureText(lines.at(-1)+word).width>w*.86)lines.push('');lines[lines.length-1]+=word+' '}lines.reverse().forEach((l,j)=>{let y=h*(s.card?.94:.87)-j*fs*1.25;g.fillStyle='#09091cde';let width=Math.min(w*.94,g.measureText(l).width+24);g.fillRect((w-width)/2,y-fs,width,fs*1.23);g.fillStyle=$("tone").value;g.fillText(l.trim(),w/2,y,w*.9)})}
g.restore();$("clock").textContent=clock(t)+' / '+clock(d);$('pos').value=t;window.Cut?.tick()
}
function lock(v){locked=v;document.querySelectorAll('button,select,input,textarea').forEach(e=>e.disabled=v);if(!v)fill()}
function tick(){if(!running)return;t=Math.min(d,ctx.currentTime-start);duckMusic();draw();if(t>=d){stop();if(!locked)fill()}else raf=requestAnimationFrame(tick)}
function connect(node){node.connect(ctx.destination);node.connect(dest)}
async function run(){
SoundBank.stopPreview();Jax.stopPreview();await audio();if(t>=d)t=0;last=-1;start=ctx.currentTime-t
// O gravador precisa de áudio contínuo inclusive nas pausas entre as falas.
if(rec?.state==='recording'){
  const bed=ctx.createConstantSource()
  bed.offset.value=0
  bed.connect(dest)
  bed.start()
  tracks.push(bed)
}
Jax.schedule()
if(buffers[1]){let x=ctx.createBufferSource();x.buffer=buffers[1];x.loop=true;gain=ctx.createGain();gain.gain.value=$('vol').value/100;x.connect(gain);connect(gain);x.start(0,t%x.buffer.duration);tracks.push(x)}
for(let s of scenes){
if(s.el?.play){let e=s.el;if(!links.has(e)){let n=ctx.createMediaElementSource(e);connect(n);links.set(e,n)}e.muted=!$('original').checked}
if(s.bankLayers?.length){
 // Schedule each layer into both playback and export; skip attacks already elapsed when seeking.
 const offset=Math.max(0,t-s.at),ls=SoundBank.safeLayers(s.bankLayers).filter(l=>l.delay>=offset).map(l=>({...l,delay:l.delay-offset}))
 if(ls.length&&s.at+s.len>t){
 const bus=ctx.createGain();connect(bus);const nodes=SoundBank.schedule(ctx,bus,ls,Math.max(ctx.currentTime,start+s.at),s.len-offset,.55)
 tracks.push(...nodes,{stop(){},disconnect(){bus.disconnect()}})
 }
 continue
}
if(s.at<t||s.sound=='Sem efeito')continue
let o=ctx.createOscillator(),v=ctx.createGain(),when=start+s.at,span=Math.min(s.len,s.sound=='Portal'?.45:.19);o.frequency.setValueAtTime(s.sound=='Salto'?180:700,when);o.frequency.exponentialRampToValueAtTime(s.sound=='Salto'?880:95,when+span);v.gain.setValueAtTime(.12,when);v.gain.exponentialRampToValueAtTime(.001,when+span);o.connect(v);connect(v);o.start(when);o.stop(when+span);tracks.push(o)}
running=true;$('play').textContent='Ⅱ';tick()}
$('play').onclick=()=>running?stop():run();$('pos').oninput=e=>{stop();t=+e.target.value;draw()}
function aspect(tall){c.width=tall?720:1280;c.height=tall?1280:720;$('wide').classList.toggle('active',!tall);$('tall').classList.toggle('active',tall);layout()}
$('wide').onclick=()=>aspect(false);$('tall').onclick=()=>aspect(true)
function tab(i){if(i!==4)window.NetMedia?.pause();document.querySelectorAll('.panel').forEach((p,j)=>p.hidden=i!=j);document.querySelectorAll('.tabs button').forEach((b,j)=>b.classList.toggle('active',i==j));Jax.onTab()}
document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>tab(i))
for(let k of fields)$(k)[k=='angle'?'oninput':'onchange']=()=>{let s=current();s[k]=k=='len'?Math.min(3600,Math.max(.5,+read(k)||3)):read(k);if(k=='len'&&Jax.get(s))s.jaxLength=s.len;demo=false;if(k=='sound')delete s.bankLayers;if(k=='act'&&!s.bankLayers?.length)s.sound=({Pular:'Salto',Sumir:'Portal',Acenar:'Pop'})[s.act]||'Sem efeito';layout()}
for(let k of attrs.concat('nickname'))$(k).onchange=()=>{let a=people[current().who];if(k=='nickname')a.name=read(k).trim()||a.name;else a[k]=read(k);demo=false;layout()}
function choose(i){if(current().file||current().card){scenes.push(scene());sel=scenes.length-1}current().who=i;demo=false;layout()}
$('actorId').onchange=e=>choose(e.target.selectedIndex)
$('newActor').onclick=()=>{people.push(make('Pessoa '+(people.length+1),people.length));choose(people.length-1)}
$('add').onclick=()=>{demo=false;scenes.splice(sel+1,0,scene({who:current().who}));layout(sel+1);tab(0)}
$('copy').onclick=()=>{demo=false;scenes.splice(sel+1,0,{...current()});layout(sel+1)}
$('del').onclick=()=>{if(scenes.length>1){demo=false;scenes.splice(sel,1);layout(Math.min(sel,scenes.length-1))}}
for(let k of ['prev','next'])$(k).onclick=()=>{let j=sel+(k=='prev'?-1:1);if(scenes[j]){demo=false;[scenes[j],scenes[sel]]=[current(),scenes[j]];layout(j)}}
const norm=v=>v.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
$('apply').onclick=()=>{let cast=people.slice();try{
let seq=read('scriptText').split('\n').filter(x=>x.trim()&&!/^\s*\[/.test(x)).map((row,j)=>{
let [place,name,act,shot,len,time,...line]=row.split('|').map(x=>x.trim())
function validate(id,value){let option=[...$(id).options].find(o=>value&&norm(o.value)==norm(value));if(!option)throw Error('Linha '+(j+1)+' • confira '+id.replace('place','o local').replace('act','a ação').replace('shot','a câmera').replace('time','a luz'));return option.value}
if(!name||!(+len>=.5&&+len<=3600))throw Error('Linha '+(j+1)+' • confira nome e segundos.')
let who=cast.findIndex(v=>norm(v.name)==norm(name));if(who<0){who=cast.length;cast.push(make(name,who))}
act=validate('act',act);return scene({place:validate('place',place),who,act,shot:validate('shot',shot),len:+len,time:validate('time',time),line:line.join(' '),sound:({Pular:'Salto',Sumir:'Portal',Acenar:'Pop'})[act]||'Sem efeito'})})
if(!seq.length)throw Error('Escreva uma cena.');people=cast;if(demo)scenes=[];demo=false;let n=scenes.length;scenes.push(...seq);layout(n);$('report').textContent=seq.length+' cenas adicionadas.'}catch(e){$('report').textContent=e.message}}
$('read').onclick=()=>$('scriptText').value=scenes.filter(s=>!s.file&&!s.card).map(s=>[s.place,people[s.who].name,s.act,s.shot,s.len,s.time,s.line].join(' | ')).join('\n')
async function media(f){let v=f.type.startsWith('video'),e=document.createElement(v?'video':'img');e.muted=true;e.playsInline=true;e.loop=true;e.preload='auto';await new Promise((ok,no)=>{e[v?'onloadeddata':'onload']=ok;e.onerror=no;e.src=URL.createObjectURL(f)});if(v)e.onseeked=()=>{if(!running&&current()?.el===e)draw()};return e}
$('media').onchange=async e=>{stop();lock(true);try{let arr=[];for(let file of e.target.files){let el=await media(file);arr.push(scene({file,el,len:Number.isFinite(el.duration)?el.duration:+read('pace')}))}if(!arr.length)return;if(demo)scenes=[];let n=scenes.length;demo=false;scenes.push(...arr);layout(n);statusMsg('Arquivos adicionados. Ajuste a duração em Cenas.')}catch{statusMsg('Arquivo incompatível com este navegador.')}finally{lock(false);if(!demo)window.Production?.dirty();e.target.value=''}}
async function attach(id,f){
if(id=='sub'){let file=f,subs=[]
if(file){let raw=(await file.text()).replaceAll('\r','');for(let block of raw.split(/\n\s*\n/)){let m=block.match(/([\d:,\.]+)\s*-->\s*([\d:,\.]+).*\n([\s\S]+)/);if(m)subs.push({a:stamp(m[1]),b:stamp(m[2]),txt:m[3].replace(/<[^>]*>/g,'')})}if(!subs.length)throw Error()}
caps=subs}else{if(f)await audio();buffers[id=='voice'?0:1]=f?await ctx.decodeAudioData(await f.arrayBuffer()):null}
files[id]=f;$(id).previousElementSibling.textContent=f?.name||''}
for(let id of ['sub','music','voice'])$(id).onchange=async e=>{stop();try{await attach(id,e.target.files[0]);Jax.refresh();statusMsg('Arquivo atualizado.');draw()}catch{statusMsg('Não consegui abrir esse arquivo.')}e.target.value=''}
$('vol').oninput=e=>{$('pct').textContent=e.target.value+'%';if(gain)gain.gain.value=e.target.value/100}
$('sync').onclick=()=>{if(!buffers[0])return statusMsg('Adicione a narração primeiro.');let ratio=buffers[0].duration/d;scenes.forEach(s=>s.len*=ratio);layout(0)}
$('paceAll').onclick=()=>{scenes.forEach(s=>{s.len=+read('pace');if(Jax.get(s))s.jaxLength=s.len});layout(0)}
$('profile').onchange=e=>{let i=e.target.selectedIndex,[a,b,z]=presets[i];$('pace').value=a;$('fx').selectedIndex=b;$('zoom').checked=z;$('tone').value=colors[i];draw()}
for(let k of ['zoom','tone','animated','eco','fx'])$(k).onchange=draw
const mp4=window.MediaRecorder&&['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4'].find(v=>MediaRecorder.isTypeSupported(v))
if(!mp4){$('format').options[1].remove();$('formatHint').textContent='Este navegador só oferece WebM.'}
$('out').onclick=async()=>{stop();lock(true);try{await audio();t=0;last=-1;draw();let stream=c.captureStream(30);stream.addTrack(dest.stream.getAudioTracks()[0]);let chunks=[],type=read('format')=='MP4'?mp4:'video/webm';rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:4000000});rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{stream.getVideoTracks()[0].stop();let a=$('save');URL.revokeObjectURL(a.href);let b=new Blob(chunks,{type}),valid=b.size>1000;a.href=URL.createObjectURL(b);a.download='Corte25.'+read('format').toLowerCase();$('exported').src=a.href;$('exported').hidden=a.hidden=!valid;statusMsg(valid?'Vídeo pronto • '+(b.size/1e6).toFixed(2)+' MB':'Falha na gravação');lock(false)};$('exported').pause();$('exported').hidden=$('save').hidden=true;statusMsg('Exportando em tempo real. Mantenha esta aba aberta.');rec.start();await run()}catch(e){stop();lock(false);statusMsg('Erro de exportação. Tente WebM no Chrome.')}}
function db(){return new Promise((ok,no)=>{let r=indexedDB.open('corte25',1);r.onupgradeneeded=()=>r.result.createObjectStore('studio');r.onsuccess=()=>ok(r.result);r.onerror=no})}
async function op(k,...args){let conn=await db();return new Promise((ok,no)=>{let tx=conn.transaction('studio','readwrite'),req=tx.objectStore('studio')[k](...args);tx.oncomplete=()=>{conn.close();ok(req.result)};tx.onabort=no})}
function snapshot19(){return {thumb:Thumbs.snapshot(true),people,scenes:scenes.map(({el,...s})=>s),files,tall:c.height>c.width,settings:settings.map(read),writer:writerData(),script:read('scriptText'),intro:read('introText'),extra:read('extras')}}
async function open19(data,key){if(data.scenes.some(Jax.get))await Jax.load();for(let s of data.scenes)if(s.file)s.el=await media(s.file);for(let id of ['voice','music','sub'])await attach(id,data.files[id]);people=data.people;scenes=data.scenes.map(scene);$('title').textContent=key;demo=false;sel=0;settings.forEach((k,j)=>write(k,data.settings[j]));$('pct').textContent=read('vol')+'%';write('project',key);write('scriptText',data.script);restoreCredits(data);Thumbs.restore(data.thumb);loadWriter(data.writer);aspect(data.tall);}
async function list(){let ids=(await op('getAllKeys')).filter(k=>typeof k==='string');$('projects').replaceChildren(...ids.map(id=>new Option(id)));if(ids.includes(read('project')))$('projects').value=read('project')}
$('storeProject').onclick=async()=>{let key=read('project').trim()||'Bloxville';try{if(await op('count',key)&&!confirm('Substituir o projeto salvo “'+key+'”?'))return;await op('put',snapshot19(),key);await list();$('message').textContent='Projeto salvo neste navegador.'}catch{$('message').textContent='Falha ao salvar. Confira o espaço disponível.'}}
$('loadProject').onclick=async()=>{let key=read('projects');if(!key||!confirm('Abrir o projeto salvo e sair da edição atual?'))return;stop();lock(true);try{let data=await op('get',key);await open19(data,key);$('message').textContent='Projeto aberto.'}catch{$('message').textContent='Falha ao abrir projeto.'}finally{lock(false)}}
$('reset').onclick=()=>{if(confirm('Começar outro projeto? Alterações não salvas serão perdidas.'))location.reload()}
$('project').oninput=()=>$('title').textContent=read('project')
list().catch(()=>$('message').textContent='Armazenamento indisponível neste navegador.')
people=[make('Léo'),make('Nina',1)]
function bloxvilleDemo(){return [scene({duo:true,shot:'Aproximar'}),scene({place:'Escola',who:1,act:'Pular',time:'Tarde',sound:'Salto',len:2}),scene({place:'Rua',act:'Sumir',time:'Noite',shot:'Órbita',sound:'Portal',len:3})]}
scenes=bloxvilleDemo()
layout(0)
