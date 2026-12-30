/* =========================================================
   CUÍCA — script.js (vanilla JS, sem dependências)
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   CONFIGURAÇÃO
   --------------------------------------------------------- */

/**
 * Link do pitch no YouTube (público ou não listado, sem login).
 * Aceita o formato /embed/ ou links comuns (watch?v=, youtu.be/, shorts/),
 * que são convertidos automaticamente para /embed/.
 * Ex.: "https://www.youtube.com/embed/SEU_ID"
 */
const PITCH_EMBED_URL = "https://www.youtube.com/embed/Z-yHK8raPhw";

/**
 * E-mail (ou token anônimo do FormSubmit) que recebe os envios dos formulários.
 * Deixe vazio ("") para manter apenas localStorage.
 */
const FORMSUBMIT_DESTINO = "gestao@redecuica.com";

/** Endpoint PHP na HostGator para compartilhar vagas entre todos os visitantes. */
const API_VAGAS_URL = "vagas.php";

/** Chaves do localStorage */
const STORAGE = {
  sugestoes: 'cuica_oportunidades_sugeridas_v1',
  vitrine: 'cuica_vitrine_cadastros_v1',
  mentoria: 'cuica_mentoria_interesse_v1'
};

/** Vagas comuns ficam no ar por 3 meses; bancos de talentos não expiram. */
const VALIDADE_VAGA_MESES = 3;

/** Data de cadastro dos itens curados (AAAA-MM-DD). */
const DATA_CURADORIA = '2026-12-29';

/* ---------------------------------------------------------
   BASE DE DADOS CURADA (ids 1 a 21)
   secao: aba onde o item aparece
   --------------------------------------------------------- */
