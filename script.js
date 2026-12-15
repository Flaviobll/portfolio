// =====================================================
//  CONFIGURAÇÃO: troque aqui o seu e-mail de contato
// =====================================================
const EMAIL = 'flavioxlr@gmail.com';

// ---------- Terminal SQL ----------
const QUERIES = [
  {
    label: 'quem_sou',
    sql: "SELECT nome, cargo, cidade, foco\nFROM devs\nWHERE github = 'Flaviobll';",
    rows: [
      ['nome', 'Flavio Barbosa'],
      ['cargo', 'Analista de Adm. de Pessoal Jr.'],
      ['cidade', 'Rio de Janeiro, RJ'],
      ['foco', 'Back-end Java · SQL'],
      ['projetos', 'Codyla Folgas (no ar) · Codyla Férias (em desenvolvimento)'],
    ],
  },
  {
    label: 'stack',
    sql: 'SELECT tecnologia, uso\nFROM stack\nORDER BY frequencia DESC;',
    rows: [
      ['Java', 'linguagem principal'],
      ['Spring Boot', 'APIs e sistemas web'],
      ['PostgreSQL', 'banco dos meus sistemas'],
      ['Docker', 'deploy com Nginx e HTTPS'],
    ],
  },
  {
    label: 'objetivo',
    sql: "SELECT objetivo, diferencial\nFROM carreira\nWHERE status = 'em andamento';",
    rows: [
      ['objetivo', 'Dev back-end Java em bancos e grandes empresas'],
      ['diferencial', 'Regra de negócio de RH e DP vivida na prática'],
    ],
  },
];

const SQL_KEYWORDS = /\b(SELECT|FROM|WHERE|ORDER BY|DESC)\b/g;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const tabsEl = document.querySelector('.terminal-tabs');
const queryEl = document.querySelector('.query');
const resultEl = document.querySelector('.result');
const rowsEl = document.querySelector('.rows');
let typingTimer = null;

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function highlight(s) {
  return escapeHtml(s).replace(SQL_KEYWORDS, '<span class="kw">$1</span>');
}

function showResult(q) {
  resultEl.innerHTML = q.rows
    .map(([k, v], i) => `<div class="row" style="animation-delay:${i * 60}ms"><span class="k">${escapeHtml(k)}</span><span class="v">${escapeHtml(v)}</span></div>`)
    .join('');
  rowsEl.textContent = `✓ ${q.rows.length} linha(s) retornada(s)`;
}

function runQuery(index) {
  const q = QUERIES[index];
  [...tabsEl.children].forEach((b, i) => b.setAttribute('aria-selected', i === index ? 'true' : 'false'));
  clearInterval(typingTimer);
  resultEl.innerHTML = '';
  rowsEl.textContent = '';

  if (reduceMotion) {
    queryEl.innerHTML = highlight(q.sql);
    showResult(q);
    return;
  }

  let i = 0;
  typingTimer = setInterval(() => {
    i += 2;
    queryEl.innerHTML = highlight(q.sql.slice(0, i)) + '<span class="caret"></span>';
    if (i >= q.sql.length) {
      clearInterval(typingTimer);
      queryEl.innerHTML = highlight(q.sql);
      setTimeout(() => showResult(q), 180);
    }
  }, 22);
}

QUERIES.forEach((q, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tab';
  b.setAttribute('role', 'tab');
  b.textContent = q.label;
  b.addEventListener('click', () => runQuery(i));
  tabsEl.appendChild(b);
});
runQuery(0);

// ---------- Projetos ----------
const STATUS = {
  done: { label: 'Concluído', color: '#4ADE80' },
  dev: { label: 'Em desenvolvimento', color: '#FBBF24' },
  plan: { label: 'Planejado', color: '#9DA7B3' },
};

