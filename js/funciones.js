//Obligatorio de Programación 1 - 1er semestre 2023 - Realizado por: Manuel Pirez y Matías Tournier

window.addEventListener("load", inicio);

let sistema = new Sistema();
sistema.datosPrecargados();

function inicio() {
	document.querySelector("#btnARegistro").addEventListener("click", moverARegistrar);
	document.querySelector("#btnRegistrar").addEventListener("click", registrar);
	document.querySelector("#btnLogin").addEventListener("click", loginCensista);
	document.querySelector("#btnIngresoInvitado").addEventListener("click", loginInvitado);
	document.querySelector("#btnLogoutCensista").addEventListener("click", logoutCensista);
	document.querySelector("#btnLogoutInvitado").addEventListener("click", logoutInvitado);
	document.querySelector("#btnIngresarCenso").addEventListener("click", ingresarCensoCensista);
	document.querySelector("#btnEnviarPrecarga").addEventListener("click", ingresarPrecargaInvitado);
	document.querySelector("#btnCargarFormModPrecarga").addEventListener("click", cargarFormModPrecarga);
	document.querySelector("#btnIngresarModPrecarga").addEventListener("click", modificarYValidarPrecarga);
	document.querySelector("#btnReasignarPrecarga").addEventListener("click", reasignarPrecarga);
	document.querySelector("#btnComboStatsDeptos").addEventListener("click", cargarTablaStatsEdadCensista);
	document.querySelector("#btnActualizarPrecarga").addEventListener("click", actualizarPrecargaInvitado);
	document.querySelector("#btnBuscarPrecargaInvitado").addEventListener("click", cargarDatosPrecargaInvitado);
	document.querySelector("#btnBorrarDatosPrecarga").addEventListener("click", borrarPrecargaInvitado);
	document.querySelector("#btnARealizarCenso").addEventListener("click", moverANuevoCensoCensista);
	document.querySelector("#btnAVerPrecargasPendientes").addEventListener("click", moverAVerMisPrecargas);
	document.querySelector("#btnAValidarPrecarga").addEventListener("click", moverAValidarPrecargas);
	document.querySelector("#btnAReasignarPrecargas").addEventListener("click", moverAReasignarPrecargas);
	document.querySelector("#btnAEstadisticaCensista").addEventListener("click", moverAVisualizacionEstadistica);
	document.querySelector("#btnAPrecargaDatos").addEventListener("click", moverAPrecargarDatos);
	document.querySelector("#btnAVerPrecarga").addEventListener("click", moverAVerPrecarga);
	document.querySelector("#btnAEstadisticaInvitado").addEventListener("click", moverAVerStatsInvitado);
	document.querySelector("#btnARealizarCenso").addEventListener("click", moverANuevoCensoCensista);

	ocultarDivs();
	comboDeptos();
	comboOcupacion();
	mostrarDiv("screenLogin");
	mostrarDiv("screenInicial");
	mostrarSeleccionLogin();
	cargarTablaStatsDeptoInvitado();
}

function ingresarCensoCensista() {
	let nombre = document.querySelector("#nombreCenso").value.trim();
	let apellido = document.querySelector("#apellidoCenso").value.trim();
	let edad = document.querySelector("#edadCenso").value.trim();
	let cedula = document.querySelector("#cedulaCenso").value.trim();

	cedula = quitarCaracter(cedula, ".");
	cedula = quitarCaracter(cedula, "-");

	let depto = document.querySelector("#comboDeptoCenso").value;
	let ocupacion = document.querySelector("#comboOcupacionCenso").value;

	if (nombre === "" || apellido === "" || edad === "" || cedula === "" || depto === "Seleccione..." || ocupacion === "Seleccione...") {
		alert("Todos los campos son obligatorios.");
	} else if (isNaN(parseInt(edad))) {
		alert("El campo Edad solo admite números.");
	} else if (edad < 0 || edad > 130) {
		alert("El campo Edad debe ser un número entre 0 y 130.");
	} else if (sistema.existeCenso(cedula)) {
		alert("La cédula que intenta ingresar ya fue censada.");
	} else if (!cedulaValida(cedula)) {
		alert("La cédula ingresada no es válida. Revise e intente de nuevo.")
	} else {
		let censoValidado = new Censo(nombre, apellido, edad, cedula, depto, ocupacion);
		sistema.agregarCenso(censoValidado);
		alert("El censo se ha ingresado satisfactoriamente.");
		document.querySelector("#formCensoCensista").reset(); //Limpio campos tras ingreso
		cargarTablaStatsDeptosCensista();
		cargarTablaStatsDeptoInvitado();
	}
}

