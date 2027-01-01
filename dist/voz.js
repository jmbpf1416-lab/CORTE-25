// As cenas guardam só um identificador. Os cortes usam segundos no MP3 original.
const Jax = (() => {
  const lines = [
    [0, 'regra', 'Nessa cidade é proibido brincar de esconde-esconde.'],
    [2.71, 'placa', 'Tem placa na praça, na escola e até no banheiro.'],
    [5.45, 'brincadeiras', 'As crianças brincam de pega-pega, de bola, de estátua.'],
    [8.61, 'jogo', 'De esconde-esconde?'],
    [9.69, 'nunca', 'Nunca.'],
    [10.24, 'mudou', 'A Duda se mudou ontem.'],
    [11.56, 'aviso', 'E, claro, ninguém avisou.'],
    [12.92, 'convite', 'Ela chamou o Rafa pra brincar.'],
    [14.48, 'olhos', 'Ele tapou os olhos e contou até dez.'],
    [16.48, 'esconderijo', 'A Duda se escondeu atrás de uma árvore.'],
    [18.4, 'fechou', 'E a árvore fechou.'],
    [19.48, 'la-vou-eu', 'Lá vou eu!'],
    [20.52, 'parquinho', 'O Rafa procurou no parquinho,'],
    [22.16, 'padaria', 'na padaria e embaixo do prefeito.'],
    [24.09, 'nada', 'Nada.'],
    [24.6, 'tenis', 'Só o tênis da Duda, do lado da árvore.'],
    [26.82, 'pai', 'O pai dela viu o tênis e ficou branco.'],
    [28.9, 'perde', 'Ela nunca perde no esconde-esconde.'],
    [30.69, 'enquanto', 'Enquanto isso…'],
    [31.5, 'corredor', 'A Duda estava num corredor escuro, cheio de portas.'],
    [34.2, 'fechadura', 'Todas sem fechadura.'],
    [35.36, 'correu', 'Ela correu, gritou, tentou voltar por onde veio.'],
    [38.1, 'comprido', 'O corredor só ficava mais comprido.'],
    [40.07, 'parede', 'Aí ela viu um desenho na parede.'],
    [41.76, 'cidade', 'A cidade inteira.'],
    [42.9, 'com-olhos', 'Com olhos.'],
    [43.56, 'fora', 'Do lado de fora, o Rafa olhou pra árvore.'],
    [45.67, 'olhou', 'E a árvore olhou de volta.'],
    [47, 'entenderam', 'Os dois entenderam na mesma hora.'],
    [48.81, 'brincando', 'A cidade também estava brincando.'],
    [50.65, 'boa', 'E ela era muito boa nisso.'],
    [52.2, 'desisto', 'Tá bom, eu desisto.'],
    [53.37, 'salve', 'Um, dois, três, salve todos!'],
    [56.17, 'abriu', 'A árvore abriu.'],
    [57.03, 'duda', 'Saiu a Duda.'],
    [57.9, 'bicicleta', 'Saiu uma bicicleta.'],
    [59.1, 'senhor', 'E saiu um senhor escondido desde 1987.'],
    [62.8, 'ganhei', 'Ganhei?'],
    [63.4, 'ganhou', 'Ganhou, sim.'],
    [64.16, 'aplaudiu', 'A cidade inteira aplaudiu.'],
    [65.65, 'abraco', 'E a Duda abraçou o pai.'],
    [67.02, 'liberada', 'Hoje a brincadeira é liberada.'],
    [68.60, 'conta', 'Só que agora, quem conta é a cidade.'],
    [70.74, 'fim', 'Enfim, apenas mais um dia médio em Bloxville.']
  ]
  const duration = 73.796
  const parts = lines.map(([from, id, text], i) => ({id, text, from, to:lines[i+1]?.[0] ?? duration}))
  const extra = [
    ['inicio', 0, .807, 'Nessa cidade…'],
    ['claro', 11.56, 12.1, 'E, claro…'],
    ['ninguem', 12.1, 12.92, 'Ninguém avisou.'],
    ['ta-bom', 52.2, 52.68, 'Tá bom.'],
    ['eu-desisto', 52.68, 53.37, 'Eu desisto.'],
    ['contagem', 53.37, 55, 'Um, dois, três!'],
    ['salve-todos', 55, 56.17, 'Salve todos!'],
    ['enfim', 70.74, 71.23, 'Enfim…']
  ].map(([id,from,to,text]) => ({id, from, to, text}))
  const full = {id:'inteira', from:0, to:duration, text:'Esconde-esconde · História completa'}
  const clips = new Map([...parts, ...extra].map(p => [p.id, p]))
  const get = s => clips.get(s?.jax)
  const span = p => p.to - p.from
  const selected = () => clips.get(read('jaxClip')) || full
  const tidy = text => norm(text).replace(/[\p{P}\s]+/gu, ' ').trim()
  const byText = new Map()
  const match = s => byText.get(tidy(s.line || ''))
  const matching = () => files.voice || caps.length ? [] : scenes.filter(s => !get(s) && match(s))
  const note = msg => { $('jaxNote').textContent = msg }
  let raw, source, loading, preview, cursor = 0, began = 0, animation, ready = false

  // Um único download e uma única decodificação por aba, inclusive ao reabrir um projeto.
  async function load() {
    if (source) return source
    if (!loading) loading = (async () => {
      const response = await fetch('jax.mp3')
      if (!response.ok) throw Error('MP3 indisponível')
      raw = await response.arrayBuffer()
      const decoder = new OfflineAudioContext(1, 1, 44100)
      source = await decoder.decodeAudioData(raw.slice(0))
      if (source.duration < duration - .1) { source = null; throw Error('Áudio incompleto') }
      return source
    })().finally(() => { loading = null })
    return loading
  }

  // A narração importada e seu SRT param nas cenas de Jax e voltam juntos.
  // Marcas de tempo derivadas não precisam ser gravadas no projeto.
  let regions = []
  const offsets = new WeakMap()
  function arrange() {
    let at = 0, offset = 0
    regions = []
    for (const scene of scenes) {
      const cut = get(scene)
      if (cut) scene.len = Math.max(scene.len, span(cut))
      offsets.set(scene, offset)
      const last = regions.at(-1)
      if (!cut && last && !last.cut) last.len += scene.len
      else regions.push({at, offset, cut, len:scene.len})
      if (!cut) offset += scene.len
      at += scene.len
    }
  }
  function subtitle(s, elapsed) {
    if (get(s)) return null
    const time = offsets.get(s) + elapsed
    const cap = caps.find(c => time >= c.a && time < c.b)
    return cap && {...cap, duration:cap.b-cap.a, a: s.at + cap.a - offsets.get(s)}
  }
  function amplitude(time) {
    const r = regions.findLast(r => r.at <= time)
    if (!r) return false
    const buf = r.cut ? source : buffers[0]
    if (!buf || (r.cut && time-r.at >= span(r.cut))) return false
    const at = (r.cut ? r.cut.from : r.offset) + time - r.at
    const data = levels(buf)
    return (data.rms[Math.floor(at/data.dt)]||0)/data.quiet
  }
  function talking(time){return amplitude(time)>=1}
  function playBuffer(buf, when, offset, length, cut, audition) {
    const len = Math.min(length, buf.duration - offset)
    if (len <= 0) return
    const node = ctx.createBufferSource(), vol = ctx.createGain()
    node.buffer = buf
    node.connect(vol)
    if (audition) vol.connect(ctx.destination)
    else { connect(vol); tracks.push(node) }
    const fade = Math.min(len/3, cut?.id === 'inicio' ? .026 : .005)
    vol.gain.setValueAtTime(0, when)
    vol.gain.linearRampToValueAtTime(1, when + Math.min(.004,fade))
    vol.gain.setValueAtTime(1, when + len - fade)
    vol.gain.linearRampToValueAtTime(0, when + len)
    node.start(when, offset, len)
    return node
  }
  function schedule() {
    for (const {at,offset,cut,len} of regions) {
      const buf = cut ? source : buffers[0]
      if (!buf) continue
      const skip = Math.max(0, t - at), length = cut ? span(cut) : len
      if (skip >= length) continue
      playBuffer(buf, Math.max(0,start + at + skip), (cut ? cut.from : offset) + skip, length - skip, cut, false)
    }
  }
  function waveform() {
    if (!source) return
    const samples = source.getChannelData(0), clip = selected()
    const width = span(clip) * source.sampleRate / 60
    let path = ''
    for (let j = 0; j < 60; j++) {
      const i = Math.floor(clip.from * source.sampleRate + width * j)
      let peak = 0
      for (let k = i; k < Math.min(samples.length, i + width); k+=3)
        peak = Math.max(peak, Math.abs(samples[k]))
      const h = Math.min(18, Math.round(peak ** .55 * 22) + 1)
      path += 'M' + (2.5 + j*5) + ' ' + (20-h) + 'v' + (2*h)
    }
    $('jaxWave').setAttribute('d', path)
    $('jaxProgress').setAttribute('d', path)
  }
  function progress() {
    const clip = selected(), length = span(clip)
    const pos = Math.min(length, preview ? ctx.currentTime - began : cursor)
    $('jaxSeek').value = pos / length
    $('jaxProgress').style.clipPath = 'inset(0 '+(100-100*pos/length)+'% 0 0)'
    const secs = length-pos
    $('jaxLength').textContent = secs >= 60 ? clock(Math.ceil(secs)) : secs.toFixed(1).replace('.',',')+' s'
    const quote = '“' + (clip === full ? parts.findLast(p => p.from <= pos).text : clip.text) + '”'
    if ($('jaxQuote').textContent !== quote) $('jaxQuote').textContent = quote
    if (preview) animation = requestAnimationFrame(progress)
  }
  function stopPreview(pause = false) {
    if (!ready) return
    cancelAnimationFrame(animation)
    if (preview) {
      if (pause) cursor = Math.max(0,ctx.currentTime-began)
      preview.onended = null
      preview.stop()
      preview.disconnect()
      preview = null
    }
    if (!pause) cursor = 0
    $('listenJax').setAttribute('aria-label', pause ? 'Continuar trecho' : 'Ouvir trecho')
    $('listenJax').title = pause ? 'Continuar trecho' : 'Ouvir trecho'
    $('listenIcon').setAttribute('d','M7 4 20 12 7 20Z')
    progress()
  }
  function audition() {
    const p = selected()
    if (cursor >= span(p) - .01) cursor = 0
    began = ctx.currentTime - cursor
    preview = playBuffer(source, ctx.currentTime, p.from + cursor, span(p) - cursor, p, true)
    preview.onended = () => stopPreview()
    $('listenIcon').setAttribute('d','M5 4h5v16H5zM14 4h5v16h-5z')
    $('listenJax').setAttribute('aria-label','Pausar trecho')
    $('listenJax').title = 'Pausar trecho'
    progress()
  }

  function refresh() {
    if (!ready) return
    const here = get(current())
    $('sceneVoice').hidden = !here
    $('sceneVoice').textContent = here ? 'Jax · '+here.text : ''
    if ($('voz').hidden) return
    const whole = selected() === full
    const place = $('jaxPlace')
    place.options[2].text = 'Depois da cena '+(sel+1)
    place.options[3].text = 'Na cena '+(sel+1)
    place.options[3].disabled = !here && !!(files.voice || caps.length)
    if (place.options[3].disabled && place.value === 'here') place.value = 'after'
    const replace = place.value === 'here'
    $('jaxWhere').hidden = whole
    $('jaxCaptionLabel').textContent = whole ? 'Incluir legendas sincronizadas' : 'Usar a fala como legenda'
    $('applyJax').textContent = whole ? 'Usar narração completa' :
      replace ? (here ? 'Trocar fala' : 'Usar nesta cena') : 'Adicionar fala'
    $('jaxHint').textContent = whole ? 'A duração das cenas sem Jax será ajustada à história.' :
      replace ? 'A cena terá tempo suficiente para a fala.' :
      demo && !files.voice && !caps.length ? 'A primeira fala substitui a demonstração.' :
      files.voice || caps.length ? 'A narração e as legendas importadas pausam durante essa cena.' : ''
    $('jaxAttached').hidden = !here
    if (here) $('jaxCurrent').textContent = 'Cena '+(sel+1)+' com Jax · '+here.text
    const n = matching().length
    $('matchJax').hidden = !n
    $('matchJax').textContent = 'Usar Jax em '+n+(n===1?' fala igual':' falas iguais')
  }
  function choose(id) {
    if (id) write('jaxClip', id)
    stopPreview()
    const clip = selected()
    if (id || read('jaxPlace') !== 'here' || !get(current()))
      write('jaxPlace', clip.id === 'inicio' ? 'start' : 'end')
    note('')
    refresh()
    waveform()
  }
  const unavailable = () => note('Não foi possível abrir o áudio de Jax. Confira a conexão e tente de novo.')
  function onTab() {
    if (!ready) return
    stopPreview()
    if ($('voz').hidden) { note(''); return }
    refresh()
    load().then(waveform).catch(unavailable)
  }
  function open() {
    tab(7)
    const clip = get(current()) || match(current())
    if (clip) {
      choose(clip.id)
      write('jaxPlace','here')
      refresh()
    } else if (read('jaxPlace') === 'here') {
      write('jaxPlace', selected().id === 'inicio' ? 'start' : 'end')
      refresh()
    }
    if (matchMedia('(max-width:800px)').matches)
      document.querySelector('.tabs').scrollIntoView({block:'start'})
  }
  async function withAudio(fn) {
    if (locked) return
    if (running) stop()
    $('exported').pause()
    note('')
    lock(true)
    try {
      if (!source) note('Carregando a gravação…')
      await Promise.all([audio(),load()])
      note('')
      await fn()
    } catch {
      unavailable()
    } finally { lock(false) }
  }
  function listen() {
    if (preview) return stopPreview(true)
    return withAudio(audition)
  }
  function useLine(s, p, caption) {
    if (get(s) && s.jaxLength != null) s.len = s.jaxLength
    s.jaxLength = s.len
    s.jax = p.id
    if (caption) {
      if (!('jaxPrevious' in s)) s.jaxPrevious = s.line
      s.line = p.text
    }
    s.len = Math.max(s.len,span(p))
  }
  function changed(index, text) {
    demo = false
    layout(index)
    $('save').hidden = $('exported').hidden = true
    if (files.voice || caps.length)
      $('syncNote').textContent = 'Duração com as falas de Jax e as demais cenas • '+d.toFixed(1).replace('.',',')+' s.'
    statusMsg(text)
    note(text)
  }
  function applyLine() {
    const p = selected(), here = current(), where = read('jaxPlace')
    const useText = read('jaxCaptions')
    let index = sel, target = here
    if (where === 'here') {
      if (!get(here) && (files.voice || caps.length)) return note('Use uma nova cena para preservar o áudio importado.')
      if (useText && here.line && !get(here) && match(here) !== p &&
          !confirm('Substituir a legenda da cena '+(sel+1)+' pela fala de Jax?')) return
    } else {
      if (demo && !files.voice && !caps.length) scenes = []
      index = where === 'end' ? scenes.length : where === 'start' ? 0 : Math.min(sel+1,scenes.length)
      const len = Math.max(.5, Math.ceil(span(p)*100)/100)
      target = scene(active ?
        {card:active+1, heading:titles[active], note:'', act:'Parar', len} :
        {act:'Falar', place:here.place, time:here.time, who:here.who, city:here.city, len})
      scenes.splice(index,0,target)
    }
    useLine(target,p,useText)
    changed(index, 'Fala de Jax na cena '+(index+1)+'.')
  }
  function remove() {
    const s = current(), p = get(s)
    if (!p) return
    if (s.line === p.text && 'jaxPrevious' in s) s.line = s.jaxPrevious
    if (s.jaxLength != null) s.len = s.jaxLength
    delete s.jax
    delete s.jaxLength
    delete s.jaxPrevious
    changed(sel, 'Fala removida. A cena continua no vídeo.')
  }
  function copyMatches() {
    const matched = matching()
    if (!matched.length) return
    for (const s of matched) useLine(s,match(s),false)
    changed(scenes.indexOf(matched[0]), matched.length === 1 ?
      'Uma fala gravada aplicada.' : matched.length+' falas gravadas aplicadas.')
  }
  function subtitleFile() {
    const time = sec => new Date(Math.round(sec*1000)).toISOString().slice(11,23).replace('.',',')
    const srt = parts.map((p,i) => [i+1,time(p.from)+' --> '+time(p.to),p.text].join('\n')).join('\n\n')
    return new File([srt], 'Jax - Esconde-esconde.srt', {type:'application/x-subrip'})
  }
  async function applyFull() {
    if (scenes.every(get)) return note('Adicione uma cena sem fala para receber a história ou comece um projeto novo.')
    const useText = read('jaxCaptions')
    if ((files.voice || useText && files.sub) &&
        !confirm('Trocar a narração'+(useText?' e as legendas':'')+' do projeto pela história do esconde-esconde?')) return
    const recording = new File([raw], 'Jax - Esconde-esconde.mp3', {type:'audio/mpeg'})
    await attach('voice', recording)
    if (useText) await attach('sub',subtitleFile())
    if (read('mode') === 'srt' && !caps.length) write('mode','auto')
    syncSpeech()
    $('save').hidden = $('exported').hidden = true
    note('Narração de 73,8 s aplicada'+(useText?' com legendas.':'.'))
  }
  function init() {
    for (const p of clips.values()) byText.set(tidy(p.text), p)
    const groups = [
      ['Canal', ['fim','inicio','enquanto','enfim']],
      ['Reações', ['la-vou-eu','nunca','nada','aviso','claro','ninguem','desisto','ta-bom','eu-desisto','salve','contagem','salve-todos','ganhei','ganhou']],
      ['História completa', ['inteira']]
    ]
    const first = new Set(groups.flatMap(g => g[1]))
    groups.push(['Outras falas da história',parts.filter(p => !first.has(p.id)).map(p => p.id)])
    for (const [name,ids] of groups) {
      const group = document.createElement('optgroup')
      group.label = name
      for (const id of ids) {
        const p = clips.get(id) || full
        group.append(new Option(id === 'fim' ? 'Encerramento de Bloxville' : p.text, id))
      }
      $('jaxClip').append(group)
    }
    $('jaxClip').onchange = () => choose()
    $('jaxPlace').onchange = () => { note(''); refresh() }
    $('chooseJax').onclick = $('sceneVoice').onclick = $('jaxTab').onclick = open
    $('listenJax').onclick = listen
    $('jaxSeek').oninput = e => {
      const pos = +e.target.value, resume = !!preview
      stopPreview()
      cursor = span(selected()) * pos
      if (resume && pos < 1) audition()
      else progress()
    }
    $('hearCurrent').onclick = () => { open(); listen() }
    $('removeJax').onclick = remove
    $('matchJax').onclick = () => withAudio(copyMatches)
    $('applyJax').onclick = () => withAudio(() => {
      stopPreview()
      return selected() === full ? applyFull() : applyLine()
    })
    ready = true
    choose('fim')
    if (location.hash === '#voz') open()
    window.addEventListener('hashchange', () => { if (location.hash === '#voz') open() })
  }
  document.addEventListener('DOMContentLoaded', init)
  return { amplitude, get, arrange, schedule, talking, subtitle, onTab, refresh, stopPreview, load }
})()
