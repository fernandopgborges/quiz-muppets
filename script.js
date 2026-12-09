/* ==========================================================================
   Qual Muppet você é? — membros e perfis (as perguntas estão em questions.json)
   ========================================================================== */

/* Ordem de exibição dos membros e caminho das fotos (pasta img/) */
const ORDER = ["fernando", "lorenzo", "guilherme", "giovana", "gabriela"];
const IMG = Object.fromEntries(ORDER.map(k => [k, `img/${k}.jpg`]));

const PEOPLE = {
  fernando: {
    name: "Fernando", art: "o", emoji: "🎮", color: "#4f9a2d", dark: "#2b5c14",
    title: "O Criador de Aura",
    tags: "Dev indie · Caçador de promoção · Mestre dos 34 Ks",
    desc: [
      "Você é o <b>Fernando</b>: sempre tem um projeto rodando. Um jogo inteiro nascendo no GameMaker, banco de dados geral, sprites refeitos \"no seu estilo\" porque o original era feinho. Você chama a galera pra opinar (\"qual pode ser o último desafio do meu jogo?\") e, quando alguém não sabe se expressar, responde com um \"morre\" carinhoso e faz do seu jeito mesmo.",
      "Você ri sempre do mesmo tamanho, mede tudo numa escala de <b>aura</b>, sabe de cor a ordem de todas as temporadas de Digimon e acha qualquer jogo pelo menor preço do Brasil. Ah, e se a praia foi desmarcada… <i>not your fault</i>. Claro que não."
    ],
    stats: [["312","risadas com exatamente 34 Ks. Sempre 34."],["45","vezes que alguma coisa teve \"aura\""],["12,4 mil","mensagens no grupo"]],
    quote: "“Aura.”",
    power: "Transformar qualquer ideia em jogo (com escopo infinito)",
    weak: "Desmarcar a praia. Duas vezes. Talvez três.",
    match: "Lorenzo — \"pai, você vai finalmente me amar se eu aprender Unity?\""
  },
  lorenzo: {
    name: "Lorenzo", art: "o", emoji: "🌀", color: "#e8771d", dark: "#8f4207",
    title: "O Caos Criativo",
    tags: "Animador · Guitarrista em segredo · Poeta do \"tipo\"",
    desc: [
      "Você é o <b>Lorenzo</b>: o motor do grupo. Manda mais mensagem que todo mundo, quase sempre em pedacinhos de três palavras, e algumas somem antes que alguém leia. Sua cabeça corre mais rápido que a boca (\"é q tipo… mas assim…\") e ninguém entende o que você quer dizer até a quinta tentativa.",
      "Vive refém do Blender, faz o trabalho de três semanas em uma hora no dia da entrega, manda notícia sem ler a matéria e já esqueceu o que ia falar. Mas é o primeiro a oferecer a casa, implorar pra galera vir e decretar luto oficial quando alguém desmarca: <b>o verão está morto</b>."
    ],
    stats: [["21,5 mil","mensagens: recordista absoluto do grupo"],["48","mensagens apagadas"],["78","vezes que \"esqueceu\" alguma coisa"],["630","mensagens com \"tipo\""]],
    quote: "“Para todo Luis, existe o Marcelo.”",
    power: "Animar qualquer coisa (render pronto em só 40 minutinhos)",
    weak: "Explicar o que quer dizer na primeira tentativa",
    match: "Giovana — já desistiu de entender e só responde \"Lorenzo, tu só fala merda\""
  },
  guilherme: {
    name: "Guilherme", art: "o", emoji: "🧐", color: "#2f78c4", dark: "#174478",
    title: "O Crítico Literal",
    tags: "Nintendista · Revisor de acentos · Zerador profissional",
    desc: [
      "Você é o <b>Guilherme</b>: a voz da razão e da gramática. Lê a matéria inteira, aponta o \"portugues\" sem acento e não deixa passar nem um \"residiario\". Quando a galera enrola pra marcar a viagem, você fecha a data e anuncia: <b>tá selado o destino</b>.",
      "Seu coração é da Nintendo, sua meta é zerar todos os candidatos a GOTY e a pré-venda já tá garantida. Fala \"literalmente\", \"honestamente\" e \"poisé\" como quem respira, e tem o roast mais seco do grupo: \"é o Lorenzo\". Pronto. Não precisa explicar mais nada."
    ],
    stats: [["156","\"literalmente\" ditos (literalmente)"],["72","\"poisé\" de pura sabedoria"],["97","mensagens citando a Anne"],["15,2 mil","mensagens no grupo"]],
    quote: "“Poisé.”",
    power: "Achar o erro de digitação que todo mundo ignorou",
    weak: "O ônibus de Viamão e um backlog que nunca acaba",
    match: "Fernando — dupla da PUC, um sempre guarda lugar pro outro na sala"
  },
  giovana: {
    name: "Giovana", art: "a", emoji: "💅", color: "#d9407c", dark: "#82173f",
    title: "A Sincerona Afiada",
    tags: "Social media · Rainha das figurinhas · Gamer do terror",
    desc: [
      "Você é a <b>Giovana</b>: rápida no gatilho e mais rápida ainda na resposta. Zero paciência pra enrolação. Se o Lorenzo manda foto, \"ninguém pediu\"; se alguém fala besteira, vem 🖕🏼 em sequência. Seu acervo de figurinhas fala por você, e quando o assunto é sério, vai de áudio.",
      "Você corre atrás: currículo, LinkedIn, entrevista, post pra TikTok, Insta e YouTube. Ama um jogo de terror, caça preço justo (\"achem esse jogo por 200 reais pra mim\") e tem casa em Capão. Mas organizar o rolê? \"<b>Resolvam aí e me marquem.</b>\""
    ],
    stats: [["507","figurinhas enviadas: o maior acervo do grupo"],["366","mensagens de voz"],["89","corações partidos 💔"],["228","mensagens citando o Lorenzo"]],
    quote: "“Como pode.”",
    power: "Transformar a foto de um caderno num design aceitável",
    weak: "Preguiça de organizar o rolê que acontece na casa dela",
    match: "Gabriela — \"QUEM É ESSA MULHER, GIOVANA\" é amizade em estado puro"
  },
  gabriela: {
    name: "Gabriela", art: "a", emoji: "✈️", color: "#8a4fd8", dark: "#4b2190",
    title: "A Lenda Internacional",
    tags: "Direto de Dublin · Gerente de pub · Risada em caps lock",
    desc: [
      "Você é a <b>Gabriela</b>: aparece pouco, mas quando aparece é evento. Some por semanas, volta com \"Hey guys, trago notícias\" e em cinco minutos já tá gritando KAKAKAKAKA MDS em caps lock. Trabalha dobrado do outro lado do oceano, gerencia um pub e ainda arruma tempo pra mandar a galera desligar o videogame e pegar sol.",
      "Você é a <b>hype oficial</b> do grupo: \"vamooo 🙏 vai dar bom\". Encara 24 horas de viagem só pra chegar a tempo da festa, e se a festa passar da meia-noite, melhor ainda."
    ],
    stats: [["375","mensagens: qualidade > quantidade"],["1 em 4","mensagens dela é risada"],["1","oceano de distância (e nenhuma de saudade)"]],
    quote: "“pdcre kkkkk”",
    power: "Fazer amizade em qualquer idioma e fuso horário",
    weak: "Chegar depois da meia-noite (culpa do voo)",
    match: "Giovana — defende a amiga de cliente sem noção até do outro lado do mundo"
  }
};

