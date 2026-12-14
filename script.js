/* =========================================================
   Bichos da Terra — comportamento da página
   (modelo para clínicas veterinárias e pet shops)
   ========================================================= */

/* ---------- DADOS DA CLÍNICA: edite aqui ----------
   Enquanto um campo estiver vazio, a página esconde o que depende dele
   (mapa, "aberta agora") e os botões de contato levam para a seção Contato. */
const LOJA = {
  // Só há telefone fixo no Google: os botões ligam para a clínica.
  // WhatsApp com DDI + DDD, só dígitos (ex.: '5551999998888')
  whatsapp: '',
  // Telefone para ligar, com DDI (ex.: '+555133334444'). Usado se não houver WhatsApp.
  telefone: '+555133681832',
  // Endereço completo, usado no mapa e no link "Como chegar"
  // (só o endereço: com o nome junto, o Google às vezes não acha o lugar)
  mapa: 'Av. Baltazar de Oliveira Garcia, 4860 - Rubem Berta, Porto Alegre - RS, 91180-000',
  // Horário por dia da semana (0 = domingo). Cada dia é uma lista de períodos [abre, fecha]
  // em horas decimais (13.5 = 13h30); null = fechado.
  horario: [
    null,                    // domingo
    [[9, 12], [13.5, 18]],   // segunda
    [[9, 12], [13.5, 18]],   // terça
    [[9, 12], [13.5, 18]],   // quarta
    [[9, 12], [13.5, 18]],   // quinta
    [[9, 12], [13.5, 18]],   // sexta
    [[9, 14]],               // sábado
  ],
};

/* ---------- SERVIÇOS ----------
   area: 'clinica', 'exames', 'cirurgia' ou 'estetica' (são os filtros da página).
   destaque: aparece na faixa escura do topo (use 3). */
const AREAS = { clinica: 'Clínica', exames: 'Exames', cirurgia: 'Cirurgia', estetica: 'Banho e tosa' };
const SERVICOS = [
  { id: 'consulta', nome: 'Consulta', area: 'clinica', destaque: true,
    desc: 'Consulta para cães, com exame completo e orientação para o tutor.',
    img: 'photo-1770836037793-95bdbf190f71', alt: 'Veterinário examinando um cachorro dachshund' },
  { id: 'vacinas', nome: 'Vacinas', area: 'clinica', destaque: true,
    desc: 'V8/V10, V4/V5, antirrábica e outras, com a carteirinha sempre em dia.',
    img: 'photo-1770836037275-38b44e4b101f', alt: 'Veterinária aplicando vacina em um cachorro pequeno' },
  { id: 'banho-tosa', nome: 'Banho e tosa', area: 'estetica', destaque: true,
    desc: 'Tosa higiênica ou estilizada, feita com calma e tesoura cuidadosa.',
    img: 'photo-1719464454959-9cf304ef4774', alt: 'Cachorro branco sendo tosado com tesoura' },
  { id: 'gatos', nome: 'Consulta de gatos', area: 'clinica',
    desc: 'Atendimento pensado para felinos, com manejo tranquilo e sem estresse.',
    img: 'photo-1733783506192-653df6185a7d', alt: 'Gato branco sendo examinado por um veterinário' },
  { id: 'emergencia', nome: 'Emergência', area: 'clinica',
    desc: 'Atendimento de urgência no horário da clínica. Ligue antes de vir.',
    img: 'photo-1654895716780-b4664497420d', alt: 'Pessoa segurando um cachorro no colo' },
  { id: 'oncologia', nome: 'Oncologia', area: 'clinica',
    desc: 'Acompanhamento de pets com câncer, do diagnóstico ao tratamento.',
    img: 'photo-1770836037289-e00e5f351d11', alt: 'Veterinário examinando um cachorro na mesa de atendimento' },
  { id: 'laboratorio', nome: 'Exames laboratoriais', area: 'exames',
    desc: 'Sangue, urina e outros exames feitos no laboratório da clínica.',
    img: 'photo-1602052577122-f73b9710adba', alt: 'Bancada de laboratório com microscópio' },
  { id: 'raio-x', nome: 'Raio-X', area: 'exames',
    desc: 'Exames de imagem na própria clínica, sem precisar levar o pet para outro lugar.',
    img: 'photo-1770836037183-e0b4471fe2c0', alt: 'Veterinária fazendo exame de imagem em um cachorro' },
  { id: 'cirurgia', nome: 'Cirurgia e castração', area: 'cirurgia',
    desc: 'Castração de cães e gatos e outras cirurgias, com acompanhamento no pós-operatório.',
    img: 'photo-1551076805-e1869033e561', alt: 'Sala de cirurgia com mesa e foco de luz' },
  { id: 'internacao', nome: 'Internação', area: 'cirurgia',
    desc: 'Internação com acompanhamento da equipe, inclusive em isolamento.',
    img: 'photo-1759164955427-14ca448a839d', alt: 'Gato usando colar de proteção após um procedimento' },
  { id: 'banho', nome: 'Banho e escova', area: 'estetica',
    desc: 'Banho com produtos próprios para pets, secagem e escovação.',
    img: 'photo-1647002380358-fc70ed2f04e0', alt: 'Cachorro sentado numa banheira ao lado de uma toalha azul' },
  { id: 'unhas', nome: 'Corte de unhas', area: 'estetica',
    desc: 'Unhas aparadas no tamanho certo, sem machucar e sem sustos.',
    img: 'photo-1611173622933-91942d394b04', alt: 'Cachorro lulu da pomerânia enrolado numa toalha rosa' },
];

