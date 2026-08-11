//Obligatorio de Programación 1 - 1er semestre 2023 - Realizado por: Manuel Pirez y Matías Tournier

class Sistema {
    constructor() {
        this.censistas = [];
        this.censosPrecargas = [];
        this.censosValidados = [];
        this.censistaLogueado = null;
        this.invitadoLogueado = null;
    }

    datosPrecargados() {
        //CENSISTAS
        let censista1 = new Censista("Manuel", "manuelpirez01", "Ma1234");
        let censista2 = new Censista("Matias", "matiastournier01", "Ma1234");
        let censista3 = new Censista("Carlos", "carlosrod01", "Carlo1234")
        this.agregarCensista(censista1);
        this.agregarCensista(censista2);
        this.agregarCensista(censista3);

        //Censos Validados
        let censoVal1 = new Censo("Rodrigo", "Lopez", "41", "12345672", "Canelones", "Independiente");
        let censoVal2 = new Censo("Camilo", "Rodriguez", "32", "49131784", "Montevideo", "Dependiente");
        let censoVal3 = new Censo("Rossina", "Gutierrez", "25", "45161924", "Montevideo", "Dependiente");
        let censoVal4 = new Censo("Santiago", "Dominguez", "17", "52341581", "Montevideo", "Estudiante");
        let censoVal5 = new Censo("Olivier", "Giroud", "13", "39121773", "Cerro Largo", "No trabaja");
        let censoVal6 = new Censo("Emanuel", "Perez", "15", "38218673", "Soriano", "Estudiante");
        let censoVal7 = new Censo("Sergio", "Busquets", "28", "35811747", "Lavalleja", "Dependiente");
        let censoVal8 = new Censo("Matías", "Aguirre", "32", "34829128", "Rivera", "Independiente");
        let censoVal9 = new Censo("Andrés", "García", "17", "40133752", "Río Negro", "Estudiante");
        let censoVal10 = new Censo("Roberto", "Gutierrez", "78", "31134217", "Treinta y Tres", "No trabaja");

        this.agregarCenso(censoVal1);
        this.agregarCenso(censoVal2);
        this.agregarCenso(censoVal3);
        this.agregarCenso(censoVal4);
        this.agregarCenso(censoVal5);
        this.agregarCenso(censoVal6);
        this.agregarCenso(censoVal7);
        this.agregarCenso(censoVal8);
        this.agregarCenso(censoVal9);
        this.agregarCenso(censoVal10);

        censoVal1.censista = censista1;
        censoVal2.censista = censista2;
        censoVal3.censista = censista1;
        censoVal4.censista = censista2;
        censoVal5.censista = censista1;
        censoVal6.censista = censista1;
        censoVal7.censista = censista2;
        censoVal8.censista = censista2;
        censoVal9.censista = censista2;
        censoVal10.censista = censista1;

        //Censos Sin Validar
        let precargaDatos1 = new Censo("Mariana", "Rodriguez", "23", "48792349", "Canelones", "No trabaja");
        let precargaDatos2 = new Censo("Joaquin", "Reyes", "27", "38247071", "Artigas", "Independiente");
        let precargaDatos3 = new Censo("Lorem", "Ipsum", "22", "48247644", "Canelones", "No trabaja");
        let precargaDatos4 = new Censo("Rodrigo", "Perez", "29", "38917026", "Treinta y Tres", "No trabaja");
        let precargaDatos5 = new Censo("Juan Manuel", "Jimenez", "42", "45923461", "Montevideo", "Dependiente");
        let precargaDatos6 = new Censo("Roberto", "Musso", "22", "45083819", "Canelones", "Estudiante");
        let precargaDatos7 = new Censo("Lorena", "Martinez", "38", "45034561", "Flores", "Dependiente");
        let precargaDatos8 = new Censo("Pablo", "Latorre", "18", "38124276", "Canelones", "Estudiante");
        let precargaDatos9 = new Censo("Washington", "Aguirre", "23", "49129208", "Canelones", "No trabaja");
        let precargaDatos10 = new Censo("Gastón", "Herrera", "23", "50122349", "Rocha", "Independiente");
        let precargaDatos11 = new Censo("Magdalena", "Torres", "23", "47654216", "Flores", "Dependiente");
        let precargaDatos12 = new Censo("Agustin", "Gutierrez", "23", "49123245", "Canelones", "Estudiante");
        let precargaDatos13 = new Censo("Jaime", "Varela", "23", "47612445", "Florida", "Estudiante");
        let precargaDatos14 = new Censo("Fernando", "Torres", "23", "48235628", "Florida", "Estudiante");
        let precargaDatos15 = new Censo("Romina", "Lorenzo", "23", "43212354", "Maldonado", "Independiente");
        let precargaDatos16 = new Censo("Juan Andrés", "Asencio", "80", "43216807", "Canelones", "No trabaja");
        let precargaDatos17 = new Censo("Mariana", "Gonzalez", "25", "39913213", "Maldonado", "Dependiente");
        let precargaDatos18 = new Censo("María", "Barrios", "27", "54316791", "Lavalleja", "Dependiente");
        let precargaDatos19 = new Censo("Laura", "Gonzalez", "31", "39261247", "Treinta y Tres", "Independiente");
        let precargaDatos20 = new Censo("Javier", "Hernandez", "22", "40123546", "Montevideo", "Estudiante");

        this.agregarPrecarga(precargaDatos1);
        this.agregarPrecarga(precargaDatos2);
        this.agregarPrecarga(precargaDatos3);
        this.agregarPrecarga(precargaDatos4);
        this.agregarPrecarga(precargaDatos5);
        this.agregarPrecarga(precargaDatos6);
        this.agregarPrecarga(precargaDatos7);
        this.agregarPrecarga(precargaDatos8);
        this.agregarPrecarga(precargaDatos9);
        this.agregarPrecarga(precargaDatos10);
        this.agregarPrecarga(precargaDatos11);
        this.agregarPrecarga(precargaDatos12);
        this.agregarPrecarga(precargaDatos13);
        this.agregarPrecarga(precargaDatos14);
        this.agregarPrecarga(precargaDatos15);
        this.agregarPrecarga(precargaDatos16);
        this.agregarPrecarga(precargaDatos17);
        this.agregarPrecarga(precargaDatos18);
        this.agregarPrecarga(precargaDatos19);
        this.agregarPrecarga(precargaDatos20);

    } // Fin datos precargados

