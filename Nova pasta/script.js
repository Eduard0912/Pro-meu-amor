const inicio = new Date(2025, 1, 25, 0, 0, 0);

function atualizar() {
  const agora = new Date();

  if (isNaN(inicio.getTime())) return;

  const diferenca = agora.getTime() - inicio.getTime();

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
  const segundos = Math.floor((diferenca / 1000) % 60);

  const contador = document.getElementById("contador");

  if (contador) {
    contador.innerText =
      `${dias} dias, ${horas}h ${minutos}m ${segundos}s `;
  }
}

setInterval(atualizar, 1000);
atualizar();

// 👇 ADICIONA ISSO (IMPORTANTE)
function irGaleria() {
  document.getElementById("home").classList.remove("active");
  document.getElementById("galeria").classList.add("active");
}

function voltar() {
  document.getElementById("galeria").classList.remove("active");
  document.getElementById("home").classList.add("active");
}