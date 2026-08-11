//Obligatorio de Programación 1 - 1er semestre 2023 - Realizado por: Manuel Pirez y Matías Tournier

function quitarCaracter(texto, caracter) {
	let nuevoTexto = "";

	for (let i = 0; i < texto.length; i++) {
		if (texto.charAt(i) !== caracter) {
			nuevoTexto += texto.charAt(i);
		}
	}

	return nuevoTexto;
}

function calcularPorcentaje(valor, total) {
	if (total === 0) {
		return 0;
	}

	return ((valor / total) * 100).toFixed(0);
}


function cedulaValida(cedula) {
	let valida = false;

	cedula = quitarCaracter(cedula, ".");
	cedula = quitarCaracter(cedula, "-");

	if (cedula.length === 7) {
		cedula = "0" + cedula;
	}

	let multiplicador = "2987634";
	let digitoAVerificar = cedula.charAt(cedula.length - 1);
	let acumulador = 0;

	for (let i = 0; i < cedula.length - 1; i++) {
		acumulador += parseInt(cedula.charAt(i)) * parseInt(multiplicador.charAt(i));
	}

	let digitoVerificador = (10 - acumulador % 10) % 10;

	if (parseInt(digitoAVerificar) === digitoVerificador) {
		valida = true;
	}

	return valida;
}

function passValida(pass) {
	let valida = false;

	if (pass.length >= 5) {
		let tieneMayus = false;
		let tieneMinus = false;
		let tieneNum = false;
		for (let i = 0; i < pass.length && !valida; i++) {
			let valorASCII = pass.charCodeAt(i);
			if (valorASCII >= 65 && valorASCII <= 90) {
				tieneMayus = true;
			} else if (valorASCII >= 97 && valorASCII <= 122) {
				tieneMinus = true;
			} else if (valorASCII >= 48 && valorASCII <= 57) {
				tieneNum = true;
			}
		}

		if (tieneMayus && tieneMinus && tieneNum) {
			valida = true;
		}
	}

	return valida;
}