const temWhats = Boolean(LOJA.whatsapp);
const linkContato = (msg) => temWhats
  ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`
  : LOJA.telefone ? `tel:${LOJA.telefone}` : '#contato';
const alvoLink = temWhats ? ' target="_blank" rel="noopener"' : '';
const acaoAgendar = temWhats ? 'Agendar no WhatsApp' : LOJA.telefone ? 'Ligar e agendar' : 'Agendar na clínica';

/* ---------- Cards ---------- */
const urlFoto = (s, w) => `https://images.unsplash.com/${s.img}?w=${w}&q=80&auto=format&fit=crop`;
const msgServico = (s) => `Olá! Gostaria de agendar ${s.nome.toLowerCase()} na Bichos da Terra.`;

function cardDestaque(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span></header>
      <img src="${urlFoto(s, 600)}" alt="${s.alt}" loading="lazy">
      <footer><span class="ref">${AREAS[s.area]}</span>
        <a class="mini" href="${linkContato(msgServico(s))}"${alvoLink}>Agendar ↗</a></footer>
    </article>`;
}

function cardGrade(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span><span class="ref">${AREAS[s.area]}</span></header>
      <img src="${urlFoto(s, 800)}" alt="${s.alt}" loading="lazy">
      <p class="desc">${s.desc}</p>
      <a class="zap" href="${linkContato(msgServico(s))}"${alvoLink}>
        ${acaoAgendar} <span aria-hidden="true">↗</span>
      </a>
    </article>`;
}

document.getElementById('destaques')
  .insertAdjacentHTML('afterbegin', SERVICOS.filter((s) => s.destaque).slice(0, 3).map(cardDestaque).join(''));

/* ---------- Grade de serviços ---------- */
const grade = document.getElementById('grade');
let filtroAtual = 'todos';

function renderGrade() {
  const lista = SERVICOS.filter((s) => filtroAtual === 'todos' || s.area === filtroAtual);
  grade.innerHTML = lista.map(cardGrade).join('');
}

function aplicarFiltro(f) {
  filtroAtual = f;
  document.querySelectorAll('[data-filtro]').forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.filtro === f));
  renderGrade();
}

document.querySelectorAll('[data-filtro]').forEach((b) =>
  b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));
document.querySelectorAll('[data-filtro-link]').forEach((a) =>
  a.addEventListener('click', () => aplicarFiltro(a.dataset.filtroLink)));