    agregarCenso(censoValidado) {
        censoValidado.censista = this.censistaLogueado;
        censoValidado.censado = true;
        this.censosValidados.push(censoValidado);
    }

    agregarPrecarga(unaPrecarga) {
        this.censosPrecargas.push(unaPrecarga);
        this.asignarPrecargaAleatorio();
    }

    agregarCensista(unCensista) {
        this.censistas.push(unCensista);
    }

    obtenerCensosValidados() {
        return this.censosValidados;
    }

    obtenerPrecargas() {
        return this.censosPrecargas;
    }

    obtenerPrecargasPorCI(cedula) {
        let buscada = null;

        for (let i = 0; i < this.censosPrecargas.length && buscada === null; i++) {
            let indice = this.censosPrecargas[i];
            if (indice.cedula === cedula) {
                buscada = indice;
            }
        }

        return buscada;
    }

    //Método para CENSISTA
    modificarPrecargas(nombre, apellido, edad, cedula, depto, ocupacion) {
        let precarga = this.obtenerPrecargasPorCI(cedula);

        precarga.nombre = nombre;
        precarga.apellido = apellido;
        precarga.edad = edad;
        precarga.depto = depto;
        precarga.ocupacion = ocupacion;

        //Pusheo la precarga validada dentro de los censos validados
        this.censosValidados.push(precarga);
    }

    //Método para INVITADO
    actualizarPrecarga(nombre, apellido, edad, cedula, depto, ocupacion) {
        let precarga = this.obtenerPrecargasPorCI(cedula);

        precarga.nombre = nombre;
        precarga.apellido = apellido;
        precarga.edad = edad;
        precarga.depto = depto;
        precarga.ocupacion = ocupacion;
    }

    obtenerMisPrecargas() {
        let misPrecargas = [];

        for (let i = 0; i < this.censosPrecargas.length; i++) {
            let indice = this.censosPrecargas[i];
            if (indice.censista.id === this.censistaLogueado.id) {
                misPrecargas.push(indice);
            }
        }

        return misPrecargas;
    }

    obtenerCensistas() {
        return this.censistas;
    }

    obtenerCensistaPorId(idCensista) {
        let buscado = null;

        for (let i = 0; i < this.censistas.length && buscado === null; i++) {
            let indice = this.censistas[i];
            if (indice.id === idCensista) {
                buscado = indice;
            }
        }

        return buscado;
    }

    buscarCenso(cedula) {
        let censoBuscado = null;

        for (let i = 0; i < this.censosValidados.length && censoBuscado === null; i++) {
            let indice = this.censosValidados[i];
            if (indice.cedula === cedula) {
                censoBuscado = indice;
            }
        }

        return censoBuscado;
    }

    buscarPrecarga(cedula) {
        let precargaBuscada = null;

        for (let i = 0; i < this.censosPrecargas.length && precargaBuscada === null; i++) {
            let indice = this.censosPrecargas[i];
            if (indice.cedula === cedula) {
                precargaBuscada = indice;
            }
        }

        return precargaBuscada;
    }

