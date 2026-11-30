const msg = document.querySelector("#msg");

document.querySelector("#form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const dados = {
    nome: document.querySelector("#nome").value,
    email: document.querySelector("#email").value,
    senha: document.querySelector("#senha").value,
  };

  const resposta = await fetch("/usuarios", {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(dados),
  });
  const resultado = await resposta.json();

  if (!resposta.ok) {
    msg.textContent = resultado.erro;
    msg.className = "msg erro";
    return;
  }

  msg.textContent = "Conta criada! Indo para o login...";
  msg.className = "msg ok";
  setTimeout(() => (window.location.href = "login.html"), 2000);
});
