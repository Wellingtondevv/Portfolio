/* =====================================================
   CONFIGURAÇÃO
   ===================================================== */
var CONFIG = {
  whatsapp: '5518997791322',
  github: 'https://github.com/wellingtontests'
};

/* Categorias: a ordem aqui é a ordem na página */
var CATEGORIAS = [
  { id: 'negocios', nome: 'Para negócios', texto: 'Sites para o comércio vender e receber pedidos pelo WhatsApp.' },
  { id: 'financas', nome: 'Finanças pessoais', texto: 'Controle do dinheiro no dia a dia.' },
  { id: 'esporte', nome: 'Gestão esportiva', texto: 'Plataformas para organização de partidas, rankings e palpites.' }
];

/* =====================================================
   PROJETOS
   - categoria: um dos ids de CATEGORIAS
   Para adicionar um novo projeto, copie um bloco abaixo.
   - imagem: URL da imagem real do site (opcional)
   - previa: 'champites' usa a prévia desenhada em CSS
   - codigo: link do GitHub (deixe vazio se não houver)
   ===================================================== */
var PROJETOS = [
  {
    nome: 'Boleirada',
    categoria: 'esporte',
    descricao: 'App para organizar a pelada entre amigos: presença nas partidas, sorteio de times, resultados, votação de craque e bagre, chat da partida e ranking mensal. Tem login e área de administrador.',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    previa: 'boleirada',
    imagem: '',
    link: 'https://boleirada-one.vercel.app/',
    codigo: 'https://github.com/wellingtontests/Boleirada'
  },
  {
    nome: 'Champites',
    categoria: 'esporte',
    descricao: 'Plataforma de palpites esportivos entre amigos, com foco em futebol. Acompanhe os jogos da Champions League 2026/27, registre palpites por rodada, siga o mata-mata e dispute o ranking. Jogos em destaque valem pontos em dobro e os palpites fecham no apito inicial.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    previa: 'champites',
    imagem: '',
    link: 'https://wellingtontests.github.io/Champites/',
    codigo: 'https://github.com/wellingtontests/Champites'
  },
  {
    nome: 'Petshop PP',
    categoria: 'negocios',
    descricao: 'Site para pet shop com apresentação dos serviços e identidade visual voltada ao segmento pet. Inclui catálogo de produtos com busca, filtro por categoria e ordenação, carrinho e envio do pedido pelo WhatsApp.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    previa: '',
    imagem: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    link: 'https://petshop-pp.netlify.app/',
    codigo: ''
  },
  {
    nome: 'Burger House',
    categoria: 'negocios',
    descricao: 'Cardápio digital para hamburgueria com categorias (lanches, bebidas e aperitivos), fotos e preços dos produtos, carrinho de pedidos e finalização direto pelo WhatsApp.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    previa: '',
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    link: 'https://cardapiodigitaweb.netlify.app/',
    codigo: ''
  },
  {
    nome: 'Meu Caixa',
    categoria: 'financas',
    descricao: 'Controle financeiro com receitas, despesas, cartões, parcelamentos, categorias e gráficos. Permite fazer backup, importar extratos (CSV/OFX) e exportar CSV, em português, inglês ou espanhol.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    previa: 'caixa',
    imagem: '',
    link: 'https://meu-caixa-tan.vercel.app/',
    codigo: ''
  }
];

/* ---------- Tema (preserva a escolha salva) ---------- */
(function () {
  var salvo = null;
  try { salvo = localStorage.getItem('tema'); } catch (e) {}
  document.documentElement.setAttribute('data-theme', salvo === 'light' ? 'light' : 'dark');
})();

document.addEventListener('DOMContentLoaded', function () {
  var raiz = document.documentElement;

  /* botão de tema */
  var botaoTema = document.getElementById('tema');
  function atualizarTema() {
    var escuro = raiz.getAttribute('data-theme') === 'dark';
    botaoTema.textContent = escuro ? '☀️' : '🌙';
    botaoTema.setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', escuro ? '#070B14' : '#F3F5FC');
  }
  botaoTema.addEventListener('click', function () {
    var novo = raiz.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    raiz.setAttribute('data-theme', novo);
    try { localStorage.setItem('tema', novo); } catch (e) {}
    atualizarTema();
  });
  atualizarTema();

  /* menu do celular */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function fecharMenu() {
    menu.classList.remove('aberto');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
  }
  burger.addEventListener('click', function () {
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    burger.setAttribute('aria-expanded', String(abrir));
    burger.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  /* destaque do link da seção visível */
  if ('IntersectionObserver' in window) {
    var links = {};
    menu.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        var a = links[it.target.id];
        if (a) a.classList.toggle('ativo', it.isIntersecting);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* iluminação que acompanha o ponteiro (só em telas com mouse) */
  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var comMouse = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  if (comMouse && !semMovimento) {
    var pend = false, px = 0, py = 0;
    window.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (pend) return;
      pend = true;
      requestAnimationFrame(function () {
        raiz.style.setProperty('--mx', px + 'px');
        raiz.style.setProperty('--my', py + 'px');
        pend = false;
      });
    }, { passive: true });
  }

  /* link do GitHub vem da configuração */
  var gh = document.getElementById('link-github');
  if (gh && CONFIG.github) gh.href = CONFIG.github;

  renderizarProjetos();
  animarHabilidades(semMovimento);
});

/* ---------- Projetos ---------- */
function el(tag, classe, texto) {
  var n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto) n.textContent = texto;
  return n;
}

