from pathlib import Path
import re,base64,json
root=Path(__file__).parent/'dist'
def data(p,mime):
 return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode()
def script(match):
 code=(root/match[1]).read_text()
 if match[1]=='thumbs.js':
  pics={p.stem:data(p,'image/jpeg') for p in (root/'thumbs').glob('*.jpg')}
  code=code.replace("'thumbs/'+theme().file+'.jpg'",json.dumps(pics)+'[theme().file]')
 return '<script>'+code.replace('</script','<\\/script')+'</script>'
html=(root/'index.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+(root/m[1]).read_text()+'</style>',html)
html=html.replace('thumbs/BarlowCondensed_700Bold.ttf',data(root/'thumbs/BarlowCondensed_700Bold.ttf','font/ttf'))
html=re.sub(r'<script src="?([\w./-]+)"?></script>',script,html)
for license in ('three-license.txt','thumbs/OFL.txt','brawl/LICENSE-Brawlify.txt'):
 html+='\n<!-- '+(root/license).read_text().replace('--','—')+' -->'
Path('Corte25-1.9.2.html').write_text(html)
