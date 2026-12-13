// Parte II: listagem de aulas carregada de um ficheiro JSON.
var todasAulas = [];
var categoriaAtual = "todas";

function mostrarAulas() {
  var lista = document.getElementById("lista-aulas");
  var pesquisa = document.getElementById("pesquisa-aulas").value.toLowerCase();
  var quantidade = 0;
  lista.innerHTML = "";
  for (var i = 0; i < todasAulas.length; i++) {
    var aula = todasAulas[i];
    var correspondeCategoria = categoriaAtual === "todas" || aula.categoria === categoriaAtual;
    var correspondePesquisa = aula.nome.toLowerCase().includes(pesquisa) || aula.instrutora.toLowerCase().includes(pesquisa);
    if (correspondeCategoria && correspondePesquisa) {
      quantidade++;
      var coluna = document.createElement("div");
      coluna.className = "col-md-6 col-lg-3";
      coluna.innerHTML = '<article class="class-card h-100"><div class="media"><img src="' + aula.imagem + '" alt="' + aula.alt + '" loading="lazy"><span class="badge rounded-pill categoria">' + aula.categoria + '</span></div><div class="body"><h3 class="aula-nome">' + aula.nome + '</h3><p class="aula-descricao">' + aula.descricao + '</p><div class="meta"><span class="pill pill-level">' + aula.nivel + '</span><span class="pill pill-dur">' + aula.duracao + ' min</span></div><div class="linha-info"><span class="instrutora">' + aula.instrutora + '</span><span class="preco">' + aula.preco + '€ <small>/ aula</small></span></div><a class="btn btn-outline-bordo mt-3 justify-content-center" href="aula.html?aula=' + aula.id + '">Ver detalhe</a></div></article>';
      lista.appendChild(coluna);
    }
  }
  document.getElementById("total-aulas").textContent = quantidade + (quantidade === 1 ? " aula encontrada" : " aulas encontradas");
  if (quantidade === 0) lista.innerHTML = '<p class="col-12">Não foram encontradas aulas para esta pesquisa.</p>';
}

var botoes = document.querySelectorAll("#filtros-categoria button");
for (var j = 0; j < botoes.length; j++) {
  botoes[j].addEventListener("click", function () {
    categoriaAtual = this.getAttribute("data-categoria");
    for (var k = 0; k < botoes.length; k++) botoes[k].classList.remove("active");
    this.classList.add("active");
    mostrarAulas();
  });
}
document.getElementById("pesquisa-aulas").addEventListener("input", mostrarAulas);
fetch("data/aulas.json")
  .then(function (resposta) { if (!resposta.ok) throw new Error("Não foi possível ler os dados."); return resposta.json(); })
  .then(function (dados) { todasAulas = dados; mostrarAulas(); })
  .catch(function () { document.getElementById("erro-aulas").innerHTML = '<div class="alert alert-danger">Não foi possível carregar as aulas. Abre o site através do Live Server.</div>'; });
