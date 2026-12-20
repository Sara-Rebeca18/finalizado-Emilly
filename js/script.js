/* ==========================================================================
   O INEFÁVEL — Uma coleção de tudo aquilo que não soube ser esquecido
   Lógica do museu

   Organização:
   1. Dados das obras (cada obra dialoga com um trecho da carta)
   2. Construção da galeria (molduras, pilastras, poças de luz, poeira)
   3. Câmera: caminhar pela sala (mouse, toque, teclado, roda, botões)
   4. Janelas: obra ampliada e modo de leitura da carta
   5. Trilha sonora ambiente (sintetizada no navegador, sem arquivos protegidos)
   6. Inicialização

   Nenhuma biblioteca externa é necessária: a perspectiva 3D é feita com CSS 3D.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DADOS DAS OBRAS
     A sala tem 1000 unidades de largura. A carta ocupa o centro (x = 500),
     com 10 obras à esquerda e 10 à direita. Cada obra dialoga com um trecho da carta.
     ------------------------------------------------------------------------ */
  const WORLD_W = 1000;
  const CENTER_X = 500;
  const ARTIST = 'Baco Exu do Blues';
  const SOBRE_BACO = "Baco Exu do Blues é o nome artístico de Diogo Álvaro Ferreira Moncorvo, rapper, cantor e compositor nascido em Salvador, na Bahia, em 1996. Ganhou projeção nacional com o álbum de estreia, Esú, de 2017.";

  /* Cada obra é uma música; a capa fica em assets/images/<capa>.jpg.
     "bio" é a biografia da música (fatos sobre a faixa, o álbum e os artistas) e "autor" (opcional)
     troca o texto "Sobre o autor". O poema de cada música vem de js/poemas.js (mesmo id da capa).
     "embed" (opcional): { t: 'album' | 'track', id } faz o botão "Abrir no Spotify" levar direto
     ao álbum/faixa. Sem "embed", o botão leva à busca no Spotify. (O player incorporado foi removido.) */
  const ESU = { t: 'album', id: '3LQZJtA4Ewxt9ijmDcBb4j', nome: 'álbum Esú' };
  const BLUESMAN = { t: 'album', id: '0QMVSKhzT4u2DEd8qdlz4I', nome: 'álbum Bluesman' };
  const QVVJFA = { t: 'album', id: '7dSmIjXuJI4vFgIF06hQ1k', nome: 'álbum QVVJFA?' };

  const OBRAS = [
    /* ---------- ala esquerda ---------- */
    { capa: "te-amo-disgraca",
      titulo: "Te Amo Disgraça",
      cap: "I · O primeiro encanto",
      info: "Álbum Esú · 2017",
      embed: ESU,
      bio: [
        "Uma das canções mais conhecidas de Baco, do álbum de estreia dele, Esú (2017), eleito o 5º melhor disco brasileiro do ano pela Rolling Stone Brasil.",
        "O título é escrito de propósito com a grafia “errada”, brincando com “te amo de graça” e “te amo, desgraça”.",
        "A faixa foi eleita Canção do Ano no Prêmio Multishow, escolhida Melhor Música de Rap no Prêmio Genius Brasil de 2017 e entrou na trilha de uma minissérie da TV Globo. Baco contou que a música nasceu a partir do refrão."] },
    { capa: "queima-a-minha-pele",
      titulo: "Queima Minha Pele",
      part: "Tim Bernardes",
      cap: "II · A marca",
      info: "Álbum Bluesman · 2018",
      embed: BLUESMAN,
      bio: [
        "Faixa de Bluesman, segundo álbum de Baco, lançado em novembro de 2018, com participação do cantor e compositor Tim Bernardes. Os beats são do duo DKVPZ.",
        "Bluesman é um disco-conceito que exalta a negritude; Baco explicou que queria fazer um disco de blues sem cantar blues. A canção também aparece no curta-metragem Bluesman, dirigido por Douglas Bernardt."] },
    { capa: "lagrimas",
      titulo: "Lágrimas",
      part: "Gal Costa",
      cap: "III · A casa cheia",
      info: "Álbum QVVJFA? · 2022",
      embed: QVVJFA,
      bio: [
        "Faixa de QVVJFA?, terceiro álbum de estúdio de Baco, lançado em janeiro de 2022. O título é a pergunta “Quantas vezes você já foi amado?”. O disco tem 12 faixas, produção de Marcelo Delamare e beats de JLZ, Dactes e Nansy Silvvz.",
        "Aqui Baco divide a canção com Gal Costa, cantora baiana, de Salvador como ele, uma das vozes mais importantes da música brasileira."] },
    { capa: "piscina-vazia",
      titulo: "Piscina Vazia",
      cap: "IV · O eco",
      info: "EP Fetiche · 2024",
      bio: [
        "Segunda faixa de FETICHE, EP de sete músicas lançado por Baco em 26 de junho de 2024, pelo selo 999 em parceria com a Sony Music. Foi o primeiro projeto dele desde a assinatura com a gravadora.",
        "Segundo Baco, o EP parte de um desejo de desconstruir a animalização dos corpos negros, em especial dos homens negros. Atingiu 3 milhões de reproduções no Spotify nas primeiras 24 horas e colocou Baco como único brasileiro no Top 10 global da plataforma."] },
    { capa: "20-ligacoes",
      titulo: "20 Ligações",
      cap: "V · A palavra que faltou",
      info: "Álbum QVVJFA? · 2022",
      embed: QVVJFA,
      bio: [
        "Quarta faixa de QVVJFA? (2022), o terceiro álbum de estúdio de Baco. Está entre as músicas mais ouvidas dele nas plataformas de streaming.",
        "No Festival de Verão de 2024, o público cantou a música em coro."] },
    { capa: "mar-de-guerra",
      titulo: "Mar de Guerra",
      part: "Sued Nunes",
      cap: "VI · A dúvida",
      info: "Álbum Hasos · 2025",
      bio: [
        "Faixa de Hasos, quarto álbum de estúdio de Baco, lançado em 18 de novembro de 2025 pelo selo 999 e pela Sony Music. São 18 faixas, e a terapia é o fio narrativo do disco.",
        "O título é a abreviação de uma frase em latim que pode ser traduzida como “a humildade mata o orgulho” e faz referência ao quadro Davi com a Cabeça de Golias, de Caravaggio, em cuja espada aparece a sigla. Sued Nunes está entre os convidados do álbum, ao lado de Vanessa da Mata, Teto, Zeca Veloso, Joyce Alane, Mirella Costa, IVYSON e Carol Biazin."] },
    { capa: "garcom-da-ausencia",
      titulo: "Garçom da Ausência",
      part: "Mirella Costa",
      cap: "VII · A ausência",
      info: "Álbum Hasos · 2025",
      bio: [
        "Faixa de Hasos (2025) com a cantora recifense Mirella Costa. A crítica da Rolling Stone Brasil destacou a música, junto com “Fugindo do Espelho”, como um momento em que a crueldade e a verdade crua viram autocrítica.",
        "O disco foi produzido por Marcelo Delamare, Marcos Maurício, Dactes e JLZ."] },
    { capa: "a-pele-que-habito",
      titulo: "A Pele Que Habito",
      cap: "VIII · Ocupar o espaço",
      info: "Álbum Esú · 2017",
      embed: ESU,
      bio: [
        "Faixa de Esú (2017), com cerca de cinco minutos, uma das mais longas do álbum. Baco achava que seria o grande sucesso do disco; a Rolling Stone Brasil a descreveu como um retrato poético da negritude. O título remete ao filme A Pele que Habito (2011), de Pedro Almodóvar.",
        "O clipe traz modelos negros em um cenário escuro e místico e continua a história do vídeo de “En Tu Mira”."] },
    { capa: "girassois-de-van-gogh",
      titulo: "Girassóis de Van Gogh",
      cap: "IX · A obra de arte",
      info: "Álbum Bluesman · 2018",
      embed: BLUESMAN,
      bio: [
        "Faixa de Bluesman (2018), com beats assinados por DKVPZ e Portugal. O título faz referência à pintura dos girassóis de Vincent van Gogh.",
        "O álbum Bluesman figurou entre os melhores brasileiros de 2018 para a Rolling Stone Brasil, e o clipe dele rendeu a Baco um prêmio no Cannes Lions de 2019, na categoria Entertainment for Music."] },
    { capa: "pior-que-o-mal",
      titulo: "Pior Que o Mal",
      part: "Joyce Alane",
      cap: "X · A idealização",
      info: "Álbum Hasos · 2025",
      bio: [
        "Parceria de Baco com a cantora pernambucana Joyce Alane em Hasos (2025). Joyce Alane é de Pernambuco.",
        "O álbum tem 18 faixas e cerca de 48 minutos."] },

    /* ---------- ala direita ---------- */
    { capa: "pausa-da-sua-tristeza",
      titulo: "Pausa da Sua Tristeza",
      part: "Liniker",
      cap: "XI · O silêncio",
      info: "EP Fetiche · 2024",
      bio: [
        "Parceria com Liniker no EP FETICHE (2024). A canção é assinada por Liniker, Baco, JLZ e Dactes.",
        "A colaboração era uma vontade antiga de Baco; Liniker disse que os dois flertavam com ela havia muito tempo e que era uma honra somar com ele."] },
    { capa: "assassinos-de-saudade",
      titulo: "Assassinos de Saudade",
      part: "Vanessa Da Mata",
      cap: "XII · A saudade",
      info: "Álbum Hasos · 2025",
      bio: [
        "Faixa de Hasos (2025) com Vanessa da Mata, cantora e compositora nascida em Alto Garças, no Mato Grosso, em 1976. A música tem pouco mais de três minutos e composição de Baco.",
        "O álbum tem 18 faixas e a terapia como fio narrativo."] },
    { capa: "sodade",
      titulo: "Sodade",
      cap: "XIII · Os mundos que não conheci",
      info: "EP Fetiche · 2024",
      bio: [
        "Sétima e última faixa do EP FETICHE (2024), composta por Baco e Dactes. O título escreve “saudade” do jeito que se fala. A música ganhou videoclipe.",
        "FETICHE traz samples, uma marca de Baco, e também o reggaeton, novidade no som dele."] },
    { capa: "ligacoes-de-alma",
      titulo: "Ligações de Alma",
      part: "Carol Biazin",
      cap: "XIV · Em algum lugar",
      info: "Single · 2023",
      bio: [
        "Single da cantora Carol Biazin com Baco, lançado em 2023. Mistura elementos do pop com a voz grave de Baco.",
        "A canção começa com um verso de “Telefone Mudo”, do Trio Parada Dura, e fala de confusão sentimental, medo, insegurança, raiva e ressentimento."] },
    { capa: "que-eu-sofra",
      titulo: "Que Eu Sofra",
      part: "Zeca Veloso",
      cap: "XV · A consciência tardia",
      info: "Álbum Hasos · 2025",
      bio: [
        "Faixa de Hasos (2025) com Zeca Veloso, cantor e compositor, filho de Caetano Veloso.",
        "Para a Rolling Stone Brasil, ela e “Pequeno Príncipe” formam o momento em que o álbum coroa um herdeiro cheio de cicatrizes."] },
    { capa: "tardes-que-nunca-acabam",
      titulo: "Tardes Que Nunca Acabam",
      cap: "XVI · O instante",
      info: "Faixa",
      bio: [
        "Faixa de Baco Exu do Blues. O álbum e o ano de lançamento ainda não foram confirmados aqui."] },
    { capa: "prece",
      titulo: "Prece",
      part: ARTIST,
      artista: "N.I.N.A",
      cap: "XVII · O reencontro",
      info: "Single · 2023",
      autor: "N.I.N.A é o nome artístico de Ana Ferreira, cantora e rapper vinda do Rio de Janeiro, conhecida como “a bruta, a braba, a forte”. Já se apresentou no Rock in Rio, em 2024.",
      bio: [
        "Single da cantora e rapper N.I.N.A com participação de Baco, lançado em 28 de setembro de 2023 pela WM Brazil.",
        "Em 2023, Baco também lançou outra parceria, “ligações de alma”, com Carol Biazin."] },
    { capa: "um-pouco",
      titulo: "Um Pouco",
      part: "Carol Biazin",
      cap: "XVIII · Realidade, poesia, mistério",
      info: "Álbum Hasos · 2025",
      bio: [
        "Faixa de Hasos (2025) com Carol Biazin, que antes já havia cantado com Baco no single “ligações de alma”, de 2023.",
        "Hasos tem a terapia como eixo narrativo e reúne convidados como Vanessa da Mata, Zeca Veloso e Joyce Alane."] },
    { capa: "voce-foi-a-melhor",
      titulo: "Você Foi a Melhor",
      cap: "XIX · O que meus olhos encontraram",
      info: "EP Fetiche · 2024",
      bio: [
        "Terceira faixa do EP FETICHE (2024), com cerca de três minutos. O EP saiu em 26 de junho de 2024 e tem sete músicas, com participações de Young Piva e Liniker.",
        "O EP também traz “limão siciliano” (com Young Piva) e “pausa da sua tristeza” (com Liniker)."] },
    { capa: "ultima-noite",
      titulo: "Última Noite",
      cap: "XX · As portas do museu",
      info: "Faixa",
      bio: [
        "Faixa de Baco Exu do Blues. O álbum e o ano de lançamento ainda não foram confirmados aqui."] }
  ];

  /* posição na parede: 10 obras à esquerda da carta, 10 à direita, uma a cada 40 unidades */
  OBRAS.forEach((o, i) => { o.id = o.capa; o.x = i < 10 ? 90 + 40 * i : 550 + 40 * (i - 10); });

  /* Estações do passeio (usadas pelos botões e pelas setas de passo) */
  const ESTACOES = [
    { nome: 'Entrada', x: 35 },
    ...OBRAS.filter(o => o.x < CENTER_X).map(o => ({ nome: o.cap, x: o.x })),
    { nome: 'A carta · obra central', x: CENTER_X, carta: true },
    ...OBRAS.filter(o => o.x > CENTER_X).map(o => ({ nome: o.cap, x: o.x })),
    { nome: 'O livro e a inscrição', x: 960 }
  ];

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spotifySearch = (o) => 'https://open.spotify.com/search/' + encodeURIComponent(o.titulo + ' ' + ARTIST);
  const spotifyUrl = (o) => o.embed ? 'https://open.spotify.com/' + o.embed.t + '/' + o.embed.id : spotifySearch(o);
  const artistaLinha = (o) => (o.artista || ARTIST) + (o.part ? ', part. ' + o.part : '');

  const rotOk = document.getElementById('rotate-ok');
  if (rotOk) rotOk.addEventListener('click', () => document.documentElement.classList.add('no-rotate'));

  /* celular / toque: modo leve */
  let LITE = window.matchMedia('(max-width: 860px), (pointer: coarse)').matches;
  if (LITE) document.body.classList.add('lite');
  /* a galeria é desenhada sem 3D em todos os aparelhos: a capa e o texto da entrada ficam iguais no celular e no desktop */
  document.body.classList.add('flat');
  /* em computadores lentos, o modo leve também é ativado sozinho (ver tick) */
  function enableLite() {
    if (LITE) return;
    LITE = true;
    document.body.classList.add('lite');
    el.rig.style.transform = '';
    document.querySelectorAll('.mote').forEach(m => m.remove());
  }

  const el = {
    intro: $('#intro'), enter: $('#enter'),
    viewport: $('#viewport'), rig: $('#rig'), world: $('#world'),
    artLayer: $('#artLayer'), detailLayer: $('#detailLayer'), pools: $('#pools'), motes: $('#motes'),
    hint: $('#hint'), brand: $('#brand'), track: $('#hud-track'), fill: $('#hud-fill'), mark: $('#hud-mark'), pos: $('#hud-pos'),
    prev: $('#nav-prev'), next: $('#nav-next'), jump: $('#nav-letter'),
    chapter: $('#hud-chapter'),
    letterFrame: $('#open-letter'), letterArt: $('#art-letter'), book: $('#open-book'),
    viewer: $('#viewer'), vArt: $('#v-art'), vKicker: $('#v-kicker'), vTitle: $('#v-title'), vMeta: $('#v-meta'),
    vTrack: $('#v-track'), vBio: $('#v-bio'), vAutor: $('#v-autor'), vPoema: $('#v-poema'), vPoemaSum: $('#v-poema-sum'), vPoemaBody: $('#v-poema-body'),
    vOpen: $('#v-open'), vLetter: $('#v-letter'), vMissing: $('#v-missing'),
    vPrev: $('#v-prev'), vNext: $('#v-next'), vClose: $('#v-close'),
    reader: $('#reader'), rScroll: $('#r-scroll'), rProgress: $('#r-progress'), rClose: $('#r-close'),
    rSmaller: $('#r-smaller'), rBigger: $('#r-bigger'), rSound: $('#r-sound'), manuscrito: $('#manuscrito'),
    audio: $('#audio'), aPlay: $('#a-play'), aMute: $('#a-mute'), aVol: $('#a-vol'), aLabel: $('#a-label')
  };

  /* ------------------------------------------------------------------------
     2. CONSTRUÇÃO DA GALERIA
     ------------------------------------------------------------------------ */

  /* Carrega a capa oficial de assets/images/. Se o arquivo não existir,
     mostra um espaço reservado bem identificado com o nome do arquivo esperado. */
  const coverState = {}; // id -> { src } | { missing: true }

  function showPlaceholder(container, o) {
    container.classList.add('missing');
    container.replaceChildren();
    const ph = document.createElement('span');
    ph.className = 'ph';
    ph.innerHTML = '<span class="ph-k">Espaço para a capa oficial</span><b></b><em></em><code></code>';
    ph.querySelector('b').textContent = o.titulo;
    ph.querySelector('em').textContent = artistaLinha(o);
    ph.querySelector('code').textContent = 'assets/images/' + o.capa + '.jpg';
    container.appendChild(ph);
  }

  function mountCover(container, o) {
    const known = coverState[o.id];
    if (known && known.src) return placeImg(container, o, known.src);
    if (known && known.missing) return showPlaceholder(container, o);

    const exts = ['jpg', 'jpeg', 'png', 'webp'];
    const tryNext = (k) => {
      if (k >= exts.length) {
        coverState[o.id] = { missing: true };
        document.querySelectorAll('[data-cover="' + o.id + '"]').forEach(c => showPlaceholder(c, o));
        return;
      }
      const probe = new Image();
      probe.onload = () => {
        coverState[o.id] = { src: probe.src };
        document.querySelectorAll('[data-cover="' + o.id + '"]').forEach(c => placeImg(c, o, probe.src));
      };
      probe.onerror = () => tryNext(k + 1);
      probe.src = 'assets/images/' + o.capa + '.' + exts[k];
    };
    tryNext(0);
  }

  function placeImg(container, o, src) {
    container.classList.remove('missing');
    container.replaceChildren();
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Capa de “' + o.titulo + '”, ' + artistaLinha(o);
    img.decoding = 'async';
    img.draggable = false;
    container.appendChild(img);
  }

  function buildArt(o, index) {
    const art = document.createElement('section');
    art.className = 'art';
    art.style.setProperty('--x', o.x);
    art.style.setProperty('--i', String(Math.round(Math.abs(o.x - CENTER_X) / 40)));
    art.dataset.obra = o.id;

    art.innerHTML =
      '<div class="lamp-set" aria-hidden="true"><i class="lamp"></i></div>' +
      '<div class="wash" aria-hidden="true"></div>' +
      '<div class="beam" aria-hidden="true"></div>' +
      '<button class="frame" type="button"><span class="mat"><span class="cover" data-cover="' + o.id + '"></span></span></button>' +
      '<div class="plate"><span class="plate-in">' +
        '<span class="plate-kicker"></span><span class="plate-title"></span>' +
        '<span class="plate-meta m1"></span><span class="plate-meta m2"></span>' +
      '</span></div>';

    const btn = $('.frame', art);
    btn.setAttribute('aria-label', 'Ampliar a obra: ' + o.titulo);
    $('.plate-kicker', art).textContent = 'Obra ' + (index + 1) + ' · ' + o.cap.split(' · ')[1];
    $('.plate-title', art).textContent = o.titulo;
    $('.m1', art).textContent = artistaLinha(o);
    $('.m2', art).textContent = o.info;

    btn.addEventListener('click', () => openViewer(index, btn));
    el.artLayer.appendChild(art);
    mountCover($('.cover', art), o);
    return art;
  }

  const arts = OBRAS.map(buildArt); // elementos .art, na mesma ordem de OBRAS

  /* pilastras que dividem a sala em "baias" (uma por obra) */
  const pilasterXs = [];
  for (let x = 70; x <= 470; x += 40) pilasterXs.push(x);   // ala esquerda
  for (let x = 530; x <= 930; x += 40) pilasterXs.push(x);  // ala direita
  pilasterXs.forEach(x => {
    const p = document.createElement('div');
    p.className = 'pilaster';
    p.style.left = x + 'em';
    el.detailLayer.appendChild(p);
  });

  /* poças de luz no piso, sob cada obra (o piso começa em x = -40) */
  [...OBRAS.map(o => o.x), CENTER_X, 957].forEach(x => {
    const pool = document.createElement('div');
    pool.className = 'pool' + (x === CENTER_X ? ' big' : '');
    pool.style.left = (x + 40) + 'em';
    el.pools.appendChild(pool);
  });

  /* partículas de poeira na luz */
  if (!reduceMotion && !LITE) {
    for (let i = 0; i < 26; i++) {
      const m = document.createElement('span');
      const s = 2 + Math.random() * 4;
      m.className = 'mote';
      m.style.cssText =
        'left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (20 + Math.random() * 70).toFixed(1) + '%;' +
        'width:' + s.toFixed(1) + 'px;height:' + s.toFixed(1) + 'px;' +
        '--d:' + (14 + Math.random() * 16).toFixed(1) + 's;--dl:' + (-Math.random() * 20).toFixed(1) + 's;' +
        '--o:' + (0.25 + Math.random() * 0.45).toFixed(2) + ';' +
        '--dx:' + ((Math.random() - 0.5) * 90).toFixed(0) + 'px;--dy:' + (-30 - Math.random() * 90).toFixed(0) + 'px;';
      el.motes.appendChild(m);
    }
  }

  /* trilho de posição: clique para ir a qualquer ponto da sala */
  el.track.addEventListener('click', (e) => {
    const r = el.track.getBoundingClientRect();
    const f = clamp((e.clientX - r.left) / r.width, 0, 1);
    cam.target = view.min + f * (view.max - view.min);
    hideHint();
  });

  /* ------------------------------------------------------------------------
     3. CÂMERA
     cam.x é a coordenada (em px) do mundo que está no centro da tela.
     A cena inteira desliza em X; a perspectiva do CSS faz o resto: os objetos
     mais próximos (banco, pedestal) se movem mais rápido que a parede.
     ------------------------------------------------------------------------ */
  const cam = { x: 0, target: 0 };
  const view = { vw: 1000, u: 10, min: 0, max: 0 };
  const mouse = { x: 0, y: 0 };
  const rot = { rx: 0, ry: 0 };
  const keys = { left: false, right: false };
  let modal = null;          // 'viewer' | 'reader' | null
  let started = false;       // já entrou na exposição?
  let lastCamX = NaN, lastFocusX = NaN;
  let stationIdx = -1;
  let focusedArt = null;
  let suppressClick = false;

  function measure() {
    const oldU = view.u || 10;
    const camEm = cam.x / oldU, targetEm = cam.target / oldU; // preserva a posição ao redimensionar
    view.u = parseFloat(getComputedStyle(el.world).fontSize) || 10;
    view.vw = el.viewport.clientWidth;
    const half = view.vw / 2;
    view.min = Math.min(half, WORLD_W * view.u / 2);
    view.max = Math.max(WORLD_W * view.u - half, view.min);
    cam.target = clamp(targetEm * view.u, view.min, view.max);
    cam.x = clamp(camEm * view.u, view.min, view.max);
    lastCamX = NaN; // força redesenhar/ocultar após redimensionar
    const span = view.max - view.min;
    el.mark.style.left = (span > 0 ? clamp((CENTER_X * view.u - view.min) / span, 0, 1) * 100 : 50).toFixed(2) + '%';
  }

  const stationPx = (i) => clamp(ESTACOES[i].x * view.u, view.min, view.max);
  const nearestStation = (px) => {
    let best = 0, bd = Infinity;
    ESTACOES.forEach((st, i) => { const d = Math.abs(stationPx(i) - px); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  function goToStation(i) {
    i = clamp(i, 0, ESTACOES.length - 1);
    cam.target = stationPx(i);
    hideHint();
  }
  const goToX = (xEm) => { cam.target = clamp(xEm * view.u, view.min, view.max); };

  function updateStationUI() {
    const idx = nearestStation(cam.x);
    if (idx !== stationIdx) {
      stationIdx = idx;
      el.chapter.textContent = ESTACOES[idx].nome;
    }
    const span = view.max - view.min;
    const f = span > 0 ? clamp((cam.x - view.min) / span, 0, 1) : 0;
    el.fill.style.width = (f * 100).toFixed(2) + '%';
    el.pos.style.left = (f * 100).toFixed(2) + '%';
    el.track.setAttribute('aria-valuenow', String(Math.round(f * 100)));
  }

  /* a obra mais próxima do centro da tela "acende" um pouco mais */
  function updateFocus() {
    const centerEm = cam.x / view.u;
    let best = null, bd = 17;
    arts.forEach((a, i) => {
      const d = Math.abs(OBRAS[i].x - centerEm);
      if (d < bd) { bd = d; best = a; }
    });
    if (Math.abs(CENTER_X - centerEm) < 24) best = el.letterArt;
    if (best !== focusedArt) {
      if (focusedArt) focusedArt.classList.remove('focus');
      focusedArt = best;
      if (focusedArt) focusedArt.classList.add('focus');
    }
  }

  /* só desenha o que está perto da câmera (cada obra, pilastra e poça de luz fora da tela fica oculta) */
  const cullItems = [];
  arts.forEach((a, i) => cullItems.push({ n: a, x: OBRAS[i].x }));
  [...el.detailLayer.querySelectorAll('.pilaster')].forEach((n, i) => cullItems.push({ n, x: parseFloat(n.style.left) }));
  [...el.pools.children].forEach(n => cullItems.push({ n, x: parseFloat(n.style.left) - 40 }));
  function cull() {
    const reach = view.vw * 0.5 + view.u * 70;
    for (const it of cullItems) {
      const far = Math.abs(it.x * view.u - cam.x) > reach;
      if (far !== it.far) { it.far = far; it.n.classList.toggle('far', far); }
    }
  }

  let lastT = performance.now();
  let slowN = 0, slowSum = 0;
  function tick(now) {
    const raw = now - lastT;
    const dt = Math.min(0.05, raw / 1000);
    lastT = now;
    /* se a câmera está em movimento e os quadros demoram, troca para o modo leve */
    if (!LITE && started && !modal && Math.abs(cam.target - cam.x) > 1 && raw < 400) {
      slowSum += raw; slowN++;
      if (slowN >= 50) { if (slowSum / slowN > 26) enableLite(); slowN = 0; slowSum = 0; }
    }

    if (!modal && started) {
      const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (dir) { cam.target = clamp(cam.target + dir * view.u * 62 * dt, view.min, view.max); hideHint(); }
    }

    const prev = cam.x;
    cam.x += (cam.target - cam.x) * (1 - Math.exp(-dt * (reduceMotion ? 12 : (drag && drag.moved ? 16 : 5.2))));
    if (Math.abs(cam.target - cam.x) < 0.05) cam.x = cam.target;
    const vel = dt > 0 ? (cam.x - prev) / dt : 0;

    /* inclinação sutil: acompanha o mouse e a velocidade do passo */
    const k = 1 - Math.exp(-dt * 3);
    const ryT = reduceMotion ? 0 : (mouse.x * 1.3 - clamp(vel / (view.u * 70), -1, 1) * 1.6);
    const rxT = reduceMotion ? 0 : (-mouse.y * 0.8);
    rot.ry += (ryT - rot.ry) * k;
    rot.rx += (rxT - rot.rx) * k;

    if (cam.x !== lastCamX) {
      el.world.style.transform = 'translate3d(' + (view.vw / 2 - cam.x).toFixed(2) + 'px,0,0)';
      lastCamX = cam.x;
      cull();
    }

    if (!LITE || cam.x !== lastFocusX) { updateFocus(); updateStationUI(); lastFocusX = cam.x; }
    requestAnimationFrame(tick);
  }

  /* dica de navegação (some assim que o visitante se move) */
  let hintShown = false;
  function showHint() { if (hintShown) return; el.hint.classList.add('show'); }
  function hideHint() { hintShown = true; el.hint.classList.remove('show'); }

  /* --- mouse / toque: arrastar --- */
  let drag = null;
  el.viewport.addEventListener('pointerdown', (e) => {
    if (modal || !started || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag = { x: e.clientX, t: cam.target, moved: false, lx: e.clientX, lt: e.timeStamp, v: 0 };
  });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; el.viewport.classList.add('dragging'); hideHint(); }
    if (drag.moved) {
      cam.target = clamp(drag.t - dx * 1.15, view.min, view.max);
      const dtm = e.timeStamp - drag.lt;
      if (dtm > 0) { drag.v = drag.v * 0.6 + ((drag.lx - e.clientX) * 1.15 / dtm) * 0.4; } // px por ms
      drag.lx = e.clientX; drag.lt = e.timeStamp;
    }
  });
  const endDrag = () => {
    if (!drag) return;
    if (drag.moved) {
      suppressClick = true; setTimeout(() => { suppressClick = false; }, 60);
      /* inércia: o gesto continua um pouco depois de soltar o dedo */
      if (Math.abs(drag.v) > 0.15) cam.target = clamp(cam.target + drag.v * 320, view.min, view.max);
    }
    drag = null;
    el.viewport.classList.remove('dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  /* arrastar não deve "clicar" numa moldura */
  el.viewport.addEventListener('click', (e) => {
    if (suppressClick) { e.stopPropagation(); e.preventDefault(); suppressClick = false; }
  }, true);

  /* --- roda do mouse / trackpad --- */
  el.viewport.addEventListener('wheel', (e) => {
    if (modal || !started) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 32 : (e.deltaMode === 2 ? view.vw : 1);
    cam.target = clamp(cam.target + (e.deltaY + e.deltaX) * unit * 1.05, view.min, view.max);
    hideHint();
  }, { passive: false });

  /* --- teclado --- */
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented) return;
    if (modal) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
      else if (modal === 'viewer' && e.key === 'ArrowLeft') { stepViewer(-1); }
      else if (modal === 'viewer' && e.key === 'ArrowRight') { stepViewer(1); }
      else if (e.key === 'Tab') { trapFocus(e); }
      return;
    }
    if (!started) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT') return;
    switch (e.key) {
      case 'ArrowLeft': case 'a': case 'A': keys.left = true; e.preventDefault(); break;
      case 'ArrowRight': case 'd': case 'D': keys.right = true; e.preventDefault(); break;
      case 'PageUp': goToStation(nearestStation(cam.target) - 1); e.preventDefault(); break;
      case 'PageDown': goToStation(nearestStation(cam.target) + 1); e.preventDefault(); break;
      case 'Home': goToStation(0); e.preventDefault(); break;
      case 'End': goToStation(ESTACOES.length - 1); e.preventDefault(); break;
      case 'c': case 'C': goToStation(ESTACOES.findIndex(s => s.carta)); break;
      case 'm': case 'M': Ambient.toggleMute(); break;
      default: break;
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  });
  window.addEventListener('blur', () => { keys.left = keys.right = false; });

  /* foco por Tab também leva a câmera até a obra (só para foco de teclado) */
  el.artLayer.addEventListener('focusin', (e) => {
    const art = e.target.closest && e.target.closest('.art');
    if (!art || !e.target.matches(':focus-visible')) return;
    goToX(parseFloat(art.style.getPropertyValue('--x')));
  });

  /* --- botões da interface --- */
  el.prev.addEventListener('click', () => goToStation(nearestStation(cam.target) - 1));
  el.next.addEventListener('click', () => goToStation(nearestStation(cam.target) + 1));
  el.jump.addEventListener('click', () => goToStation(ESTACOES.findIndex(s => s.carta)));
  el.brand.addEventListener('click', (e) => { e.preventDefault(); goToStation(0); });

  /* ------------------------------------------------------------------------
     4. JANELAS: obra ampliada e leitura da carta
     ------------------------------------------------------------------------ */
  let returnFocus = null;
  let viewerIdx = 0;

  const modalEl = (name) => (name === 'viewer' ? el.viewer : el.reader);
  function setBackground(inert) {
    [el.viewport, $('#hud'), el.audio, el.brand, el.hint].forEach(n => {
      if (!n) return;
      if (inert) { n.setAttribute('inert', ''); } else { n.removeAttribute('inert'); }
    });
  }
  function showModal(name, opener) {
    if (modal && modal !== name) hideModal(modal, true);
    returnFocus = opener || document.activeElement;
    modal = name;
    keys.left = keys.right = false;
    const m = modalEl(name);
    m.classList.add('open');
    m.setAttribute('aria-hidden', 'false');
    setBackground(true);
    /* com a carta aberta, a galeria atrás não precisa ser desenhada */
    clearTimeout(readerOnT);
    readerOnT = setTimeout(() => { if (modal === name) document.body.classList.add('modal-on'); }, name === 'reader' ? 1100 : 800);
  }
  let readerOnT = 0;
  function hideModal(name, silent) {
    clearTimeout(readerOnT);
    document.body.classList.remove('modal-on');
    const m = modalEl(name);
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
    if (!silent) {
      modal = null;
      setBackground(false);
      if (returnFocus && returnFocus.focus) { try { returnFocus.focus({ preventScroll: true }); } catch (_) { /* nada */ } }
    }
  }
  function closeModal() { if (modal) hideModal(modal); }

  function trapFocus(e) {
    const m = modalEl(modal);
    const f = [...m.querySelectorAll('button:not([disabled]), a[href], input, [tabindex="0"]')].filter(n => n.getClientRects().length > 0);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* --- obra ampliada --- */
  function fillViewer(i) {
    const o = OBRAS[i];
    viewerIdx = i;
    el.vKicker.textContent = 'Obra ' + (i + 1) + ' de ' + OBRAS.length;
    el.vTitle.textContent = o.titulo;
    el.vMeta.textContent = artistaLinha(o);
    el.vTrack.textContent = o.info;
    el.vBio.replaceChildren(...o.bio.map(t => { const p = document.createElement('p'); p.textContent = t; return p; }));
    el.vAutor.textContent = o.autor || SOBRE_BACO;

    /* poema da música: aba recolhida logo abaixo da biografia */
    const p = (window.POEMAS || {})[o.id];
    el.vPoema.hidden = !p;
    el.vPoema.open = false;
    el.vPoemaBody.replaceChildren();
    if (p) {
      el.vPoemaSum.textContent = 'Poema · ' + p.n + ' · ' + p.titulo;
      const sub = document.createElement('p'); sub.className = 'pm-sub'; sub.textContent = p.sub;
      el.vPoemaBody.appendChild(sub);
      p.estrofes.forEach(est => {
        const e = document.createElement('p'); e.className = 'pm-est';
        est.forEach((v, k) => { if (k) e.appendChild(document.createElement('br')); e.append(v); });
        el.vPoemaBody.appendChild(e);
      });
    }

    el.vOpen.href = spotifyUrl(o);
    el.vOpen.textContent = o.embed ? 'Abrir no Spotify' : 'Buscar no Spotify';

    /* moldura ampliada */
    el.vArt.replaceChildren();
    const frame = document.createElement('div');
    frame.className = 'frame';
    frame.innerHTML = '<span class="mat"><span class="cover"></span></span>';
    const cover = $('.cover', frame);
    cover.dataset.cover = o.id;
    el.vArt.appendChild(frame);
    mountCover(cover, o);

    const missing = coverState[o.id] && coverState[o.id].missing;
    el.vMissing.hidden = !missing;
    if (missing) {
      el.vMissing.textContent = '';
      el.vMissing.append('A capa ainda não foi adicionada. Coloque o arquivo ');
      const c = document.createElement('code'); c.textContent = 'assets/images/' + o.capa + '.jpg';
      el.vMissing.append(c, ' e recarregue a página.');
    }
    goToX(o.x); // a câmera acompanha a obra visualizada
  }
  function openViewer(i, opener) {
    fillViewer(i);
    showModal('viewer', opener);
    el.vClose.focus({ preventScroll: true });
  }
  function stepViewer(d) {
    fillViewer((viewerIdx + d + OBRAS.length) % OBRAS.length);
    el.viewer.scrollTop = 0;
  }
  el.vPrev.addEventListener('click', () => stepViewer(-1));
  el.vNext.addEventListener('click', () => stepViewer(1));
  el.vClose.addEventListener('click', closeModal);
  el.viewer.addEventListener('click', (e) => { if (e.target === el.viewer) closeModal(); });
  el.vLetter.addEventListener('click', () => { const op = returnFocus; hideModal('viewer', true); modal = null; openReader(op); });

  /* --- leitura da carta --- */
  let fontScale = 1.28;
  try { const s = parseFloat(localStorage.getItem('inefavel:fs')); if (s >= 1.05 && s <= 1.75) fontScale = s; } catch (_) { /* sem armazenamento */ }
  const applyScale = () => {
    el.manuscrito.style.setProperty('--rfs', fontScale.toFixed(2));
    try { localStorage.setItem('inefavel:fs', fontScale.toFixed(2)); } catch (_) { /* nada */ }
  };
  applyScale();
  el.rSmaller.addEventListener('click', () => { fontScale = clamp(fontScale - 0.1, 1.05, 1.75); applyScale(); });
  el.rBigger.addEventListener('click', () => { fontScale = clamp(fontScale + 0.1, 1.05, 1.75); applyScale(); });
  el.rSound.addEventListener('click', () => Ambient.toggle());

  function openReader(opener) {
    showModal('reader', opener);
    el.rScroll.scrollTop = 0;
    updateProgress();
    setTimeout(() => el.rScroll.focus({ preventScroll: true }), 50);
  }
  const updateProgress = () => {
    const max = el.rScroll.scrollHeight - el.rScroll.clientHeight;
    const p = max > 0 ? el.rScroll.scrollTop / max : 0;
    el.rProgress.firstElementChild.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  };
  el.rScroll.addEventListener('scroll', updateProgress, { passive: true });
  el.rClose.addEventListener('click', closeModal);
  el.rScroll.addEventListener('click', (e) => { if (e.target === el.rScroll) closeModal(); });

  el.letterFrame.addEventListener('click', () => openReader(el.letterFrame));
  /* O pedestal é um link para a playlist no Spotify (ver index.html); não abre a carta. */

  /* ------------------------------------------------------------------------
     5. TRILHA SONORA AMBIENTE
     Música original sintetizada em tempo real com Web Audio (acordes lentos,
     sinos suaves e reverberação). Nenhum arquivo de áudio é distribuído e
     nada toca sem que o visitante peça. Para usar músicas de Baco, use apenas
     o player incorporado oficial (botão "Ouvir no player oficial").
     ------------------------------------------------------------------------ */
  const Ambient = (() => {
    const CHORDS = [[50, 57, 60, 64], [46, 53, 57, 62], [43, 50, 53, 58], [45, 52, 55, 60]]; // Dm9 · Bbmaj7 · Gm7 · Am7
    const BELLS = [74, 77, 79, 81, 84, 86];
    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    let ctx = null, master = null, dry = null, wet = null;
    let playing = false, muted = false, volume = 0.45, chord = 0;
    let chordTimer = null, bellTimer = null, suspendTimer = null;

    function init() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      /* 'playback' usa buffers maiores: menos chance de falhas quando a página está pesada */
      try { ctx = new AC({ latencyHint: 'playback' }); } catch (_) { ctx = new AC(); }
      master = ctx.createGain(); master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp); comp.connect(ctx.destination);

      const conv = ctx.createConvolver();
      const len = Math.floor(ctx.sampleRate * 3.2);
      const ir = ctx.createBuffer(1, len, ctx.sampleRate);
      for (let c = 0; c < 1; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      }
      conv.buffer = ir;
      wet = ctx.createGain(); wet.gain.value = 0.75; wet.connect(conv); conv.connect(master);
      dry = ctx.createGain(); dry.gain.value = 0.5; dry.connect(master);

      /* tom de sala: ruído muito suave e grave */
      const nlen = ctx.sampleRate * 3;
      const nb = ctx.createBuffer(1, nlen, ctx.sampleRate);
      const nd = nb.getChannelData(0);
      for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource(); noise.buffer = nb; noise.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
      const ng = ctx.createGain(); ng.gain.value = 0.018;
      noise.connect(lp); lp.connect(ng); ng.connect(master); noise.start();
      return true;
    }

    function pad(freq, t0, dur) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.06, t0 + dur * 0.38);
      g.gain.linearRampToValueAtTime(0, t0 + dur);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 820; f.Q.value = 0.5;
      [[5, 'sawtooth'], [0, 'sine']].forEach(([det, type], i) => {
        const o = ctx.createOscillator();
        o.type = type; o.frequency.value = i === 1 ? freq / 2 : freq; o.detune.value = det;
        o.connect(f); o.start(t0); o.stop(t0 + dur + 0.2);
      });
      f.connect(g); g.connect(dry); g.connect(wet);
    }

    function bell(midi, t0) {
      const f = mtof(midi);
      [[1, 0.05], [2.76, 0.014]].forEach(([mul, amp]) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * mul;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(amp, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.6);
        o.connect(g); g.connect(wet); g.connect(dry);
        o.start(t0); o.stop(t0 + 4.8);
      });
    }

    function nextChord() {
      if (!playing) return;
      const t = ctx.currentTime + 0.05;
      CHORDS[chord % CHORDS.length].forEach((n, i) => pad(mtof(n), t + i * 0.12, 10.5));
      chord++;
      chordTimer = setTimeout(nextChord, 8500);
    }
    function nextBell() {
      if (!playing) return;
      bell(BELLS[Math.floor(Math.random() * BELLS.length)], ctx.currentTime + 0.05);
      bellTimer = setTimeout(nextBell, 3500 + Math.random() * 6000);
    }

    const level = () => (muted ? 0 : volume * 1.5);
    function ramp(to, secs) {
      if (!master) return;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(to, t + secs);
    }
    function ui() {
      el.audio.classList.toggle('playing', playing);
      el.audio.classList.toggle('muted', muted);
      el.aPlay.setAttribute('aria-label', playing ? 'Pausar trilha ambiente' : 'Reproduzir trilha ambiente');
      el.aPlay.title = playing ? 'Pausar trilha ambiente' : 'Reproduzir trilha ambiente';
      el.aMute.setAttribute('aria-label', muted ? 'Ativar o som' : 'Silenciar');
      el.aLabel.textContent = playing ? (muted ? 'Mudo' : 'Tocando') : 'Trilha ambiente';
      el.rSound.style.opacity = playing ? '1' : '.6';
    }

    function play() {
      if (!ctx && !init()) { el.aLabel.textContent = 'Áudio indisponível'; return; }
      clearTimeout(suspendTimer);
      ctx.resume();
      if (playing) return;
      playing = true;
      ramp(level(), 3);
      nextChord();
      bellTimer = setTimeout(nextBell, 2500);
      ui();
    }
    function pause() {
      if (!playing) return;
      playing = false;
      clearTimeout(chordTimer); clearTimeout(bellTimer);
      ramp(0, 1.6);
      suspendTimer = setTimeout(() => { if (!playing && ctx) ctx.suspend(); }, 2200);
      ui();
    }
    function toggle() { playing ? pause() : play(); }
    function toggleMute() { setMuted(!muted); }
    function setMuted(v) { muted = v; ramp(level(), 0.4); ui(); }
    function setVolume(v) { volume = clamp(v, 0, 1); if (!muted) ramp(level(), 0.2); }

    el.aPlay.addEventListener('click', toggle);
    el.aMute.addEventListener('click', toggleMute);
    el.aVol.addEventListener('input', () => { volume = clamp(el.aVol.value / 100, 0, 1); if (muted && volume > 0) muted = false; ramp(level(), 0.2); ui(); });
    volume = clamp(el.aVol.value / 100, 0, 1);
    ui();
    return { play, pause, toggle, toggleMute, setVolume };
  })();

  /* ------------------------------------------------------------------------
     6. INICIALIZAÇÃO
     ------------------------------------------------------------------------ */
  function enterMuseum() {
    if (started) return;
    started = true;
    el.intro.classList.add('gone');
    document.body.classList.add('inside');
    setTimeout(() => el.viewport.classList.add('lit'), reduceMotion ? 0 : 900); // as luzes se acendem uma a uma
    setTimeout(() => { el.viewport.focus({ preventScroll: true }); }, 400);
    setTimeout(showHint, 3800);
  }
  el.enter.addEventListener('click', enterMuseum);

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measure, 80);
  });
  window.addEventListener('orientationchange', () => setTimeout(measure, 200));

  measure();
  cam.x = cam.target = stationPx(0); // começa diante da entrada
  requestAnimationFrame((t) => { lastT = t; tick(t); });
  if (el.enter) el.enter.focus({ preventScroll: true });
  if (window.matchMedia('(pointer: coarse)').matches) el.hint.textContent = 'Deslize para os lados para caminhar pela galeria';

  /* permite abrir direto pela URL: #carta */
  if (location.hash === '#carta') { enterMuseum(); setTimeout(() => openReader(null), 600); }
})();