/* As perguntas ficam em questions.json. A cada partida são sorteadas
   `perguntasPorPartida` delas, em ordem aleatória. */
let BANK = [];        // todas as perguntas do JSON
let QUESTIONS = [];   // perguntas sorteadas para a partida atual
let PER_RUN = 15;

/* ==========================================================================
   Lógica do quiz
   ========================================================================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const LETTERS = ["A", "B", "C", "D"];
const SITE_URL = "https://fernandopgborges.github.io/quiz-muppets/";
const mobile = window.matchMedia("(max-width: 600px)");

let idx = 0;          // pergunta atual
let picks = [];       // índice da resposta escolhida em cada pergunta
let orders = [];      // ordem embaralhada das respostas de cada pergunta
let busy = false;
let myWinner = null;
let myScores = null;
let slide = 0;        // tela atual do resultado (celular)

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(id) {
  $$(".screen").forEach(s => s.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Carregamento das perguntas ---------- */
async function loadQuestions() {
  const btn = $("#startBtn");
  btn.disabled = true;
  try {
    const res = await fetch("questions.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    BANK = data.perguntas.map(q => ({
      q: q.pergunta,
      a: q.respostas.map(r => ({ t: r.texto, p: r.principal, s: r.bonus }))
    }));
    PER_RUN = Math.min(data.perguntasPorPartida || BANK.length, BANK.length);
    $("#qtotal").textContent = PER_RUN;
    btn.disabled = false;
  } catch (e) {
    $("#loadError").hidden = false;
    console.error("Não foi possível carregar questions.json", e);
  }
}

