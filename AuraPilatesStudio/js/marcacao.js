// Parte II: recolher os dados do formulário e guardar no navegador.
var formulario = document.getElementById("form-marcacao");
var data = document.getElementById("data");
var hoje = new Date();
var ano = hoje.getFullYear();
var mes = String(hoje.getMonth() + 1).padStart(2, "0");
var dia = String(hoje.getDate()).padStart(2, "0");
data.min = ano + "-" + mes + "-" + dia;
var parametros = new URLSearchParams(window.location.search);
var aulaEscolhida = parametros.get("aula");
if (aulaEscolhida) document.getElementById("aula").value = aulaEscolhida;
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (!formulario.checkValidity()) { formulario.reportValidity(); return; }
  var experiencia = document.querySelector('input[name="experiencia"]:checked');
  var pedido = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    telemovel: document.getElementById("telemovel").value,
    aula: document.getElementById("aula").value,
    data: data.value,
    periodo: document.getElementById("periodo").value,
    pessoas: Number(document.getElementById("pessoas").value),
    experiencia: experiencia.value,
    mensagem: document.getElementById("mensagem").value
  };
  var mensagem = document.getElementById("mensagem-confirmacao");
  try {
    var pedidos = JSON.parse(localStorage.getItem("auraMarcacoes")) || [];
    pedidos.push(pedido);
    localStorage.setItem("auraMarcacoes", JSON.stringify(pedidos));
    mensagem.innerHTML = '<div class="alert alert-success mt-3">Pedido guardado neste navegador! Esta é uma demonstração: o estúdio não recebe automaticamente a marcação.</div>';
    formulario.reset();
  } catch (erro) {
    mensagem.innerHTML = '<div class="alert alert-danger mt-3">Não foi possível guardar o pedido neste navegador.</div>';
  }
});
