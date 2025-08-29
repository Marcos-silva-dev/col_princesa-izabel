/* ==========================
   DEMO DATA / AUTH
========================== */
const demoTeachers = {
  andre: {
    id: "andre",
    nome: "Prof. André",
    materias: ["Física", "Projeto de Vida", "Educação Financeira"],
    turmas: ["1ºA", "1ºB", "1ºC", "1ºD"],
    // Mapear turma -> courseId do Classroom (preencha com IDs reais no backend)
    classroomCourseIds: {
      "1ºA": "COURSE_ID_1A",
      "1ºB": "COURSE_ID_1B",
      "1ºC": "COURSE_ID_1C",
      "1ºD": "COURSE_ID_1D",
    }
  }
};
let currentUser = null;

/* ==========================
   ELEMENTS
========================== */
const drawer = document.getElementById("drawer");
const newPostBtn = document.getElementById("newPostBtn");
const closeDrawer = document.getElementById("closeDrawer");
const loginModal = document.getElementById("loginModal");
const loginAndre = document.getElementById("loginAndre");
const loginGoogle = document.getElementById("loginGoogle");
const userName = document.getElementById("userName");

const selMateria = document.getElementById("materia");
const selTurma = document.getElementById("turma");
const selTipo = document.getElementById("tipo");
const inputPrazo = document.getElementById("prazo");
const inputTitulo = document.getElementById("titulo");
const inputDescricao = document.getElementById("descricao");
const formPostagem = document.getElementById("formPostagem");
const salvarLocalBtn = document.getElementById("salvarLocal");

const filtroTurma = document.getElementById("filtroTurma");
const filtroTipo = document.getElementById("filtroTipo");
const limparFiltros = document.getElementById("limparFiltros");
const busca = document.getElementById("busca");
const tbodyPostagens = document.getElementById("tbodyPostagens");
const emptyState = document.getElementById("emptyState");

const kpiHoje = document.getElementById("kpiHoje");
const kpiMes = document.getElementById("kpiMes");
const kpiTurmas = document.getElementById("kpiTurmas");
const kpiMaterias = document.getElementById("kpiMaterias");

/* ==========================
   STORAGE
========================== */
function storageKey() {
  return currentUser ? `cepi_posts_${currentUser.id}` : "cepi_posts_anon";
}
function getPosts() {
  try { return JSON.parse(localStorage.getItem(storageKey()) || "[]"); }
  catch { return []; }
}
function setPosts(list) {
  localStorage.setItem(storageKey(), JSON.stringify(list));
}

/* ==========================
   UI HELPERS
========================== */
function openDrawer(){drawer.classList.add("open");}
function closeDrawerFn(){drawer.classList.remove("open");}
function openLogin(){loginModal.setAttribute("aria-hidden","false");}
function closeLogin(){loginModal.setAttribute("aria-hidden","true");}
function fmtDate(d){return new Date(d).toLocaleDateString("pt-BR");}

function loadCombos() {
  // carrega combos conforme usuário
  selMateria.innerHTML = "";
  selTurma.innerHTML = "";
  filtroTurma.innerHTML = `<option value="">Todas</option>`;

  currentUser.materias.forEach(m => {
    const op = document.createElement("option");
    op.value = m; op.textContent = m;
    selMateria.appendChild(op);
  });
  currentUser.turmas.forEach(t => {
    const op = document.createElement("option");
    op.value = t; op.textContent = t;
    selTurma.appendChild(op);

    const fop = document.createElement("option");
    fop.value = t; fop.textContent = t;
    filtroTurma.appendChild(fop);
  });

  kpiTurmas.textContent = currentUser.turmas.length;
  kpiMaterias.textContent = currentUser.materias.length;
}