function botaoLink(texto, url, classe) {
  var a = el('a', 'btn ' + classe, texto);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function criarCard(p) {
    var card = el('article', 'projeto');
    var previa = el('div', 'previa');

    if (p.imagem) {
      var img = document.createElement('img');
      img.src = p.imagem;
      img.alt = 'Prévia do site ' + p.nome;
      img.loading = 'lazy';
      img.addEventListener('error', function () { img.remove(); previa.appendChild(prevCss(p)); });
      previa.appendChild(img);
    } else {
      previa.appendChild(prevCss(p));
    }
    card.appendChild(previa);

    var corpo = el('div', 'projeto-corpo');
    corpo.appendChild(el('h4', '', p.nome));
    corpo.appendChild(el('p', '', p.descricao));
    var tags = el('ul', 'tags');
    p.tecnologias.forEach(function (t) { tags.appendChild(el('li', '', t)); });
    corpo.appendChild(tags);

    var acoes = el('div', 'acoes');
    acoes.appendChild(botaoLink(window.EN ? 'Open project' : 'Acessar projeto', p.link, 'btn-principal'));
    if (p.codigo) acoes.appendChild(botaoLink(window.EN ? 'View code' : 'Ver código', p.codigo, 'btn-sec'));
    corpo.appendChild(acoes);

    card.appendChild(corpo);
    return card;
}

function renderizarProjetos() {
  var lista = document.getElementById('lista-projetos');
  var filtros = document.getElementById('filtros-projetos');
  if (!lista || !filtros) return;

  function doGrupo(id) {
    return PROJETOS.filter(function (p) { return p.categoria === id; });
  }
  var grupos = CATEGORIAS.filter(function (c) { return doGrupo(c.id).length; });

  var atual = 'todos';
  var espera = null;
  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* os cards saem, a lista é trocada e os novos entram */
  function trocar(escolhido) {
    if (escolhido === atual) return;
    var avancar = ordem.indexOf(escolhido) > ordem.indexOf(atual);
    atual = escolhido;
    marcar(escolhido);
    if (semMovimento) return mostrar(escolhido);
    clearTimeout(espera);
    lista.style.setProperty('--lado', avancar ? '1' : '-1');
    lista.classList.remove('entrando');
    lista.classList.add('saindo');
    espera = setTimeout(function () {
      mostrar(escolhido);
      lista.classList.remove('saindo');
      lista.classList.add('entrando');
    }, 220);
  }

  var ordem = ['todos'].concat(grupos.map(function (c) { return c.id; }));

  function marcar(escolhido) {
    filtros.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.value === escolhido));
    });
  }

  function mostrar(escolhido) {
    lista.textContent = '';
    grupos.forEach(function (c) {
      if (escolhido !== 'todos' && escolhido !== c.id) return;
      var grupo = el('section', 'grupo');
      grupo.appendChild(el('h3', 'grupo-titulo', c.nome));
      grupo.appendChild(el('p', 'grupo-texto', c.texto));
      var grade = el('div', 'projetos');
      doGrupo(c.id).forEach(function (p) { grade.appendChild(criarCard(p)); });
      grupo.appendChild(grade);
      lista.appendChild(grupo);
    });
  }

  [{ id: 'todos', nome: window.EN ? 'All' : 'Todos', total: PROJETOS.length }].concat(grupos.map(function (c) {
    return { id: c.id, nome: c.nome, total: doGrupo(c.id).length };
  })).forEach(function (f) {
    var b = el('button', 'filtro', f.nome);
    b.type = 'button';
    b.value = f.id;
    b.appendChild(el('span', '', String(f.total)));
    b.addEventListener('click', function () { trocar(f.id); });
    filtros.appendChild(b);
  });
  mostrar('todos');
  marcar('todos');
}

