// ============================================================
// app.js - Lógica principal de caja de Peluqueriapp
// ============================================================

// ---------- CONSTANTES ----------

// Nombre comercial de la empresa
const nombreEmpresa = "Peluqueriapp";

// Precios fijos de los servicios (en pesos)
const precioCorteNormal = 8000;
const precioCorteDiseno = 10000;
const precioCorteYBarba = 12000;

// ---------- VARIABLES MUTABLES (simulación de una reserva en caja) ----------

let cliente = "Martín";                  // Nombre del cliente
let servicioElegido = "corte y barba";   // Opciones: "corte normal", "corte diseño", "corte y barba"
let dineroIngresado = 15000;             // Dinero que entrega el cliente
let precioFinal = 0;                     // Se define según el servicio elegido
let vuelto = 0;                          // Se calcula si el dinero alcanza
let servicioValido = true;               // Indica si el servicio existe

// ---------- ENCABEZADO ----------
console.log(`===== ${nombreEmpresa} - Caja =====`);
console.log(`Cliente: ${cliente}`);
console.log(`Servicio solicitado: ${servicioElegido}`);

// ---------- 1) EVALUACIÓN DEL SERVICIO ----------
if (servicioElegido === "corte normal") {
  precioFinal = precioCorteNormal;
} else if (servicioElegido === "corte diseño") {
  precioFinal = precioCorteDiseno;
} else if (servicioElegido === "corte y barba") {
  precioFinal = precioCorteYBarba;
} else {
  // El servicio ingresado no existe en el catálogo
  servicioValido = false;
  console.log(`❌ Error: el servicio "${servicioElegido}" no existe en ${nombreEmpresa}.`);
  console.log("Opciones válidas: corte normal, corte diseño, corte y barba.");
}

// ---------- 2) COMPARACIÓN FINANCIERA ----------
// Solo se evalúa el pago si el servicio es válido
if (servicioValido) {
  console.log(`Precio del servicio: $${precioFinal}`);
  console.log(`Dinero ingresado: $${dineroIngresado}`);

  if (dineroIngresado >= precioFinal) {
    // El dinero cubre el costo: se calcula el vuelto
    vuelto = dineroIngresado - precioFinal;
    console.log(`✅ Reserva confirmada para ${cliente}. Vuelto: $${vuelto}`);
    console.log(`¡Gracias por elegir ${nombreEmpresa}!`);
  } else {
    // El dinero no alcanza: se informa cuánto falta
    const dineroFaltante = precioFinal - dineroIngresado;
    console.log(`⚠️ Alerta: dinero insuficiente. Faltan $${dineroFaltante}.`);
  }
}