const OPORTUNIDADES = [
  // ---------- Oportunidades (1–9) ----------
  {
    id: 1, secao: 'oportunidades',
    organizacao: 'Funcional Health Tech',
    titulo: 'Banco de Talentos Afirmativo para Mulheres em Tecnologia',
    link: 'https://funcionalhealthtech.gupy.io/jobs/12444787',
    modalidade: 'Remoto / Híbrido',
    categorias: ['remoto', 'flexivel', 'banco-de-talentos', 'afirmativa-mulheres'],
    beneficios: ['Afirmativa Mulheres', 'Licença Estendida', 'Auxílio-creche', 'Auxílio Home Office']
  },
  {
    id: 2, secao: 'oportunidades',
    organizacao: 'Flash',
    titulo: 'Portal de Carreiras — Vagas Afirmativas e Híbridas',
    link: 'https://www.flashapp.com.br/carreiras',
    modalidade: 'Híbrido / Flexível',
    categorias: ['flexivel', 'afirmativa-mulheres'],
    beneficios: ['Afirmativa Mulheres', 'Benefícios Flexíveis', 'Apoio Familiar']
  },
  {
    id: 3, secao: 'oportunidades',
    organizacao: 'iD\\TBWA',
    titulo: 'Banco de Talentos — Agência e Estratégia',
    link: 'https://vagasidtbwa.gupy.io/jobs/9349183',
    modalidade: 'Híbrido (SP)',
    categorias: ['flexivel', 'banco-de-talentos'],
    beneficios: ['Empresa Cidadã', 'Plano de Saúde Familiar', 'Diversidade']
  },
  {
    id: 4, secao: 'oportunidades',
    organizacao: 'Grupo Boticário',
    titulo: 'Carreiras e Programas Afirmativos',
    link: 'https://grupoboticario.gupy.io/',
    modalidade: 'Remoto / Híbrido',
    categorias: ['remoto', 'flexivel', 'banco-de-talentos', 'afirmativa-mulheres'],
    beneficios: ['Empresa Cidadã (180 dias)', 'Auxílio-creche/babá', 'Afirmativa Mulheres']
  },
  {
    id: 5, secao: 'oportunidades',
    organizacao: 'Natura &Co',
    titulo: 'Banco de Talentos e Vagas Corporativas',
    link: 'https://natura.gupy.io/',
    modalidade: 'Híbrido / Flexível',
    categorias: ['flexivel', 'banco-de-talentos', 'afirmativa-mulheres'],
    beneficios: ['Empresa Cidadã', 'Auxílio-creche / Creche no local', 'Equidade de Gênero']
  },
  {
    id: 6, secao: 'oportunidades',
    organizacao: 'Mercado Livre',
    titulo: 'Carreiras Tech, Produto e Negócios',
    link: 'https://careers-meli.mercadolibre.com/',
    modalidade: 'Híbrido / Remoto',
    categorias: ['remoto', 'flexivel', 'banco-de-talentos'],
    beneficios: ['Licença Estendida', 'Retorno Gradual (Meio Período)', 'Auxílio-creche']
  },
  {
    id: 7, secao: 'oportunidades',
    organizacao: 'Cresol',
    titulo: 'Portal de Carreiras e Bancos de Talentos',
    link: 'https://cresolcarreiras.gupy.io/',
    modalidade: 'Híbrido / Remoto (conforme área)',
    categorias: ['remoto', 'flexivel', 'banco-de-talentos'],
    beneficios: ['Retorno em Meio Período', 'Auxílio-creche até 7 anos', 'Auxílio Material Escolar']
  },
  {
    id: 8, secao: 'oportunidades',
    organizacao: 'Cadastra',
    titulo: 'Carreiras em Marketing, Dados e CRM',
    link: 'https://cadastra.gupy.io/',
    modalidade: 'Remoto / Híbrido',
    categorias: ['remoto', 'flexivel'],
    beneficios: ['Licença Estendida', 'Auxílio-creche', 'Auxílio Home Office']
  },
  {
    id: 9, secao: 'oportunidades',
    organizacao: 'Unicred',
    titulo: 'Carreiras e Cadastro de Talentos',
    link: 'https://unicredbr.gupy.io/',
    modalidade: 'Híbrido / Home Office',
    categorias: ['remoto', 'flexivel', 'banco-de-talentos'],
    beneficios: ['Licença 180 dias', 'Reembolso Creche/Babá', 'Auxílio Home Office']
  },

  // ---------- Capacitação (10, 12–18) ----------
  {
    id: 10, secao: 'capacitacao',
    organizacao: 'B2Mamy',
    titulo: 'Capacitação e Rede de Empregabilidade para Mães',
    link: 'https://b2mamy.com.br/',
    modalidade: 'On-line',
    categorias: ['capacitacao'],
    beneficios: ['Rede de empregabilidade', 'Comunidade de mães']
  },
  // ---------- Voluntariado (11) ----------
  {
    id: 11, secao: 'voluntariado',
    organizacao: 'Atados',
    titulo: 'Voluntariado em Projetos de Impacto Social (Remoto)',
    link: 'https://www.atados.com.br/',
    modalidade: 'Remoto',
    categorias: ['voluntariado', 'remoto'],
    beneficios: ['Impacto social', 'Remoto']
  },
  {
    id: 12, secao: 'capacitacao',
    organizacao: 'Sebrae Delas',
    titulo: 'Trilhas de Capacitação e Mentorias para Mulheres',
    link: 'https://sebrae.com.br/sites/PortalSebrae/sebraedelas',
    modalidade: 'On-line e presencial',
    categorias: ['capacitacao'],
    beneficios: ['Trilhas', 'Mentorias']
  },
  {
    id: 13, secao: 'capacitacao',
    organizacao: 'Instituto RME',
    titulo: 'Cursos Gratuitos e Rede de Apoio Profissional',
    link: 'https://rme.net.br/',
    modalidade: 'On-line',
    categorias: ['capacitacao'],
    beneficios: ['Cursos gratuitos', 'Rede de apoio']
  },
  {
    id: 14, secao: 'capacitacao',
    organizacao: 'WoMakersCode',
    titulo: 'Capacitação, Bootcamps e Mentoria em Tecnologia',
    link: 'https://womakerscode.org/',
    modalidade: 'On-line',
    categorias: ['capacitacao'],
    beneficios: ['Bootcamps', 'Mentoria', 'Tecnologia']
  },
  {
    id: 15, secao: 'capacitacao',
    organizacao: 'PrograMaria',
    titulo: 'Cursos e Bolsas de Programação para Mulheres',
    link: 'https://www.programaria.org/',
    modalidade: 'On-line',
    categorias: ['capacitacao'],
    beneficios: ['Bolsas', 'Programação']
  },
  {
    id: 16, secao: 'capacitacao',
    organizacao: 'Fundação Bradesco',
    titulo: 'Escola Virtual',
    link: 'https://www.ev.org.br/',
    modalidade: 'On-line (EAD)',
    categorias: ['capacitacao'],
    beneficios: ['Cursos gratuitos']
  },
  {
    id: 17, secao: 'capacitacao',
    organizacao: 'Cresça com o Google',
    titulo: 'Marketing Digital, IA e Carreira',
    link: 'https://grow.google/intl/pt-BR/',
    modalidade: 'On-line',
    categorias: ['capacitacao'],
    beneficios: ['Marketing digital', 'IA', 'Carreira']
  },
  {
    id: 18, secao: 'capacitacao',
    organizacao: 'Escola Virtual.Gov (EV.G)',
    titulo: 'Gestão, Dados e Atendimento',
    link: 'https://www.escolavirtual.gov.br/',
    modalidade: 'On-line (EAD)',
    categorias: ['capacitacao'],
    beneficios: ['Cursos gratuitos', 'Gestão', 'Dados']
  },

  // ---------- Acolhimento Psicológico (19–21) ----------
  {
    id: 19, secao: 'acolhimento',
    organizacao: 'Acolhe Mais',
    titulo: 'Teleatendimento Psicológico do SUS para Mulheres',
    link: 'https://miniapps.saude.gov.br/acolhe-mais/',
    modalidade: 'Teleatendimento',
    categorias: ['apoio-psicologico'],
    beneficios: ['SUS', 'Gratuito']
  },
  {
    id: 20, secao: 'acolhimento',
    organizacao: 'Mapa da Saúde Mental',
    titulo: 'Instituto Vita Alere',
    link: 'https://mapasaudemental.com.br/',
    modalidade: 'On-line',
    categorias: ['apoio-psicologico'],
    beneficios: ['Mapa de serviços de apoio']
  },
  {
    id: 21, secao: 'acolhimento',
    organizacao: 'CVV',
    titulo: 'Apoio Emocional Gratuito e Sigiloso (Chat e 188)',
    link: 'https://cvv.org.br/chat/',
    modalidade: 'Chat e telefone 188',
    categorias: ['apoio-psicologico'],
    beneficios: ['Gratuito', 'Sigiloso', '24 horas']
  }
].map(function (item) {
  return Object.assign({ dataCadastro: DATA_CURADORIA, comunidade: false }, item);
});