/* ---------- Abertura ---------- */
function renderCast() {
  $("#cast").innerHTML = ORDER.map(k => {
    const p = PEOPLE[k];
    return `<figure style="--c:${p.color}"><img src="${IMG[k]}" alt="Foto de ${p.name}"><figcaption>${p.name}</figcaption></figure>`;
  }).join("");
}

function start() {
  if (!BANK.length) return;
  idx = 0;
  picks = [];
  QUESTIONS = shuffle(BANK).slice(0, PER_RUN);   // novo sorteio a cada partida
  orders = QUESTIONS.map(q => shuffle(q.a.map((_, i) => i)));
  $("#bulbs").innerHTML = QUESTIONS.map(() => `<span class="bulb"></span>`).join("");
  show("quiz");
  renderQuestion("enter");
}

/* ---------- Perguntas ---------- */
function renderQuestion(dir) {
  const q = QUESTIONS[idx];
  $("#qcount").textContent = `PERGUNTA ${String(idx + 1).padStart(2, "0")} / ${QUESTIONS.length}`;
  $$(".bulb").forEach((b, i) => {
    b.classList.toggle("on", i < idx);
    b.classList.toggle("cur", i === idx);
  });
  $("#backBtn").disabled = idx === 0;
  $("#question").textContent = q.q;

  const box = $("#answers");
  box.classList.remove("locked");
  box.innerHTML = orders[idx].map((ai, pos) =>
    `<button class="ans" data-a="${ai}"><span class="tag">${LETTERS[pos]}</span><span class="txt">${q.a[ai].t}</span></button>`
  ).join("");
  box.querySelectorAll(".ans").forEach(b => b.addEventListener("click", () => choose(+b.dataset.a, b)));

  const w = $("#qwrap");
  w.classList.remove("enter", "back");
  void w.offsetWidth;
  w.classList.add(dir);
  fitQuestion();
  busy = false;
}

/* No celular a pergunta precisa caber inteira no quadro 9:16, sem rolagem.
   Se as opções não couberem, reduz o texto aos poucos (variável --k do CSS). */
function fitQuestion() {
  const card = $(".quiz-card");
  card.style.setProperty("--k", 1);
  if (!mobile.matches) return;
  const box = $("#answers");
  const overflows = () => box.scrollHeight - box.clientHeight > 1 ||
    $$("#answers .txt").some(t => t.scrollHeight > t.parentElement.clientHeight + 1);
  for (let k = 1; overflows() && k > 0.62; ) {
    k = +(k - 0.04).toFixed(2);
    card.style.setProperty("--k", k);
  }
}

function choose(ai, el) {
  if (busy) return;
  busy = true;
  picks[idx] = ai;
  el.classList.add("picked");
  $("#answers").classList.add("locked");
  setTimeout(() => {
    if (idx < QUESTIONS.length - 1) { idx++; renderQuestion("enter"); }
    else finish();
  }, 420);
}

function goBack() {
  if (busy || idx === 0) return;
  idx--;
  picks.length = idx;
  renderQuestion("back");
}

/* ---------- Pontuação ----------
   Cada resposta dá 3 pontos para a pessoa principal (p) e 1 ponto de bônus
   para a secundária (s). Como as perguntas são sorteadas, cada membro pode
   ter mais ou menos chances numa partida; por isso a pontuação de cada um é
   dividida pelo máximo que ele poderia fazer nas perguntas sorteadas. */
function maxPossible() {
  const mx = Object.fromEntries(ORDER.map(k => [k, 0]));
  QUESTIONS.forEach(q => {
    ORDER.forEach(k => {
      mx[k] += Math.max(...q.a.map(a => (a.p === k ? 3 : 0) + (a.s === k ? 1 : 0)));
    });
  });
  return mx;
}

function computeScores() {
  const raw = Object.fromEntries(ORDER.map(k => [k, 0]));
  picks.forEach((ai, qi) => {
    const a = QUESTIONS[qi].a[ai];
    raw[a.p] += 3;
    if (a.s) raw[a.s] += 1;
  });
  const mx = maxPossible();
  return Object.fromEntries(ORDER.map(k => [k, mx[k] ? raw[k] / mx[k] : 0]));
}