function ingresarPrecargaInvitado() {
	let nombre = document.querySelector("#nombrePrecarga").value.trim();
	let apellido = document.querySelector("#apellidoPrecarga").value.trim();
	let edad = document.querySelector("#edadPrecarga").value.trim();
	let cedula = document.querySelector("#cedulaPrecarga").value.trim();

	cedula = quitarCaracter(cedula, ".");
	cedula = quitarCaracter(cedula, "-");

	let depto = document.querySelector("#comboDeptoPrecarga").value;
	let ocupacion = document.querySelector("#comboOcupacionPrecarga").value;

	if (nombre === "" || apellido === "" || edad === "" || cedula === "" || depto === "Seleccione..." || ocupacion === "Seleccione...") {
		alert("Todos los campos son obligatorios.");
	} else if (isNaN(parseInt(edad))) {
		alert("El campo Edad solo admite números.");
	} else if (edad < 0 || edad > 130) {
		alert("El campo Edad debe ser un número entre 0 y 130.");
	} else if (sistema.existeCenso(cedula) || sistema.existePrecarga(cedula)) {
		alert("La cédula que intenta ingresar ya fue censada.");
	} else if (!cedulaValida(cedula)) {
		alert("La cédula ingresada no es válida. Revise e intente de nuevo.")
	} else {
		let precargaInvitado = new Censo(nombre, apellido, edad, cedula, depto, ocupacion);
		sistema.agregarPrecarga(precargaInvitado);
		alert("Sus datos fueron precargados correctamente.");
		document.querySelector("#formPrecargaInvitado").reset(); //Limpio campos tras ingreso
		cargarTablaStatsDeptosCensista();
		cargarTablaStatsDeptoInvitado();
	}
}

function cargarTablaMisPrecargas() {
	let precargas = sistema.obtenerMisPrecargas();
	let texto = "";

	for (let i = 0; i < precargas.length; i++) {
		let indice = precargas[i];
		texto += `
		<tr>
            <td>${indice.nombre}</td>
            <td>${indice.apellido}</td>
            <td>${indice.edad}</td>
            <td>${indice.cedula}</td>
			<td>${indice.depto}</td>
			<td>${indice.ocupacion}</td>
            <td>${indice.censista.usuario}</td>
        </tr>`
	}

	document.querySelector("#tablaMisCensos").innerHTML = texto;
}

function cargarComboCensistas() {
	let listaCensistas = sistema.obtenerCensistas();
	let texto = "";

	for (let i = 0; i < listaCensistas.length; i++) {
		let indice = listaCensistas[i];
		if (indice != sistema.censistaLogueado) {
			texto += `<option value=${indice.id}>${indice.usuario}</option>`
		}

	}

	document.querySelector("#comboReasignarCensista").innerHTML = texto;
}

