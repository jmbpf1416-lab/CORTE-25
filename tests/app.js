// Abre o app no Chromium para os testes. APP_DIR permite testar outra versão da pasta dist.
const { chromium } = require('playwright')
const path = require('path')
const { pathToFileURL } = require('url')
module.exports = async function (run) {
  const dir = process.env.APP_DIR || path.join(__dirname, '..', 'dist')
  const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH||undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] })
  let failed = 0
  const check = (name, ok, detail = '') => { if (!ok) failed++; console.log((ok ? 'ok    ' : 'FALHOU ') + name + (ok ? '' : ' ' + JSON.stringify(detail))) }
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
    page.on('pageerror', e => check('sem erros na página', false, e.message))
    page.on('dialog', d => d.accept())
    await page.goto(pathToFileURL(path.join(dir, 'index.html')).href)
    await run(page, check)
  } catch (e) { check('execução', false, e.message) }
  await browser.close()
  process.exitCode = failed ? 1 : 0
}
