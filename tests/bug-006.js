// BUG-006: troca de expressões no mesmo rosto, sem depender de uma GPU.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const dist = process.env.APP_DIR || path.join(__dirname, '..', 'dist')
const person = {face:0, size:1, skin:'#ddaa88', hair:'#332211', shirt:'#7733aa', pants:'#202030'}
const scene = {place:'Sala', time:'Dia', who:0, act:'Parar', shot:'Média', angle:0, duo:true}
const context = vm.createContext({
  THREE:require(path.resolve(dist,'three.min.js')),
  document:{createElement:()=>({getContext:()=>null})},
  people:[person,{...person}], scene
})
vm.runInContext(fs.readFileSync(path.join(dist,'world.js'),'utf8'),context)
// Executa a animação real até o desenho e inspeciona as malhas do rosto.
vm.runInContext('software=()=>{}',context)
function frame(mood){
  scene.emotion19=mood
  return vm.runInContext('frame3(scene,0,0,1280,720);head',context)
}
const corners=h=>h.children.filter(m=>Math.abs(m.position.x)===.115 && m.position.z===.47)
const lights=h=>h.children.filter(m=>Math.abs(m.position.x)===.235 && m.position.z===.49)
const initial=frame()
assert.equal(corners(initial).length,2)
assert.equal(lights(initial).length,2)
for(const [mood,y] of [['Do elenco',.062],['Raiva',-.008],['Espanto',null],
                      ['Tristeza',-.008],['Sono',null],['Alegria',.062],
                      ['Sono',null],['Do elenco',.062]]){
  const h=frame(mood)
  assert.equal(h===initial,true,'A mesma cabeça deve ser reutilizada')
  for(const m of corners(h)){
    assert.equal(m.visible,y!==null,mood+' • visibilidade do canto')
    if(y!==null)assert.equal(m.position.y,y,mood+' • altura do canto')
  }
  for(const m of lights(h))assert.equal(m.visible,mood!=='Sono',mood+' • brilho')
}
for(const face of [1,2]){
  person.face=face
  const h=frame('Sono')
  assert.equal(corners(h).length,0)
  assert.equal(lights(h).length,2)
  assert.ok(lights(h).every(m=>!m.visible))
  assert.ok(lights(frame('Do elenco')).every(m=>m.visible))
}
console.log('OK BUG-006 • seis expressões, três rostos e restauração após Sono')
