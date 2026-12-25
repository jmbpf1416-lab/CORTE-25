// BUG-001: o personagem só some quando a história (ou a ação manual) pede.
require('./app')(async (page, check) => {
  const acts = (hero, text) => page.evaluate(([h, t]) => { write('hero', h); write('draft', t); return plan().map(v => v.act) }, [hero, text])
  let r = await acts('Léo', 'A\nB\nC\nLéo comprou um sorvete.\nD\nE')
  check('4ª cena sem sumiço não usa Sumir', !r.includes('Sumir'), r)
  for (const line of ['Léo sumiu.', 'Léo foi investigar e sumiu.', 'De repente, ele desapareceu!', 'LEO SUMIU']) {
    r = await acts('Léo', 'A\n' + line + '\nC\nD\nE')
    check('some: ' + line, r[1] === 'Sumir' && r.filter(x => x === 'Sumir').length === 1, r)
  }
  for (const line of ['A escola sumiu.', 'Léo não sumiu.', 'Léo viu que a escola desapareceu.', 'Leonardo sumiu.', 'Léo olhou e a porta sumiu.']) {
    r = await acts('Léo', 'A\nB\nC\n' + line + '\nE')
    check('não some: ' + line, !r.includes('Sumir'), r)
  }
  r = await page.evaluate(() => { write('hero', 'Léo'); let bad = []
    for (let k = 0; k < 3; k++) for (let m = 0; m < 3; m++) for (let b = 0; b < 3; b++) {
      $('shape').selectedIndex = k; $('mood').selectedIndex = m; $('base').value = b; exampleDraft()
      let v = plan().map((x, j) => x.act == 'Sumir' ? j : -1).filter(j => j >= 0); if (v.join() != '3') bad.push([k, m, b, v]) }
    return bad })
  check('os 27 modelos prontos mantêm o sumiço na 4ª cena', !r.length, r)
  r = await page.evaluate(() => { write('hero', 'Léo'); write('draft', 'A\nB\nC\nD\nE\nLéo sumiu.\nG\nH\nI\nJ'); write('append', false); $('mount').onclick(); return scenes.map(s => [s.act, people[s.who].name, s.sound]) })
  check('quem some é o protagonista, com o som Portal', r[5].join() === 'Sumir,Léo,Portal', r)
  r = await page.evaluate(() => { let bad = []
    for (let act of ['Acenar', 'Andar', 'Pular', 'Falar', 'Parar']) for (let shot of ['Média', 'Geral', 'Close', 'Órbita', 'Aproximar']) for (let p of [0, .5, .72, .9, 1]) { frame3(scene({ act, shot }), p, p * 4, 1280, 720); if (!actor.visible) bad.push([act, shot, p]) }
    return bad })
  check('demais ações visíveis até o último quadro em toda câmera', !r.length, r)
  r = await page.evaluate(() => [.5, .9].map(p => { frame3(scene({ act: 'Sumir' }), p, p * 4, 1280, 720); return actor.visible }))
  check('ação Sumir manual continua funcionando', r.join() === 'true,false', r)
})
