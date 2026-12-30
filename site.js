const projects = [
  {
    id: 'receita-na-medida', name: 'Receita na Medida', theme: 'receita', status: 'Em desenvolvimento',
    subtitle: "Adapte uma receita de outro país às medidas que você usa em casa.",
    tools: ['Kotlin','Jetpack Compose','Hilt','Firebase','Gemini'],
    screens: ['receita-inicio','receita-medida','receita-texto','receita-setup'],
    captions: [
      'Na tela inicial, escolha Converter medida ou Adaptar receita.',
      'Toque nas partes destacadas para mudar a quantidade, o ingrediente ou a unidade de destino.',
      'Cole a receita, confira o perfil aplicado e toque em Adaptar receita.',
      'Na configuração da cozinha, o app recomenda um perfil pela região do celular. Você pode escolher outro.'
    ],
    path: "Em Converter medida, você edita a quantidade, o ingrediente e a unidade de destino. Para uma receita inteira, toque em Adaptar receita, cole o texto e confira o perfil de medidas aplicado.",
    repo: 'https://github.com/MichaelWelbert/ReceitaNaMedida'
  },
  {
    id: 'gravando', name:'Gravando', theme:'gravando', status:'Teste fechado na Google Play',
    subtitle: "Grave o roteiro por partes e repita uma cena sem tocar no celular.",
    tools:['Kotlin','Jetpack Compose','Vosk','WebRTC VAD','Media3'],
    screens:['gravando-inicio','gravando-editor'], captions:['Acesse os roteiros e as sessões de gravação.','Organize cada fala em uma cena do roteiro.'],
    path: "Divida o roteiro em cenas e acompanhe o texto na tela. Se errar uma fala, dá para repetir a cena com um comando de voz. Você escolhe quais trechos quer manter e o Gravando junta tudo em um vídeo só, na ordem do roteiro.",
    techTitle: "A diferença entre uma fala e um comando",
    tech: "Uma das dificuldades foi lidar com a palavra “não”. Quem está gravando pode dizer “não” para repetir a cena, mas a próxima frase do roteiro também pode começar assim. Por isso, além de reconhecer a palavra, o app leva em conta a pausa e o que vem escrito no roteiro.",
    note: "Usei o Vosk para reconhecer a fala no próprio celular, o WebRTC VAD para detectar as pausas e o Media3 para juntar as cenas. Os arquivos originais ficam no aparelho."
  },
  {
    id:'vaivolta', name:'VaiVolta', theme:'vai', status:'Teste fechado na Google Play',
    subtitle: "Acompanhe o que cada cliente levou, devolveu e ainda tem em mãos.",
    tools:['Kotlin','Jetpack Compose','Room','DataStore','Hilt'],
    screens:['vaivolta-inicio','vaivolta-movimentacao'], captions:['Consulte o estoque e o saldo com clientes.','Registre entregas e devoluções na mesma visita.'],
    path: "Você escolhe o cliente e registra as entregas e devoluções, mesmo sem internet. O aplicativo mostra quantos engradados ficaram na loja e quantos estão disponíveis no estoque. Se você também trabalha com paletes, a conta deles fica separada.",
    techTitle: "Uma conta que parecia certa",
    tech: "Um cliente tem dois galões, recebe quatro e devolve três. Se eu olhar só o saldo final, a conta fecha. O problema é que ele só tinha dois para devolver quando a visita começou. Por isso, o app confere a devolução antes de somar a nova entrega.",
    note: "Usei o Room para guardar os registros no celular. Nos testes, simulo entregas, devoluções e cancelamentos para conferir se o estoque e a conta de cada cliente continuam certos."
  },
  {
    id:'what-we-desire',name:'What We Desire',theme:'game',status:'Em desenvolvimento para PC',
    subtitle: "Cada viajante tem um desejo. Todos querem chegar à mesma torre.",
    tools:['Godot 4','GDScript'],screens:['partida','selecao'],captions:['Uma partida na floresta de cartas.','Seleção de personagem e atributos.'],
    path: "Você escolhe um viajante e atravessa a floresta pelas cartas do tabuleiro. Uma poção pode estar a dois passos, com um monstro no caminho. Dá para desviar, mas, a cada passo, as cartas que ficam para trás desaparecem.",
    techTitle: "Testando caminhos diferentes",
    tech: "Para descobrir se valia a pena enfrentar o monstro ou seguir por outra rota, eu precisava voltar à mesma floresta. Separei as regras das animações e passei a usar o mesmo personagem e o mesmo valor inicial para gerar o tabuleiro. Assim, consigo repetir a partida mudando só uma decisão.",
    note: "Desde o Brave Hand, meu jogo da faculdade, queria voltar a desenvolver jogos. Desta vez, usei IA para me ajudar a cuidar de várias partes do projeto sozinho, das regras das cartas às animações."
  }
];
const one = s => document.querySelector(s);
const arrow = '<svg aria-hidden="true"><use href="#ne"/></svg>';
const screen = (p,n) => `<img src="assets/${p.screens[n]}.png" alt="${p.captions[n]}" loading="lazy">`;
const art = p => p.theme==='game' ?
  `<div class="gameart">${screen(p,0)}</div>` :
  `<div class="art"><div class="phone">${screen(p,0)}</div><div class="phone">${screen(p,1)}</div></div>`;