function modificarYValidarPrecarga() {
	let nombre = document.querySelector("#nombreModPrecarga").value.trim();
	let apellido = document.querySelector("#apellidoModPrecarga").value.trim();
	let edad = document.querySelector("#edadModPrecarga").value.trim();
	let cedula = document.querySelector("#cedulaModPrecarga").value.trim();
	let depto = document.querySelector("#comboDeptoModPrecarga").value;
	let ocupacion = document.querySelector("#comboOcupacionModPrecarga").value;
	let statusCensado = document.querySelector("#comboStatusCensado").value;

	
	let precargas = sistema.obtenerPrecargas();
	let precargaBuscada = sistema.obtenerPrecargasPorCI(cedula);
	//Precarga a eliminar tras ser validada
	let indicePrecarga = precargas.indexOf(precargaBuscada);

	if (nombre === "" || apellido === "" || edad === "" || cedula === "" || depto === "Seleccione..." || ocupacion === "Seleccione...") {
		alert("Todos los campos son obligatorios.");
	} else if (statusCensado === "No") {
		alert("Confirme el estado CENSADO antes de validar.");
	} else if (isNaN(parseInt(edad)) || edad < 0 || edad > 130) {
		alert("El campo Edad debe ser un número entre 0 y 130.");
	} else {
		precargaBuscada.censado = true;
		sistema.modificarPrecargas(nombre, apellido, edad, cedula, depto, ocupacion);
		precargas.splice(indicePrecarga, 1);
		alert("Precarga modificada y validada correctamente.");
		document.querySelector("#formModPrecarga").reset();
		cargarTablaMisPrecargas();
		cargarComboMisPrecargas();
		cargarTablaStatsDeptosCensista();
		cargarTablaStatsDeptoInvitado();
	}
}

function cargarFormModPrecarga() {
	let ciPrecarga = document.querySelector("#selectModPrecarga").value;
	document.querySelector("#formModPrecarga").style.display = "block";
	let precarga = sistema.obtenerPrecargasPorCI(ciPrecarga);

	document.querySelector("#nombreModPrecarga").value = precarga.nombre;
	document.querySelector("#apellidoModPrecarga").value = precarga.apellido;
	document.querySelector("#edadModPrecarga").value = precarga.edad;
	document.querySelector("#cedulaModPrecarga").value = precarga.cedula;
	document.querySelector("#cedulaModPrecarga").disabled = true;
	document.querySelector("#comboDeptoModPrecarga").value = precarga.depto;
	document.querySelector("#comboOcupacionModPrecarga").value = precarga.ocupacion;
}

function cargarComboMisPrecargas() {
	let listaPrecargas = sistema.obtenerMisPrecargas();
	let texto = "";

	for (let i = 0; i < listaPrecargas.length; i++) {
		let indice = listaPrecargas[i];
		texto += `<option value=${indice.cedula}>${indice.cedula} ${indice.nombre} ${indice.apellido}</option>`
	}

	document.querySelector("#selectModPrecarga").innerHTML = texto;
	document.querySelector("#comboReasignarPrecarga").innerHTML = texto;
}

function reasignarPrecarga() {
	let precargaElegida = document.querySelector("#comboReasignarPrecarga").value;
	let nuevoCensista = document.querySelector("#comboReasignarCensista").value;
	let precarga = sistema.obtenerPrecargasPorCI(precargaElegida);
	let censista = sistema.obtenerCensistaPorId(parseInt(nuevoCensista));

	if (!precarga || !censista) {
		alert("Seleccione una precarga o un censista antes de reasignar.")
	} else {
		precarga.censista = censista;
		alert("Se ha reasignado el censista de forma correcta.");
		cargarTablaMisPrecargas();
		cargarComboMisPrecargas();
		cargarComboCensistas();
	}
}

function cargarTablaStatsEdadCensista() {
	let deptoCombo = document.querySelector("#comboStatsDeptoEdades").value;
	let statsCensos = sistema.obtenerStatsCensosPorDepto(sistema.obtenerCensosValidados(), deptoCombo);

	let porcentajeMayores = calcularPorcentaje(statsCensos.cantMayores, statsCensos.totalLista);
	let porcentajeMenores = calcularPorcentaje(statsCensos.cantMenores, statsCensos.totalLista);


	if (deptoCombo === "Seleccione...") {
		alert("Seleccione un departamento antes de poder cargar la tabla.")
	} else {
		document.querySelector("#tablaStatsEdades").innerHTML = `
		<tr>
			<td>${deptoCombo}</td>
			<td>${porcentajeMayores}%</td>
			<td>${porcentajeMenores}%</td>
		</tr>`;
	}
}

