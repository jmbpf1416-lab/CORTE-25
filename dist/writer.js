const bases=[
[['Regra proibida','é proibido dizer o número 25','No calendário, alguém apagou o dia 25.','O elevador parou num andar sem botão.','A porta abriu quando o relógio marcou 00:25.'],['Mistério da escola','a escola desaparece na terça','Uma carteira ficou no meio da praça.','A chamada continuava saindo pelo alto-falante.','A turma inteira estava dentro da maquete.'],['Dia em loop','o mesmo recreio se repete','Todo mundo derruba o suco às dez.','Só o relógio da cantina seguia em frente.','A campainha estava presa. Um toque e o dia continuou.']],
[['Encontre o lance','Garfo de cavalo','Imagine um cavalo branco em d5, um rei preto em e8 e uma torre preta em a8.','O cavalo pode saltar para c7 e atacar as duas peças.','O xeque obriga as pretas a responder antes de salvar a torre, se não puderem capturar o cavalo.'],['Análise de partida','A dama esquecida','Eu vi um peão de graça e fui direto nele.','Enquanto isso, um bispo estava mirando minha dama.','Agora, antes de capturar, eu confiro o que o último lance atacou.'],['Perfil de jogador','Hikaru Nakamura','Escolha uma partida rápida para acompanhar.','Pause o vídeo antes do lance decisivo e escolha sua resposta.','Compare seu plano com o lance jogado. Qual ameaça você deixou passar?']],
[['Diário de progresso','Dry Bones','Primeiro treinei o final, de 75% até 100%.','Depois consegui ligar os trechos de 16% até 77%.','Agora quero juntar tudo numa tentativa desde o começo.'],['Desafio','Dyson','Na primeira parte, cheguei a 41%.','Consegui fazer de 55% até o final no treino.','Passei de 53% direto pra vitória. Foram 52 tentativas!'],['Dica de gameplay','Transições de wave','Grave uma tentativa em velocidade normal.','Pause antes do portal. Já dá pra ver a primeira passagem?','Se a saída ficar escondida, afaste os obstáculos e teste de novo.']],
[['Mistério','A porta do corredor','Na segunda, contei seis portas. Na terça, havia sete.','Atrás da porta nova, ouvi a minha voz contando até seis.','Era a sala de gravação. Meu irmão tinha colocado um espelho no corredor.'],['Relato de jogo','Uma vitória por um segundo','Faltava só um ponto e meu controle desligou.','Troquei as pilhas enquanto meu irmão contava em voz alta.','Apertei o botão no último segundo. A gente passou!'],['História com virada','O sumiço da medalha','A medalha sumiu da estante. Só ficou a fita.','Havia marcas redondas no chão até a cozinha.','Meu primo estava usando a medalha como moeda numa loja de brinquedo.']],
[['Como é feito','Da fibra à camiseta','No caso do algodão, tudo começa com as fibras da planta.','As fibras são preparadas e torcidas para formar o fio.','O fio pode virar malha, que depois é cortada e costurada.'],['Objeto do cotidiano','Madeira no dia a dia','Olhe para a mesa, o lápis e o caderno.','Mesmo o papel pode vir da madeira, depois de separar as fibras de celulose.','A matéria-prima muda tanto que a gente quase não reconhece a origem.'],['Por dentro','Como se monta um celular','A placa reúne componentes que processam e guardam informações.','Cabos flexíveis conectam peças como a tela e as câmeras.','Depois da montagem, testes conferem funções como o toque e o som.']],
[['Escolha do Brawler','Quem leva a arena?','O mapa tem um corredor aberto e duas rotas com paredes.','No meio, dá para manter distância e mirar de longe.','Pelas laterais, dá para chegar perto usando a cobertura.'],
 ['Brawl Ball','O passe decisivo','O goleiro está de olho em quem carrega a bola.','Na direita, um aliado ficou livre.','O passe cruza a área e o chute vai para o canto vazio!'],
 ['Pique-Gema','A última gema','A contagem começou e eu estou com as gemas.','Tem um inimigo escondido no caminho mais curto.','Vou recuar pela lateral enquanto meu time protege a entrada.']]
]
const wkeys=['base','shape','mood','topic','hero','points','draft','append','mode','duck']
function writerData(){return Object.fromEntries(wkeys.map(k=>[k,read(k)]))}
let manualDraft=false
function loadWriter(saved){
manualDraft=!!saved
$('genTitle').textContent=titles[active];$('heroWrap').hidden=active!==0;$('base').replaceChildren(...bases[active].map((b,i)=>new Option(b[0],i)))
for(let k of wkeys)write(k,saved?.[k]??({base:'0',shape:'Short • 9:16',mood:'Curioso',hero:'Léo',append:false,duck:true,mode:'auto'}[k]??''))
if(!saved)exampleDraft();else stats()
$('genNote').textContent='';$('syncNote').textContent='Use uma legenda por cena ou deixe o editor detectar as pausas.'}
function chosen(){return bases[active][+$('base').value]}
function exampleDraft(){let [,q,...facts]=chosen();write('topic',q);write('points',facts.join('\n'));generateDraft()}
const splitLines=v=>v.split(/\n/).map(x=>x.trim()).filter(Boolean)
function generateDraft(){
let q=read('topic').trim()||chosen()[1],a=read('hero').trim()||'Léo',f=splitLines(read('points')),m=$('mood').selectedIndex,k=$('shape').selectedIndex,r=+$('base').value
let lead=['Você reparou nisso?','Tá, quem deixou isso acontecer?','Espera. Volta um segundo.'][m],out
if(active===0){
let clue=f[0]||'O relógio da praça começou a andar ao contrário.',trail=f[1]||'Uma trilha de pegadas terminava no portão da escola.',end=f.at(2)||'Quando os dois acertaram o relógio, a cidade voltou ao normal.'
out=['Nessa cidade, '+q.replace(/[.!?]+$/,'')+'.',a+' chegou hoje. Ninguém achou importante avisar.',clue,a+[' foi investigar e sumiu.',' disse “confia” e sumiu. Durou quatro segundos.',' piscou. Quando a luz voltou, só a mochila estava lá.'][m],trail,...f.slice(3),end,a+' voltou à praça. A família correu pra abraçar e perguntar onde tinha se metido.','Enfim… apenas mais um dia médio em Bloxville.']
if(k)out.splice(5,0,'A família de '+a+' procurou na praça enquanto o melhor amigo investigava a escola.','Do outro lado, '+a+' batia na parede. Alguém respondeu com três batidas.')
if(k===2)out.splice(-3,0,'Três batidas. Era o sinal que os dois tinham inventado na primeira semana de aula.','Então, de cada lado da parede, os dois fizeram a contagem juntos.')
}else{
let hooks=[[],['Qual é o melhor lance?','Onde a partida mudou?','O que você faria no lugar desse jogador?'],['Até onde eu consigo chegar?','Quantas tentativas você acha que isso levou?','Você consegue perceber o problema em velocidade normal?'],['Tem uma pista escondida no começo.','Tudo parecia resolvido até o último segundo.','O final muda o sentido do começo.'],['Como isso é feito?','Onde você encontra isso sem perceber?','O que tem lá dentro?'],['Você escolheria alcance ou cobertura?','Você chutaria daqui?','Vale arriscar outra coleta?']][active]
let hints=[[],['Primeiro olhe para os dois reis.','Procure xeques, capturas e ameaças.','Agora compare duas respostas antes de escolher.'],['Vamos assistir ao trecho em velocidade normal.','Agora repare no primeiro clique depois da transição.','Veja o mesmo trecho mais uma vez. Você mudaria o tempo do clique?'],['Naquela manhã, havia um envelope com meu nome na porta.','Dentro, encontrei uma foto minha abrindo o envelope.','Ouvi um clique. Meu irmão saiu de trás da cortina com a câmera.'],['Escolha um detalhe e observe de perto.','Qual material você acha que foi usado aqui?','Agora imagine como seria trocar esse material por outro.'],['Observe as rotas livres.','Veja onde estão seus aliados.','Compare o risco de avançar com o de esperar.']][active]
let intro=q.replace(/[.!?]+$/,'')+'. '+hooks[r]
out=[intro,...(f.length?f:hints)]
if(m)out.splice(1,0,lead)
if(k)out.splice(2,0,['','Pause a posição. Qual é a ameaça do adversário?','Vou repetir o trecho em câmera lenta. Presta atenção na mudança de ritmo.','Agora volta comigo até o começo. O que parecia normal nessa cena?','Olha de perto. Qual detalhe entrega a origem desse material?','Pause a partida. Qual espaço ficou livre no mapa?'][active])
if(k===2)out.push(...[[],['Vamos inverter o tabuleiro. Agora é você quem precisa defender.','Se pudesse voltar um lance, qual peça tiraria do perigo?'],['Vamos comparar duas tentativas lado a lado.','Olha a posição do personagem no instante em que começa o trecho. Qual caminho dá mais espaço?'],['Se eu contasse essa história de trás pra frente, a primeira pista seria óbvia.','Mas quem estava lá só podia juntar as peças uma de cada vez.'],['Agora vem o teste. Dá pra identificar a matéria-prima só olhando o produto acabado?','Procure uma marca de corte, uma emenda ou uma mudança de textura.'],['Vamos rever a jogada do outro lado da arena.','Se a equipe rival fechasse a lateral, o que mudaria?']][active])
out.push(['','Qual lance você teria escolhido?','Que trecho eu deveria testar agora?','Em que momento você descobriu o final?','Que outro objeto merece um vídeo?','Qual seria a sua jogada?'][active])
}
manualDraft=false;write('draft',out.join('\n'));stats();$('genNote').textContent='Rascunho pronto. Edite as falas antes de montar.'}
function vanishes(line){
let name=(norm(read('hero'))||'leo').replace(/[^\w\s]/g,'\\$&'),v=norm(line),who='(?:^|[^\\w])(?:'+name+'|ele|ela)',verb='(?:(?:tambem|simplesmente|logo|entao|de repente) )?(?:sumiu|some|desapareceu|desaparece|evaporou)(?!\\w)'
return RegExp(who+' '+verb).test(v)||RegExp(who+'(?!\\w)[^.!?]* e '+verb).test(v)||v.includes('so a mochila estava la')}
function plan(){return splitLines(read('draft')).map((line,j,arr)=>{let last=j===arr.length-1,act=!active&&vanishes(line)?'Sumir':last?'Acenar':j%2?'Andar':'Falar',place=['Praça','Rua','Escola','Rua','Sala'][j%5],shot=['Geral','Média','Close','Aproximar'][j%4]
return {line,len:Math.max(2,Math.round((line.split(/\s+/).length/2.45+.45)*10)/10),act,place,shot,heading:j===0?read('topic')||chosen()[1]:last?'E agora?':line.split(/[.!?,]/)[0].split(' ').slice(0,5).join(' '),keyword:read('topic')||chosen()[1]}})}
function stats(){let seq=plan();$('estimate').textContent=seq.length+' cenas • ≈ '+clock(Math.round(seq.reduce((a,v)=>a+v.len,0)));$('guide').replaceChildren(...seq.map((v,j)=>{let e=document.createElement('small');e.textContent=(j+1)+' · '+v.len+'s · '+(active?v.heading:[v.place,v.act,v.shot].join(' / '));return e}))}
$('autoLink').onclick=()=>tab(6);$('draft').oninput=()=>{manualDraft=true;stats()};$('generate').onclick=generateDraft;$('example').onclick=exampleDraft
$('base').onchange=()=>{let old=read('topic');if(!manualDraft&&bases[active].some(b=>b[1]==old&&read('points')===b.slice(2).join('\n')))exampleDraft();else $('genNote').textContent='Use “Usar exemplo” para ver o modelo completo ou “Gerar roteiro” para manter seu tema.'}
$('topic').oninput=()=>{if(bases[active].some(b=>b.slice(2).join('\n')===read('points')))write('points','');$('genNote').textContent='Toque em Gerar roteiro para atualizar as falas.'}
$('copyVoice').onclick=async()=>{try{await navigator.clipboard.writeText(read('draft'));$('genNote').textContent='Falas copiadas.'}catch{$('draft').select();$('genNote').textContent='Texto selecionado. Toque em Copiar.'}}
$('saveVoice').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([read('draft')],{type:'text/plain;charset=utf-8'}));a.download='roteiro-c25.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('mount').onclick=()=>{
let seq=plan();if(!seq.length)return $('genNote').textContent='Gere um roteiro ou escreva uma fala.'
let more=read('append');if(!demo&&!more&&!confirm('Substituir as cenas atuais? Salve antes se quiser manter a montagem anterior.'))return
stop();let who=0;if(!active){let name=read('hero').trim()||'Léo';who=people.findIndex(v=>norm(v.name)==norm(name));if(who<0){who=people.length;people.push(make(name,who))}}
let batch=seq.map((v,j)=>active?scene({...v,card:active+1,...(active===5?{brawlBg:+read('base'),brand19:5,words19:true}:{}),act:'Parar',note:''}):scene({...v,heading:'',who:v.act!='Sumir'&&j>3&&j<seq.length-3&&people.length>1?(who+1)%people.length:who,time:j>=3&&j<seq.length-2?'Noite':'Dia',sound:v.act=='Sumir'?'Portal':'Sem efeito',duo:j===seq.length-1}))
if(!more){scenes=[];write('project',read('topic')||titles[active]);$('title').textContent=read('project')}
sel=scenes.length;scenes.push(...batch);demo=false
if(active)write('scriptText','[PESQUISAR: '+batch[0].keyword+']\n'+read('draft'))
else write('scriptText',batch.map(s=>[s.place,people[s.who].name,s.act,s.shot,s.len,s.time,s.line].join(' | ')).join('\n'))
if(more)layout(sel);else aspect(!$('shape').selectedIndex)
if(!more&&(buffers[0]||caps.length))syncSpeech()
tab(0);statusMsg(batch.length+' cenas montadas. '+(active?'Troque os títulos por imagens em Mídia. ':'')+(buffers[0]?'Narração ajustada.':'Escolha falas em Voz Jax ou importe a narração em Edição.'));$('stage').scrollIntoView({block:'center'})}
const speechCache=new WeakMap()
function levels(buf){
if(speechCache.has(buf))return speechCache.get(buf)
let wave=buf.getChannelData(0),stride=Math.max(1,Math.floor(buf.sampleRate*.02)),rms=[],peak=0
for(let i=0;i<wave.length;i+=stride){let sum=0,n=0;for(let k=i;k<Math.min(wave.length,i+stride);k+=6){sum+=wave[k]*wave[k];n++}let v=Math.sqrt(sum/n);peak=Math.max(peak,v);rms.push(v)}
let quiet=Math.max(.0005,peak*.055),silence=-1,pauses=[]
for(let i=0;i<rms.length;i++){if(rms[i]<quiet){if(silence<0)silence=i}else{if(silence>0&&i-silence>=9)pauses.push((i+silence)*stride/2/buf.sampleRate);silence=-1}}
let data={rms,quiet,pauses,dt:stride/buf.sampleRate};speechCache.set(buf,data);return data}
function duckMusic(){
if(!gain||!buffers[1]||!read('duck'))return
let talking=Jax.talking(t)
gain.gain.setTargetAtTime(+read('vol')/100*(talking?.27:1),ctx.currentTime,talking?.035:.19)}
function cuts(lengths,total,marks){
let sum=lengths.reduce((a,b)=>a+b,0),n=lengths.length,min=Math.min(.4,total/(n*2)),prev=0,used=0,result=[],hits=0
let valid=Array.from(new Set(marks.filter(x=>x>=min&&x<=total-min))).sort((a,b)=>a-b)
for(let i=0;i<n-1;i++){
used+=lengths[i];let lower=prev+min,upper=total-(n-1-i)*min,target=total*used/sum
let best=valid.length===n-1?valid[i]:valid.filter(v=>v>=lower&&v<=upper).reduce((a,b)=>Math.abs(b-target)<Math.abs(a-target)?b:a,Infinity)
if(best>=lower&&best<=upper&&(valid.length===n-1||Math.abs(best-target)<total/n*.8)){target=best;hits++}
target=Math.max(lower,Math.min(upper,target));result.push(target-prev);prev=target}
result.push(total-prev);return {result,hits}}
function syncSpeech(){
let mode=read('mode'),useSubs=mode=='srt'||mode=='auto'&&caps.length>0,buf=buffers[0],msg=s=>{$('syncNote').textContent=s;statusMsg(s)}
if(useSubs&&!caps.length)return msg('Importe as legendas SRT primeiro.')
if(!useSubs&&!buf)return msg('Importe uma narração ou escolha legendas SRT.')
let total=buf?.duration||Math.max(...caps.map(q=>q.b)),marks=useSubs?caps.slice(1).map(v=>v.a):mode=='ratio'?[]:levels(buf).pauses
if(!Number.isFinite(total)||total<=0)return msg('Confira a duração dos arquivos.')
const regular=scenes.filter(s=>!Jax.get(s))
if(!regular.length)return msg('Adicione uma cena sem Jax para sincronizar a narração importada.')
let {result,hits}=cuts(regular.map(s=>s.len),total,marks)
regular.forEach((s,j)=>s.len=result[j]);layout(0)
msg('Duração total de '+d.toFixed(1)+' s. '+(mode=='ratio'?'Ajuste proporcional.':hits+' de '+(regular.length-1)+' cortes por '+(useSubs?'legendas.':'pausas.')+(hits<regular.length-1?' Os demais foram estimados.':'')))}
$('sync').onclick=syncSpeech
loadWriter()