/** Vitrine — itens já aprovados (exemplos ilustrativos do MVP). */
const VITRINE_APROVADA = [
  { negocio: 'Ateliê exemplo', responsavel: 'Mãe empreendedora', categoria: 'Artesanato', descricao: 'Peças feitas à mão sob encomenda.', local: 'On-line · todo o Brasil' },
  { negocio: 'Cozinha exemplo', responsavel: 'Mãe empreendedora', categoria: 'Alimentação', descricao: 'Encomendas para festas e eventos.', local: 'Atendimento local' },
  { negocio: 'Estúdio exemplo', responsavel: 'Mãe empreendedora', categoria: 'Serviços digitais', descricao: 'Identidade visual e redes sociais.', local: 'On-line · todo o Brasil' },
  { negocio: 'Aulas exemplo', responsavel: 'Mãe empreendedora', categoria: 'Educação', descricao: 'Reforço escolar e aulas particulares.', local: 'On-line e presencial' }
];

/* ---------------------------------------------------------
   RÓTULOS
   --------------------------------------------------------- */
const ROTULOS_CATEGORIA = {
  'remoto': 'Remoto',
  'flexivel': 'Flexível',
  'banco-de-talentos': 'Banco de talentos',
  'afirmativa-mulheres': 'Afirmativa mulheres',
  'capacitacao': 'Capacitação',
  'voluntariado': 'Voluntariado',
  'apoio-psicologico': 'Apoio psicológico'
};

const TIPO_POR_SECAO = {
  oportunidades: 'Vaga',
  capacitacao: 'Capacitação',
  voluntariado: 'Voluntariado',
  acolhimento: 'Apoio psicológico'
};

const CTA_POR_SECAO = {
  oportunidades: 'Acessar link oficial',
  capacitacao: 'Conhecer iniciativa',
  voluntariado: 'Quero ser voluntária',
  acolhimento: 'Acessar apoio'
};

/* ---------------------------------------------------------
   UTILITÁRIOS
   --------------------------------------------------------- */
const $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
const $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

function escapeHTML(valor) {
  return String(valor == null ? '' : valor)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Remove acentos e padroniza para busca. */
function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Aceita apenas URLs http(s) — evita javascript: vindo do localStorage. */
function urlSegura(valor) {
  try {
    const url = new URL(String(valor).trim());
    return (url.protocol === 'http:' || url.protocol === 'https:') ? url.href : '';
  } catch (e) {
    return '';
  }
}

function lerStorage(chave) {
  try {
    const dados = JSON.parse(localStorage.getItem(chave));
    return Array.isArray(dados) ? dados : [];
  } catch (e) {
    return [];
  }
}

function salvarStorage(chave, lista) {
  try {
    localStorage.setItem(chave, JSON.stringify(lista));
    return true;
  } catch (e) {
    return false;
  }
}

function hojeISO() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + mes + '-' + dia;
}

function parseData(iso) {
  const partes = String(iso).split('-').map(Number);
  return new Date(partes[0], (partes[1] || 1) - 1, partes[2] || 1);
}

function somarMeses(data, meses) {
  const d = new Date(data.getTime());
  const dia = d.getDate();
  d.setMonth(d.getMonth() + meses);
  if (d.getDate() !== dia) d.setDate(0); // ajusta fim de mês (ex.: 31/11 → 30/11)
  return d;
}

function formatarData(data) {
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/* ---------------------------------------------------------
   REGRA DE EXPIRAÇÃO
   - Bancos de talentos: sempre abertos.
   - Vagas comuns (aba Oportunidades): 3 meses após o cadastro.
   - Capacitação, voluntariado e acolhimento: sem expiração.
   --------------------------------------------------------- */
function ehBancoDeTalentos(item) {
  return item.categorias.indexOf('banco-de-talentos') !== -1;
}

function dataValidade(item) {
  if (item.secao !== 'oportunidades' || ehBancoDeTalentos(item)) return null;
  return somarMeses(parseData(item.dataCadastro), VALIDADE_VAGA_MESES);
}

function estaAtiva(item) {
  const validade = dataValidade(item);
  if (!validade) return true;
  const hoje = parseData(hojeISO());
  return hoje <= validade;
}

/* ---------------------------------------------------------
   TOAST
   --------------------------------------------------------- */
let toastTimer = null;
function mostrarToast(mensagem) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = mensagem;
  toast.classList.add('toast--visivel');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('toast--visivel');
  }, 4500);
}

/* ---------------------------------------------------------
   MENU MOBILE
   --------------------------------------------------------- */
const menu = {
  botao: null,
  nav: null,
  abrir: function () {
    this.nav.classList.add('nav--aberta');
    this.botao.setAttribute('aria-expanded', 'true');
    this.botao.setAttribute('aria-label', 'Fechar menu');
  },
  fechar: function () {
    if (!this.nav) return;
    this.nav.classList.remove('nav--aberta');
    this.botao.setAttribute('aria-expanded', 'false');
    this.botao.setAttribute('aria-label', 'Abrir menu');
  },
  estaAberto: function () {
    return this.botao && this.botao.getAttribute('aria-expanded') === 'true';
  }
};