function pickWinner(sc) {
  const max = Math.max(...Object.values(sc));
  const tied = ORDER.filter(k => Math.abs(sc[k] - max) < 1e-9);
  if (tied.length > 1) {
    // desempate: quem foi a resposta principal escolhida mais recentemente
    for (let qi = picks.length - 1; qi >= 0; qi--) {
      const p = QUESTIONS[qi].a[picks[qi]].p;
      if (tied.includes(p)) return p;
    }
  }
  return tied[Math.floor(Math.random() * tied.length)];
}

function pct(sc) {
  const total = Object.values(sc).reduce((a, b) => a + b, 0) || 1;
  const rows = ORDER.map(k => {
    const v = sc[k] / total * 100;
    return { k, f: Math.floor(v), d: v - Math.floor(v) };
  });
  // arredonda mantendo a soma em 100
  let rest = 100 - rows.reduce((a, r) => a + r.f, 0);
  rows.slice().sort((a, b) => b.d - a.d).forEach(r => { if (rest > 0) { r.f++; rest--; } });
  return Object.fromEntries(rows.map(r => [r.k, r.f]));
}

function finish() {
  myScores = computeScores();
  myWinner = pickWinner(myScores);
  document.body.classList.add("closed");
  setTimeout(() => {
    renderResult(myWinner, true);
    show("result");
    goSlide(0, true);
    setTimeout(() => {
      document.body.classList.remove("closed");
      confetti(PEOPLE[myWinner].color);
      animateBars();
    }, 350);
  }, 2300);
}

/* ---------- Resultado ---------- */
function renderResult(key, mine) {
  const p = PEOPLE[key];
  const sec = $("#result");
  sec.style.setProperty("--pc", p.color);
  sec.style.setProperty("--pc-dark", p.dark);
  sec.classList.toggle("other", !mine);

  $("#viewing").textContent = mine ? "" : `Espiando o perfil ${p.art === "a" ? "da" : "do"} ${p.name}`;
  $("#youare").textContent = mine ? "VOCÊ É" : (p.art === "a" ? "ESTA É A" : "ESTE É O");
  $("#rimg").src = IMG[key];
  $("#rimg").alt = `Foto de ${p.name}`;
  $("#rbadge").textContent = p.emoji;
  $("#rname").textContent = p.name.toUpperCase();
  $("#rtitle").textContent = p.title;
  $("#rtags").textContent = p.tags;
  $("#rquote").textContent = p.quote;
  $("#rdesc").innerHTML = p.desc.map(t => `<p>${t}</p>`).join("");
  $("#rstats").innerHTML = p.stats.map(([n, l]) =>
    `<div class="stat"><div class="n">${n}</div><div class="l">${l}</div></div>`
  ).join("");
  $("#rtraits").innerHTML = `
    <div class="trait"><div class="k">Superpoder</div><div class="v">${p.power}</div></div>
    <div class="trait"><div class="k">Ponto fraco</div><div class="v">${p.weak}</div></div>
    <div class="trait wide"><div class="k">Par ideal no grupo</div><div class="v">${p.match}</div></div>`;

  // dispara de novo as animações de entrada
  ["#rname", ".frame"].forEach(s => {
    const e = $(s);
    e.style.animation = "none";
    void e.offsetWidth;
    e.style.animation = "";
  });

  renderRows(key);
  $("#mineBtn").hidden = mine;
}

function renderRows(selected) {
  const P = pct(myScores);
  const sorted = ORDER.slice().sort((a, b) =>
    myScores[b] - myScores[a] || (a === myWinner ? -1 : b === myWinner ? 1 : 0)
  );
  $("#rows").innerHTML = sorted.map(k => {
    const p = PEOPLE[k];
    return `<button class="row${k === myWinner ? " win" : ""}${k === selected ? " sel" : ""}" data-k="${k}" style="--rc:${p.color}" aria-label="${p.name}: ${P[k]}%. Ver perfil">
      <img src="${IMG[k]}" alt=""><span class="nm">${p.name}</span>
      <span class="track"><span class="fill" data-w="${P[k]}"></span></span><span class="pc">${P[k]}%</span></button>`;
  }).join("");
  $("#rows").querySelectorAll(".row").forEach(r => r.addEventListener("click", () => {
    const k = r.dataset.k;
    renderResult(k, k === myWinner);
    animateBars(true);
    toResultTop();
  }));
}

function animateBars(instant) {
  $$(".fill").forEach(f => {
    if (instant) {
      f.style.transition = "none";
      f.style.width = f.dataset.w + "%";
      void f.offsetWidth;
      f.style.transition = "";
    } else {
      requestAnimationFrame(() => { f.style.width = f.dataset.w + "%"; });
    }
  });
}