function prevCss(p) {
  var m = el('div', 'mock-champites');
  m.setAttribute('role', 'img');
  m.setAttribute('aria-label', 'Prévia ilustrativa do projeto ' + p.nome);
  if (p.previa === 'champites') {
    m.appendChild(el('span', 'estrelas', '★★★★★'));
    m.appendChild(el('strong', '', 'Champites'));
    m.appendChild(el('small', '', 'Dê seu palpite · 2026/27'));
    var abas = el('div', 'abas');
    ['Jogos', 'Times', 'Mata-mata', 'Ranking', 'Usuário'].forEach(function (t) { abas.appendChild(el('span', '', t)); });
    m.appendChild(abas);
  } else if (p.previa === 'boleirada') {
    m.classList.add('mock-boleirada');
    m.appendChild(el('strong', '', 'Boleirada'));
    m.appendChild(el('small', '', 'O app oficial da nossa pelada'));
    var menuApp = el('div', 'abas');
    ['Peladas', 'Times', 'Craque e bagre', 'Ranking'].forEach(function (t) { menuApp.appendChild(el('span', '', t)); });
    m.appendChild(menuApp);
  } else if (p.previa === 'caixa') {
    m.classList.add('mock-caixa');
    m.appendChild(el('strong', '', 'Meu Caixa'));
    m.appendChild(el('small', '', 'Para onde vai o seu dinheiro'));
    var painel = el('div', 'abas');
    ['Painel', 'Cartões', 'Categorias', 'Gráficos'].forEach(function (t) { painel.appendChild(el('span', '', t)); });
    m.appendChild(painel);
  } else {
    m.appendChild(el('strong', '', p.nome));
  }
  return m;
}

/* ---------- Habilidades ---------- */
function animarHabilidades(semMovimento) {
  var lista = document.querySelector('.skills');
  if (!lista || semMovimento || !('IntersectionObserver' in window)) return;
  var cards = Array.prototype.slice.call(lista.children);
  var vez = -1, relogio = null, pausado = false;

  cards.forEach(function (c, i) {
    c.style.setProperty('--i', i);
    /* inclinação 3D seguindo o mouse */
    c.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 16 + 'deg');
      c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 16 + 'deg');
    });
    c.addEventListener('pointerenter', function () { pausado = true; destacar(i); });
    c.addEventListener('pointerleave', function () {
      pausado = false;
      c.style.removeProperty('--rx');
      c.style.removeProperty('--ry');
    });
  });

  function destacar(i) {
    vez = i;
    cards.forEach(function (c, n) { c.classList.toggle('foco', n === i); });
  }

  lista.classList.add('animar');
  new IntersectionObserver(function (itens) {
    clearInterval(relogio);
    if (!itens[0].isIntersecting) return;
    lista.classList.add('visivel');
    relogio = setInterval(function () {
      if (!pausado) destacar((vez + 1) % cards.length);
    }, 1600);
  }, { threshold: 0.2 }).observe(lista);
}

/* ---------- Animações extras ---------- */
document.addEventListener('DOMContentLoaded', function () {
  var parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var barra = document.createElement('div');
  barra.className = 'progresso';
  document.body.appendChild(barra);
  function progresso() {
    var total = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.transform = 'scaleX(' + (total > 0 ? Math.min(window.scrollY / total, 1) : 0) + ')';
  }
  window.addEventListener('scroll', progresso, { passive: true });
  progresso();

  if (parado) return;

  var passos = document.querySelector('.passos');
  if (passos && 'IntersectionObserver' in window) {
    passos.classList.add('animar');
    var obs = new IntersectionObserver(function (i) {
      if (i[0].isIntersecting) { passos.classList.add('visivel'); obs.disconnect(); }
    }, { threshold: 0.2 });
    obs.observe(passos);
  }

  /* o perfil.js é "digitado" na abertura */
  var bloco = document.querySelector('.ficha-codigo');
  if (!bloco) return;
  bloco.style.minHeight = bloco.offsetHeight + 'px';
  var andador = document.createTreeWalker(bloco.querySelector('code'), NodeFilter.SHOW_TEXT);
  var partes = [], no;
  while ((no = andador.nextNode())) partes.push({ no: no, texto: no.nodeValue });
  partes.forEach(function (p) { p.no.nodeValue = ''; });
  bloco.classList.add('digitando');
  var n = 0, c = 0;
  var timer = setInterval(function () {
    if (n >= partes.length) { clearInterval(timer); bloco.classList.remove('digitando'); bloco.style.minHeight = ''; return; }
    c += 2;
    partes[n].no.nodeValue = partes[n].texto.slice(0, c);
    if (c >= partes[n].texto.length) { n++; c = 0; }
  }, 28);
});
