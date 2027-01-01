/* Corte 25 — instrumentos sintetizados localmente, sem amostras externas. */
const SoundBank=(()=>{
'use strict'
const groups={
 'Teclas':[
 ['Piano de cauda','pluck',[1,.53,.25,.12],.008,.78],['Piano elétrico','fm',[1,.38,2],.006,.75],['Órgão','harm',[1,.45,.32,.17,.08],.04,.85],['Cravo','pluck',[1,.75,.6,.32,.18],.003,.42],['Clavinet','pluck',[1,.8,.35,.26],.006,.26],['Celesta','bell',[1,.45,.18,2.76],.004,1.1],['Kalimba','bell',[1,.28,.13,2.17],.003,.55],['Acordeão','reed',[1,.5,.3,.2],.045,.8]],
 'Cordas':[
 ['Violão nylon','pluck',[1,.45,.25,.1,.07],.005,.66],['Violão aço','pluck',[1,.68,.4,.22,.14],.003,.85],['Guitarra limpa','pluck',[1,.53,.38,.23,.13],.005,.75],['Guitarra saturada','reed',[1,.6,.22,.38,.12],.009,.65],['Baixo elétrico','pluck',[1,.6,.12,.07],.008,.54],['Contrabaixo acústico','pluck',[1,.32,.17,.12],.012,.6],['Harpa','pluck',[1,.4,.08,.05],.009,1.3],['Violino','bow',[1,.6,.5,.3,.19],.07,.9],['Viola','bow',[1,.7,.27,.18,.07],.085,.8],['Violoncelo','bow',[1,.5,.28,.22,.12],.09,.9],['Pizzicato','pluck',[1,.28,.17,.08],.006,.25],['Banjo','pluck',[1,.85,.6,.37,.21],.003,.30],['Ukulele','pluck',[1,.38,.12,.07],.004,.43],['Sitar','reed',[1,.62,.52,.38,.25,.18],.012,.78]],
 'Sopros':[
 ['Flauta','harm',[1,.16,.06,.02],.065,.75],['Flautim','harm',[1,.11,.03],.055,.55],['Clarinete','reed',[1,.06,.51,.04,.22],.07,.8],['Oboé','reed',[1,.78,.53,.31,.17],.07,.75],['Fagote','reed',[1,.65,.37,.2],.08,.77],['Saxofone','reed',[1,.63,.45,.28,.15],.06,.85],['Trompete','brass',[1,.72,.56,.38,.24],.045,.7],['Trombone','brass',[1,.5,.32,.24,.13],.055,.75],['Trompa','brass',[1,.35,.21,.10],.08,.85],['Tuba','brass',[1,.42,.14,.07],.07,.8],['Gaita','reed',[1,.35,.51,.22,.14],.045,.7],['Flauta de pã','harm',[1,.2,.08],.075,.75]],
 'Percussão':[
 ['Bumbo','drum',[1],.002,.37],['Caixa','noise',[.6,1600],.003,.22],['Chimbal fechado','noise',[.7,9000],.002,.09],['Chimbal aberto','noise',[.8,7500],.003,.56],['Prato','noise',[1,5200],.006,1.4],['Tom grave','drum',[.8],.004,.46],['Tom agudo','drum',[.65],.004,.31],['Surdo','drum',[.5],.004,.62],['Conga','drum',[.94],.003,.26],['Bongô','drum',[.84],.002,.19],['Pandeiro','noise',[.55,4100],.003,.18],['Maracas','noise',[.8,6000],.018,.29],['Triângulo','bell',[1,.65,.32,1.48],.002,1.1],['Bloco de madeira','bell',[1,.3,.05,2.1],.002,.095],['Palmas','noise',[.5,2200],.003,.16],['Tímpano','drum',[.72],.007,.75],['Xilofone','bell',[1,.23,.1,3.6],.003,.23],['Marimba','bell',[1,.18,.07,4],.006,.5],['Vibrafone','bell',[1,.14,.08,3.9],.007,1.3],['Gongo','bell',[1,.72,.51,1.41],.025,2]],
 'Eletrônicos':[
 ['Lead 8-bit','square',[1],.003,.45],['Lead digital','sawtooth',[1],.012,.55],['Subgrave','sine',[1],.02,.8],['Baixo 8-bit','triangle',[1],.005,.45],['Pad espacial','bow',[1,.25,.1,.06],.17,1.4],['Pad cristal','bell',[1,.35,.18,1.5],.17,1.5],['Synth FM','fm',[1,.85,3],.01,.7],['Synth retrô','square',[1],.035,.8],['Arpejo digital (timbre)','triangle',[1],.003,.19],['Laser','sweep',[1,4,.18],.005,.33],['Pulso sci-fi','sweep',[1,.5,3],.008,.48],['Ruído rosa','noise',[.9,650],.025,.6],['Ruído branco','noise',[1,4000],.01,.45],['Sino digital','bell',[1,.6,.25,2.4],.004,.85]],
 'Orquestra e texturas':[
 ['Coral sintético','bow',[1,.14,.36,.2],.14,1.25],['Órgão de tubos','harm',[1,.6,.33,.16,.08,.05],.07,1.2],['Sino tubular','bell',[1,.43,.32,2.76],.004,1.75],['Caixa de música','bell',[1,.26,.10,2],.003,.67],['Glass chime','bell',[1,.36,.12,2.91],.008,1.45],['Drone grave','bow',[1,.25,.13],.19,1.4],['Vento','noise',[.7,850],.23,1.65],['Estalo','noise',[.7,3200],.001,.065]]
}
const instruments=Object.entries(groups).flatMap(([family,items])=>items.map(([name,kind,parts,attack,decay])=>({name,family,kind,parts,attack,decay})))
const byName=new Map(instruments.map(i=>[i.name,i]))
const layer=(instrument,note=60,duration=.5,volume=70,delay=0)=>({instrument,note,duration,volume,delay})
const preset=(name,category,...layers)=>({name,category,layers})
const effects=[
preset('Pop','Geral',layer('Bloco de madeira',77,.12,70),layer('Subgrave',49,.15,38)),
preset('Salto','Geral',layer('Pulso sci-fi',65,.24,67),layer('Kalimba',81,.15,42,.05)),
preset('Portal','Geral',layer('Laser',52,.44,46),layer('Pad cristal',70,.75,48),layer('Vento',60,.55,30)),
preset('Toque curto','Geral',layer('Celesta',79,.23,72)),
preset('Transição suave','Geral',layer('Vento',60,.7,60),layer('Pad espacial',60,.8,40)),
preset('Impacto cinematográfico','Geral',layer('Bumbo',33,.46,80),layer('Gongo',43,1.2,48),layer('Drone grave',35,.85,52)),
preset('Revelação brilhante','Geral',layer('Glass chime',81,.95,62),layer('Harpa',74,.7,52,.06),layer('Celesta',86,.55,42,.16)),
preset('Suspense curto','Geral',layer('Violoncelo',39,1.05,68),layer('Vento',60,.9,36),layer('Tímpano',35,.4,45,.5)),
preset('Passo de desenho','Bloxville',layer('Bloco de madeira',64,.12,65),layer('Bongô',54,.12,56)),
preset('Escorregão cômico','Bloxville',layer('Laser',77,.38,63),layer('Conga',52,.16,54,.3)),
preset('Surpresa engraçada','Bloxville',layer('Trombone',57,.42,55),layer('Caixa',60,.13,46,.21)),
preset('Porta batendo','Bloxville',layer('Tom grave',41,.24,76),layer('Estalo',60,.09,65)),
preset('Confusão','Bloxville',layer('Saxofone',63,.24,52),layer('Clavinet',59,.19,56,.19),layer('Bongô',65,.15,35,.34)),
preset('Cena de mistério','Bloxville',layer('Vibrafone',54,.75,51),layer('Clarinete',48,.8,50,.12)),
preset('Objeto revelado','Por Dentro da Lupa',layer('Marimba',69,.35,66),layer('Glass chime',82,.75,48,.12)),
preset('Lupa descobrindo pista','Por Dentro da Lupa',layer('Pizzicato',60,.2,65),layer('Kalimba',67,.25,45,.18),layer('Triângulo',85,.45,35,.36)),
preset('Mecanismo girando','Por Dentro da Lupa',layer('Ruído rosa',60,.55,50),layer('Clavinet',45,.18,55),layer('Estalo',60,.07,42,.4)),
preset('Curiosidade','Por Dentro da Lupa',layer('Flauta',72,.38,60),layer('Xilofone',79,.22,50,.28)),
preset('Objeto metálico','Por Dentro da Lupa',layer('Triângulo',79,.7,67),layer('Sino tubular',64,.75,36)),
preset('Mudança de época','POPStory',layer('Harpa',57,.9,53),layer('Pad espacial',64,1.3,48),layer('Prato',60,.95,25)),
preset('Cliffhanger','POPStory',layer('Tímpano',36,.55,73),layer('Violoncelo',42,1,66),layer('Prato',60,.72,30)),
preset('Memória distante','POPStory',layer('Caixa de música',72,.75,52),layer('Pad cristal',60,1.25,39)),
preset('Notícia inesperada','POPStory',layer('Trompete',65,.25,62),layer('Caixa',60,.2,50),layer('Bumbo',37,.4,55)),
preset('Virada dramática','POPStory',layer('Trompa',45,.7,55),layer('Gongo',42,1.1,46),layer('Guitarra saturada',41,.55,32)),
preset('Orb ativada','Dias Geométricos',layer('Lead 8-bit',78,.12,64),layer('Celesta',90,.19,44)),
preset('Glitch digital','Dias Geométricos',layer('Lead digital',52,.1,54),layer('Lead 8-bit',82,.08,47,.08),layer('Ruído branco',60,.1,35,.15)),
preset('Entrada de portal','Dias Geométricos',layer('Pulso sci-fi',55,.35,65),layer('Laser',73,.32,43,.13),layer('Pad cristal',84,.5,40)),
preset('Chegada ao final','Dias Geométricos',layer('Synth FM',72,.45,54),layer('Sino digital',88,.6,58,.1),layer('Bumbo',38,.3,55)),
preset('Checkpoint','Dias Geométricos',layer('Baixo 8-bit',59,.15,55),layer('Lead 8-bit',77,.2,57,.1)),
preset('Erro de jogo','Dias Geométricos',layer('Laser',46,.23,56),layer('Caixa',60,.16,39),layer('Subgrave',36,.26,42)),
preset('Peça no tabuleiro','Mate em Mil',layer('Bloco de madeira',59,.11,70),layer('Tom agudo',55,.16,37)),
preset('Xeque','Mate em Mil',layer('Clavinet',60,.25,70),layer('Caixa',60,.14,42)),
preset('Xeque-mate','Mate em Mil',layer('Trompa',55,.6,56),layer('Tímpano',38,.5,60),layer('Sino tubular',72,.8,38,.17)),
preset('Boa jogada','Mate em Mil',layer('Kalimba',72,.38,60),layer('Celesta',79,.34,60,.15)),
preset('Erro de cálculo','Mate em Mil',layer('Fagote',45,.45,63),layer('Bongô',49,.18,36,.29))
]
effects.push(
 preset('Entrada na arena','Dias de Brawl',layer('Bumbo',42,.24,60),layer('Pulso sci-fi',69,.24,48,.08)),
 preset('Gema coletada','Dias de Brawl',layer('Celesta',81,.16,58),layer('Glass chime',88,.27,36,.08)),
 preset('Super pronto','Dias de Brawl',layer('Synth FM',72,.26,52),layer('Sino digital',84,.22,43,.12)),
 preset('Gol na prorrogação','Dias de Brawl',layer('Caixa',60,.15,48),layer('Trompete',67,.45,55,.08)),
 preset('Fim da rodada','Dias de Brawl',layer('Tímpano',42,.42,58),layer('Prato',60,.44,32,.05)),
 preset('Vidro quebrando','Ambientes',layer('Estalo',80,.09),layer('Ruído branco',74,.28,49),...[83,94,75,88].map((n,i)=>layer('Glass chime',n,.45,45,.03+i*.075))),
 preset('Fogo','Ambientes',layer('Ruído rosa',45,2,62),...[0,.34,.47,.91,1.4,1.8].map((t,i)=>layer('Estalo',62,.06,24+i*4,t))),
 preset('Motor','Ambientes',layer('Drone grave',36,2,62),layer('Synth FM',38,1.5,44),layer('Pulso sci-fi',34,1.8,45,.2)),
 preset('Água','Ambientes',layer('Ruído branco',63,1.4,24),...[74,77,82,68,85].map((n,i)=>layer('Pulso sci-fi',n,.09,27,.21*i))),
 preset('Vento','Ambientes',layer('Vento',43,2.4,82),layer('Ruído rosa',36,1.6,30,.6)),
 preset('Tique-taque de relógio','Ambientes',...Array.from({length:6},(_,i)=>layer('Bloco de madeira',i%2?70:81,.065,55,.5*i))),
 preset('Corte de lâmina','Ambientes',layer('Chimbal aberto',78,.15,55),layer('Laser',87,.12,28),layer('Triângulo',94,.4,33,.075))
)
const clamp=(x,min,max,def=min)=>Number.isFinite(+x)?Math.min(max,Math.max(min,+x)):def
const clean=l=>({instrument:byName.has(l?.instrument)?l.instrument:'Piano de cauda',note:clamp(l?.note,24,96,60),duration:clamp(l?.duration,.05,6,.5),volume:clamp(l?.volume,0,100,70),delay:clamp(l?.delay,0,8,0)})
const safeLayers=ls=>Array.isArray(ls)?ls.slice(0,8).map(clean):[]
const length=ls=>Math.max(.05,...ls.map(l=>l.delay+l.duration))
function synth(ac,output,raw,when,limit,level){
 const l=clean(raw),i=byName.get(l.instrument),f=440*2**((l.note-69)/12),dur=Math.min(l.duration,limit)
 if(dur<.008||l.volume===0)return []
 const end=when+dur,env=ac.createGain(),sources=[],nodes=[env]
 const a=Math.min(i.attack,dur*.3),release=Math.min(.09,dur*.28),peak=level*l.volume/100
 env.gain.setValueAtTime(0,when)
 env.gain.linearRampToValueAtTime(peak,when+a)
 env.gain.exponentialRampToValueAtTime(Math.max(.00001,peak*Math.max(.015,Math.exp(-dur/Math.max(.02,i.decay)*(i.kind==='pluck'||i.kind==='bell'||i.kind==='drum'||i.kind==='noise'?2.6:.5)))),Math.max(when+a+.001,end-release))
 env.gain.exponentialRampToValueAtTime(.00001,end)
 env.connect(output)
 function osc(type,freq,amp=1){
  const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(Math.min(ac.sampleRate*.45,Math.max(15,freq)),when);v.gain.value=amp;o.connect(v);v.connect(env);sources.push(o);nodes.push(o,v);return o
 }
 if(i.kind==='noise'){
  const n=Math.max(1,Math.ceil(dur*ac.sampleRate)),b=ac.createBuffer(1,n,ac.sampleRate),data=b.getChannelData(0)
  let prev=0;for(let j=0;j<n;j++){let r=Math.random()*2-1;prev=prev*.87+r*.13;data[j]=i.parts[1]<1000?prev*2.5:r}
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter();src.buffer=b;filter.type=i.parts[1]>5500?'highpass':'bandpass';filter.frequency.value=Math.min(ac.sampleRate*.42,i.parts[1]);filter.Q.value=.75;src.connect(filter);filter.connect(env);sources.push(src);nodes.push(src,filter)
 }else if(i.kind==='drum'){
  const o=osc('sine',f*i.parts[0]*2,.9);o.frequency.exponentialRampToValueAtTime(Math.max(22,f*i.parts[0]*.48),when+Math.min(.17,dur*.7))
  osc('triangle',f*i.parts[0]*1.3,.12)
 }else if(i.kind==='sweep'){
  const o=osc('triangle',f*i.parts[1]);o.frequency.exponentialRampToValueAtTime(Math.min(ac.sampleRate*.45,Math.max(20,f*i.parts[2])),end)
 }else if(i.kind==='bell'){
  const [x,y,z,ratio]=i.parts;[x,y,z].forEach((amp,j)=>osc('sine',f*[1,ratio,ratio*1.72][j],amp/(x+y+z)))
 }else if(i.kind==='fm'){
  const o=osc('sine',f,.85),m=ac.createOscillator(),mg=ac.createGain();m.frequency.value=f*i.parts[2];mg.gain.value=f*i.parts[1];m.connect(mg);mg.connect(o.frequency);sources.push(m);nodes.push(m,mg)
 }else if(['square','sine','triangle','sawtooth'].includes(i.kind)){
  osc(i.kind,f,.74)
 }else{
  const sum=i.parts.reduce((a,b)=>a+b,0)
  i.parts.forEach((amp,j)=>osc('sine',f*(j+1),amp/sum))
  if(i.kind==='bow'){const det=osc('sine',f*1.004,.12);det.detune.value=4}
 }
 let pending=sources.length
 for(const src of sources){src.onended=()=>{if(--pending===0)nodes.forEach(n=>{try{n.disconnect()}catch{}})};src.start(when);src.stop(end+.005)}
 return [{stop(){sources.forEach(s=>{try{s.stop()}catch{}})},disconnect(){nodes.forEach(n=>{try{n.disconnect()}catch{}})}}]
}
function schedule(ac,output,layers,at,span=Infinity,level=.75){
 const ls=safeLayers(layers),norm=level/Math.max(1,ls.reduce((sum,l)=>sum+l.volume/100,0))
 return ls.flatMap(l=>synth(ac,output,l,at+l.delay,span-l.delay,norm))
}
function existing(name){return effects.find(e=>e.name===name)?.layers||[]}
let draft=[layer('Piano de cauda')],preview=[],seq=0
const $=id=>document.getElementById(id)
function stopPreview(){seq++;preview.forEach(n=>{n.stop();n.disconnect()});preview=[]}
function opts(select,items,value){select.replaceChildren(...items.map(([name,rows])=>{const g=document.createElement('optgroup');g.label=name;g.append(...rows.map(r=>new Option(r,r)));return g}));if(value)select.value=value}
function noteName(n){return ['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'][n%12]+(Math.floor(n/12)-1)}
function refresh(){
 if(!$('audioScene'))return
 const s=current();if(!s)return
 const fx=s.bankLayers||[];$('audioScene').textContent='Cena '+(sel+1)+' · '+(s.heading||s.file?.name||s.place)
 $('audioApplied').textContent=fx.length?fx.map(l=>l.instrument).join(' + '):s.sound!=='Sem efeito'?'Efeito básico: '+s.sound:'Nenhum som do banco aplicado.'
 $('audioRemove').disabled=locked||!fx.length
}
function render(){
 const box=$('audioLayers');box.replaceChildren()
 draft.forEach((l,index)=>{
  const card=document.createElement('div');card.className='sound-layer'
  const row=document.createElement('div');row.className='sound-layer-title'
  const name=document.createElement('strong');name.textContent='Camada '+(index+1)
  const remove=document.createElement('button');remove.textContent='Remover';remove.disabled=draft.length===1;remove.onclick=()=>{stopPreview();draft.splice(index,1);render()};row.append(name,remove);card.append(row)
  const field=(caption,input)=>{const label=document.createElement('label');label.append(caption,input);return label}
  const sel=document.createElement('select');opts(sel,Object.entries(groups).map(([g,items])=>[g,items.map(i=>i[0])]),l.instrument);sel.onchange=()=>l.instrument=sel.value;card.append(field('Instrumento',sel))
  const grid=document.createElement('div');grid.className='sound-grid'
  const pitch=document.createElement('select');for(let n=24;n<=96;n++)pitch.add(new Option(noteName(n),n));pitch.value=l.note;pitch.onchange=()=>l.note=+pitch.value;grid.append(field('Nota',pitch))
  for(const [key,label,min,max,step] of [['duration','Duração (s)',.05,6,.01],['delay','Início (s)',0,8,.01],['volume','Volume (%)',0,100,1]]){
   const inp=document.createElement('input');inp.type='number';inp.min=min;inp.max=max;inp.step=step;inp.value=l[key];inp.onchange=()=>{l[key]=clamp(inp.value,min,max,l[key]);inp.value=l[key]};grid.append(field(label,inp))
  }card.append(grid);box.append(card)
 })
 $('audioAdd').disabled=draft.length>=8
}
function loadEffect(name){draft=safeLayers(existing(name));stopPreview();render()}
async function listen(){stop();const run=++seq;try{await audio();if(run!==seq)return;preview=schedule(ctx,ctx.destination,draft,ctx.currentTime+.025,Infinity,.55);$('audioNote').textContent='Prévia do som.'}catch{$('audioNote').textContent='Não consegui reproduzir o áudio.'}}
async function wav(){
 const ls=safeLayers(draft),rate=44100,n=Math.ceil(rate*(length(ls)+.03)),ac=new OfflineAudioContext(1,n,rate)
 schedule(ac,ac.destination,ls,0,Infinity,.6)
 return encode(await ac.startRendering())
}
function encode(b){
 const rate=b.sampleRate,data=b.getChannelData(0),arr=new ArrayBuffer(44+data.length*2),v=new DataView(arr)
 function str(o,s){for(let j=0;j<s.length;j++)v.setUint8(o+j,s.charCodeAt(j))}
 str(0,'RIFF');v.setUint32(4,arr.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,data.length*2,true)
 for(let j=0;j<data.length;j++)v.setInt16(44+j*2,Math.max(-1,Math.min(1,data[j]))*32767,true)
 return new Blob([arr],{type:'audio/wav'})
}
function init(){
 opts($('audioPreset'),[...new Set(effects.map(e=>e.category))].map(cat=>[cat,effects.filter(e=>e.category===cat).map(e=>e.name)]))
 $('audioCount').textContent=instruments.length+' instrumentos sintéticos · '+effects.length+' efeitos prontos'
 $('audioPreset').onchange=()=>loadEffect($('audioPreset').value)
 $('audioPresetLoad').onclick=()=>loadEffect($('audioPreset').value)
 $('audioAdd').onclick=()=>{if(draft.length<8){draft.push(layer('Celesta',72));render()}}
 $('audioClear').onclick=()=>{stopPreview();draft=[layer('Piano de cauda')];render()}
 $('audioListen').onclick=listen
 $('audioApply').onclick=()=>{const s=current();s.bankLayers=safeLayers(draft);s.sound='Sem efeito';demo=false;layout();$('audioNote').textContent='Som aplicado. Ele será incluído na prévia e na exportação.'}
 $('audioEdit').onclick=()=>{const s=current();draft=safeLayers(s.bankLayers||existing(s.sound));if(!draft.length)draft=[layer('Piano de cauda')];render()}
 $('audioRemove').onclick=()=>{delete current().bankLayers;layout();$('audioNote').textContent='Camadas removidas.'}
 $('audioDownload').onclick=async()=>{try{const b=await wav(),url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download='Corte25-som.wav';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);$('audioNote').textContent='Arquivo WAV gerado.'}catch{$('audioNote').textContent='Não consegui gerar o WAV.'}}
 $('openAudio').onclick=()=>tab(8)
 $('sceneAudio').onclick=()=>tab(8)
 render();refresh()
}
document.addEventListener('DOMContentLoaded',init)
return {encode,instruments,effects,safeLayers,schedule,stopPreview,refresh,existing}
})()