one('#cards').innerHTML=projects.map(p=>`
 <a class="project ${p.theme}" data-type="${p.theme==='game'?'game':'app'}" href="#projeto/${p.id}" aria-label="Ver projeto ${p.name}">
   ${art(p)}
   <div class="project-info"><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><span class="arrow">${arrow}</span></div>
 </a>`).join('');
const filters=[...document.querySelectorAll('[data-filter]')];
function filterBy(f){
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===f)));
  document.querySelectorAll('[data-type]').forEach(card=>card.hidden=f!=='all' && card.dataset.type!==f);
}
filters.forEach(b=>b.onclick=()=>filterBy(b.dataset.filter));
const toggle=one('.hamburger'), nav=one('.nav');
function menu(open){
  toggle.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){menu(false);toggle.focus()}
});
document.addEventListener('click',e=>{
  if(e.target.closest('a') || !nav.contains(e.target))menu(false);
});
const home=one('#home'), detail=one('#case'), links=[...document.querySelectorAll('.navlinks a')];
function active(id) {
 for(const link of links) {
   if(link.hash==='#'+id)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
 }
}
// Cada estudo apresenta uma decisão do projeto que o visitante pode experimentar.
const stories = {
  receita: {
    intro:'Se a receita pede 8 onças de farinha e a balança marca gramas, uma conversão resolve. Criei o app para fazer isso com a receita inteira, incluindo a tradução do modo de preparo.',
    action:'Explorar o aplicativo', heading:'Um ingrediente ou a receita inteira?',
    demo:'No app, você toca na quantidade, no ingrediente ou na unidade de destino para mudar a conversão. Aqui, dá para ampliar esse detalhe da tela ou explorar os outros caminhos.',
    screenLabels:['Início','Converter medida','Adaptar receita','Configuração da cozinha'],
    techTitle:'O que conferir na resposta da IA',
    tech:'Usei o Gemini para ler o texto, identificar os ingredientes e traduzir as instruções. Uma função no Firebase recebe a receita e faz a chamada ao modelo. Com isso, a chave da API fica no servidor.',
    note:'Uma tradução pode soar natural mesmo quando falta a quantidade de um ingrediente. Por isso, antes de exibir a receita, o app em Kotlin verifica se a resposta segue o formato esperado. Para rodar o código do GitHub, é preciso configurar o Firebase.',
    delivery:'Um dos desafios antes de lançar o app é conferir as conversões de frações e medidas regionais em receitas reais. A previsão é chegar à Google Play em vários países. Ainda não há uma data confirmada.'
  },
  gravando: {
    intro:'Para quem grava sozinho, errar uma frase costuma significar procurar o trecho na edição. No Gravando, dá para repetir só essa cena por voz e guardar a melhor tomada.',
    action:'Experimentar o roteiro', heading:'Só a segunda cena precisa de outra tomada.',
    demo:'Imagine que a primeira e a última falas ficaram boas. Compare duas falas para a cena do meio. No celular, um comando de voz permite repetir a gravação sem tocar na tela.',
    delivery:'O app está em teste fechado na Google Play. A abertura ao público depende da conclusão dos testes e da aprovação do Google. A previsão é lançar o Gravando internacionalmente, ainda sem data confirmada.'
  },
  vai: {
    intro:'Uma loja pode receber oito engradados e devolver cinco na mesma visita. O aplicativo guarda as duas movimentações e mostra quantos retornáveis ainda estão com cada cliente, mesmo sem internet.',
    action:'Simular uma entrega', heading:'Quantos galões ficaram com o cliente?',
    demo:'O cliente começou a visita com dois galões. Mude as quantidades e veja o que acontece se ele tentar devolver três antes da nova entrega.',
    delivery:'A versão Android está em teste fechado na Google Play. O lançamento internacional está previsto para depois dos testes, sem data confirmada.'
  },
  game: {
    intro:'Uma torre distante promete realizar um desejo. Cada viajante tem um motivo diferente para procurá-la, mas ninguém entende de onde vem essa vontade de partir.',
    action:'Explorar a partida', heading:'O caminho se fecha a cada passo.',
    demo:'No tabuleiro, uma poção pode estar logo depois de um monstro. Às vezes vale a pena seguir por outro caminho. Escolha uma rota neste exemplo e veja o que você deixa para trás.',
    delivery:'O jogo está em desenvolvimento para PC. Pretendo lançá-lo em vários países e estou avaliando a Steam. Ainda não defini uma data de lançamento.'
  }
};
const demoTemplates = {
 gravando:`<div class="measure-line">Roteiro de vídeo <span>3 cenas</span></div>
  <div class="timeline"><span>Abertura</span><b>Produto</b><span>Convite</span></div>
  <div class="switches"><button data-take="1" aria-pressed="true">Tomada 1</button><button data-take="2" aria-pressed="false">Tomada 2</button></div>
  <output aria-live="polite"></output>`,
 vai:`<div class="measure-line">Conta do cliente <span>Saldo inicial · 2</span></div>
   ${['Entrega','Devolução'].map((title,i)=>`<div class="counter"><button data-row="${i}" data-count="-1" aria-label="Diminuir quantidade de ${title}">−</button><strong></strong><button data-row="${i}" data-count="1" aria-label="Aumentar quantidade de ${title}">+</button></div>`).join('')}
   <output aria-live="polite"></output>`,
 game:`<div class="measure-line">Encruzilhada <span>Floresta</span></div>
 <p>Há um monstro à frente. A poção está logo atrás dele.</p>
 <div class="switches"><button data-route="luta">Enfrentar</button><button data-route="desvio">Desviar</button></div>
 <output aria-live="polite"></output>`
};
function demoEvents(section, theme){
 const output=section.querySelector('output');
 const numbers=[4,1];
 function render(){
  section.querySelectorAll('.counter').forEach((row,i)=>{
   const count=numbers[i];
   row.querySelector('strong').textContent=(i?'Devolução':'Entrega')+' · '+count;
   row.querySelector('[data-count="-1"]').disabled=count===0;
   row.querySelector('[data-count="1"]').disabled=count===12;
  });
  if(theme==='vai'){
   const balance=2+numbers[0]-numbers[1];
   output.innerHTML=numbers[1]>2?'Devolução inválida. O cliente só tinha dois galões no início da visita.':'<span>Saldo com o cliente</span><strong>'+balance+(balance===1?' galão':' galões')+'</strong>';
  }
 }
 function choose(button){
  button.parentElement.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  if(button.dataset.take){
   const line=button.dataset.take==='1'?'“Hoje vou mostrar o aplicativo.”':'“Vamos gravar uma cena juntos?”';
   output.innerHTML='<span>Cena 2 · Tomada '+button.dataset.take+'</span><strong>'+line+'</strong>';
  }
  if(button.dataset.route)output.textContent=button.dataset.route==='luta'?'Você enfrenta o monstro. Se vencer, pode seguir até a poção.':'Você evita o combate. A poção fica para trás e desaparece do tabuleiro.';
 }
 section.querySelectorAll('.switches button').forEach(b=>b.onclick=()=>{choose(b);render()});
 section.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{
  numbers[Number(b.dataset.row||0)]+=Number(b.dataset.count);
  render();
 });
 if(theme==='gravando')choose(section.querySelector('[data-take]'));
 if(theme==='game')output.textContent='Escolha seu caminho.';
 render();
}
function showProject(p,next){
 const story=stories[p.theme];
 const mobile=p.theme!=='game';
 const [first,...rest]=p.name.split(' ');
 const title=rest.length?first+' <em>'+rest.join(' ')+'</em>':p.name;
 const shot=i=>`<img src="assets/${p.screens[i]}.png" alt="${p.captions[i]}">`;
 const copy=!!p.repo;
 const walkthrough=story.screenLabels;
 const firstScreen=1;
 const email=document.querySelector('a[href^="mailto:"]').href;
 detail.innerHTML=`<article class="wrap showcase ${p.theme}">
 <a class="back" href="#projetos">← &nbsp; Todos os projetos</a>
 <section class="show-intro">
  <div class="lead-in">
   <p class="kind">${mobile?'Android':'Jogo para PC'} <span>·</span> ${p.status}</p>
   <h1>${title}</h1>
   <p>${story.intro}</p>
   <div class="show-actions"><button class="try-demo">${walkthrough?'Assistir à apresentação':story.action} ${walkthrough?'<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M6 4v16l13-8Z"/></svg>':'<svg aria-hidden="true"><use href="#down"/></svg>'}</button>
   ${p.repo?`<a href="${p.repo}" class="source" target="_blank" rel="noopener noreferrer">GitHub ${arrow}</a>`:''}</div>
  </div>
  <div class="scenery">
   <button type="button" class="devices" aria-label="Ampliar as telas de ${p.name}">
    ${[0,1].map(i=>`<span class="device">${shot(i)}</span>`).join('')}
    <span class="zoom-label"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg>Ver telas</span>
   </button>
  </div>
 </section>
 <section class="demo-section" tabindex="-1">
  ${walkthrough?`<div class="narrative flow-copy"><small>Capturas do aplicativo</small><h2>${story.heading}</h2><p>${story.demo}</p>
   <div class="flow-steps" role="group" aria-label="Escolher uma tela">${walkthrough.map((label,i)=>`<button type="button" data-screen="${i}" aria-pressed="${i===firstScreen}">${label}</button>`).join('')}</div>
   <button type="button" class="play-flow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z"/></svg>Ver a gravação original · 24 s</button>
   <aside class="measure-example"><h3>Por que a região importa?</h3><p>Por exemplo, duas colheres de sopa de óleo somam 30 ml no perfil brasileiro e 40 ml no australiano. O perfil da cozinha ajuda o aplicativo a saber quais medidas usar na adaptação.</p></aside>
  </div>
  <figure class="recipe-flow">${p.screens.map((_,i)=>`<div ${i!==firstScreen?'hidden':''} class="recipe-shot${i===1?' recipe-shot-detail':''}"><button type="button" data-zoom="${i}" aria-label="Ver a tela completa de ${walkthrough[i]}">${shot(i)}</button></div>`).join('')}<figcaption aria-live="polite"></figcaption></figure>`:
  `<div class="narrative"><small>Demonstração interativa</small><h2>${story.heading}</h2><p>${story.demo}</p><p class="annotation">Simulação local com dados de exemplo.</p></div>
  <div class="demo-panel">${demoTemplates[p.theme]}</div>`}
 </section>
 <section class="making">
  <div class="narrative"><small>${mobile?'Uso do aplicativo':'Mecânica do jogo'}</small><h2>${mobile?'Como funciona':'Como jogar'}</h2><p>${p.path}</p><div class="chips">${p.tools.map(t=>'<span>'+t+'</span>').join('')}</div></div>
  <div class="narrative"><small>Desenvolvimento</small><h2>${story.techTitle||p.techTitle}</h2><p>${story.tech||p.tech}</p><p>${story.note||p.note}</p></div>
 </section>
 <section class="release"><div><small>${p.status}</small><h2>Disponibilidade</h2><p>${story.delivery}</p></div>
 <a class="try-demo" href="${copy?p.repo:email+'?subject='+encodeURIComponent(p.name)}" ${copy?'target="_blank" rel="noopener noreferrer"':''}>${copy?'Ver código no GitHub':'Falar sobre o projeto'} ${arrow}</a></section>
 <a class="next" href="#projeto/${next.id}">Próximo projeto <strong>${next.name} ${arrow}</strong></a>
 <dialog class="viewer" aria-label="Capturas de ${p.name}">
  <div><button class="close-view" aria-label="Fechar">×</button><figure> ${p.screens.map((_,n)=>`<div hidden>${shot(n)}</div>`).join('')}<figcaption></figcaption></figure>
  <div class="switches"><button aria-label="Tela anterior">←</button><span aria-live="polite"></span><button aria-label="Próxima tela">→</button></div></div>
 </dialog>
 ${walkthrough?`<dialog class="viewer film-viewer" aria-label="Demonstração do Receita na Medida no Android">
  <button type="button" class="close-view" aria-label="Fechar vídeo">×</button>
  <div class="film-picks"><button type="button" aria-pressed="true">Apresentação · 28 s</button><button type="button" aria-pressed="false">Tela do app · 24 s</button></div>
  <h3>De 4 oz para gramas</h3>
  <p>Na tela inicial, escolho Converter medida e altero a quantidade de farinha de trigo para 4 oz. Ao tocar em Converter, o app mostra 113,4 g.</p>
 </dialog>`:''}
 </article>`;
 const demo=detail.querySelector('.demo-section');
 if(!walkthrough)detail.querySelector('button.try-demo').onclick=()=>{
  demo.focus({preventScroll:true});
  demo.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 };
 if(!walkthrough)demoEvents(demo,p.theme);
 const viewer=detail.querySelector('.viewer');
 let index=0;
 function flip(){
   viewer.querySelectorAll('figure div').forEach((el,i)=>el.hidden=index!==i);
   viewer.querySelector('figcaption').textContent=p.captions[index];
   viewer.querySelector('span').textContent=(index+1)+' / '+p.screens.length;
 }
 function openScreen(i){
   index=i;
   flip();
   viewer.showModal();
 }
 detail.querySelector('.devices').onclick=()=>openScreen(0);
 if(walkthrough){
   const steps=[...demo.querySelectorAll('[data-screen]')];
   const shots=[...demo.querySelectorAll('.recipe-shot')];
   const caption=demo.querySelector('figcaption');
   function selectScreen(i){
    steps.forEach((button,index)=>button.setAttribute('aria-pressed',String(i===index)));
    shots.forEach((shot,index)=>shot.hidden=i!==index);
    caption.textContent=p.captions[i];
   }
   steps.forEach((button,i)=>button.onclick=()=>selectScreen(i));
   shots.forEach((shot,i)=>shot.querySelector('button').onclick=()=>openScreen(i));
   selectScreen(firstScreen);
   const film=detail.querySelector('.film-viewer');
   film.querySelector('p').id='descricao-filme';
   film.querySelector('h3').before(document.getElementById('recipe-film').content.cloneNode(true));
   const videos=[...film.querySelectorAll('video')];
   const options=[...film.querySelectorAll('.film-picks button')];
   for(const video of videos)video.setAttribute('aria-describedby','descricao-filme');
   function selectVideo(i){
     videos.forEach((video,k)=>{
       if(k!==i)video.pause();
       video.hidden=k!==i;
       options[k].setAttribute('aria-pressed',String(k===i));
     });
     film.classList.toggle('original-film',i===1);
     const current=videos[i];
     if(current.ended)current.currentTime=0;
     current.play().catch(()=>current.focus());
   }
   function playPresentation(){
     film.showModal();
     selectVideo(0);
   }
   options.forEach((option,i)=>option.onclick=()=>selectVideo(i));
   detail.querySelector('.play-flow').onclick=()=>{film.showModal();selectVideo(1)};
   detail.querySelector('button.try-demo').onclick=playPresentation;
   film.querySelector('.close-view').onclick=()=>film.close();
   film.addEventListener('close',()=>videos.forEach(video=>video.pause()));
   film.onclick=e=>{if(e.target===film)film.close()};
 }
 viewer.querySelector('.close-view').onclick=()=>viewer.close();
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 function move(step){
   index=(index+p.screens.length+step)%p.screens.length;
   flip();
 }
 viewer.querySelectorAll('.switches button').forEach((b,i)=>b.onclick=()=>move(i===0?-1:1));
 viewer.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    move(e.key==='ArrowLeft'?-1:1);
   }
 };
}


