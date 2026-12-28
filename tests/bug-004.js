// BUG-004: o roteiro montado traz o nome do personagem de cada cena.
require('./app')(async (page, check) => {
  const r = await page.evaluate(() => {
    exampleDraft(); $('mount').onclick()
    let cast = () => scenes.map(s => people[s.who].name).join(), before = cast(), names = read('scriptText').split('\n').map(x => x.split(' | ')[1]).join()
    scenes = []; demo = true; $('apply').onclick()
    return { before, names, after: cast(), people: people.length }
  })
  check('a montagem usa mais de um personagem', r.before.includes('Nina') && r.before.includes('Léo'), r)
  check('nomes do roteiro iguais aos das cenas', r.names === r.before, r)
  check('reaplicar o roteiro mantém o elenco', r.after === r.before && r.people === 2, r)
})
