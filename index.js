const colors = require('colors');

// Parámetros del envío (definidos en el código)
const pesoPaquete = 10; // en libras
const distanciaEnvio = 75; // en kilómetros

// Constantes de costos
const COSTO_BASE = 50.00;
const PESO_LIMITE = 5; // libras
const CARGO_POR_LIBRA_EXCEDENTE = 20.00;
const DISTANCIA_LIMITE = 50; // kilómetros
const COSTO_POR_KM_ADICIONAL = 10.00;

// Constantes para cálculo de fecha de entrega
const DIAS_PROCESAMIENTO = 2;
const KM_POR_DIA_TRANSPORTE = 100;

/**
 * Calcula el costo de envío según las reglas de negocio
 */
function calcularCostoEnvio(peso, distancia) {
    let costoBase = COSTO_BASE;
    let cargoPorPeso = 0;
    let cargoPorDistancia = 0;

    // Calcular cargo por peso si excede el límite
    if (peso > PESO_LIMITE) {
        const librasExcedentes = peso - PESO_LIMITE;
        cargoPorPeso = librasExcedentes * CARGO_POR_LIBRA_EXCEDENTE;
    }

    // Calcular cargo por distancia si excede el límite
    if (distancia > DISTANCIA_LIMITE) {
        const kmAdicionales = distancia - DISTANCIA_LIMITE;
        cargoPorDistancia = kmAdicionales * COSTO_POR_KM_ADICIONAL;
    }

    const costoTotal = costoBase + cargoPorPeso + cargoPorDistancia;

    return {
        costoBase,
        cargoPorPeso,
        cargoPorDistancia,
        costoTotal
    };
}

/**
 * Calcula la fecha estimada de entrega
 */
function calcularFechaEntrega(distancia) {
    const fechaActual = new Date();
    
    // Calcular días de transporte
    const diasTransporte = Math.ceil(distancia / KM_POR_DIA_TRANSPORTE);
    
    // Total de días hasta la entrega
    const totalDias = DIAS_PROCESAMIENTO + diasTransporte;
    
    // Agregar días a la fecha actual
    const fechaEntrega = new Date(fechaActual);
    fechaEntrega.setDate(fechaEntrega.getDate() + totalDias);
    
    // Formatear fecha como YYYY-MM-DD
    const año = fechaEntrega.getFullYear();
    const mes = String(fechaEntrega.getMonth() + 1).padStart(2, '0');
    const dia = String(fechaEntrega.getDate()).padStart(2, '0');
    
    return `${año}-${mes}-${dia}`;
}

/**
 * Función principal que ejecuta el programa
 */
function main() {
    console.log('\n=== CALCULADORA DE COSTO DE ENVÍO ===\n'.cyan.bold);
    
    console.log(`📦 Parámetros del envío:`.yellow);
    console.log(`   Peso del paquete: ${pesoPaquete} LB`);
    console.log(`   Distancia: ${distanciaEnvio} km\n`);
    
    // Calcular costos
    const resultado = calcularCostoEnvio(pesoPaquete, distanciaEnvio);
    
    // Mostrar desglose de costos
    console.log('💰 Desglose de costos:'.green);
    console.log(`Costo base: L${resultado.costoBase.toFixed(2)}`);
    
    if (resultado.cargoPorPeso > 0) {
        console.log(`Recargo por peso: L${resultado.cargoPorPeso.toFixed(2)}`);
    }
    
    if (resultado.cargoPorDistancia > 0) {
        console.log(`Recargo por distancia: L${resultado.cargoPorDistancia.toFixed(2)}`);
    }
    
    console.log(`Costo total: L${resultado.costoTotal.toFixed(2)}\n`.bold);
    
    // Calcular y mostrar fecha de entrega
    const fechaEntrega = calcularFechaEntrega(distanciaEnvio);
    console.log(`📅 Fecha estimada de entrega: ${fechaEntrega}\n`.magenta);
}

// Ejecutar el programa
main();