function iniciarMenu() {
  menu.botao = $('.menu-toggle');
  menu.nav = $('#menu-principal');
  if (!menu.botao || !menu.nav) return;

  menu.botao.addEventListener('click', function () {
    if (menu.estaAberto()) menu.fechar(); else menu.abrir();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.estaAberto()) {
      menu.fechar();
      menu.botao.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (menu.estaAberto() && !menu.nav.contains(e.target) && !menu.botao.contains(e.target)) {
      menu.fechar();
    }
  });
}

/* ---------------------------------------------------------
   ROTEADOR (SPA por hash)
   - #pagina           → mostra a página
   - #secao-interna    → mostra a página que contém a seção e rola até ela
   --------------------------------------------------------- */
let primeiraRota = true;

function rotear() {
  const bruto = decodeURIComponent(location.hash.replace(/^#/, ''));
  const hash = (!bruto || bruto === 'topo') ? 'inicio' : bruto;
  let alvo = document.getElementById(hash);
  let pagina = alvo ? alvo.closest('.pagina') : null;

  if (!pagina) {
    pagina = document.getElementById('inicio');
    alvo = pagina;
  }

  $$('.pagina').forEach(function (p) { p.hidden = (p !== pagina); });

  $$('.nav-lista a[data-rota]').forEach(function (link) {
    if (link.dataset.rota === pagina.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.title = (pagina.dataset.titulo || 'Início') + ' · Cuíca';
  menu.fechar();

  if (alvo === pagina) {
    window.scrollTo(0, 0);
    if (!primeiraRota) {
      const titulo = $('h1', pagina);
      if (titulo) {
        titulo.setAttribute('tabindex', '-1');
        titulo.focus({ preventScroll: true });
      }
    }
  } else {
    // Aguarda o layout da página recém-exibida antes de rolar
    requestAnimationFrame(function () {
      alvo.scrollIntoView({ block: 'start' });
      if (!primeiraRota || location.hash) {
        alvo.setAttribute('tabindex', '-1');
        alvo.focus({ preventScroll: true });
      }
    });
  }
  primeiraRota = false;
}

function iniciarRoteador() {
  window.addEventListener('hashchange', rotear);

  // Clique em link para a mesma âncora (hashchange não dispara): força a rota
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const destino = link.getAttribute('href');
    if (destino.length > 1 && destino === location.hash) {
      e.preventDefault();
      rotear();
    }
  });

  rotear();
}

/* ---------------------------------------------------------
   RENDERIZAÇÃO DE CARDS
   --------------------------------------------------------- */
function cardOportunidade(item) {
  const link = urlSegura(item.link);
  const banco = ehBancoDeTalentos(item);
  const validade = dataValidade(item);
  const tipo = item.secao === 'oportunidades'
    ? (banco ? 'Banco de talentos' : 'Vaga')
    : TIPO_POR_SECAO[item.secao];
  const cta = CTA_POR_SECAO[item.secao] || 'Acessar';
  const nomeCompleto = item.organizacao + ' — ' + item.titulo;

  let textoValidade = '';
  if (item.secao === 'oportunidades') {
    textoValidade = banco
      ? 'Banco de talentos · sempre aberto'
      : 'No ar até ' + formatarData(validade);
  }

  const beneficios = (item.beneficios || []).filter(Boolean);

  return (
    '<article class="card-oportunidade">' +
      '<div class="card-topo">' +
        '<span class="card-tipo">' + escapeHTML(tipo) + '</span>' +
        '<span class="card-modalidade">' + escapeHTML(item.modalidade) + '</span>' +
      '</div>' +
      (item.comunidade ? '<span class="card-comunidade">✿ Indicação da comunidade</span>' : '') +
      '<h3 class="card-org">' + escapeHTML(item.organizacao) + '</h3>' +
      '<p class="card-titulo">' + escapeHTML(item.titulo) + '</p>' +
      (beneficios.length
        ? '<ul class="lista-badges" aria-label="Benefícios e destaques">' +
            beneficios.map(function (b) { return '<li class="badge-beneficio">' + escapeHTML(b) + '</li>'; }).join('') +
          '</ul>'
        : '') +
      (textoValidade ? '<p class="card-validade">' + escapeHTML(textoValidade) + '</p>' : '<p class="card-validade" aria-hidden="true"></p>') +
      (link
        ? '<a class="btn-vaga" href="' + escapeHTML(link) + '" target="_blank" rel="noopener noreferrer" ' +
            'aria-label="' + escapeHTML(cta + ': ' + nomeCompleto + ' (abre em nova aba)') + '">' +
            escapeHTML(cta) + ' <span aria-hidden="true">↗</span></a>'
        : '') +
    '</article>'
  );
}

function estadoVazio(titulo, texto) {
  return (
    '<div class="estado-vazio">' +
      '<p class="estado-vazio-titulo">' + escapeHTML(titulo) + '</p>' +
      '<p>' + escapeHTML(texto) + '</p>' +
    '</div>'
  );
}

/* ---------------------------------------------------------
   OPORTUNIDADES — busca, filtros e envio colaborativo
   --------------------------------------------------------- */
const estadoMural = { filtro: 'todas', termo: '' };
let vagasServidor = [];

function sugestoesAtivas() {
  return lerStorage(STORAGE.sugestoes).filter(function (s) {
    return s && Array.isArray(s.categorias) && urlSegura(s.link);
  });
}

function carregarVagasServidor() {
  if (!API_VAGAS_URL || typeof fetch !== 'function') return Promise.resolve();

  return fetch(API_VAGAS_URL, { cache: 'no-store', headers: { 'Accept': 'application/json' } })
    .then(function (res) {
      const tipo = res.headers.get('content-type') || '';
      if (!res.ok || tipo.indexOf('application/json') === -1) return null;
      return res.json();
    })
    .then(function (dados) {
      if (!dados || !dados.ok || !Array.isArray(dados.itens)) return;
      vagasServidor = dados.itens.filter(function (s) {
        return s && Array.isArray(s.categorias) && urlSegura(s.link);
      });
      renderizarMural();
    })
    .catch(function () {});
}

function salvarVagaServidor(nova) {
  if (!API_VAGAS_URL || typeof fetch !== 'function') return Promise.resolve(false);

  return fetch(API_VAGAS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(nova)
  })
    .then(function (res) {
      const tipo = res.headers.get('content-type') || '';
      if (!res.ok || tipo.indexOf('application/json') === -1) return null;
      return res.json();
    })
    .then(function (dados) {
      if (dados && dados.ok && dados.item) {
        vagasServidor.push(dados.item);
        renderizarMural();
        return true;
      }
      return false;
    })
    .catch(function () { return false; });
}

function todasOportunidades() {
  const vistos = Object.create(null);
  const combinadas = OPORTUNIDADES.concat(vagasServidor, sugestoesAtivas());
  return combinadas.filter(function (item) {
    if (!item || !estaAtiva(item)) return false;
    const chave = String(item.id);
    if (vistos[chave]) return false;
    vistos[chave] = true;
    return true;
  });
}

function textoBusca(item) {
  return normalizar([
    item.organizacao,
    item.titulo,
    item.modalidade,
    (item.beneficios || []).join(' '),
    item.categorias.map(function (c) { return ROTULOS_CATEGORIA[c] || c; }).join(' ')
  ].join(' '));
}

function renderizarMural() {
  const lista = $('#lista-oportunidades');
  const contador = $('#contador-oportunidades');
  if (!lista) return;

  const termo = normalizar(estadoMural.termo);
  const itens = todasOportunidades().filter(function (item) {
    const passaFiltro = estadoMural.filtro === 'todas' || item.categorias.indexOf(estadoMural.filtro) !== -1;
    const passaBusca = !termo || textoBusca(item).indexOf(termo) !== -1;
    return passaFiltro && passaBusca;
  });

  if (itens.length) {
    lista.innerHTML = itens.map(cardOportunidade).join('');
  } else {
    lista.innerHTML = estadoVazio(
      'Nada por aqui ainda.',
      'Tente outro termo ou filtro — ou indique uma oportunidade para a comunidade.'
    );
  }

  if (contador) {
    contador.textContent = itens.length === 1
      ? '1 oportunidade encontrada'
      : itens.length + ' oportunidades encontradas';
  }
}

function renderizarSecao(secao, seletor) {
  const lista = $(seletor);
  if (!lista) return;
  const itens = OPORTUNIDADES.filter(function (i) { return i.secao === secao && estaAtiva(i); });
  lista.innerHTML = itens.length
    ? itens.map(cardOportunidade).join('')
    : estadoVazio('Em breve, novidades.', 'Novas iniciativas serão adicionadas aqui.');
}

function iniciarMural() {
  const busca = $('#busca-oportunidades');
  if (busca) {
    busca.addEventListener('input', function () {
      estadoMural.termo = busca.value;
      renderizarMural();
    });
  }

  $$('.filtros-oportunidades .filtro-btn').forEach(function (botao) {
    botao.addEventListener('click', function () {
      definirFiltro(botao.dataset.filtro);
    });
  });

  renderizarMural();
  carregarVagasServidor();
}

function definirFiltro(filtro) {
  estadoMural.filtro = filtro;
  $$('.filtros-oportunidades .filtro-btn').forEach(function (b) {
    const ativo = b.dataset.filtro === filtro;
    b.classList.toggle('ativo', ativo);
    b.setAttribute('aria-pressed', String(ativo));
  });
  renderizarMural();
}

/* ---------------------------------------------------------
   VALIDAÇÃO GENÉRICA DE FORMULÁRIO
   --------------------------------------------------------- */
function validarFormulario(form) {
  const erro = $('.form-erro', form);
  let primeiroInvalido = null;

  $$('.opcoes-pilula', form).forEach(function (g) { g.removeAttribute('aria-invalid'); });

  $$('input, select, textarea', form).forEach(function (campo) {
    campo.removeAttribute('aria-invalid');
    if (campo.disabled || campo.closest('[hidden]')) return;
    if (!campo.checkValidity()) {
      if (campo.type === 'radio') {
        const grupo = campo.closest('.opcoes-pilula');
        if (grupo) grupo.setAttribute('aria-invalid', 'true');
      } else {
        campo.setAttribute('aria-invalid', 'true');
      }
      if (!primeiroInvalido) primeiroInvalido = campo;
    }
  });

  if (primeiroInvalido) {
    if (erro) erro.textContent = 'Revise os campos obrigatórios (*) destacados antes de enviar.';
    primeiroInvalido.focus();
    return false;
  }
  if (erro) erro.textContent = '';
  return true;
}

function limparErros(form) {
  const erro = $('.form-erro', form);
  if (erro) erro.textContent = '';
  $$('[aria-invalid]', form).forEach(function (c) { c.removeAttribute('aria-invalid'); });
}

/* ---------------------------------------------------------
   MODAIS (<dialog>)
   --------------------------------------------------------- */
function iniciarModais() {
  $$('[data-abrir-modal]').forEach(function (botao) {
    botao.addEventListener('click', function () {
      const modal = document.getElementById(botao.dataset.abrirModal);
      if (modal && typeof modal.showModal === 'function') {
        modal.showModal();
        const primeiro = $('input:not([type="radio"]), select, textarea', modal);
        if (primeiro) primeiro.focus();
      }
    });
  });

  $$('dialog.modal').forEach(function (modal) {
    $$('[data-fechar-modal]', modal).forEach(function (b) {
      b.addEventListener('click', function () { modal.close(); });
    });
    // Clique no fundo escuro fecha
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.close();
    });
    modal.addEventListener('close', function () {
      const form = $('form', modal);
      if (form) limparErros(form);
    });
  });
}