function renderTable() {
  const q = (busca.value || "").toLowerCase().trim();
  const fT = filtroTurma.value;
  const fTipo = filtroTipo.value;

  const all = getPosts();
  const filtered = all.filter(p => {
    const byTurma = !fT || p.turma === fT;
    const byTipo  = !fTipo || p.tipo === fTipo;
    const txt = `${p.titulo} ${p.descricao}`.toLowerCase();
    const byBusca = !q || txt.includes(q);
    return byTurma && byTipo && byBusca;
  });

  tbodyPostagens.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "none";
  }

  filtered.sort((a,b)=> new Date(b.dataCriacao) - new Date(a.dataCriacao));

  for (const p of filtered) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fmtDate(p.dataCriacao)}</td>
      <td><span class="badge ${p.tipo}">${p.tipo.toUpperCase()}</span></td>
      <td>${p.materia}</td>
      <td>${p.turma}</td>
      <td>${p.titulo}</td>
      <td>${fmtDate(p.prazo)}</td>
      <td><span class="status">${p.status || "Publicado"}</span></td>
    `;
    tbodyPostagens.appendChild(tr);
  }
}

function updateKPIs() {
  const all = getPosts();
  const now = new Date();
  const hoje = all.filter(p => {
    const d = new Date(p.dataCriacao);
    return d.toDateString() === now.toDateString();
  }).length;
  const mes = all.filter(p => {
    const d = new Date(p.dataCriacao);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  kpiHoje.textContent = hoje;
  kpiMes.textContent = mes;
}

/* ==========================
   FORM / POST
========================== */
async function handleSubmit(e){
  e.preventDefault();
  if (!currentUser) { openLogin(); return; }

  const payload = {
    id: crypto.randomUUID(),
    dataCriacao: new Date().toISOString(),
    tipo: selTipo.value,
    materia: selMateria.value,
    turma: selTurma.value,
    titulo: inputTitulo.value.trim(),
    descricao: inputDescricao.value.trim(),
    prazo: inputPrazo.value,
    status: "Publicado"
  };

  // Salva local
  const list = getPosts();
  list.push(payload);
  setPosts(list);

  // Tenta publicar no Classroom (backend)
  try {
    await postToGoogleClassroom(payload);
  } catch (err) {
    console.warn("Falha ao publicar no Classroom:", err);
    payload.status = "Pendente (offline)";
    setPosts(list);
  }

  renderTable();
  updateKPIs();
  closeDrawerFn();
  formPostagem.reset();
}

function handleDraft(){
  const payload = {
    id: crypto.randomUUID(),
    dataCriacao: new Date().toISOString(),
    tipo: selTipo.value || "aviso",
    materia: selMateria.value || currentUser?.materias?.[0] || "Geral",
    turma: selTurma.value || currentUser?.turmas?.[0] || "—",
    titulo: inputTitulo.value.trim() || "(Sem título)",
    descricao: inputDescricao.value.trim() || "",
    prazo: inputPrazo.value || new Date().toISOString().slice(0,10),
    status: "Rascunho"
  };
  const list = getPosts();
  list.push(payload);
  setPosts(list);
  renderTable();
  updateKPIs();
  alert("Rascunho salvo!");
}

/* ==========================
   GOOGLE CLASSROOM (stub)
========================== */
async function postToGoogleClassroom(post){
  // Troque por chamada real ao seu backend (Node/Kotlin/PHP)
  // que segura as credenciais OAuth e chama a Google Classroom API.
  // Exemplo de payload:
  const body = {
    courseId: demoCourseIdFor(post.turma),
    title: post.titulo,
    description: post.descricao,
    dueDate: post.prazo,   // yyyy-mm-dd
    workType: mapTipoToWorkType(post.tipo) // ASSIGNMENT | ANNOUNCEMENT
  };

  // Simulação: atraso e sucesso
  await new Promise(r => setTimeout(r, 600));
  // Para ligar de verdade:
  // await fetch("/api/classroom/post", {
  //   method:"POST",
  //   headers:{ "Content-Type":"application/json" },
  //   body: JSON.stringify(body),
  // });
  return true;
}
function mapTipoToWorkType(tipo){
  if (tipo === "aviso") return "ANNOUNCEMENT";
  return "ASSIGNMENT"; // trabalho e prova como tarefa
}
function demoCourseIdFor(turma){
  return currentUser?.classroomCourseIds?.[turma] || "COURSE_ID_PLACEHOLDER";
}

/* ==========================
   KEYBOARD SECURITY
========================== */
document.addEventListener("keydown", (e)=>{
  // Ctrl + I => abre drawer
  if (e.ctrlKey && e.key.toLowerCase() === "i") {
    e.preventDefault();
    openDrawer();
    return;
  }

  // Bloqueia qualquer outro atalho com Ctrl (sem prejudicar digitação)
  if (e.ctrlKey) {
    e.preventDefault();
  }

  // Bloqueios extras comuns de inspeção
  const key = e.key.toLowerCase();
  if (key === "f12") { e.preventDefault(); }
  if (e.ctrlKey && e.shiftKey && (key === "i" || key === "j" || key === "c")) { e.preventDefault(); }
});

/* ==========================
   EVENTS
========================== */
newPostBtn.addEventListener("click", openDrawer);
closeDrawer.addEventListener("click", closeDrawerFn);
formPostagem.addEventListener("submit", handleSubmit);
salvarLocalBtn.addEventListener("click", handleDraft);

[busca, filtroTipo, filtroTurma].forEach(el => el.addEventListener("input", ()=>{
  renderTable();
}));

limparFiltros.addEventListener("click", ()=>{
  busca.value = "";
  filtroTipo.value = "";
  filtroTurma.value = "";
  renderTable();
});

/* Login demo */
loginAndre.addEventListener("click", ()=>{
  currentUser = demoTeachers.andre;
  userName.textContent = currentUser.nome;
  closeLogin();
  loadCombos();
  renderTable();
  updateKPIs();
});
loginGoogle.addEventListener("click", ()=>{
  alert("Conecte este botão ao seu fluxo OAuth do Google no backend.");
});

/* ==========================
   INIT
========================== */
(function init(){
  openLogin();              // força login de início (demo)
  renderTable();            // desenha vazio
  updateKPIs();
})();