    buscarCensista(usuario) {
        let censistaBuscado = null;

        for (let i = 0; i < this.censistas.length && censistaBuscado === null; i++) {
            let indice = this.censistas[i];
            if (indice.usuario.toLowerCase() === usuario.toLowerCase()) {
                censistaBuscado = indice;
            }
        }

        return censistaBuscado;
    }

    existeCenso(cedula) {
        let existe = false;
        let censoValidado = this.buscarCenso(cedula);

        if (censoValidado != null) {
            existe = true;
        }

        return existe;
    }

    existePrecarga(cedula) {
        let existe = false;
        let precarga = this.buscarPrecarga(cedula);

        if (precarga != null) {
            existe = true;
        }

        return existe;
    }

    existeCensista(usuario) {
        let existe = false;
        let censista = this.buscarCensista(usuario);

        if (censista != null) {
            existe = true;
        }

        return existe;
    }

    loginValido(usuario, pass) {
        let valido = false;

        for (let i = 0; i < this.censistas.length && !valido; i++) {
            let indice = this.censistas[i];
            if (indice.usuario.toLowerCase() === usuario.toLowerCase() && indice.pass === pass) {
                valido = true;
            }
        }

        return valido;
    }

    asignarLoginCensista(usuario, pass) {
        let censista = this.buscarCensista(usuario);
        if (censista != null && censista.pass === pass) {
            this.censistaLogueado = censista;
        }
    }

    estadoInvitadoLogueado() {
        this.invitadoLogueado = true;
    }

    desloguearCensista() {
        this.censistaLogueado = null;
    }

    desloguearInvitado() {
        this.invitadoLogueado = null;
    }

    asignarPrecargaAleatorio() {
        let indice = Math.floor(Math.random() * this.censistas.length);
        let censistaElegido = this.censistas[indice];
        let precargaElegida = this.censosPrecargas[this.censosPrecargas.length - 1];
        precargaElegida.censista = censistaElegido;
    }

    obtenerStatsCensos(lista) {
        let estadisticas = {
            totalLista: 0,

            //Acumuladores Deptos
            cantArtigas: 0,
            cantCanelones: 0,
            cantCerroLargo: 0,
            cantColonia: 0,
            cantDurazno: 0,
            cantFlores: 0,
            cantFlorida: 0,
            cantLavalleja: 0,
            cantMaldonado: 0,
            cantMontevideo: 0,
            cantPaysandu: 0,
            cantRioNegro: 0,
            cantRivera: 0,
            cantRocha: 0,
            cantSalto: 0,
            cantSanJose: 0,
            cantSoriano: 0,
            cantTacuarembo: 0,
            cantTreintaYTres: 0,

            //Acumuladores Ocupación
            cantEstudiantes: 0,
            cantDependientes: 0,
            cantIndependientes: 0,
            cantNoTrabaja: 0,

            //Acumuladores Edad
            cantMayores: 0,
            cantMenores: 0,
        };

        if (lista.length === 0) {
            console.log("La lista proporcionada está vacía.")
            return null;
        }

        for (let i = 0; i < lista.length; i++) {
            let indice = lista[i];
            let edad = parseInt(indice.edad);

            estadisticas.totalLista++;

            if (indice.depto === "Artigas") {
                estadisticas.cantArtigas++;
            } else if (indice.depto === "Canelones") {
                estadisticas.cantCanelones++;
            } else if (indice.depto === "Cerro Largo") {
                estadisticas.cantCerroLargo++;
            } else if (indice.depto === "Colonia") {
                estadisticas.cantColonia++;
            } else if (indice.depto === "Durazno") {
                estadisticas.cantDurazno++;
            } else if (indice.depto === "Flores") {
                estadisticas.cantFlores++;
            } else if (indice.depto === "Florida") {
                estadisticas.cantFlorida++;
            } else if (indice.depto === "Lavalleja") {
                estadisticas.cantLavalleja++;
            } else if (indice.depto === "Maldonado") {
                estadisticas.cantMaldonado++;
            } else if (indice.depto === "Montevideo") {
                estadisticas.cantMontevideo++;
            } else if (indice.depto === "Paysandú") {
                estadisticas.cantPaysandu++;
            } else if (indice.depto === "Río Negro") {
                estadisticas.cantRioNegro++;
            } else if (indice.depto === "Rivera") {
                estadisticas.cantRivera++;
            } else if (indice.depto === "Rocha") {
                estadisticas.cantRocha++;
            } else if (indice.depto === "Salto") {
                estadisticas.cantSalto++;
            } else if (indice.depto === "San José") {
                estadisticas.cantSanJose++;
            } else if (indice.depto === "Soriano") {
                estadisticas.cantSoriano++;
            } else if (indice.depto === "Tacuarembó") {
                estadisticas.cantTacuarembo++;
            } else if (indice.depto === "Treinta y Tres") {
                estadisticas.cantTreintaYTres++;
            }

            if (indice.ocupacion === "Estudiante") {
                estadisticas.cantEstudiantes++;
            } else if (indice.ocupacion === "Dependiente") {
                estadisticas.cantDependientes++;
            } else if (indice.ocupacion === "Independiente") {
                estadisticas.cantIndependientes++;
            } else if (indice.ocupacion === "No trabaja") {
                estadisticas.cantNoTrabaja++;
            }

            if (edad >= 18) {
                estadisticas.cantMayores++;
            } else if (edad < 18) {
                estadisticas.cantMenores++;
            }
        }

        return estadisticas;
    }

