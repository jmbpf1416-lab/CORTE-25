// BUG-002: prévia inteira na página e personagens dentro do quadro.
require('./app')(async (page, check) => {
  for (const [width, height] of [[1920, 1080], [1366, 768], [1024, 768], [390, 844]]) {
    await page.setViewportSize({ width, height })
    for (const tall of [false, true]) {
      const r = await page.evaluate(t => { aspect(t); let s = $('stage').getBoundingClientRect(), k = c.getBoundingClientRect(); return [k.top - s.top, s.bottom - k.bottom, k.left - s.left, s.right - k.right, k.width, k.height] }, tall)
      check(`prévia inteira ${width}x${height} ${tall ? '9:16' : '16:9'}`, r.slice(0, 4).every(v => v > -1) && r[4] > 50 && r[5] > 50, r)
    }
  }
  const r = await page.evaluate(() => {
    const corners = [...Array(8)].map((_, i) => [(i & 1) - .5, ((i >> 1) & 1) - .5, (i >> 2) - .5]), v = new T.Vector3()
    const out = (o, bottom) => { let n = -9; o.traverse(m => { if (m.isMesh) for (let q of corners) { v.set(...q).applyMatrix4(m.matrixWorld).project(cam); n = Math.max(n, Math.abs(v.x) - 1, v.y - 1, bottom ? -1 - v.y : -9) } }); return n }
    const bad = { cabeca: [], corpo: [], colega: [], arvore: [], tremor: [] }, close = s => s.shot == 'Close'
    let n = 0, original = renderer
    // Só a geometria importa aqui: sem desenhar, milhares de quadros levam segundos.
    renderer = { domElement: original?.domElement || document.createElement("canvas"), setSize() {}, render() {} }
    for (let [w, h] of [[1280, 720], [720, 1280]]) for (let duo of [0, 1, 2]) for (let shot of ['Média', 'Geral', 'Close', 'Órbita', 'Aproximar']) for (let act of ['Acenar', 'Andar', 'Pular', 'Parar']) for (let angle of [-60, 0, 60]) for (let [size, size2] of [[1, 1], [.7, 1.22], [1.22, .7], [1.22, 1.22]]) {
      if (duo == 2 && shot != 'Close') continue
      people[0].size = size; people[1].size = size2; people[0].acc = people[1].acc = 2
      let s = scene({ act, shot, angle, duo: !!duo, pair: duo == 2, place: 'Praça' }), id = [w, duo, shot, act, angle, size, size2].join(), heights = []
      for (let k = 0; k <= 8; k++) {
        frame3(s, k / 8, k / 2, w, h); world.updateMatrixWorld(); cam.updateMatrixWorld(); n++
        let mate = other.children.find(o => o.isGroup && Math.abs(o.position.y - 1.96) < .01)
        if (out(head, true) > 0) bad.cabeca.push(id)
        if (!close(s) && out(actor, shot != 'Aproximar') > 0) bad.corpo.push(id)
        if (duo && !close(s) && (!other.visible || out(other, shot != 'Aproximar') > 0)) bad.colega.push(id)
        if (duo && close(s) && other.visible != (duo == 2)) bad.colega.push(id)
        if (duo == 2 && out(mate, true) > 0) bad.colega.push(id)
        if (cam.position.z < .6) bad.arvore.push(id)
        heights.push(cam.position.y)
      }
      if (shot != 'Aproximar' && Math.max(...heights) - Math.min(...heights) > .001) bad.tremor.push(id)
    }
    renderer = original; people = [make('Léo'), make('Nina', 1)]
    return { n, bad: Object.fromEntries(Object.entries(bad).map(([k, a]) => [k, { total: a.length, ex: [...new Set(a)].slice(0, 4) }])) }
  })
  const label = { cabeca: 'cabeça do protagonista sempre no quadro', corpo: 'corpo no quadro fora do Close', colega: 'colega inteiro ou fora do Close, conforme a escolha', arvore: 'câmera nunca chega à linha das árvores', tremor: 'altura da câmera estável durante a cena' }
  for (const k in label) check(label[k] + ` (${r.n} quadros)`, !r.bad[k].total, r.bad[k])
  const u = await page.evaluate(async () => { people = [make('Léo'), make('Nina', 1)]; scenes = [scene({ duo: true, shot: 'Close' }), scene({ duo: true })]; layout(0)
    let a = !$('pairWrap').hidden; $('pair').checked = true; $('pair').onchange(); let b = current().pair === true && other.visible; layout(1); let hid = $('pairWrap').hidden
    write('project', 't'); await $('storeProject').onclick(); scenes[0].pair = false; $('projects').value = 't'; await $('loadProject').onclick(); return [a, b, hid, scenes[0].pair] })
  check('opção "Close mostra os dois" aparece, funciona e é salva', u.every(Boolean), u)
})
