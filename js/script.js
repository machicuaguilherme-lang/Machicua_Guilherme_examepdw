/* ===== CARRINHO (página servicos.html) ===== */
let carrinho = [];

const botoes = document.querySelectorAll(".comprar");
const lista = document.getElementById("itens");

function atualizarCarrinho() {
  lista.innerHTML = "";                       // limpa a lista
  let total = 0;
  carrinho.forEach(function (p) {
    const li = document.createElement("li");  // cria um item novo
    li.textContent = p.nome + " - " + p.preco + " MT";
    lista.appendChild(li);
    total += p.preco;
  });
  document.getElementById("contador").textContent = carrinho.length;
  document.getElementById("total").textContent = total;
}

botoes.forEach(function (botao) {
  // EVENTO 1: click
  botao.addEventListener("click", function () {
    carrinho.push({ nome: botao.dataset.nome, preco: Number(botao.dataset.preco) });
    atualizarCarrinho();
  });
});

if (document.getElementById("limpar")) {
  document.getElementById("limpar").addEventListener("click", function () {
    carrinho = [];
    atualizarCarrinho();
  });
}

/* ===== FORMULÁRIO (página contacto.html) ===== */
const form = document.getElementById("formulario");

if (form) {
  const campos = form.querySelectorAll("input, select, textarea");

  // Mostra ou limpa o erro de um campo
  function erro(campo, msg) {
    campo.classList.toggle("invalido", msg !== "");
    (campo.type === "checkbox" ? campo.parentElement.nextElementSibling : campo.nextElementSibling).textContent = msg;
  }

  // EVENTO 2: submit
  form.addEventListener("submit", function (e) {
    let temErros = false;
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const tel = document.getElementById("telefone");
    const assunto = document.getElementById("assunto");
    const msg = document.getElementById("mensagem");
    const aceito = document.getElementById("aceito");

    [nome, assunto, msg].forEach(function (c) {          // campos obrigatórios
      if (c.value.trim() === "") { erro(c, "Campo obrigatório"); temErros = true; }
      else erro(c, "");
    });

    if (!/^\S+@\S+\.\S+$/.test(email.value)) { erro(email, "Email inválido"); temErros = true; }
    else erro(email, "");

    if (!/^\d{9}$/.test(tel.value)) { erro(tel, "O telefone deve ter 9 dígitos"); temErros = true; }
    else erro(tel, "");

    if (!aceito.checked) { erro(aceito, "Tem de aceitar"); temErros = true; }
    else erro(aceito, "");

    if (temErros) {
      e.preventDefault();                                // só bloqueia se houver erros
    }                                                    // sem erros: o formulário é enviado normalmente
  });

  // Depois de enviar, a página recarrega com "?nome=..." no endereço: mostramos a confirmação
  if (location.search.includes("nome=")) {
    document.getElementById("sucesso").textContent = "Mensagem enviada com sucesso!";
  }

  // EVENTO 3: input (limpa o erro enquanto escreve)
  campos.forEach(function (c) {
    c.addEventListener("input", function () { erro(c, ""); });
  });
}