/* ---------------------------------------------------------
   ENVIO POR E-MAIL (FormSubmit — paralelo ao localStorage)
   --------------------------------------------------------- */
function enviarPorEmail(assunto, campos) {
  if (!FORMSUBMIT_DESTINO || typeof fetch !== 'function') return Promise.resolve(false);

  const payload = Object.assign({
    _subject: assunto,
    _template: 'table',
    _captcha: 'false'
  }, campos);

  return fetch('https://formsubmit.co/ajax/' + encodeURIComponent(FORMSUBMIT_DESTINO), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  })
    .then(function (res) { return res.ok; })
    .catch(function () { return false; });
}

/* Formulário: indicar oportunidade */
function iniciarFormSugestao() {
  const form = $('#form-sugerir');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validarFormulario(form)) return;

    const dados = new FormData(form);
    const link = urlSegura(dados.get('link'));
    if (!link) {
      $('.form-erro', form).textContent = 'Informe um link válido começando com https://';
      $('#sug-link').setAttribute('aria-invalid', 'true');
      $('#sug-link').focus();
      return;
    }

    const tipo = dados.get('tipo');
    const modalidade = dados.get('modalidade');
    const categorias = [];
    if (modalidade === 'Remoto') categorias.push('remoto');
    if (modalidade === 'Híbrido' || modalidade === 'Flexível') categorias.push('flexivel');
    if (tipo === 'banco-de-talentos') categorias.push('banco-de-talentos');
    if (dados.get('afirmativa')) categorias.push('afirmativa-mulheres');

    const beneficios = String(dados.get('beneficios') || '')
      .split(',')
      .map(function (b) { return b.trim(); })
      .filter(Boolean)
      .slice(0, 6);

    const nova = {
      id: 's-' + Date.now(),
      secao: 'oportunidades',
      comunidade: true,
      organizacao: String(dados.get('empresa')).trim(),
      titulo: String(dados.get('titulo')).trim(),
      link: link,
      modalidade: modalidade,
      categorias: categorias,
      beneficios: beneficios,
      dataCadastro: hojeISO()
    };

    const lista = lerStorage(STORAGE.sugestoes);
    lista.push(nova);
    if (!salvarStorage(STORAGE.sugestoes, lista)) {
      $('.form-erro', form).textContent = 'Não foi possível salvar neste navegador. Verifique se o armazenamento local está habilitado.';
      return;
    }

    const validade = dataValidade(nova);
    salvarVagaServidor(nova);
    enviarPorEmail('[Cuíca] Nova indicação de oportunidade — ' + nova.organizacao, {
      Tipo: tipo === 'banco-de-talentos' ? 'Banco de talentos' : 'Vaga',
      Empresa: nova.organizacao,
      Titulo: nova.titulo,
      Link_oficial: nova.link,
      Modalidade: nova.modalidade,
      Afirmativa_mulheres: dados.get('afirmativa') ? 'Sim' : 'Não',
      Beneficios: nova.beneficios.length ? nova.beneficios.join(', ') : 'Não informado',
      Data_cadastro: nova.dataCadastro,
      Validade: validade ? formatarData(validade) : 'Sempre aberto'
    });

    form.reset();
    $('#modal-sugerir').close();

    mostrarToast(validade
      ? 'Obrigada! Sua indicação foi enviada e fica no ar até ' + formatarData(validade) + '.'
      : 'Obrigada! O banco de talentos foi enviado e fica sempre aberto.');

    estadoMural.termo = '';
    const busca = $('#busca-oportunidades');
    if (busca) busca.value = '';
    definirFiltro('todas');

    if (location.hash !== '#oportunidades') location.hash = '#oportunidades';
  });
}

