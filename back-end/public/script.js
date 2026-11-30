const icones = { Lanches: "🍔", Salgados: "🥐", Bebidas: "🥤" };

async function verificarLogin() {
  const resposta = await fetch("/me");
  if (!resposta.ok) {
    window.location.href = "login.html";
    return;
  }

  const usuario = await resposta.json();
  document.querySelector("#ola").textContent = `Olá, ${usuario.nome}`;
  carregarProdutos();
}

async function carregarProdutos() {
  const resposta = await fetch("/produtos");
  const produtos = await resposta.json();
  const grade = document.querySelector("#grade");
  grade.innerHTML = "";

  produtos.forEach((p) => {
    const cartao = document.createElement("div");
    cartao.className = "produto";

    const icone = document.createElement("div");
    icone.className = "icone";
    icone.textContent = icones[p.categoria] || "🍽️";

    const nome = document.createElement("h3");
    nome.textContent = p.nome;

    const categoria = document.createElement("p");
    categoria.className = "categoria";
    categoria.textContent = p.categoria;

    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = p.preco;

    const etiqueta = document.createElement("span");
    if (p.estoque > 0) {
      etiqueta.className = "etiqueta";
      etiqueta.textContent = `${p.estoque} disponíveis`;
    } else {
      etiqueta.className = "etiqueta esgotado";
      etiqueta.textContent = "Esgotado";
    }

    cartao.append(icone, nome, categoria, preco, etiqueta);
    grade.appendChild(cartao);
  });
}

document.querySelector("#sair").addEventListener("click", async () => {
  await fetch("/logout", { method: "POST" });
  window.location.href = "index.html";
});

verificarLogin();
