// Parte II: a seleção altera o detalhe sem recarregar a página.
var aulasDisponiveis = [];
function preencherDetalhe(aula) {
  document.getElementById("seletor-aula").value = aula.id;
  document.getElementById("detalhe-imagem").src = aula.imagem;
  document.getElementById("detalhe-imagem").alt = aula.alt;
  document.getElementById("detalhe-categoria").textContent = aula.categoria.toUpperCase();
  document.getElementById("detalhe-nome").textContent = aula.nome;
  document.getElementById("detalhe-descricao").textContent = aula.descricaoLonga;
  document.getElementById("detalhe-nivel").textContent = aula.nivel;
  document.getElementById("detalhe-duracao").textContent = aula.duracao + " min";
  document.getElementById("detalhe-instrutora").textContent = aula.instrutora;
  document.getElementById("detalhe-vagas").textContent = aula.vagas + " por turma";
  document.getElementById("detalhe-preco").textContent = aula.preco;
  document.getElementById("ligacao-marcar").href = "marcar.html?aula=" + aula.id;
  var beneficios = document.getElementById("detalhe-beneficios");
  beneficios.innerHTML = "";
  for (var i = 0; i < aula.beneficios.length; i++) {
    var item = document.createElement("li"); item.textContent = aula.beneficios[i]; beneficios.appendChild(item);
  }
  var horarios = document.getElementById("detalhe-horarios");
  horarios.innerHTML = "";
  for (var j = 0; j < aula.horarios.length; j++) {
    var etiqueta = document.createElement("span"); etiqueta.className = "badge";
    etiqueta.textContent = aula.horarios[j]; horarios.appendChild(etiqueta);
  }
}
function selecionarAula(id) {
  for (var i = 0; i < aulasDisponiveis.length; i++) {
    if (aulasDisponiveis[i].id === id) { preencherDetalhe(aulasDisponiveis[i]); return; }
  }
  if (aulasDisponiveis.length > 0) preencherDetalhe(aulasDisponiveis[0]);
}
document.getElementById("seletor-aula").addEventListener("change", function () { selecionarAula(this.value); });
fetch("data/aulas.json")
  .then(function (resposta) { if (!resposta.ok) throw new Error("Erro de leitura"); return resposta.json(); })
  .then(function (dados) {
    aulasDisponiveis = dados;
    var seletor = document.getElementById("seletor-aula"); seletor.innerHTML = "";
    for (var i = 0; i < dados.length; i++) {
      var opcao = document.createElement("option"); opcao.value = dados[i].id;
      opcao.textContent = dados[i].nome; seletor.appendChild(opcao);
    }
    var parametros = new URLSearchParams(window.location.search);
    selecionarAula(parametros.get("aula"));
  })
  .catch(function () { document.getElementById("erro-detalhe").innerHTML = '<div class="alert alert-danger">Não foi possível carregar os detalhes das aulas.</div>'; });
