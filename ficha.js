document.addEventListener("DOMContentLoaded", () => {
  const conteudo = document.getElementById("conteudo");
  const btnLer = document.getElementById("btn-ler");
  const btnFicha = document.getElementById("btn-ficha");
  const btnCompartilhar = document.getElementById("btn-compartilhar");

  let mostrarMais = false;
  let currentLang = "pt"; // precisa bater com mudaridioma.js

  // Função para atualizar o texto do botão dependendo do idioma e estado
  function atualizarTextoBotao() {
    if (mostrarMais) {
      btnLer.innerHTML = `<strong>${btnLer.getAttribute(`data-${currentLang}-alt`)}</strong>`;
    } else {
      btnLer.innerHTML = `<strong>${btnLer.getAttribute(`data-${currentLang}`)}</strong>`;
    }
  }

  // Clique no botão "LER MAIS"
  btnLer.addEventListener("click", () => {
    mostrarMais = !mostrarMais;
    conteudo.classList.toggle("open", mostrarMais);
    atualizarTextoBotao();
  });

  // Clique no botão "FICHA TÉCNICA"
  btnFicha.addEventListener("click", () => {
    document.getElementById("fichatecnica").scrollIntoView({ behavior: "smooth" });
  });

  // Escuta troca de idioma disparada pelo mudaridioma.js
  document.addEventListener("langChange", (e) => {
    currentLang = e.detail.lang;
    atualizarTextoBotao();
  });

  // Inicializa
  atualizarTextoBotao();
});