function cargarTablaStatsDeptosCensista() {
	let statsValidados = sistema.obtenerStatsCensos(sistema.obtenerCensosValidados());
	let statsPrecargas = sistema.obtenerStatsCensos(sistema.obtenerPrecargas());
	let totalValidados = statsValidados.totalLista;
	let totalPrecargas = statsPrecargas.totalLista;
	let texto = `
		<tr>
			<th>Total Censados</th>
			<td>${statsValidados.totalLista}</td>
		</tr>
		<tr>
			<th>Total por validar</th>
			<td>${calcularPorcentaje(totalPrecargas, (totalValidados + totalPrecargas))}%</td>
		</tr>
		<tr>
			<th>Censados Artigas</th>
			<td>${statsValidados.cantArtigas}</td>
        </tr>
		<tr>
			<th>Censados Canelones</th>
			<td>${statsValidados.cantCanelones}</td>
        </tr>
		<tr>
			<th>Censados Cerro Largo</th>
			<td>${statsValidados.cantCerroLargo}</td>
        </tr>
		<tr>
			<th>Censados Colonia</th>
			<td>${statsValidados.cantColonia}</td>
        </tr>
		<tr>
			<th>Censados Durazno</th>
			<td>${statsValidados.cantDurazno}</td>
        </tr>
		<tr>
			<th>Censados Flores</th>
			<td>${statsValidados.cantFlores}</td>
        </tr>
		<tr>
			<th>Censados Florida</th>
			<td>${statsValidados.cantFlorida}</td>
        </tr>
		<tr>
			<th>Censados Lavalleja</th>
			<td>${statsValidados.cantLavalleja}</td>
        </tr>
		<tr>
			<th>Censados Maldonado</th>
			<td>${statsValidados.cantMaldonado}</td>
        </tr>
		<tr>
			<th>Censados Montevideo</th>
			<td>${statsValidados.cantMontevideo}</td>
        </tr>
		<tr>
			<th>Censados Paysandú</th>
			<td>${statsValidados.cantPaysandu}</td>
        </tr>
		<tr>
			<th>Censados Rio Negro</th>
			<td>${statsValidados.cantRioNegro}</td>
        </tr>
		<tr>
			<th>Censados Rivera</th>
			<td>${statsValidados.cantRivera}</td>
        </tr>
		<tr>
			<th>Censados Rocha</th>
			<td>${statsValidados.cantRocha}</td>
        </tr>
		<tr>
			<th>Censados Salto</th>
			<td>${statsValidados.cantSalto}</td>
        </tr>
		<tr>
			<th>Censados San José</th>
			<td>${statsValidados.cantSanJose}</td>
        </tr>
		<tr>
			<th>Censados Soriano</th>
			<td>${statsValidados.cantSoriano}</td>
        </tr>
		<tr>
			<th>Censados Tacuarembó</th>
			<td>${statsValidados.cantTacuarembo}</td>
        </tr>
		<tr>
			<th>Censados Treinta y Tres</th>
			<td>${statsValidados.cantTreintaYTres}</td>
        </tr>
		
		`
	document.querySelector("#tablaStatsDeptos").innerHTML = texto;
}

function cargarTablaStatsDeptoInvitado() {
	let deptos = [
		"Artigas",
		"Canelones",
		"Cerro Largo",
		"Colonia",
		"Durazno",
		"Flores",
		"Florida",
		"Lavalleja",
		"Maldonado",
		"Montevideo",
		"Paysandú",
		"Río Negro",
		"Rivera",
		"Rocha",
		"Salto",
		"San José",
		"Soriano",
		"Tacuarembó",
		"Treinta y Tres"
	];
	
	let texto = "";

	for (let i = 0; i < deptos.length; i++) {
		let depto = deptos[i];

		//Estadisticas por departamento
		let statsValidadosDepto = sistema.obtenerStatsCensosPorDepto(sistema.obtenerCensosValidados(), depto);
		let statsPrecargasDepto = sistema.obtenerStatsCensosPorDepto(sistema.obtenerPrecargas(), depto);

		let totalValidadosDepto = statsValidadosDepto.totalLista;
		let totalPrecargasDepto = statsPrecargasDepto.totalLista;

		//Estadisticas Globales
		let statsValidados = sistema.obtenerStatsCensos(sistema.obtenerCensosValidados());
		let statsPrecargas = sistema.obtenerStatsCensos(sistema.obtenerPrecargas());

		let totalValidados = statsValidados.totalLista;
		let totalPrecargas = statsPrecargas.totalLista;

		//Porcentaje con respecto al total del departamento (validados y precargas)
		let porcentajeTotal = calcularPorcentaje((totalValidadosDepto + totalPrecargasDepto), (totalValidados + totalPrecargas));

		texto += `
			<tr>
				<td>${depto}</td>
				<td>${(statsValidadosDepto.cantEstudiantes + statsPrecargasDepto.cantEstudiantes)}</td>
				<td>${(statsValidadosDepto.cantNoTrabaja + statsPrecargasDepto.cantNoTrabaja)}</td>
				<td>${(statsValidadosDepto.cantDependientes + statsValidadosDepto.cantIndependientes) + (statsPrecargasDepto.cantDependientes + statsPrecargasDepto.cantIndependientes)}</td>
				<td>${porcentajeTotal}%</td>

			</tr>
			
			`
	}

	document.querySelector("#tablaStatsInvitado").innerHTML = texto;
}

