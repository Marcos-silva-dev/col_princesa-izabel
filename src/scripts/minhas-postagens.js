// minhasPostagens.js

// Array de postagens (exemplo, pode vir de um backend futuramente)
let postagens = [
  {
    id: 1,
    titulo: "Atividade de Física - 1ºA",
    descricao: "Resolver exercícios da página 23 até 30",
    prazo: "2025-09-05"
  },
  {
    id: 2,
    titulo: "Projeto de Vida - 1ºC",
    descricao: "Escrever um texto sobre metas pessoais",
    prazo: "2025-09-08"
  }
];

// Renderiza as postagens na tela
function renderizarPostagens() {
  const container = document.getElementById("postagensContainer");
  container.innerHTML = "";

  if (postagens.length === 0) {
    container.innerHTML = "<p class='sem-postagens'>Nenhuma postagem encontrada.</p>";
    return;
  }

  postagens.forEach((post) => {
    const card = document.createElement("div");
    card.classList.add("post-card");

    card.innerHTML = `
      <h3>${post.titulo}</h3>
      <p>${post.descricao}</p>
      <small><b>Prazo:</b> ${post.prazo}</small>
      <div class="post-actions">
        <button onclick="editarPostagem(${post.id})">✏️ Editar</button>
        <button class="delete-btn" onclick="deletarPostagem(${post.id})">🗑️ Excluir</button>
      </div>
    `;

    container.appendChild(card);
  });
}

// Deletar postagem
function deletarPostagem(id) {
  postagens = postagens.filter((p) => p.id !== id);
  renderizarPostagens();
}

// Editar postagem
function editarPostagem(id) {
  const post = postagens.find((p) => p.id === id);
  if (!post) return;

  const novoTitulo = prompt("Editar título:", post.titulo);
  const novaDescricao = prompt("Editar descrição:", post.descricao);
  const novoPrazo = prompt("Editar prazo (AAAA-MM-DD):", post.prazo);

  if (novoTitulo && novaDescricao && novoPrazo) {
    post.titulo = novoTitulo;
    post.descricao = novaDescricao;
    post.prazo = novoPrazo;
    renderizarPostagens();
  }
}

// Inicializa
document.addEventListener("DOMContentLoaded", () => {
  renderizarPostagens();
});
