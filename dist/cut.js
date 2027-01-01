window.Cut=(()=>{
let enabled=false, past=[],future=[],px=1,selected=-1
const defaults={bright:100,contrast:100,sat:100,scale:100,panX:0,panY:0,clipVol:1,sizeText:7,yText:22,fit:'contain',entry:'',overlay:'',ink:'#ffffff',motion:'',startText:0,endText:null}
const sliders=[
['clipAudio','clipVol','Volume',0,100,100],
['imageSliders','scale','Zoom',50,300],['imageSliders','panX','Horizontal',-100,100],['imageSliders','panY','Vertical',-100,100],
['imageSliders','bright','Brilho',10,190],['imageSliders','contrast','Contraste',0,200],['imageSliders','sat','Saturação',0,200],
['typeSliders','sizeText','Tamanho',3,18],['typeSliders','yText','Altura',10,90]]
const controls={entryCut:'entry',fitCut:'fit',overlayCut:'overlay',inkCut:'ink',motionCut:'motion',startText:'startText',endText:'endText'}
const msg=v=>$('cutNotice').textContent=v
const round=x=>+x.toFixed(3)
const bound=(x,a,b)=>Math.max(a,Math.min(b,x))
const snap=()=>({items:scenes.map(s=>({...s})),sel,t,demo})
function save(){past.push(snap());if(past.length>60)past.shift();future=[];demo=false;msg('')}
function restore(from,to){
 if(!from.length)return
 stop();to.push(snap());const z=from.pop();scenes=z.items;sel=z.sel;t=z.t;demo=z.demo;layout(sel,false);msg('')
}
$('undoCut').onclick=()=>restore(past,future)
$('redoCut').onclick=()=>restore(future,past)
function mode(v){
 stop();enabled=v;past=[];future=[];document.body.classList.toggle('cutting',v)
 $('cutMode').textContent=v?'Voltar ao estúdio':'✂ Editar vídeo';$('cutMode').setAttribute('aria-pressed',v)
 if(v){msg('');build();sync();tick()}else tab(0)
}
$('cutMode').onclick=()=>mode(!enabled)
$('gotoSounds').onclick=()=>{mode(false);tab(8)}
$('gotoAudio').onclick=()=>{mode(false);tab(3)}
function seek(v){if(locked)return;stop();t=bound(v,0,d);draw();sync()}
$('goTime').onchange=e=>seek(+e.target.value)
$('backFrame').onclick=()=>seek(t-1/30)
$('nextFrame').onclick=()=>seek(t+1/30)
$('strip').onclick=e=>seek((e.clientX-$('tracksCut').getBoundingClientRect().left)/px)
$('scaleCut').oninput=()=>{build();tick()}
function span(row,x,width,caption){
 const el=document.createElement('span');el.style.left=x*px+'px';el.style.width=Math.max(1,width*px)+'px';el.textContent=caption;el.title=caption;$(row).append(el);return el
}
function build(){
 if(!enabled)return
 px=Math.min(60000,Math.max(1,$('strip').clientWidth)*2**(+$('scaleCut').value/15))/d
 $('tracksCut').style.width=d*px+'px'
 for(const id of ['ruler','clipsCut','textCut','fxCut'])$(id).replaceChildren()
 const unit=[.1,.25,.5,1,2,5,10,15,30,60,120,300,600,900,1800,3600].find(n=>n*px>=72)||Math.ceil(72/px)
 for(let i=0;i*unit<d;i++)span('ruler',i*unit,unit,unit<1?round(i*unit)+'s':clock(i*unit))
 scenes.forEach((s,j)=>{
 const el=span('clipsCut',s.at,s.len,(j+1)+' · '+(s.file?.name||s.heading||s.place))
 el.append(document.createElement('br'),round(s.len)+' s')
 if(s.overlay)span('textCut',s.at+(s.startText||0),Math.max(0,Math.min(s.len,s.endText??s.len)-(s.startText||0)),s.overlay)
 else if(s.line)span('textCut',s.at,s.len,s.line)
 const fx=[Jax.get(s)?'Jax':'',s.bankLayers?.map(l=>l.instrument).join(' + ')||(s.sound!=='Sem efeito'?s.sound:''),s.el?.play&&s.clipVol!==0?'Áudio do vídeo':''].filter(Boolean)
 if(fx.length)span('fxCut',s.at,s.len,fx.join(' · '))
 })
 selected=-1;tick()
}
function tick(){
 if(!enabled)return
 $('precise').textContent=clock(t)+'.'+String(Math.floor(t%1*1000)).padStart(3,'0')
 if(document.activeElement!==$('goTime'))$('goTime').value=round(t)
 const x=t*px,bar=$('strip');$('needle').style.left=Math.max(0,x-1)+'px'
 if(x<bar.scrollLeft||x>bar.scrollLeft+bar.clientWidth-1)bar.scrollLeft=x-bar.clientWidth*.25
 if(selected!==sel){$('clipsCut').children[selected]?.classList.remove('chosen');$('clipsCut').children[sel]?.classList.add('chosen');selected=sel}
}
function sync(){
 if(!enabled)return
 const s=current(),v=!!s.el?.play
 $('clipNumber').textContent='Clipe '+(sel+1)
 $('clipName').textContent=s.file?.name||s.heading||s.place
 $('videoOpts').hidden=!v;$('fitLabel').hidden=!s.el
 $('goTime').max=d;$('cutLen').value=round(s.len);$('cutSpeed').value=s.rate||1;$('cutSource').value=round(s.sourceIn||0)
 $('undoCut').disabled=locked||!past.length;$('redoCut').disabled=locked||!future.length;$('dropCut').disabled=locked||scenes.length<2
 for(const [id,k] of Object.entries(controls))$(id).value=s[k]??defaults[k]??round(s.len)
 for(const [,k,,a,b,f=1] of sliders){$('adj'+k).value=Math.round((s[k]??defaults[k])*f);$('val'+k).textContent=$('adj'+k).value+'%'}
}
function change(fn){stop();save();fn(current());t=Math.min(t,current().at+current().len-.00001);layout(sel,false)}
for(const [host,k,label,min,max,f=1] of sliders){
 const l=document.createElement('label');l.className='sliderCut'
 l.innerHTML=label+'<input type="range" min="'+min+'" max="'+max+'" id="adj'+k+'"><output id="val'+k+'"></output>';$(host).append(l)
 let editing=false
 $('adj'+k).oninput=e=>{if(!editing){stop();save();editing=true}current()[k]=+e.target.value/f;$('val'+k).textContent=e.target.value+'%';draw()}
 $('adj'+k).onchange=()=>{editing=false;build();sync()}
}
for(const [id,k] of Object.entries(controls))$(id).onchange=e=>change(s=>{
 const v=e.target.value
 if(k==='startText')s[k]=bound(+v,0,Math.max(0,(s.endText??s.len)-.01))
 else if(k==='endText')s[k]=bound(+v,(s.startText||0)+.01,s.len)
 else s[k]=v
})
$('resetCut').onclick=()=>change(s=>Object.assign(s,defaults))
function resize(s,len){
 s.len=len
 if(s.startText>=len)s.startText=0
 if(s.endText!=null)s.endText=Math.min(len,s.endText)
}
$('cutLen').onchange=e=>change(s=>{
 let max=s.el?.play?s.el.duration/(s.rate||1)-(s.sourceIn||0)/(s.rate||1):3600
 resize(s,bound(+e.target.value,.05,Math.max(.05,max)))
})
$('cutSource').onchange=e=>change(s=>{s.sourceIn=bound(+e.target.value,0,Math.max(0,s.el.duration-.05*(s.rate||1)));resize(s,Math.min(s.len,(s.el.duration-s.sourceIn)/(s.rate||1)))})
$('cutSpeed').onchange=e=>change(s=>{let r=+e.target.value,ratio=(s.rate||1)/r;s.rate=r;if(s.startText)s.startText*=ratio;if(s.endText!=null)s.endText*=ratio;resize(s,s.len*ratio)})
function cut(kind){
 stop();const s=current(),at=t-s.at
 if(Jax.get(s))return msg('Remova a fala em Voz Jax antes de cortar esta cena.')
 if(at<.05||s.len-at<.05)return msg('Posicione a agulha dentro do clipe, a pelo menos 0,05 s das bordas.')
 save()
 const left={...s,len:at},right={...s,len:s.len-at,sourceIn:(s.sourceIn||0)+at*(s.rate||1),sound:'Sem efeito',entry:'none'}
 window.Production?.splitKeys(s,left,right,at)
 if(s.overlay){
 const a=s.startText||0,b=s.endText??s.len
 if(a>=at)left.overlay='';else left.endText=Math.min(at,b)
 if(b<=at)right.overlay='';else{right.startText=Math.max(0,a-at);right.endText=b-at}
 }
 if(s.bankLayers){left.bankLayers=s.bankLayers.filter(l=>l.delay<at);right.bankLayers=s.bankLayers.filter(l=>l.delay>=at).map(l=>({...l,delay:l.delay-at}))}
 if(kind==='split'){scenes.splice(sel,1,left,right);layout(sel+1)}
 else{scenes[sel]=kind==='in'?right:left;layout()}
}
$('splitCut').onclick=()=>cut('split');$('trimIn').onclick=()=>cut('in');$('trimOut').onclick=()=>cut('out')
$('dropCut').onclick=()=>{if(scenes.length>1){save();$('del').click()}}
$('cloneCut').onclick=()=>{save();$('copy').click()}
for(const id of ['prev','next','add','card'])$(id).addEventListener('click',()=>{if(enabled)save()},true)
for(const id of ['loadProject','media'])$(id).addEventListener(id==='media'?'change':'click',()=>{past=[];future=[]},true)
window.addEventListener('resize',build)
function before(s,w,h){
 g.save()
 window.Production?.transform(s,w,h)
 const z=(s.scale??100)/100*(1+(s.push||0)*Math.max(0,Math.min(1,(t-s.at)/s.len)))
 g.translate(w*(.5+(s.panX||0)/100),h*(.5+(s.panY||0)/100));g.scale(z,z);g.translate(-w/2,-h/2)
 if(s.bright!=null||s.sat!=null||s.contrast!=null)g.filter='brightness('+(s.bright??100)+'%) contrast('+(s.contrast??100)+'%) saturate('+(s.sat??100)+'%)'
}
function after(s,u,w,h){
 g.restore();g.save()
 if(s.overlay&&u>=(s.startText||0)&&u<(s.endText??s.len)){
 const a=Math.min(1,(u-(s.startText||0))/.32),sz=Math.min(w,h)*(s.sizeText||7)/100
 g.font='800 '+sz+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
 const y=h*(s.yText||22)/100+(s.motion==='rise'?(1-a)*sz:0)
 g.globalAlpha=s.motion?a:1;g.strokeStyle='#09091cdd';g.lineWidth=sz*.11;g.strokeText(s.overlay,w/2,y,w*.9);g.fillStyle=s.ink||'#fff';g.fillText(s.overlay,w/2,y,w*.9)
 }
 const p=Math.min(1,u/Math.min(.4,s.len/2))
 if(p<1&&['fade','flash','wipe'].includes(s.entry)){g.globalAlpha=s.entry==='wipe'?1:1-p;g.fillStyle=s.entry==='flash'?'white':'black';g.fillRect(s.entry==='wipe'?p*w:0,0,w,h)}
 g.restore()
}
return {build,sync,tick,before,after}
})()