/* ---------------------------------------------------------
   MÃES EMPREENDEDORAS — vitrine + cadastro com triagem
   --------------------------------------------------------- */
function renderizarVitrine() {
  const lista = $('#lista-vitrine');
  if (!lista) return;

  lista.innerHTML = VITRINE_APROVADA.map(function (n) {
    return (
      '<article class="card-oportunidade card-vitrine">' +
        '<div class="card-topo">' +
          '<span class="card-tipo">' + escapeHTML(n.categoria) + '</span>' +
          '<span class="selo-exemplo">exemplo ilustrativo</span>' +
        '</div>' +
        '<h3 class="card-org">' + escapeHTML(n.negocio) + '</h3>' +
        '<p class="card-titulo">' + escapeHTML(n.descricao) + '</p>' +
        '<p class="card-validade">' + escapeHTML(n.local) + '</p>' +
      '</article>'
    );
  }).join('');
}

function renderizarMeusCadastros() {
  const area = $('#meus-cadastros-vitrine');
  if (!area) return;
  const cadastros = lerStorage(STORAGE.vitrine);
  if (!cadastros.length) { area.innerHTML = ''; return; }

  area.innerHTML =
    '<h3>Cadastros enviados neste navegador</h3>' +
    '<ul>' +
      cadastros.slice().reverse().map(function (c) {
        return (
          '<li class="envio-item">' +
            '<strong>' + escapeHTML(c.negocio) + '</strong>' +
            '<span>' + escapeHTML(c.categoria) + ' · enviado em ' + escapeHTML(formatarData(new Date(c.enviadoEm))) + '</span><br>' +
            '<span class="status-triagem">Em triagem · pendente de aprovação</span>' +
          '</li>'
        );
      }).join('') +
    '</ul>';
}

