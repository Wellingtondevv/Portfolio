/* Troca de idioma PT/EN */
(function () {
  var lang = 'pt';
  try { lang = localStorage.getItem('idioma') || 'pt'; } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  if (q) lang = q;
  window.EN = lang === 'en';

  var botao = document.getElementById('idioma');
  botao.textContent = EN ? 'PT' : 'EN';
  botao.setAttribute('aria-label', EN ? 'Mudar para português' : 'Switch to English');
  botao.addEventListener('click', function () {
    var novo = EN ? 'pt' : 'en';
    try { localStorage.setItem('idioma', novo); } catch (e) {}
    location.search = '?lang=' + novo;
  });
  if (!EN) return;
  document.documentElement.lang = 'en';
  document.title = 'Wellington Alves | Developer in training';

  function t(seletor, textos) {
    document.querySelectorAll(seletor).forEach(function (n, i) { if (textos[i] != null) n.innerHTML = textos[i]; });
  }
  t('#menu a', ['About', 'Skills', 'Projects', 'Resume', 'Services', 'Contact']);
  t('.skip', ['Skip to content']);
  t('.hero-ola', ["Hi, I'm Wellington."]);
  t('h1', ['I build websites and web systems that work in practice.']);
  t('.hero-sub', ['Systems Analysis and Development student focused on web development, systems and digital solutions. Each project here is a way to apply what I learn and keep improving.']);
  t('.hero .acoes a', ['See projects', 'I want a website', 'Download resume']);
  t('#sobre h2', ['About me']);
  t('.sobre-texto p', ['I am in the <strong>5th term of Systems Analysis and Development</strong> at <strong>Toledo Prudente University Center</strong>.', 'At college I build my technical foundation; in my own projects I practice: I create, make mistakes, fix and learn. I want to keep growing in web development and systems.']);
  t('#habilidades h2', ['Skills and technologies']);
  t('#habilidades .lead', ['What I already use in studies and projects.']);
  t('.skills p', ['Page structure and semantics.', 'Responsive layouts, themes and animations.', 'Interactivity and browser logic.', 'Programming and logic applied at college.', 'Databases, tables and queries.', 'Database and login in my apps.', 'Software analysis, modeling and building.']);
  t('.skills li:last-child h3', ['Systems development']);
  t('#projetos h2', ['Projects']);
  t('#projetos .lead', ['Websites I built and published. Open, test and tell me what you think.']);
  t('#curriculo h2', ['Resume']);
  t('#curriculo .lead', ['Education, skills and projects on one page, as a PDF.']);
  t('#curriculo .acoes a', ['Download resume', 'View in browser']);
  t('#servicos h2', ['A website for your business']);
  t('#servicos .lead', ['Landing pages for shops, professionals and local businesses, mobile friendly and connected to WhatsApp.']);
  t('.passos h3', ['Talk', 'Build', 'Launch']);
  t('.passos p', ['You tell me about your business and what the site should show.', 'I build the page with your information and adjust it with your feedback.', 'I publish the site and you get the link to share.']);
  t('#servicos .btn', ['Ask for a quote on WhatsApp']);
  t('.nota', ['No commitment.']);
  t('#contato h2', ["Let's talk?"]);
  t('.contato-box p', ['For proposals, opportunities or a landing page quote, use whichever channel you prefer.']);
  t('#link-github small', ['Project code']);
  t('.rodape .wrap', ['© 2026 Wellington Alves. Made in Presidente Prudente, Brazil.']);
  document.querySelectorAll('a[href="curriculo-wellington-alves.pdf"]').forEach(function (a) { a.href = 'resume-wellington-alves-en.pdf'; });

  var cat = { negocios: ['For business', 'Websites that help shops sell and take orders on WhatsApp.'], financas: ['Personal finance', 'Everyday money control.'], esporte: ['Sports management', 'Platforms for matches, rankings and predictions.'] };
  CATEGORIAS.forEach(function (c) { if (cat[c.id]) { c.nome = cat[c.id][0]; c.texto = cat[c.id][1]; } });
  var proj = {
    'Boleirada': 'App to organize pickup games among friends: attendance, team draw, results, voting, match chat and monthly ranking, with login and admin area.',
    'Champites': 'Soccer prediction platform for friends covering the 2026/27 Champions League, with rounds, knockout stage and leaderboard.',
    'Petshop PP': 'Pet shop website with services, product catalog with search and filters, cart and WhatsApp ordering.',
    'Burger House': 'Digital menu for a burger place with categories, photos, prices, cart and WhatsApp checkout.',
    'Meu Caixa': 'Finance tracker with income, expenses, cards, installments and charts, CSV/OFX import, in Portuguese, English or Spanish.'
  };
  PROJETOS.forEach(function (p) { if (proj[p.nome]) p.descricao = proj[p.nome]; });
})();
