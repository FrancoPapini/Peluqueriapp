let nombreUsuario = "";
let correoUsuario = "";
let contrasenaUsuario = "";

let diaTurno = "";
let turnoTomado = "";
let corteSeleccionado = "";
let recompensaSeleccionada = "Ninguna";

let registrado = false;
let contrasenaCorrecta = false;
let turnoDisponible = false;
let corteValido = false;
let tierUsuarioFiel = true; 
let canjearRecompensa = false;
let turnoConfirmado = false;

const contrasena1 = "1234";
const contrasena2 = "contrasena";
const contrasena3 = "pepito";

const precioCorte1 = 8000;
const precioCorte2 = 10000;
const precioCorte3 = 12000;
let precioFinal = 0;

console.log("Bienvenido a Peluqueriapp");
nombreUsuario = prompt("Ingrese su nombre:");
correoUsuario = prompt("Ingrese su correo:");

while (contrasenaCorrecta === false) {
    contrasenaUsuario = prompt("Ingrese su contraseña:");

    if (contrasenaUsuario === contrasena1 || contrasenaUsuario === contrasena2 || contrasenaUsuario === contrasena3) {
        contrasenaCorrecta = true;
    } else {
        console.log("Contraseña incorrecta. Intente nuevamente.");
    }
}

if (registrado === false) {
    registrado = true;
}

console.clear();

turnoDisponible = false;

while (turnoDisponible === false) {
    diaTurno = prompt("Ingrese el día deseado para su turno (ej. Lunes, Martes):");
    turnoTomado = prompt("Ingrese el horario deseado (ej. 10hs, 12hs):");

    let dia = diaTurno.toLowerCase();
    let hora = turnoTomado.toLowerCase();

    if (dia === "" || hora === "") {
        console.log("Por favor, complete el día y el horario.");
    } else if (
        dia !== "lunes" &&
        dia !== "martes" &&
        dia !== "miercoles" &&
        dia !== "miércoles" &&
        dia !== "jueves" &&
        dia !== "viernes" &&
        dia !== "sabado" &&
        dia !== "sábado" &&
        dia !== "domingo"
    ) {
        console.log("Día invalido. Escriba un día válido (de Lunes a Sábado).");
    } else if (
        dia === "lunes" &&
        (hora === "10hs" || hora === "10" || hora === "10 hs" || hora === "10:00")
    ) {
        console.log("Ese turno no esta disponible. Horarios libres: Lunes 12hs, Martes 10hs.");
    } else {
        turnoDisponible = true;
    }
}

while (corteValido === false) {
    corteSeleccionado = prompt("Seleccione el tipo de corte (1: corte normal $8000, 2: corte diseño $10000, 3: corte y barba $12000):");

    switch (corteSeleccionado) {
        case "1":
            corteSeleccionado = "Corte normal";
            precioFinal = precioCorte1;
            corteValido = true;
            break;
        case "2":
            corteSeleccionado = "Corte diseño";
            precioFinal = precioCorte2;
            corteValido = true;
            break;
        case "3":
            corteSeleccionado = "Corte y barba";
            precioFinal = precioCorte3;
            corteValido = true;
            break;
        default:
            console.log("Opción invalida. Solo puede elegir 1, 2 o 3.");
            break;
    }
}

if (tierUsuarioFiel === true) {
    console.log("¡Felicitaciones! Tenes una recompensa disponible por tu racha de fidelidad.");

    let respuestaValida = false;
    let respuestaCanje = "";

    while (respuestaValida === false) {
        respuestaCanje = prompt("¿Desea canjear su recompensa ahora? (si / no):");

        if (respuestaCanje.toLowerCase() === "si") {
            canjearRecompensa = true;
            respuestaValida = true;
        } else if (respuestaCanje.toLowerCase() === "no") {
            canjearRecompensa = false;
            respuestaValida = true;
        } else {
            console.log("Respuesta invalida. Por favor escriba 'si' o 'no'.");
        }
    }

    if (canjearRecompensa === true) {
        let recompensaValida = false;

        while (recompensaValida === false) {
            let opcionRecompensa = prompt("Seleccione su recompensa (1: Cafecito, 2: 20% desc., 3: Gel, 4: Lavado):");

            switch (opcionRecompensa) {
                case "1":
                    recompensaSeleccionada = "Cafecito";
                    recompensaValida = true;
                    break;
                case "2":
                    recompensaSeleccionada = "20% de descuento";
                    precioFinal = precioFinal * 0.80;
                    recompensaValida = true;
                    break;
                case "3":
                    recompensaSeleccionada = "Gel";
                    recompensaValida = true;
                    break;
                case "4":
                    recompensaSeleccionada = "Lavado";
                    recompensaValida = true;
                    break;
                default:
                    console.log("Opcion invalida. Solo puede elegir 1, 2, 3 o 4.");
                    break;
            }
        }
    }
}

console.clear();

turnoConfirmado = true;

console.log("=========================================");
console.log("           ¡TURNO CONFIRMADO!            ");
console.log("=========================================");
console.log("cliente: " + nombreUsuario.toUpperCase());
console.log("correo: " + correoUsuario.toUpperCase());
console.log("Fecha y hora del Turno: " + diaTurno + " a las " + turnoTomado);
console.log("corte: " + corteSeleccionado);
console.log("recompensa canjeada: " + recompensaSeleccionada);
console.log("precio total : $" + precioFinal);
console.log("=========================================");