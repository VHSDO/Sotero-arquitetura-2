const imagensBase = [
  "projeto1.png",
  "projeto2.png",
  "projeto3.png"
];
const projetos = Array.from({ length: 12 }, (_, i) => {
  return {
    nome: `Projeto ${i + 1}`,
    tipo: "Residencial",
    ano: 2020 + (i % 4), 
    status: (i % 2 === 0) ? "Concluído" : "Em andamento",
    imagem: imagensBase[i % 3]
  };
});
const visaoGrade = document.getElementById("visaoGrade");
const visaoLista = document.getElementById("visaoLista");
const tabelaProjetos = document.getElementById("tabelaProjetos");
const btnGrade = document.getElementById("btnGrade");
const btnLista = document.getElementById("btnLista");
function renderGrade() {
  visaoGrade.innerHTML = "";
  projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("cartao");
    div.innerHTML = `<a href="ficha.html"><img src="${projeto.imagem}" alt="${projeto.nome}"></a>`;
    visaoGrade.appendChild(div);
  });
}
function renderLista() {
  tabelaProjetos.innerHTML = "";
  projetos.forEach(projeto => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${projeto.nome}</td>
      <td>${projeto.tipo}</td>
      <td>${projeto.ano}</td>
      <td>${projeto.status}</td>
    `;
    tabelaProjetos.appendChild(tr);
  });
}
btnGrade.addEventListener("click", () => {
  visaoGrade.style.display = "grid";
  visaoLista.style.display = "none";
  btnGrade.classList.add("ativo");
  btnLista.classList.remove("ativo");
});
btnLista.addEventListener("click", () => {
  visaoGrade.style.display = "none";
  visaoLista.style.display = "block";
  btnLista.classList.add("ativo");
  btnGrade.classList.remove("ativo");
});
renderGrade();
renderLista();