function actualizarPrecargaInvitado() {
	let nombre = document.querySelector("#nombreVerPrecargaInvitado").value.trim();
	let apellido = document.querySelector("#apellidoVerPrecargaInvitado").value.trim();
	let edad = document.querySelector("#edadVerPrecargaInvitado").value.trim();
	let cedula = document.querySelector("#cedulaVerPrecargaInvitado").value.trim();
	let depto = document.querySelector("#comboDeptoVerPrecargaInvitado").value;
	let ocupacion = document.querySelector("#comboOcupacionVerPrecargaInvitado").value;

	if (nombre === "" || apellido === "" || edad === "" || cedula === "" || depto === "Seleccione..." || ocupacion === "Seleccione...") {
		alert("Todos los campos son obligatorios.");
	} else if (isNaN(parseInt(edad)) || edad < 0 || edad > 130) {
		alert("El campo Edad debe ser un número entre 0 y 130.");
	} else {
		sistema.actualizarPrecarga(nombre, apellido, edad, cedula, depto, ocupacion);
		alert("Sus datos fueron actualizados de forma correcta.");
		document.querySelector("#formVerPrecargaInvitado").reset();
		cargarTablaStatsDeptosCensista();
		cargarTablaStatsDeptoInvitado();
	}
}

function borrarPrecargaInvitado() {
	let precargas = sistema.obtenerPrecargas();
	let cedula = document.querySelector("#cedulaVerPrecargaInvitado").value;
	let precargaBuscada = sistema.obtenerPrecargasPorCI(cedula);

	if (precargaBuscada && parseInt(cedula) === parseInt(precargaBuscada.cedula)) {
		let indice = precargas.indexOf(precargaBuscada);
		if (indice !== -1) {
			precargas.splice(indice, 1);
			alert("Su precarga fue eliminada satisfactoriamente.");
			document.querySelector("#formVerPrecargaInvitado").reset();
			cargarTablaStatsDeptosCensista();
			cargarTablaStatsDeptoInvitado();
		} else {
			alert("Los datos que intenta borrar no existen o ya fueron eliminados.");
		}
	} else {
		alert("Los datos que intenta borrar no existen o ya fueron eliminados.");
	}
}

function cargarDatosPrecargaInvitado() {
	let cedula = document.querySelector("#buscarCedulaInvitado").value;
	let precarga = sistema.obtenerPrecargasPorCI(cedula);

	if (!precarga) {
		alert("No se encontraron datos para la cédula dada.");
	} else {
		document.querySelector("#formVerPrecargaInvitado").style.display = "block";
		document.querySelector("#nombreVerPrecargaInvitado").value = precarga.nombre;
		document.querySelector("#apellidoVerPrecargaInvitado").value = precarga.apellido;
		document.querySelector("#edadVerPrecargaInvitado").value = precarga.edad;
		document.querySelector("#cedulaVerPrecargaInvitado").value = precarga.cedula;
		document.querySelector("#cedulaVerPrecargaInvitado").disabled = true;
		document.querySelector("#comboDeptoVerPrecargaInvitado").value = precarga.depto;
		document.querySelector("#comboOcupacionVerPrecargaInvitado").value = precarga.ocupacion;
	}
}

