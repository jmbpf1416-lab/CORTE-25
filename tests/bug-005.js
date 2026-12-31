// BUG-005: no modelo "Garfo de cavalo", o lance é legal e ataca o rei e a torre.
require('./app')(async (page, check) => {
  const text = await page.evaluate(() => bases[1].find(b => b[1] === 'Garfo de cavalo').slice(2).join(' '))
  const at = re => (text.match(re) || [])[1]
  const from = at(/cavalo branco em ([a-h][1-8])/), king = at(/rei preto em ([a-h][1-8])/), rook = at(/torre preta em ([a-h][1-8])/), to = at(/saltar para ([a-h][1-8])/)
  const jump = (a, b) => !!a && !!b && [Math.abs(a.charCodeAt(0) - b.charCodeAt(0)), Math.abs(a[1] - b[1])].sort().join() === '1,2'
  check(`o cavalo pode ir de ${from} para ${to}`, jump(from, to), text)
  check(`de ${to} ele ataca o rei em ${king}`, jump(to, king), text)
  check(`de ${to} ele ataca a torre em ${rook}`, jump(to, rook), text)
  const draft = await page.evaluate(() => { switchChannel(1); $('base').value = 0; exampleDraft(); return read('draft') })
  check('o roteiro gerado usa o lance correto', draft.includes('cavalo branco em ' + from) && draft.includes('saltar para ' + to), draft)
})