    obtenerStatsCensosPorDepto(lista, depto) {
        let estadisticas = {
            totalLista: 0,

            //Acumuladores Deptos
            cantArtigas: 0,
            cantCanelones: 0,
            cantCerroLargo: 0,
            cantColonia: 0,
            cantDurazno: 0,
            cantFlores: 0,
            cantFlorida: 0,
            cantLavalleja: 0,
            cantMaldonado: 0,
            cantMontevideo: 0,
            cantPaysandu: 0,
            cantRioNegro: 0,
            cantRivera: 0,
            cantRocha: 0,
            cantSalto: 0,
            cantSanJose: 0,
            cantSoriano: 0,
            cantTacuarembo: 0,
            cantTreintaYTres: 0,

            //Acumuladores Ocupación
            cantEstudiantes: 0,
            cantDependientes: 0,
            cantIndependientes: 0,
            cantNoTrabaja: 0,

            //Acumuladores Edad
            cantMayores: 0,
            cantMenores: 0,
        };

        for (let i = 0; i < lista.length; i++) {
            let indice = lista[i];

            if (indice.depto === depto) {
                estadisticas.totalLista++;

                if (indice.depto === "Artigas") {
                    estadisticas.cantArtigas++;
                } else if (indice.depto === "Canelones") {
                    estadisticas.cantCanelones++;
                } else if (indice.depto === "Cerro Largo") {
                    estadisticas.cantCerroLargo++;
                } else if (indice.depto === "Colonia") {
                    estadisticas.cantColonia++;
                } else if (indice.depto === "Durazno") {
                    estadisticas.cantDurazno++;
                } else if (indice.depto === "Flores") {
                    estadisticas.cantFlores++;
                } else if (indice.depto === "Florida") {
                    estadisticas.cantFlorida++;
                } else if (indice.depto === "Lavalleja") {
                    estadisticas.cantLavalleja++;
                } else if (indice.depto === "Maldonado") {
                    estadisticas.cantMaldonado++;
                } else if (indice.depto === "Montevideo") {
                    estadisticas.cantMontevideo++;
                } else if (indice.depto === "Paysandú") {
                    estadisticas.cantPaysandu++;
                } else if (indice.depto === "Río Negro") {
                    estadisticas.cantRioNegro++;
                } else if (indice.depto === "Rivera") {
                    estadisticas.cantRivera++;
                } else if (indice.depto === "Rocha") {
                    estadisticas.cantRocha++;
                } else if (indice.depto === "Salto") {
                    estadisticas.cantSalto++;
                } else if (indice.depto === "San José") {
                    estadisticas.cantSanJose++;
                } else if (indice.depto === "Soriano") {
                    estadisticas.cantSoriano++;
                } else if (indice.depto === "Tacuarembó") {
                    estadisticas.cantTacuarembo++;
                } else if (indice.depto === "Treinta y Tres") {
                    estadisticas.cantTreintaYTres++;
                }

                if (indice.ocupacion === "Estudiante") {
                    estadisticas.cantEstudiantes++;
                } else if (indice.ocupacion === "Dependiente") {
                    estadisticas.cantDependientes++;
                } else if (indice.ocupacion === "Independiente") {
                    estadisticas.cantIndependientes++;
                } else if (indice.ocupacion === "No trabaja") {
                    estadisticas.cantNoTrabaja++;
                }

                if (parseInt(indice.edad) >= 18) {
                    estadisticas.cantMayores++;
                } else if (parseInt(indice.edad) < 18) {
                    estadisticas.cantMenores++;
                }
            }
        }

        return estadisticas;
    }
}

//Fin class sistema

let idSiguienteCensista = 1;
class Censista {
    constructor(nombre, usuario, pass) {
        this.id = idSiguienteCensista++;
        this.nombre = nombre;
        this.usuario = usuario;
        this.pass = pass;
    }
}

class Censo {
    constructor(nombre, apellido, edad, cedula, depto, ocupacion) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.cedula = cedula;
        this.depto = depto;
        this.ocupacion = ocupacion;
        this.censista = null;
        this.censado = null;
    }
}