function iniciarFormVitrine() {
  const form = $('#form-vitrine');
  if (!form) return;

  const descricao = $('#vit-descricao');
  const contador = $('#vit-descricao-contador');
  if (descricao && contador) {
    descricao.addEventListener('input', function () {
      contador.textContent = descricao.value.length + '/280';
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validarFormulario(form)) return;

    const dados = new FormData(form);
    const linkInformado = String(dados.get('link') || '').trim();
    const link = linkInformado ? urlSegura(linkInformado) : '';
    if (linkInformado && !link) {
      $('.form-erro', form).textContent = 'O link precisa começar com https://';
      $('#vit-link').setAttribute('aria-invalid', 'true');
      $('#vit-link').focus();
      return;
    }

    const cadastro = {
      id: 'v-' + Date.now(),
      responsavel: String(dados.get('responsavel')).trim(),
      negocio: String(dados.get('negocio')).trim(),
      categoria: dados.get('categoria'),
      descricao: String(dados.get('descricao')).trim(),
      local: String(dados.get('local') || '').trim(),
      link: link,
      email: String(dados.get('email')).trim(),
      status: 'pendente',
      enviadoEm: new Date().toISOString()
    };

    const lista = lerStorage(STORAGE.vitrine);
    lista.push(cadastro);
    if (!salvarStorage(STORAGE.vitrine, lista)) {
      $('.form-erro', form).textContent = 'Não foi possível salvar neste navegador.';
      return;
    }

    enviarPorEmail('[Cuíca] Novo cadastro na Vitrine — ' + cadastro.negocio, {
      Responsavel: cadastro.responsavel,
      Negocio: cadastro.negocio,
      Categoria: cadastro.categoria,
      Descricao: cadastro.descricao,
      Local_atendimento: cadastro.local || 'Não informado',
      Site_ou_rede: cadastro.link || 'Não informado',
      Email_contato: cadastro.email,
      Status: 'Em triagem (pendente de aprovação)'
    });

    form.reset();
    if (contador) contador.textContent = '0/280';
    renderizarMeusCadastros();
    mostrarToast('Cadastro enviado! Ele está em triagem e aparecerá na vitrine após aprovação.');
  });

  renderizarMeusCadastros();
}

/* ---------------------------------------------------------
   MENTORIA (Em Breve) — interesse de mentora / mentorada
   --------------------------------------------------------- */
function atualizarCamposMentoria(form) {
  const tipo = (form.querySelector('input[name="tipo"]:checked') || {}).value;
  $$('.campos-condicionais', form).forEach(function (grupo) {
    const visivel = grupo.dataset.para === tipo;
    grupo.hidden = !visivel;
    $$('[data-required]', grupo).forEach(function (campo) {
      campo.required = visivel;
      campo.disabled = !visivel;
    });
  });
}

function renderizarContadorMentoria() {
  const el = $('#contador-mentoria');
  if (!el) return;
  const lista = lerStorage(STORAGE.mentoria);
  if (!lista.length) { el.textContent = ''; return; }
  const mentoras = lista.filter(function (i) { return i.tipo === 'mentora'; }).length;
  const mentoradas = lista.length - mentoras;
  el.textContent = mentoras + (mentoras === 1 ? ' mentora' : ' mentoras') + ' e ' +
    mentoradas + (mentoradas === 1 ? ' mentorada' : ' mentoradas') + ' na fila de triagem ✿';
}