function comboDeptos() {
	let texto = "";
	let deptos = [
		"Seleccione...",
		"Artigas",
		"Canelones",
		"Cerro Largo",
		"Colonia",
		"Durazno",
		"Flores",
		"Florida",
		"Lavalleja",
		"Maldonado",
		"Montevideo",
		"Paysandú",
		"Río Negro",
		"Rivera",
		"Rocha",
		"Salto",
		"San José",
		"Soriano",
		"Tacuarembó",
		"Treinta y Tres"
	];

	for (let i = 0; i < deptos.length; i++) {
		let indice = deptos[i];;
		texto += `<option>${indice}</option>`;
	}

	document.querySelector("#comboDeptoCenso").innerHTML = texto;
	document.querySelector("#comboDeptoModPrecarga").innerHTML = texto;
	document.querySelector("#comboStatsDeptoEdades").innerHTML = texto;
	document.querySelector("#comboDeptoPrecarga").innerHTML = texto;
	document.querySelector("#comboDeptoVerPrecargaInvitado").innerHTML = texto;
}

function comboOcupacion() {
	let texto = "";
	let ocupaciones = [
		"Seleccione...",
		"Dependiente",
		"Independiente",
		"Estudiante",
		"No trabaja"
	];

	for (let i = 0; i < ocupaciones.length; i++) {
		let indice = ocupaciones[i];;
		texto += `<option>${indice}</option>`;
	}

	document.querySelector("#comboOcupacionCenso").innerHTML = texto;
	document.querySelector("#comboOcupacionModPrecarga").innerHTML = texto;
	document.querySelector("#comboOcupacionPrecarga").innerHTML = texto;
	document.querySelector("#comboOcupacionVerPrecargaInvitado").innerHTML = texto;
}

function registrar() {
	let nombre = document.querySelector("#registroNombre").value.trim();
	let usuario = document.querySelector("#registroUsuario").value.trim();
	let pass = document.querySelector("#registroPass").value.trim();

	if (nombre === "" || usuario === "" || pass === "") {
		alert("Todos los campos son obligatorios.");
	} else if (sistema.existeCensista(usuario)) {
		alert("El nombre de usuario elegido ya existe.");
	} else if (!passValida(pass)) {
		alert("La contraseña no cumple con los requisitos mínimos. Intente de nuevo.");
	} else {
		let regCensista = new Censista(nombre, usuario, pass);
		sistema.agregarCensista(regCensista);
		alert("Usuario registrado de forma exitosa.");

		document.querySelector("#registroCensista").reset(); //Limpio campos tras registro
		ocultarDivs();
		mostrarDiv("screenLogin");
		mostrarDiv("screenInicial");
	}
}

function loginCensista() {
	let usuario = document.querySelector("#nombreUsuario").value.trim();
	let pass = document.querySelector("#passUsuario").value;

	if (sistema.loginValido(usuario, pass)) {
		ocultarDivs();
		mostrarDiv("screenAccesoCensista");
		mostrarDiv("menuBotonesCensista");
		sistema.asignarLoginCensista(usuario, pass);
		cargarTablaMisPrecargas();
		cargarComboMisPrecargas();
		cargarComboCensistas();
		cargarTablaStatsDeptosCensista();
		cargarTablaStatsDeptoInvitado();

		document.querySelector("#loginCensista").reset();
	} else {
		alert("Datos incorrectos.");
	}
}

function loginInvitado() {
	sistema.estadoInvitadoLogueado();
	ocultarDivs();
	mostrarDiv("screenAccesoInvitado");
	mostrarDiv("menuBotonesInvitado");
}

function logoutCensista() {
	ocultarDivs();
	mostrarDiv("screenLogin");
	mostrarDiv("screenInicial");
	sistema.desloguearCensista();
}

function logoutInvitado() {
	ocultarDivs();
	mostrarDiv("screenLogin");
	mostrarDiv("screenInicial");
	sistema.desloguearInvitado();
}