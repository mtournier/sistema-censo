//Obligatorio de Programación 1 - 1er semestre 2023 - Realizado por: Manuel Pirez y Matías Tournier

function ocultarDivs() {
  //divs ocultos
  document.querySelector("#screenLogin").style.display = "none";
  document.querySelector("#screenInicial").style.display = "none";
  document.querySelector("#screenLogCensista").style.display = "none";
  document.querySelector("#screenLogInvitado").style.display = "none";
  document.querySelector("#screenRegistro").style.display = "none";
  document.querySelector("#screenAccesoCensista").style.display = "none";
  document.querySelector("#screenAccesoInvitado").style.display = "none";
  document.querySelector("#menuBotonesCensista").style.display = "none";
  document.querySelector("#screenRealizarCenso").style.display = "none";
  document.querySelector("#screenValidarPrecarga").style.display = "none";
  document.querySelector("#screenReasignarPrecargas").style.display = "none";
  document.querySelector("#screenVerPrecargasPendientes").style.display = "none";
  document.querySelector("#screenEstadisticaCensista").style.display = "none";
  document.querySelector("#menuBotonesInvitado").style.display = "none";
  document.querySelector("#screenPrecargaDatos").style.display = "none";
  document.querySelector("#screenVerPrecarga").style.display = "none";
  document.querySelector("#screenEstadisticaInvitado").style.display = "none";
  document.querySelector("#menuBotonesInvitado").style.display = "none";

  //forms ocultos
  document.querySelector("#formModPrecarga").style.display = "none";
  document.querySelector("#formVerPrecargaInvitado").style.display = "none";
}

function mostrarDiv(id) {
  document.querySelector("#" + id).style.display = "block";
}

function mostrarSeleccionLogin() {
  let comboLogin = document.querySelector("#comboLogin");
  comboLogin.addEventListener('change', validarSeleccionLogin);
}

function validarSeleccionLogin() {
  let seleccion = document.querySelector("#comboLogin").value;
  let loginCensista = document.querySelector("#screenLogCensista");
  let loginInvitado = document.querySelector("#screenLogInvitado");

  if (seleccion === "CENSISTA") {
    loginCensista.style.display = "block";
    loginInvitado.style.display = "none";
  } else if (seleccion === "INVITADO") {
    loginInvitado.style.display = "block";
    loginCensista.style.display = "none";
  } else {
    loginInvitado.style.display = "none";
    loginCensista.style.display = "none";
  }
}

//Eventos botón menú Censista

function moverANuevoCensoCensista() {
	ocultarDivs();
	mostrarDiv("screenAccesoCensista");
	mostrarDiv("menuBotonesCensista");
	mostrarDiv("screenRealizarCenso");

}

function moverAVerMisPrecargas() {
	ocultarDivs();
	mostrarDiv("screenAccesoCensista");
	mostrarDiv("menuBotonesCensista");
	mostrarDiv("screenVerPrecargasPendientes");
}

function moverAValidarPrecargas() {
	ocultarDivs();
	mostrarDiv("screenAccesoCensista");
	mostrarDiv("menuBotonesCensista");
	mostrarDiv("screenValidarPrecarga");
}

function moverAReasignarPrecargas() {
	ocultarDivs();
	mostrarDiv("screenAccesoCensista");
	mostrarDiv("menuBotonesCensista");
	mostrarDiv("screenReasignarPrecargas");
}

function moverAVisualizacionEstadistica() {
	ocultarDivs();
	mostrarDiv("screenAccesoCensista");
	mostrarDiv("menuBotonesCensista");
	mostrarDiv("screenEstadisticaCensista");
}

function moverARegistrar() {
	ocultarDivs();
	mostrarDiv("screenLogin");
	mostrarDiv("screenRegistro");
}

//Eventos botón menú Invitado

function moverAPrecargarDatos() {
	ocultarDivs();
	mostrarDiv("screenAccesoInvitado");
	mostrarDiv("menuBotonesInvitado");
	mostrarDiv("screenPrecargaDatos");
}

function moverAVerPrecarga() {
	ocultarDivs();
	mostrarDiv("screenAccesoInvitado");
	mostrarDiv("menuBotonesInvitado");
	mostrarDiv("screenVerPrecarga");
}

function moverAVerStatsInvitado() {
	ocultarDivs();
	mostrarDiv("screenAccesoInvitado");
	mostrarDiv("menuBotonesInvitado");
	mostrarDiv("screenEstadisticaInvitado");
}