function selecionarTipoMentoria(tipo) {
  const form = $('#form-mentoria');
  const radio = form && form.querySelector('input[name="tipo"][value="' + tipo + '"]');
  if (radio) {
    radio.checked = true;
    atualizarCamposMentoria(form);
  }
}

function iniciarFormMentoria() {
  const form = $('#form-mentoria');
  if (!form) return;

  $$('input[name="tipo"]', form).forEach(function (r) {
    r.addEventListener('change', function () {
      const grupo = r.closest('.opcoes-pilula');
      if (grupo) grupo.removeAttribute('aria-invalid');
      atualizarCamposMentoria(form);
    });
  });
  atualizarCamposMentoria(form);

  // CTAs "Quero ser mentora" pré-selecionam o tipo
  $$('[data-tipo-mentoria]').forEach(function (link) {
    link.addEventListener('click', function () {
      selecionarTipoMentoria(link.dataset.tipoMentoria);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validarFormulario(form)) return;

    const dados = new FormData(form);
    const tipo = dados.get('tipo');
    const registro = {
      id: 'm-' + Date.now(),
      tipo: tipo,
      nome: String(dados.get('nome')).trim(),
      email: String(dados.get('email')).trim(),
      area: String(dados.get('area')).trim(),
      experiencia: tipo === 'mentora' ? dados.get('experiencia') : null,
      disponibilidade: tipo === 'mentora' ? dados.get('disponibilidade') : null,
      objetivo: tipo === 'mentorada' ? dados.get('objetivo') : null,
      mensagem: String(dados.get('mensagem') || '').trim(),
      status: 'triagem',
      enviadoEm: new Date().toISOString()
    };

    const lista = lerStorage(STORAGE.mentoria);
    lista.push(registro);
    if (!salvarStorage(STORAGE.mentoria, lista)) {
      $('.form-erro', form).textContent = 'Não foi possível salvar neste navegador.';
      return;
    }

    const perfil = tipo === 'mentora' ? 'Mentora' : 'Mentorada';
    const camposMentoria = {
      Perfil: perfil,
      Nome: registro.nome,
      Email: registro.email,
      Area: registro.area
    };
    if (tipo === 'mentora') {
      camposMentoria.Tempo_experiencia = registro.experiencia;
      camposMentoria.Disponibilidade_mensal = registro.disponibilidade;
    } else {
      camposMentoria.Principal_objetivo = registro.objetivo;
    }
    camposMentoria.Mensagem = registro.mensagem || 'Não informada';
    camposMentoria.Status = 'Triagem';
    enviarPorEmail('[Cuíca] Interesse em Mentoria (' + perfil + ') — ' + registro.nome, camposMentoria);

    form.reset();
    atualizarCamposMentoria(form);
    renderizarContadorMentoria();
    mostrarToast(tipo === 'mentora'
      ? 'Interesse registrado! Seu cadastro de mentora passará por triagem.'
      : 'Interesse registrado! Entraremos em contato conforme disponibilidade e triagem.');
  });

  renderizarContadorMentoria();
}

/* ---------------------------------------------------------
   PITCH
   --------------------------------------------------------- */
function normalizarEmbedYouTube(valor) {
  const seguro = urlSegura(valor);
  if (!seguro) return '';
  const url = new URL(seguro);
  const host = url.hostname.replace(/^www\.|^m\./, '');
  let id = '';

  if (host === 'youtu.be') {
    id = url.pathname.slice(1).split('/')[0];
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const partes = url.pathname.split('/').filter(Boolean);
    if (partes[0] === 'embed' || partes[0] === 'shorts' || partes[0] === 'live') id = partes[1] || '';
    else id = url.searchParams.get('v') || '';
  }

  id = id.replace(/[^a-zA-Z0-9_-]/g, '');
  return id ? 'https://www.youtube.com/embed/' + id + '?rel=0' : '';
}

function iniciarPitch() {
  const player = $('#pitch-player');
  if (!player) return;
  const embed = normalizarEmbedYouTube(PITCH_EMBED_URL);

  if (embed) {
    const iframe = document.createElement('iframe');
    iframe.src = embed;
    iframe.title = 'Pitch da Cuíca no YouTube (até 5 minutos)';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    player.appendChild(iframe);

    const nota = document.createElement('p');
    nota.className = 'pitch-nota';
    nota.textContent = 'Vídeo público no YouTube — não é necessário login para assistir.';
    player.parentNode.after(nota);
  } else {
    player.innerHTML =
      '<div class="pitch-placeholder">' +
        '<span class="pitch-placeholder-icone" aria-hidden="true">▶</span>' +
        '<strong>O pitch chega em breve</strong>' +
        '<p>O vídeo de até 5 minutos será exibido aqui.</p>' +
      '</div>';
  }
}

/* ---------------------------------------------------------
   INICIALIZAÇÃO
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  iniciarMenu();
  iniciarMural();
  renderizarSecao('voluntariado', '#lista-voluntariado');
  renderizarSecao('capacitacao', '#lista-capacitacao');
  renderizarSecao('acolhimento', '#lista-acolhimento');
  renderizarVitrine();
  iniciarModais();
  iniciarFormSugestao();
  iniciarFormVitrine();
  iniciarFormMentoria();
  iniciarPitch();

  // Roteador por último: exibe a página correspondente ao hash atual
  iniciarRoteador();
});