const bioTitle=document.title;
function route(){
  detail.querySelectorAll('video').forEach(video=>video.pause());
  detail.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
  const p=projects.find(item=>location.hash==='#projeto/'+item.id);
  const wasOpen=!detail.hidden;
  home.hidden=!!p;detail.hidden=!p;menu(false);
  if(p){
    active('projetos');
    document.title=p.name+' — Michael Welbert';
    const next=projects[(projects.indexOf(p)+1)%projects.length];
    showProject(p,next);
    window.scrollTo(0,0);detail.focus({preventScroll:true});
  } else {
    document.title=bioTitle;
    const target=document.getElementById(location.hash.substring(1)||'inicio')||one('#inicio');
    active(target.id);
    if(wasOpen || location.hash) target.scrollIntoView({behavior:'instant'});
  }
}
window.addEventListener('hashchange',route);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=()=>{if(location.hash===a.hash)route()});
window.addEventListener('pageshow',()=>menu(false));
route();

document.querySelectorAll('.expand-career').forEach(button=>{
  const group=document.getElementById(button.getAttribute('aria-controls'));
  const items=[...group.querySelectorAll('details')];
  const noun=group.id==='cursos'?'cursos':'capítulos';
  function update(){
    const allOpen=items.every(item=>item.open);
    button.innerHTML=(allOpen?'Recolher ':'Abrir todos os ')+noun+
       '<span aria-hidden="true">'+(allOpen?'−':'+')+'</span>';
  }
  button.hidden=false;
  button.onclick=()=>{
    const open=items.some(item=>!item.open);
    for(const item of items)item.open=open;
    update();
  };
  items.forEach(item=>item.addEventListener('toggle',update));
  update();
});


// Anima uma única vez, sem esconder o conteúdo enquanto a página carrega.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const arrival = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      arrival.unobserve(entry.target);
      entry.target.classList.add('arriving');
      entry.target.addEventListener('animationend', () => entry.target.classList.remove('arriving'), {once:true});
    }
  });
  document.querySelectorAll('.experience .heading, .studio-story, .chapters details, .school .heading, .origins, .languages')
    .forEach(element => arrival.observe(element));
}
