const T=THREE,world=new T.Scene(),cam=new T.PerspectiveCamera(42,16/9,.08,100),cube=new T.BoxGeometry(),mats=new Map()
let renderer,cache='',actor,arms,legs,head,mouth,car,env,other
try{renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})}catch{}
function group(parent,x=0,y=0,z=0){let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
function box(o,x,y,z,w,h,d,color){
 if(!mats.has(color))mats.set(color,new T.MeshLambertMaterial({color}))
 let m=new T.Mesh(cube,mats.get(color));m.position.set(x,y,z);m.scale.set(w,h,d);o.add(m);return m
}
function person(a,main){
let o=group(world),h=group(o,0,1.96),A=[],L=[],k=a.skin,b=a.shirt,f=a.hair
box(o,0,1.34,0,.91,.87,.52,b);box(o,0,1.32,.269,.28,.27,.035,'#fff2ac').rotation.z=.78
box(o,0,.99,0,.94,.12,.54,'#263752')
box(h,0,.26,0,1,.89,.91,k);box(h,0,.76,0,1.12,.29,1.01,f);box(h,-.27,.57,.46,.58,.21,.13,f);box(h,.37,.65,.44,.27,.28,.16,f)
for(let q of [-1,1]){
box(h,q*.49,.34,-.11,.13,.57,.75,f)
box(h,q*.235,.28,.465,.095,.16,.042,'#201928').userData.eye=true
box(h,q*.235,.32,.49,.034,.039,.02,'white').userData.eyeShine=true
let brow=box(h,q*.24,.45,.47,.18,.045,.04,f);brow.userData.brow=q;brow.rotation.z=q*(a.face==1?.37:-.07)
let l=group(o,q*.233,.95);L.push(l);box(l,0,-.38,0,.435,.8,.45,a.pants);box(l,0,-.82,.06,.44,.25,.61,'#f9fafc');box(l,0,-.9,.06,.45,.08,.62,'#24304a')
let r=group(o,q*.66,1.74);A.push(r);box(r,0,-.18,0,.355,.5,.49,b);box(r,0,-.61,0,.34,.43,.42,k)
if(a.acc==1){box(h,q*.24,.28,.51,.41,.26,.07,'#171933');box(h,q*.28,.32,.55,.19,.04,.02,'#93cef0');box(h,0,.29,.51,.13,.05,.05,'#101126')}
if(a.acc==2)box(h,q*.58,.29,0,.19,.47,.5,b)
if(a.face==0)box(h,q*.115,.062,.47,.06,.07,.04,'#382030').userData.mouthCorner=true
}
if(a.acc==2)box(h,0,.94,0,1.21,.11,.35,b)
let m=box(h,0,.027,.47,a.face==1?.14:.22,a.face==1?.16:.05,.05,'#382030')
o.scale.setScalar(+a.size)
if(main){actor=o;arms=A;legs=L;head=h;mouth=m}return o
}
function create(s,a){
world.clear();let night=s.time=='Noite',inside=s.place=='Sala',school=s.place=='Escola',sky=night?'#292c69':s.time=='Tarde'?'#ffb193':'#83d6ff'
world.background=new T.Color(sky);world.fog=new T.Fog(sky,14,49)
env=group(world);let B=(...args)=>box(env,...args)
world.add(new T.HemisphereLight(night?0xa7baff:0xffffff,0xffe1d0,night?1.1:1.95))
let sun=new T.DirectionalLight(night?0xc7dbff:0xfff2d9,1.92);sun.position.set(-6,10,6);world.add(sun)
car=null
if(inside){
B(0,-.13,0,20,.25,20,'#d7a073');B(0,3,-5,20,7,.26,'#f4deb8');B(0,2.9,-4.8,7,3,.15,'#7f452a');B(0,2.9,-4.68,6.7,2.75,.14,'#24615b')
for(let i=0;i<6;i++)B(-2.4+i*.75,3+Math.sin(i)*.3,-4.57,.46,.055,.1,'#eefff5').rotation.z=i
for(let x of [-6,-3,0,3,6]){B(x,.93,-2.8,2,.16,1.1,'#b76238');for(let q of [-1,1])B(x+q*.75,.46,-2.8,.12,.94,.8,'#384764');B(x,1.07,-2.8,.7,.11,.46,'#488ccc');B(x,1.14,-2.8,.7,.04,.46,'white')}
}else{
B(0,-.26,0,90,.4,90,'#7eca81');B(0,-.08,0,80,.16,4,'#dfcfbd');B(0,-.065,-4.5,90,.1,5,'#46506b')
for(let x=-27;x<28;x+=3)B(x,0,-4.6,1.6,.04,.13,'#ffe5ac')
for(let i=-4;i<=4;i++){
let x=6*i,h=i==0?+s.floors:4+Math.abs(i*7+1)%5,col=school?'#e88250':i==0?s.city:['#7460b4','#38acba','#e76072','#f2a243','#768ede'][(i+5)%5]
B(x,h/2,-11,5.93,h,5,col);B(x,h,-11,6.05,.32,5.2,'#fcf3db');B(x,1.15,-8.4,1.36,2.3,.28,'#31415d')
for(let j of [-2,-1,1,2])for(let y=1.4;y<h-.3;y+=1.7)B(x+j*1.08,y,-8.43,.76,1.03,.22,night?'#ffdc89':'#b2ecff')
B(x,2.5,-8,5.6,.2,1.36,'#fff0ce')
if(school&&i==0){B(0,4.54,-8.25,1.26,1.26,.3,'white');B(0,4.72,-8.06,.09,.48,.1,'#263754');B(.18,4.53,-8.06,.4,.09,.1,'#263754')}
B(x,6,-21,5.4,12+Math.sin(i*28)*9,6,'#8193cb')
}
if(s.trees)for(let x of [-10,-5,5,10]){B(x,1,-1.37,.43,2,.45,'#884e34');B(x,2.36,-1.37,1.95,1.85,1.93,'#299760');B(x+.2,3.38,-1.37,1.47,1.1,1.46,'#74cb58')}
for(let x of [-3.6,3.6]){B(x,1.65,-1.7,.12,3.3,.12,'#343761');B(x,3.34,-1.7,.49,.66,.49,'#fff3ac');B(x,3.7,-1.7,.7,.15,.7,'#343761')}
if(s.place=='Praça'){for(let x of [-3,3]){B(x,.46,-.73,2,.17,.65,'#b56242');B(x,.92,-1,2,.59,.13,'#b56242');for(let q of [-.8,.8])B(x+q,.22,-.73,.12,.45,.52,'#333453')}}
car=group(world,0,0,-3.4);car.visible=s.traffic;box(car,0,.6,0,3.3,.71,1.47,'#f94359');box(car,0,1.19,0,1.94,.66,1.37,'#36426d');box(car,0,1.54,0,2,.12,1.37,'#ffad42')
for(let q of [-1,1])box(car,q*1.08,.35,.68,.68,.68,.27,'#202637')
}
person(a,true);other=person(people.find(v=>v!==a)||a,false);other.visible=s.duo;other.position.set(1.38,0,-.52);other.rotation.y=-.55
}
let fitted='',fit=1
const mate=a=>people.find(v=>v!==a)||a,walkX=(s,p)=>(s.duo?-.94:0)+(s.act=='Andar'?(p-.5)*3:0)
function aim(s,a,p,w,h){
let close=s.shot=='Close',orbit=s.shot=='Órbita',walk=s.act=='Andar',jump=s.act=='Pular',both=s.duo&&(!close||s.pair)
let angle=(orbit?Math.max(-32,Math.min(32,+s.angle)):+s.angle)*Math.PI/180+(orbit?(p-.5)*1.5:0),r=(close?3.3:s.shot=='Geral'?9:6.1)*(w<h?(both&&!close?2.05:1.35):1)*(s.shot=='Aproximar'?1-.28*p:1)*fit
if(both&&walk&&w<h)r*=1.3;if(jump)r*=1.24
let x=!both?walkX(s,p):close?(walkX(s,p)+1.38)/2:0,y=(close?2.15:1.54)*a.size+(jump?.73:0)
cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.set(x+Math.sin(angle)*r,y+.6+r*.082,Math.cos(angle)*r);cam.lookAt(x,y,0);cam.updateMatrixWorld()
}
// Confere a cena toda de uma vez: um único afastamento por cena evita que a câmera trema.
function framed(s,a,w,h){
let close=s.shot=='Close',jump=s.act=='Pular',arms=jump||['Acenar','Comemorar','Dançar','Aplaudir'].includes(s.act),v=new T.Vector3()
for(let k=0;k<=8;k++){let p=k/8;aim(s,a,p,w,h)
let boxes=[[walkX(s,p),0,a.size,jump?1.42:0,arms&&!close?1.5:.95]]
if(s.duo&&(!close||s.pair))boxes.push([1.38,-.52,mate(a).size,0,.95])
for(let [x,z,size,up,wide] of boxes)for(let q of [-1,1])for(let e of [-1,1])for(let top of [0,1]){
v.set(x+q*wide*size,top?3.02*size+up:close?1.74*size:0,z+e*.75*size).project(cam)
if(Math.abs(v.x)*(1+(s.push||0))>.98||v.y*(1+(s.push||0))>.98||v.y*(1+(s.push||0))< -.98&&s.shot!='Aproximar')return false}}
return true
}
function frame3(s,p,u,w,h){
let a=people[s.who]||people[0],key=JSON.stringify([s.place,s.time,s.duo,s.who,s.city,s.trees,s.traffic,s.floors,people])
if(cache!==key){cache=key;create(s,a)}
let walk=s.act=='Andar',wave=s.act=='Acenar',jump=s.act=='Pular',talk=s.act=='Falar',phase=u*8,side=s.duo?-.94:0
actor.visible=s.act!='Sumir'||p<.72
actor.position.set(side+(walk?(p-.5)*3:0),jump?4*p*(1-p)*1.42:0,0)
actor.rotation.y=walk?1.2:s.duo?.55:.19*Math.sin(u*2)
legs.forEach((l,i)=>{l.rotation.x=walk?Math.sin(phase+i*Math.PI)*.52:0;arms[i].rotation.x=-l.rotation.x;arms[i].rotation.z=wave&&i?2.45+.38*Math.sin(phase):jump?(i?1:-1)*1.6:0})
head.rotation.x=.05*Math.sin(phase*.6);mouth.scale.y=talk?.06+.15*Math.abs(Math.sin(phase*1.7)):a.face==1?.16:.05
head.rotation.y=head.rotation.z=actor.rotation.z=0
const mood=s.emotion19||'Do elenco', beat=Math.sin(phase)
for(const part of head.children){
 if(part.userData.eyeShine)part.visible=mood!=='Sono'
 if(part.userData.mouthCorner){
  part.visible=mood!=='Espanto'&&mood!=='Sono'
  part.position.y=(mood==='Raiva'||mood==='Tristeza')?-.008:.062
 }
 if(part.userData.eye)part.scale.y=mood==='Sono'?.025:mood==='Alegria'?.085:mood==='Espanto'?.21:.16
 if(part.userData.brow)part.rotation.z=part.userData.brow*({Raiva:.48,Tristeza:-.46,Alegria:.16,Espanto:.32,Sono:-.19}[mood]??(a.face==1?.37:-.07))
}
mouth.scale.x=mood==='Espanto'?.13:mood==='Alegria'?.32:a.face==1?.14:.22
if(mood==='Espanto')mouth.scale.y=.19
if(mood==='Tristeza'||mood==='Sono')head.rotation.x=.23
if(s.lip19){let amp=Jax.amplitude(s.at+u);mouth.scale.y=.038+Math.min(.21,Math.max(0,amp-.8)*.026)}
if(s.act==='Concordar')head.rotation.x=.26*beat
if(s.act==='Negar')head.rotation.y=.55*beat
if(s.act==='Dançar'){actor.rotation.z=.095*beat;head.rotation.z=-.18*beat;arms.forEach((v,i)=>v.rotation.z=(i?1:-1)*(1+.45*beat))}
if(s.act==='Aplaudir')arms.forEach((v,i)=>{v.rotation.x=-1.15;v.rotation.y=(i?-1:1)*(.4+.39*Math.cos(phase*2))})
else arms.forEach(v=>v.rotation.y=0)
if(s.act==='Comemorar')arms.forEach((v,i)=>v.rotation.z=(i?1:-1)*(2.35+.22*beat))
if(car)car.position.x=24*p-12
other.visible=s.duo&&(s.shot!='Close'||s.pair)
shadows19(s)
let fitKey=JSON.stringify([s.shot,s.act,s.angle,s.duo,s.pair,s.push,a.size,mate(a).size,w,h])
if(fitted!==fitKey){fitted=fitKey;fit=1;while(fit<4&&!framed(s,a,w,h))fit*=1.03}
aim(s,a,p,w,h)
if(renderer){let f=$('eco').checked&&!locked?.5:1;if(renderer.domElement.width!=w*f||renderer.domElement.height!=h*f)renderer.setSize(w*f,h*f,false);renderer.render(world,cam);g.drawImage(renderer.domElement,0,0,w,h)}
else software(w,h)
}
let raster=document.createElement('canvas'),rg=raster.getContext('2d'),depth,buf
function software(w,h){
let scale=$('eco').checked&&!locked?.5:1,W=w*scale,H=h*scale
if(raster.width!=W||raster.height!=H){raster.width=W;raster.height=H;buf=rg.createImageData(W,H);depth=new Float32Array(W*H)}
let pixels=new Uint32Array(buf.data.buffer),paint=k=>0xff000000|((k&255)<<16)|(k&65280)|(k>>16)
pixels.fill(paint(world.background.getHex()));depth.fill(1)
world.updateMatrixWorld();cam.updateMatrixWorld();let vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
function poly(q,col){
let lo=Math.max(0,Math.ceil(Math.min(...q.map(p=>p.y)))),hi=Math.min(H,Math.ceil(Math.max(...q.map(p=>p.y))))
for(let y=lo;y<hi;y++){
let left=Infinity,right=-Infinity,zl,zr
for(let j=0;j<q.length;j++){let a=q[j],b=q[(j+1)%q.length];if((a.y<=y)==(b.y<=y))continue
let f=(y-a.y)/(b.y-a.y),x=a.x+(b.x-a.x)*f,z=a.z+(b.z-a.z)*f
if(x<left){left=x;zl=z}if(x>right){right=x;zr=z}}
if(left>=right)continue
let x=Math.max(0,Math.ceil(left)),end=Math.min(W,Math.ceil(right)),dz=(zr-zl)/(right-left),z=zl+(x-left)*dz
for(let i=y*W+x;x<end;x++,i++,z+=dz)if(z<depth[i]){depth[i]=z;pixels[i]=col}
}}
world.traverseVisible(o=>{if(!o.isMesh||o.userData.shade)return
let m=new T.Matrix4().multiplyMatrices(vp,o.matrixWorld),v=Array.from({length:8},(_,i)=>new T.Vector4((i&1)-.5,((i>>1)&1)-.5,(i>>2)-.5,1).applyMatrix4(m))
if(v.every(p=>p.w<.08)||v.every(p=>p.x>p.w)||v.every(p=>p.x< -p.w))return
;[[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]].forEach((ids,j)=>{
let q=[]
for(let n=0;n<4;n++){let a=v[ids[n]],b=v[ids[(n+1)%4]];if(a.w>=.08)q.push(a);if((a.w>=.08)!=(b.w>=.08))q.push(a.clone().lerp(b,(.08-a.w)/(b.w-a.w)))}
if(q.length<3)return
let pts=q.map(p=>({x:(1+p.x/p.w)*W/2,y:(1-p.y/p.w)*H/2,z:p.z/p.w})),[a,b,c]=pts
if((b.x-a.x)*(c.y-a.y)>=(b.y-a.y)*(c.x-a.x))return
let light=current().time=='Noite'?.58:1
poly(pts,paint(o.material.color.clone().multiplyScalar(light*[.65,1,.8,.65,1.25,.6][j]).getHex()))})})
shadeRaster(W,H);rg.putImageData(buf,0,0);g.drawImage(raster,0,0,w,h)
}

// Sombras radiais no plano do chão. Os dois renderizadores usam os mesmos centros.
const footprints=[]
let shadowMap,shadowPlane
function shadows19(s){
 const strength=s.shadow19?(s.strength19??55)/100:0
 if(!strength&&!footprints.length)return
 let n=0
 function spot(x,z,rx,rz,opacity){
  if(!strength||!opacity)return
  let item=footprints[n++]
  if(!item){
   if(!shadowMap){
    const tex=document.createElement('canvas');tex.width=tex.height=96
    const pen=tex.getContext('2d'),grad=pen.createRadialGradient(48,48,0,48,48,48)
    grad.addColorStop(0,'#150e20');grad.addColorStop(1,'#150e2000');pen.fillStyle=grad;pen.fillRect(0,0,96,96)
    shadowMap=new T.CanvasTexture(tex);shadowPlane=new T.PlaneGeometry(2,2)
   }
   const mesh=new T.Mesh(shadowPlane,new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
   mesh.rotation.x=-Math.PI/2;mesh.userData.shade=true
   item={mesh};footprints.push(item)
  }
  const m=item.mesh
  if(m.parent!==world)world.add(m)
  m.visible=true;m.position.set(x,.012,z);m.scale.set(rx,rz,1);m.material.opacity=opacity*strength
 }
 if(strength){
  for(const obj of [actor,other])if(obj.visible){
   const {x,y,z}=obj.position,k=obj.scale.x
   spot(x+.27*k,z-.18,1.32*k,.79*k,.61/(1+y));spot(x,z,.75*k,.49*k,.88*Math.max(0,1-y))
  }
  if(car?.visible)spot(car.position.x,-3.4,2.45,1.1,.93)
  if(s.place==='Sala'){for(let x=-6;x<=6;x+=3)spot(x,-2.8,1.55,.95,.7)}
  else{
   if(s.trees)for(const x of [-10,-5,5,10]){spot(x,-1.37,.65,.6,.85);spot(x+.45,-1.5,2,1,.48)}
   if(s.place==='Praça')for(const x of [-3,3])spot(x,-.73,1.42,.65,.82)
   for(const x of [-3.6,3.6])spot(x,-1.7,.49,.38,.8)
  }
 }
 for(;n<footprints.length;n++)footprints[n].mesh.visible=false
}
function shadeRaster(W,H){
 if(!footprints.some(f=>f.mesh.visible))return
 // Reconstrói a posição do pixel visível para sombrear só o piso, sem pintar os pés.
 const inv=new T.Matrix4().multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse).elements
 for(const {mesh:m} of footprints)if(m.visible){
  const {x,z}=m.position,rx=m.scale.x,rz=m.scale.y
  let pts=[-1,1].flatMap(a=>[-1,1].map(b=>new T.Vector3(x+a*rx,0,z+b*rz).project(cam)))
  if(pts.some(p=>p.z>1||p.z< -1))continue
  const xs=pts.map(p=>(1+p.x)*W/2),ys=pts.map(p=>(1-p.y)*H/2)
  const l=Math.max(0,Math.floor(Math.min(...xs))),r=Math.min(W,Math.ceil(Math.max(...xs))),bot=Math.min(H,Math.ceil(Math.max(...ys)))
  for(let j=Math.max(0,Math.floor(Math.min(...ys)));j<bot;j++)for(let i=l;i<r;i++){
   const k=j*W+i,X=i*2/W-1,Y=1-j*2/H,Z=depth[k],q=1/(inv[3]*X+inv[7]*Y+inv[11]*Z+inv[15])
   const at=a=>(inv[a]*X+inv[a+4]*Y+inv[a+8]*Z+inv[a+12])*q
   if(Math.abs(at(1))>.08)continue
   const dist=Math.hypot((at(0)-x)/rx,(at(2)-z)/rz)
   if(dist<1)for(let a=0;a<3;a++)buf.data[k*4+a]*=1-(1-dist)*m.material.opacity*.9
  }
 }
}