// Para adicionar um projeto, copie um bloco abaixo e ajuste os campos.
// code: link do repositório (deixe '' se for privado) · demo: link do sistema no ar (ou '')
// hidden: true esconde o projeto do site sem apagar
const ALL_PROJECTS = [
  {
    title: 'API de Folha de Pagamento',
    hidden: true, // apague esta linha para o projeto voltar a aparecer
    cmd: 'curl /api/folha/calcular',
    status: 'plan',
    cats: ['Java'],
    desc: 'Calcula INSS, IRRF, FGTS, férias e 13º com as tabelas oficiais, tudo coberto por testes unitários.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'JUnit'],
    code: '',
    demo: '',
  },
  {
    title: 'API Bancária',
    hidden: true, // apague esta linha para o projeto voltar a aparecer
    cmd: 'POST /contas/transferencias',
    status: 'plan',
    cats: ['Java'],
    desc: 'Contas, transferências e extrato com autenticação JWT, rodando em contêineres Docker.',
    tags: ['Java', 'Spring Security', 'Docker'],
    code: '',
    demo: '',
  },
  {
    title: 'db_rh_folha',
    hidden: true, // apague esta linha para o projeto voltar a aparecer
    cmd: 'psql -d db_rh_folha',
    status: 'done',
    cats: ['SQL'],
    desc: 'Banco de dados de RH e folha modelado do zero, com consultas que respondem perguntas reais do Departamento Pessoal.',
    tags: ['SQL', 'Modelagem'],
    code: 'https://github.com/Flaviobll',
    demo: '',
  },
  {
    title: 'Sales Intelligence Dashboard',
    hidden: true, // apague esta linha para o projeto voltar a aparecer
    cmd: 'SELECT * FROM rfm;',
    status: 'done',
    cats: ['SQL'],
    desc: 'Análise RFM e retenção por coorte para entender quem compra, quanto gasta e com que frequência volta.',
    tags: ['SQL', 'RFM', 'Coortes'],
    code: 'https://github.com/Flaviobll',
    demo: '',
  },
  {
    title: 'Automações de DP',
    hidden: true, // apague esta linha para o projeto voltar a aparecer
    cmd: 'node gerar_escala.js',
    status: 'done',
    cats: ['JavaScript'],
    desc: 'Scripts que lançam escalas de folga e montam o relatório mensal de custos de pessoal.',
    tags: ['JavaScript', 'Automação'],
    code: 'https://github.com/Flaviobll',
    demo: '',
  },
];

const PROJECTS = ALL_PROJECTS.filter((p) => !p.hidden);

const FILTERS = ['Todos', 'Java', 'SQL', 'JavaScript'];
const filtersEl = document.querySelector('.filters');
const projectsEl = document.querySelector('.projects');
let currentFilter = 'Todos';

const ICON_CODE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>';
const ICON_LINK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>';

function renderFilters() {
  filtersEl.innerHTML = '';
  if (PROJECTS.length < 2) return; // com um projeto só, os filtros não aparecem
  FILTERS.forEach((name) => {
    const n = name === 'Todos' ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(name)).length;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter';
    b.setAttribute('aria-pressed', name === currentFilter ? 'true' : 'false');
    b.innerHTML = `${name}<span class="n">${n}</span>`;
    b.addEventListener('click', () => { currentFilter = name; renderFilters(); renderProjects(); });
    filtersEl.appendChild(b);
  });
}

function renderProjects() {
  const list = PROJECTS.filter((p) => currentFilter === 'Todos' || p.cats.includes(currentFilter));
  projectsEl.innerHTML = list.map((p, i) => {
    const s = STATUS[p.status];
    const featured = p.featured && currentFilter === 'Todos' ? ' featured' : '';
    const links = [
      p.code ? `<a href="${p.code}" target="_blank" rel="noopener">${ICON_CODE}Ver código</a>` : '',
      p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">${ICON_LINK}${escapeHtml(p.demoLabel || 'Ver demo')}</a>` : '',
    ].join('');
    return `
      <article class="card${featured}" style="animation-delay:${i * 50}ms">
        <div class="card-cmd"><span class="accent">$</span> ${escapeHtml(p.cmd)}</div>
        <div class="card-body">
          <div class="status" style="--status:${s.color}">${s.label}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
          ${links ? `<div class="links">${links}</div>` : ''}
        </div>
      </article>`;
  }).join('');
}

renderFilters();
renderProjects();

// ---------- Copiar e-mail ----------
const emailBtn = document.querySelector('.copy-email');
const emailLabel = document.querySelector('.email-label');
emailLabel.textContent = EMAIL;

emailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    emailLabel.textContent = 'E-mail copiado!';
  } catch {
    window.location.href = `mailto:${EMAIL}`;
    return;
  }
  setTimeout(() => { emailLabel.textContent = EMAIL; }, 2000);
});
