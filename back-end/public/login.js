const msg = document.querySelector("#msg");

document.querySelector("#form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const dados = {
    email: document.querySelector("#email").value,
    senha: document.querySelector("#senha").value,
  };

  const resposta = await fetch("/login", {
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

  window.location.href = "index.html";
});
