// BUG-003: exportar sem nenhum som gera um vídeo que abre e tem imagem.
require('./app')(async (page, check) => {
  const cases = { 'sem som': ['Sem efeito', 'Sem efeito'], 'som na 1ª cena': ['Pop', 'Sem efeito'], 'som só na 2ª cena': ['Sem efeito', 'Pop'] }
  for (const name in cases) {
    const r = await page.evaluate(async sounds => {
      scenes = sounds.map(sound => scene({ len: 1, sound })); layout(0)
      let wait = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now(), v = $('exported')
      $('out').onclick(); await wait(300)
      while (locked && performance.now() - t0 < 15000) await wait(50)
      if (!v.hidden) for (let i = 0; i < 40 && !v.videoWidth && !v.error; i++) await wait(50)
      let bytes = v.hidden ? 0 : (await (await fetch($('save').href)).blob()).size, peak = 0
      if (bytes) { let a = await ctx.decodeAudioData(await (await fetch($('save').href)).arrayBuffer()).catch(() => null); if (a) for (let x of a.getChannelData(0)) peak = Math.max(peak, Math.abs(x)) }
      return { msg: $('busy').textContent, bytes, width: v.videoWidth, error: v.error?.message, peak: +peak.toFixed(4) }
    }, cases[name])
    check('exporta ' + name, r.bytes > 1000 && r.width === 1280 && !r.error, r)
    check('áudio correto ' + name, name === 'sem som' ? r.bytes > 1000 && r.peak < .001 : r.peak > .01, r)
  }
  const m = await page.evaluate(async () => { // gravação vazia não pode ser anunciada como pronta
    let Real = MediaRecorder; window.MediaRecorder = class { constructor() { this.state = 'inactive' } start() { this.state = 'recording' } stop() { this.state = 'inactive'; this.ondataavailable({ data: new Blob([new Uint8Array(110)]) }); this.onstop() } }
    scenes = [scene({ len: .5 })]; layout(0); $('out').onclick(); await new Promise(r => setTimeout(r, 300)); while (locked) await new Promise(r => setTimeout(r, 50)); window.MediaRecorder = Real
    return [$('busy').textContent, $('save').hidden] })
  check('arquivo vazio é informado como falha', m[0].startsWith('Falha') && m[1], m)
})
