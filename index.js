const colors = require('colors');

const pesoPaquete = 10;
const distanciaEnvio = 50;

const COSTO_BASE = 50.00;
const PESO_LIMITE = 5;
const CARGO_POR_LIBRA_EXCEDENTE = 20.00;
const DISTANCIA_LIMITE = 50;
const COSTO_POR_KM_ADICIONAL = 10.00;

const DIAS_PROCESAMIENTO = 2;
const KM_POR_DIA_TRANSPORTE = 100;

let costoBase = COSTO_BASE;
let cargoPorPeso = 0;
let cargoPorDistancia = 0;

if (pesoPaquete > PESO_LIMITE) {
    let librasExcedentes = pesoPaquete - PESO_LIMITE;
    cargoPorPeso = librasExcedentes * CARGO_POR_LIBRA_EXCEDENTE;
}

if (distanciaEnvio > DISTANCIA_LIMITE) {
    let kmAdicionales = distanciaEnvio - DISTANCIA_LIMITE;
    cargoPorDistancia = kmAdicionales * COSTO_POR_KM_ADICIONAL;
}

let costoTotal = costoBase + cargoPorPeso + cargoPorDistancia;

let fechaActual = new Date();
let diasTransporte = Math.ceil(distanciaEnvio / KM_POR_DIA_TRANSPORTE);
let totalDias = DIAS_PROCESAMIENTO + diasTransporte;

let fechaEntrega = new Date(fechaActual);
fechaEntrega.setDate(fechaEntrega.getDate() + totalDias);

let año = fechaEntrega.getFullYear();
let mes = String(fechaEntrega.getMonth() + 1).padStart(2, '0');
let dia = String(fechaEntrega.getDate()).padStart(2, '0');
let fechaFinal = año + '-' + mes + '-' + dia;

console.log('\n=== CALCULADORA DE COSTO DE ENVÍO ===\n'.cyan.bold);
console.log('Parámetros del envío:'.yellow);
console.log('   Peso del paquete: ' + pesoPaquete + ' LB');
console.log('   Distancia: ' + distanciaEnvio + ' km\n');
console.log('Desglose de costos:'.green);
console.log('Costo base: L' + costoBase.toFixed(2));
if (cargoPorPeso > 0) {
    console.log('Recargo por peso: L' + cargoPorPeso.toFixed(2));
}
if (cargoPorDistancia > 0) {
    console.log('Recargo por distancia: L' + cargoPorDistancia.toFixed(2));
}
console.log('Costo total: L' + costoTotal.toFixed(2) + '\n'.bold);
console.log('Fecha estimada de entrega: ' + fechaFinal + '\n'.magenta);