function toResultTop() {
  if (mobile.matches) goSlide(0);
  else $("#result").scrollIntoView({ behavior: "smooth" });
}

/* ---------- Telas do resultado no celular (estilo stories) ---------- */
const slidesEl = $("#slides");
const slideCount = $$(".slide").length;
$("#storyBar").innerHTML = Array.from({ length: slideCount }, () => "<span></span>").join("");

function updateStory() {
  $$("#storyBar span").forEach((s, i) => {
    s.classList.toggle("done", i < slide);
    s.classList.toggle("cur", i === slide);
  });
  $("#prevSlide").disabled = slide === 0;
  $("#nextSlide").disabled = slide === slideCount - 1;
}

function goSlide(i, instant) {
  slide = Math.max(0, Math.min(slideCount - 1, i));
  slidesEl.scrollTo({ left: slide * slidesEl.clientWidth, behavior: instant ? "auto" : "smooth" });
  $$(".slide")[slide].scrollTop = 0;
  updateStory();
}

slidesEl.addEventListener("scroll", () => {
  if (!slidesEl.clientWidth) return;
  const i = Math.round(slidesEl.scrollLeft / slidesEl.clientWidth);
  if (i !== slide) { slide = i; updateStory(); }
}, { passive: true });

/* ---------- Extras ---------- */
function confetti(main) {
  const colors = [main, "#f5b82e", "#ffe08a", "#ffffff", "#c8283c"];
  const box = document.createElement("div");
  box.className = "confetti";
  for (let i = 0; i < 90; i++) {
    const c = document.createElement("i");
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    c.style.setProperty("--r", (Math.random() * 900 - 450) + "deg");
    c.style.animationDuration = (2.2 + Math.random() * 2.2) + "s";
    c.style.animationDelay = (Math.random() * .6) + "s";
    if (Math.random() < .3) { c.style.width = "10px"; c.style.height = "10px"; c.style.borderRadius = "50%"; }
    box.appendChild(c);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 5500);
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

async function share() {
  const p = PEOPLE[myWinner];
  const P = pct(myScores);
  const text = `🎭 Fiz o quiz "Qual Muppet você é?" e deu: ${p.name.toUpperCase()}, ${p.title} ${p.emoji} (${P[myWinner]}%)\n\nDescubra qual Muppet você é: ${SITE_URL}`;
  try {
    if (navigator.share) { await navigator.share({ title: "Qual Muppet você é?", text }); return; }
  } catch (e) {
    if (e && e.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(text);
    toast("Resultado copiado! Cola no grupo 📋");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Resultado copiado! Cola no grupo 📋"); }
    catch (_) { toast("Não deu pra copiar 😔"); }
    ta.remove();
  }
}

/* ---------- Eventos ---------- */
$("#startBtn").addEventListener("click", start);
$("#backBtn").addEventListener("click", goBack);
$("#againBtn").addEventListener("click", () => show("intro"));
$("#shareBtn").addEventListener("click", share);
$("#mineBtn").addEventListener("click", () => { renderResult(myWinner, true); animateBars(true); toResultTop(); });
$("#prevSlide").addEventListener("click", () => goSlide(slide - 1));
$("#nextSlide").addEventListener("click", () => goSlide(slide + 1));
$$("[data-go]").forEach(b => b.addEventListener("click", () => goSlide(+b.dataset.go)));
window.addEventListener("resize", () => {
  if ($("#quiz").classList.contains("active")) fitQuestion();
  if ($("#result").classList.contains("active")) goSlide(slide, true);
});

document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if ($("#quiz").classList.contains("active")) {
    const k = e.key.toUpperCase();
    let pos = ["1", "2", "3", "4"].indexOf(k);
    if (pos < 0) pos = LETTERS.indexOf(k);
    if (pos >= 0) {
      const b = $$("#answers .ans")[pos];
      if (b) { e.preventDefault(); b.click(); }
    } else if (e.key === "Backspace" || e.key === "ArrowLeft") {
      e.preventDefault();
      goBack();
    }
  } else if ($("#result").classList.contains("active") && mobile.matches) {
    if (e.key === "ArrowRight") goSlide(slide + 1);
    if (e.key === "ArrowLeft") goSlide(slide - 1);
  }
});

// as fontes do Google chegam depois: reajusta a pergunta quando carregarem
if (document.fonts) document.fonts.ready.then(() => { if ($("#quiz").classList.contains("active")) fitQuestion(); });

renderCast();
loadQuestions();
