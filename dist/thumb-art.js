// A prévia e os arquivos usam a mesma composição em coordenadas de 1280 × 720.
const ThumbArt = (() => {
  const channels = [
    { name:'Um Dia Médio em Blocksville', file:'blocksville', accent:'#ffda18', dark:'#042550', sample:'A cidade sumiu?' },
    { name:'Mate em Mil', file:'xadrez', accent:'#3acbff', dark:'#021654', sample:'Qual é o melhor lance?' },
    { name:'Dias Geométricos', file:'geometria', accent:'#bcff15', dark:'#1c0645', sample:'Meu novo desafio' },
    { name:'POPStory', file:'popstory', accent:'#ff778c', dark:'#1c043e', sample:'O dia em que tudo mudou' },
    { name:'Por Dentro da Lupa', file:'lupa', accent:'#53f8c9', dark:'#013339', sample:'De onde vem o tecido?' },
    { name:'Dias de Brawl', file:'brawl', accent:'#ffde38', dark:'#041658', sample:'Quem leva a partida?' }
  ]
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
  const font = size => '700 '+size+'px "Corte Barlow", Impact, sans-serif'
  function size(tall, scale=1) {
    return tall ? [720*scale, 1280*scale] : [1280*scale, 720*scale]
  }

  // Não cortar o mascote na conversão da arte horizontal para o Short.
  function brand(ctx, image, theme, tall, position) {
    ctx.save()
    if (tall) {
      const top = position === 'end' ? 0 : 560
      ctx.fillStyle = theme.dark
      ctx.fillRect(0, 0, 720, 1280)
      ctx.drawImage(image, 560, 0, 720, 720, 0, top, 720, 720)
      const edge = top || 720
      const fade = ctx.createLinearGradient(0,edge,0,edge+(top ? 88 : -88))
      fade.addColorStop(0,theme.dark)
      fade.addColorStop(1,theme.dark+'00')
      ctx.fillStyle = fade
      ctx.fillRect(0, top ? edge : edge-88, 720, 88)
    } else {
      if (position === 'end') {
        ctx.translate(1280,0)
        ctx.scale(-1,1)
      }
      ctx.drawImage(image,0,0,1280,720)
    }
    ctx.restore()
  }

  function photo(ctx, image, width, height, view, dark) {
    const iw = image.naturalWidth || image.width
    const ih = image.naturalHeight || image.height
    const cover = Math.max(width/iw, height/ih)
    const factor = view.fit ? Math.min(width/iw,height/ih) : cover*view.zoom/100
    const w = iw*factor, h = ih*factor
    if (view.fit) {
      ctx.fillStyle = dark
      ctx.fillRect(0,0,width,height)
      ctx.save()
      ctx.globalAlpha = .2
      ctx.drawImage(image,(width-iw*cover)/2,(height-ih*cover)/2,iw*cover,ih*cover)
      ctx.restore()
    }
    ctx.drawImage(image,(width-w)*(view.fit ? .5 : view.x/100),(height-h)*(view.fit ? .5 : view.y/100),w,h)
  }

  function breakLines(ctx, paragraphs, maxWidth) {
    const result = []
    for (const p of paragraphs) {
      let line = ''
      for (const word of p.split(/\s+/)) {
        const next = line ? line+' '+word : word
        if (line && ctx.measureText(next).width > maxWidth) {
          result.push(line)
          line = word
        } else line = next
      }
      if (line) result.push(line)
    }
    return result
  }

  function fitText(ctx, text, width, height, maxSize) {
    let paragraphs = text.trim().toLocaleUpperCase('pt-BR').split(/\n+/).map(s=>s.trim()).filter(Boolean)
    if (!paragraphs.length) return {lines:[], pixels:0, height:0}
    if (paragraphs.length > 4) paragraphs = [paragraphs.join(' ')]
    // O último recurso é comprimir uma palavra sem espaços, nunca cortar o texto.
    for (let pixels=maxSize; pixels>=20; pixels-=2) {
      ctx.font = font(pixels)
      const lines = breakLines(ctx,paragraphs,width)
      if (pixels*lines.length <= height && lines.length <= 4 &&
          lines.every(line => ctx.measureText(line).width <= width || pixels <= 56)) {
        return {lines, pixels, height:pixels*lines.length}
      }
    }
    return {lines:paragraphs, pixels:20, height:20*paragraphs.length}
  }

  function overlay(ctx, state, view, width, height) {
    const tall = state.tall, center = view.position === 'center', end = view.position === 'end'
    const align = tall || center ? 'center' : end ? 'right' : 'left'
    const area = (tall ? 602 : center ? 1024 : 564)
    const tag = state.tag.trim().toLocaleUpperCase('pt-BR')
    const badgeHeight = tag ? 60 : 0
    const available = (tall ? 442 : 522) - (tag ? 80 : 0)
    const factor = view.size/100
    const fit = fitText(ctx,state.title,area/Math.max(1,factor),available/Math.max(1,factor),164)
    const pixels = fit.pixels*factor
    const lineHeight = pixels
    const textHeight = lineHeight*fit.lines.length
    const gap = tag && textHeight ? 20 : 0
    const block = badgeHeight + gap + textHeight
    if (!block) return {dx:0,dy:0}
    ctx.font = font(pixels)
    const titleWidth = Math.min(area,Math.max(0,...fit.lines.map(line=>ctx.measureText(line).width)))
    ctx.font = '800 29px system-ui, sans-serif'
    const badgeWidth = tag ? Math.min(area,ctx.measureText(tag).width+54) : 0
    const span = Math.max(titleWidth,badgeWidth)
    const defaultX = align === 'center' ? width/2-span/2 : end ? width-70-span : 70
    const defaultY = view.anchor==="top"?36:view.anchor==="bottom"?height-block-36:(tall && !center ? (end ? 975 : 305) : height/2)-block/2
    const left = clamp(defaultX+view.dx,36,width-span-36)
    const y = clamp(defaultY+view.dy,36,height-block-36)
    const x = left + (align==='center' ? span/2 : end ? span : 0)
    ctx.save()
    if (state.source!=='brand' || center) {
      ctx.save()
      ctx.translate(left+span/2,y+block/2)
      ctx.scale(Math.max(350,span*.95),Math.max(310,block*1.3))
      const shade = ctx.createRadialGradient(0,0,.08,0,0,1)
      shade.addColorStop(0,'#06051abf')
      shade.addColorStop(1,'#06051a00')
      ctx.fillStyle = shade
      ctx.fillRect(-1,-1,2,2)
      ctx.restore()
    }
    ctx.textAlign = align
    ctx.lineJoin = 'round'
    if (tag) {
      ctx.save()
      const start = x-(align==='center' ? badgeWidth/2 : end ? badgeWidth : 0)
      ctx.translate(start,y)
      ctx.fillStyle = state.color
      ctx.beginPath()
      ctx.moveTo(10,0)
      ctx.lineTo(badgeWidth,0)
      ctx.lineTo(badgeWidth-10,badgeHeight)
      ctx.lineTo(0,badgeHeight)
      ctx.closePath()
      ctx.fill()
      const [r,g,b] = state.color.slice(1).match(/../g).map(n=>parseInt(n,16))
      ctx.fillStyle = r*.299+g*.587+b*.114 > 145 ? '#0b1020' : '#ffffff'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(tag,badgeWidth/2,31,badgeWidth-42)
      ctx.restore()
    }
    ctx.font = font(pixels)
    ctx.textBaseline = 'alphabetic'
    ctx.lineWidth = pixels*.077
    ctx.strokeStyle = '#080921'
    for (const [index,line] of fit.lines.entries()) {
      const baseline = y+badgeHeight+gap+index*lineHeight+pixels*.87
      ctx.shadowColor = '#04051caf'
      ctx.shadowOffsetY = 6*ctx.getTransform().d
      ctx.strokeText(line,x,baseline,area)
      ctx.shadowColor = 'transparent'
      ctx.fillStyle = index===fit.lines.length-1 ? state.color : '#ffffff'
      ctx.fillText(line,x,baseline,area)
    }
    ctx.restore()
    return {dx:left-defaultX, dy:y-defaultY,rect:[left/width,y/height,(left+span)/width,(y+block)/height]}
  }

  function render(canvas, state, image, theme, scale=1) {
    const [width,height] = size(state.tall)
    const view = state.tall ? state.short : state.video
    if (canvas.width!==width*scale) canvas.width = width*scale
    if (canvas.height!==height*scale) canvas.height = height*scale
    const ctx = canvas.getContext('2d',{alpha:false})
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.imageSmoothingQuality = 'high'
    ctx.fillStyle = theme.dark
    ctx.fillRect(0,0,width,height)
    if (state.source==='brand') brand(ctx,image,theme,state.tall,view.position)
    else photo(ctx,image,width,height,view,theme.dark)
    return overlay(ctx,state,view,width,height)
  }
  return { channels, font, size, render }
})()
