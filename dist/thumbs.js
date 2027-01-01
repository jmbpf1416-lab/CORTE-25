const Thumbs = (() => {
  const modal = $('thumbDialog'), canvas = $('thumbCanvas')
  const brandPic = $('thumbBrandPic'), download = $('thumbDownload')
  const art = ThumbArt
  const defaults = () => ({position:'start',size:100,dx:0,dy:0,zoom:100,x:50,y:50,fit:false})
  const view = () => state.tall ? state.short : state.video
  const scale = () => state.resolution === '4k' ? 3 : 1.5
  const theme = () => art.channels[active]
  let state = null, picture = null, drag = null, move = null
  let marking=false
  let request = 0, ready = false, saving = false
  const pressed = (id,on) => $(id).setAttribute('aria-pressed',String(on))
  function hint(text, error=false) {
    $('thumbNote').textContent = text
    $('thumbNote').classList.toggle('error', error)
  }
  function details() {
    const dimensions = art.size(state.tall,scale()).join(' × ')
    hint(dimensions + ' px · ' + state.type.toUpperCase() + '  •  A thumb é salva junto com o projeto.')
  }
  function captureTitle() {
    const scene = current()
    return (scene.heading || scene.line || scene.note || '').trim().slice(0,80)
  }
  function suggestion() {
    const name = read('project').trim()
    if (name && name!==titles[active]) return name.slice(0,80)
    return captureTitle() || theme().sample
  }
  function initial() {
    return {
      title:suggestion(), tag:theme().name, color:theme().accent, source:'brand', asset:null,
      video:defaults(), short:defaults(), tall:c.height>c.width, type:'png', resolution:'hd'
    }
  }

  // Só dados clonáveis entram no IndexedDB. Projetos antigos continuam válidos.
  function snapshot(saved=false) {
    return saved && state ? {...state,editedTitle:true,editedAspect:true} : state
  }
  function restore(data) { state = data || null }

  function paint() {
    if (!ready || !picture || !modal.open) return
    move = art.render(canvas,state,picture,theme())
    const v=view(),end=v.position==='end',brand=state.source==='brand'
    const [x,y,r,b]=move.rect||[0,0,0,0], [cx,cy]=v.focus||(brand?(state.tall?[.5,end?.28:.72]:[end?.27:.73,.5]):[.5,.47])
    $('anchor19').value=v.anchor||''
    $('risk19').textContent=marking?'Toque no centro do rosto ou objeto.':r>cx-.17&&x<cx+.17&&b>cy-.19&&y<cy+.19?'O título pode cobrir a área '+(v.focus?'marcada.':'estimada. Marque o assunto para ajustar.'):''
    if(v.focus||marking){let pen=canvas.getContext('2d');pen.save();pen.strokeStyle='#ffcf79';pen.lineWidth=3;pen.setLineDash([8,6]);pen.strokeRect((cx-.17)*canvas.width,(cy-.19)*canvas.height,.34*canvas.width,.38*canvas.height);pen.restore()}
    canvas.setAttribute('aria-label','Prévia da thumb de '+theme().name+' — '+state.title)
    details()
  }
  function showColor() {
    $('thumbColor').value = state.color
    const chips = [...$('thumbSwatches').children]
    for (const b of chips) b.setAttribute('aria-pressed',String(b.value===state.color))
    const picker = $('thumbColor').parentElement
    const custom = !chips.some(b=>b.value===state.color)
    picker.classList.toggle('selected',custom)
    picker.style.background = custom ? state.color : ''
  }
  function palette() {
    $('thumbSwatches').replaceChildren()
    for (const [color,name] of [[theme().accent,'Cor do canal'],['#ffcb29','Amarelo'],['#ff5d61','Coral'],['#68fcb6','Verde'],['#ffffff','Branco']]) {
      let b = document.createElement('button')
      b.style.background = color
      b.value = color
      b.setAttribute('aria-label',name)
      b.title = name
      b.onclick = () => {state.color = color; showColor(); paint()}
      $('thumbSwatches').append(b)
    }
    showColor()
  }
  function showOptions() {
    pressed('thumbTall',state.tall)
    pressed('thumbWide',!state.tall)
    pressed('thumbBrand',state.source==='brand')
    pressed('thumbFrame',state.source==='frame')
    pressed('thumbImport',state.source==='photo')
    const pos = $('thumbPosition')
    pos.options[0].text = state.tall ? 'Topo' : 'Esquerda'
    pos.options[2].text = state.tall ? 'Base' : 'Direita'
    pos.value = view().position
    $('thumbPhotoTools').hidden = state.source==='brand'
    $('thumbCrop').hidden = $('thumbFit').checked = view().fit
    for (const key of ['x','y','zoom','size']) {
      $('thumb'+key[0].toUpperCase()+key.slice(1)).value = view()[key]
    }
    $('thumbPercent').value = view().size+'%'
  }
  function updateButtons() {
    download.disabled = !ready || saving
    download.lastChild.textContent = saving ? 'Preparando…' : 'Baixar thumb'
  }
  function asBlob(target, mime) {
    return new Promise((resolve,reject) => {
      target.toBlob(blob => blob ? resolve(blob) : reject(new Error('Falha na imagem')),mime,.94)
    })
  }
  async function decode(blob) {
    const image = new Image()
    const url = URL.createObjectURL(blob)
    try {
      image.src = url
      await image.decode()
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('Imagem vazia')
      return image
    } finally { URL.revokeObjectURL(url) }
  }
  async function background(source, file=null, restoreSaved=false) {
    const id = ++request
    ready = false
    updateButtons()
    hint('Preparando a imagem…')
    try {
      if (source==='frame' && !restoreSaved) {
        if (current()?.el?.seeking) throw new Error('O vídeo está mudando de quadro.')
        file = await asBlob(c,'image/png')
      }
      const [image] = await Promise.all([
        source==='brand' ? brandPic.decode().then(()=>brandPic) : decode(file),
        document.fonts.load(art.font(100)).catch(()=>{})
      ])
      if (id!==request || !modal.open) return
      if (!restoreSaved) {
        for (const item of [state.short,state.video]) {
          Object.assign(item,{x:50,y:50,zoom:100,fit:false})
        }
      }
      state.source = source
      state.asset = file
      picture = image
      ready = true
      showOptions()
      paint()
    } catch {
      if (id!==request || !modal.open) return
      ready = !!picture
      hint(source==='frame' ? 'Não consegui capturar o quadro. Pause o vídeo e tente novamente.' :
        'Não consegui abrir essa imagem. Escolha outro fundo ou uma foto em JPG ou PNG.',true)
    } finally {
      if (id===request) updateButtons()
    }
  }
  function still() {
    const el = $('thumbStill'), ctx = el.getContext('2d')
    const factor = Math.min(el.width/c.width,el.height/c.height)
    ctx.clearRect(0,0,el.width,el.height)
    ctx.drawImage(c,(el.width-c.width*factor)/2,(el.height-c.height*factor)/2,c.width*factor,c.height*factor)
  }
  function open() {
    if (locked || modal.open) return
    stop()
    $('exported').pause()
    picture = drag = move = null
    state ||= initial()
    if (!state.editedTitle) state.title = suggestion()
    if (!state.editedAspect) state.tall = c.height>c.width
    $('thumbChannel').textContent = theme().name
    $('thumbTitle').value = state.title
    $('thumbTag').value = state.tag
    $('thumbResolution').value = state.resolution
    $('thumbType').value = state.type
    $('thumbFromScene').hidden = !captureTitle()
    brandPic.src = 'thumbs/'+theme().file+'.jpg'
    ;[canvas.width,canvas.height] = art.size(state.tall)
    still()
    if (current()?.el?.seeking) current().el.addEventListener('seeked',still,{once:true})
    palette()
    showOptions()
    modal.showModal()
    modal.querySelector('.thumbBody').scrollTop = 0
    background(state.source,state.asset,true)
  }
  $('openThumb').onclick = open
  $('thumbClose').onclick = () => modal.close()
  modal.onclose = () => {
    marking=false;if (modal.open) return
    request++
    picture = drag = move = null
    ready = false
  }
  $('thumbBrand').onclick = () => background('brand')
  $('thumbFrame').onclick = () => background('frame')
  $('thumbImport').onclick = () => $('thumbFile').click()
  $('thumbFile').onchange = event => {
    const file = event.target.files[0]
    event.target.value = ''
    if (file) background('photo',file)
  }
  function format(tall) {
    state.tall = tall
    state.editedAspect = true
    drag = null
    showOptions()
    paint()
  }
  $('thumbWide').onclick = () => format(false)
  $('thumbTall').onclick = () => format(true)
  $('thumbTitle').oninput = () => {
    state.title = read('thumbTitle')
    state.editedTitle = true
    paint()
  }
  $('thumbFromScene').onclick = () => {
    $('thumbTitle').value = captureTitle()
    $('thumbTitle').oninput()
  }
  $('thumbTag').oninput = () => {state.tag = read('thumbTag'); paint()}
  $('thumbColor').oninput = () => {state.color = read('thumbColor'); showColor(); paint()}
  $('thumbFit').onchange = () => {view().fit = read('thumbFit'); showOptions(); paint()}
  for (const key of ['x','y','zoom','size']) {
    const control = $('thumb'+key[0].toUpperCase()+key.slice(1))
    control.oninput = () => {
      view()[key] = Number(control.value)
      $('thumbPercent').value = view().size+'%'
      paint()
    }
  }
  function position(name) {
    Object.assign(view(),{position:name,dx:0,dy:0})
    showOptions()
    paint()
  }
  $('thumbPosition').onchange = () => position(read('thumbPosition'))
  $('thumbRecenter').onclick = () => position('start')
  $('thumbResolution').onchange = () => {state.resolution = read('thumbResolution'); paint()}
  $('thumbType').onchange = () => {state.type = read('thumbType'); paint()}

  $('anchor19').onchange=()=>{view().anchor=read('anchor19');view().dy=0;paint()}
  $('mark19').onclick=()=>{marking=!marking;paint()}
  $('clear19').onclick=()=>{marking=false;delete view().focus;paint()}
  canvas.onpointerdown = e => {
    if(marking&&ready){const r=canvas.getBoundingClientRect();view().focus=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];marking=false;paint();return}
    if (!ready || !move || !e.isPrimary || e.button!==0) return
    const rect = canvas.getBoundingClientRect()
    drag = {...move, id:e.pointerId, x:e.clientX, y:e.clientY, sx:canvas.width/rect.width, sy:canvas.height/rect.height}
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = e => {
    if (!drag || drag.id!==e.pointerId) return
    view().dx = drag.dx+(e.clientX-drag.x)*drag.sx
    view().dy = drag.dy+(e.clientY-drag.y)*drag.sy
    paint()
  }
  canvas.onlostpointercapture = () => {drag = null}

  download.onclick = async () => {
    if (!ready || saving) return
    const id = request, output = document.createElement('canvas')
    const type = state.type, short = state.tall
    const slug = norm(read('project') || theme().name).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,56)
    const filename = (slug || theme().file)+'-thumb-'+(short?'short':'video')+'.'+type
    saving = true
    updateButtons()
    try {
      art.render(output,state,picture,theme(),scale())
      const file = await asBlob(output,type==='jpg'?'image/jpeg':'image/png')
      if (id!==request || !modal.open) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = filename
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(()=>URL.revokeObjectURL(link.href),60000)
      hint('Download iniciado · '+output.width+' × '+output.height+' px · '+type.toUpperCase())
    } catch {
      if (id===request) hint('Não foi possível baixar. Tente JPG em Full HD.',true)
    } finally {
      output.width = output.height = 1
      saving = false
      updateButtons()
    }
  }
  function openLink() {
    const prefix = '#thumbs-'
    if (locked || !location.hash.startsWith(prefix)) return
    const index = art.channels.findIndex(channel=>channel.file===location.hash.slice(prefix.length))
    if (index<0) return
    if (modal.open) modal.close()
    switchChannel(index)
    open()
  }
  document.addEventListener('DOMContentLoaded',openLink)
  window.addEventListener('hashchange',openLink)
  return { snapshot, restore }
})()