/* ---------- Links de contato e mapa ---------- */
document.querySelectorAll('[data-contato]').forEach((a) => {
  a.href = linkContato(a.dataset.contato);
  if (temWhats) { a.target = '_blank'; a.rel = 'noopener'; }
});
if (temWhats) {
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Fale no WhatsApp'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Agendar no WhatsApp'; });
} else if (LOJA.telefone) {
  // sem WhatsApp: os botões ligam, então o ícone do topo vira um telefone
  document.querySelectorAll('.btn-whats svg').forEach((svg) => {
    svg.innerHTML = '<path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.8a1 1 0 0 1-.3 1.2L9.5 8.8a11 11 0 0 0 5.7 5.7l1.2-1.5a1 1 0 0 1 1.2-.3l2.8 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1.5 1.5 0 0 1-1.5 1.2C10.6 18.6 5.4 13.4 5.4 5a1.5 1.5 0 0 1 1.2-1.5z"/>';
  });
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Ligar para a clínica'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Ligar e agendar'; });
}
const comoChegar = document.getElementById('como-chegar');
if (LOJA.mapa) {
  comoChegar.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapa)}`;
  const mapa = document.querySelector('.mapa');
  mapa.querySelector('iframe').src = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapa)}&output=embed`;
  mapa.hidden = false;
} else {
  comoChegar.hidden = true;
}

/* ---------- Aberta agora? (no horário de Porto Alegre) ---------- */
const fmtHora = (h) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
};

// Devolve { aberta, texto } para um dia da semana (0 = domingo) e uma hora decimal.
function calcularStatus(dia, agora) {
  const hoje = LOJA.horario[dia] || [];
  const periodo = hoje.find(([abre, fecha]) => agora >= abre && agora < fecha);
  if (periodo) return { aberta: true, texto: `Aberta agora · até as ${fmtHora(periodo[1])}` };

  // ainda abre hoje? (antes de abrir ou na pausa do almoço)
  const proximoHoje = hoje.find(([abre]) => abre > agora);
  if (proximoHoje) {
    const jaAbriu = hoje.some(([abre]) => abre <= agora);
    return {
      aberta: false,
      texto: jaAbriu
        ? `Pausa para almoço · reabre às ${fmtHora(proximoHoje[0])}`
        : `Fechada · abre hoje às ${fmtHora(proximoHoje[0])}`,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const periodos = LOJA.horario[d];
    if (!periodos || !periodos.length) continue;
    const quando = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
    return { aberta: false, texto: `Fechada · abre ${quando} às ${fmtHora(periodos[0][0])}` };
  }
  return { aberta: false, texto: 'Fechada' };
}

// atualiza todos os selos de status (o do topo e o do contato)
function statusLoja() {
  const selos = document.querySelectorAll('[data-aberto]');
  if (!LOJA.horario.length) { document.querySelectorAll('[data-status]').forEach((el) => { el.hidden = true; }); return; }
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (t) => partes.find((p) => p.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  const agora = Number(pega('hour')) + Number(pega('minute')) / 60;
  const { aberta, texto } = calcularStatus(dia, agora);
  selos.forEach((el) => { el.classList.toggle('aberta', aberta); el.textContent = texto; });
}
statusLoja();
setInterval(statusLoja, 60000);

/* ---------- Cabeçalho: fundo ao rolar + item ativo ---------- */
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('rolado', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const linksMenu = [...document.querySelectorAll('.menu a')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${en.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- Menu no celular ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const aberto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !aberto);
  toggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('aberto');
  }
});

/* ---------- Parallax leve na foto do topo ---------- */
const fotoHero = document.querySelector('.hero-foto');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let agendado = false;
function parallax() {
  agendado = false;
  if (semMovimento.matches) return;
  const y = Math.min(window.scrollY, 900);
  fotoHero.style.setProperty('--parallax', `${(y * 0.12).toFixed(1)}px`);
}
window.addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(parallax); }
}, { passive: true });

/* ---------- Revelar ao rolar ---------- */
const obsReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visto'); obsReveal.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => obsReveal.observe(el));

/* ---------- Início ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
renderGrade();
