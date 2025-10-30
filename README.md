# Calculadora de Costo de Envío

Programa de línea de comando desarrollado en Node.js que calcula el costo de envío de paquetes según reglas de negocio específicas.

## Descripción

Este proyecto resuelve un problema de logística calculando el costo de envío de paquetes basado en:
- Peso del paquete
- Distancia del envío

## Reglas de Negocio

### Cálculo de Costos

1. **Costo base**: L50.00 (aplicable a todos los envíos)
2. **Recargo por peso**: Si el paquete pesa más de 5 LB, se aplica L20.00 por cada libra excedente
3. **Recargo por distancia**: Si la distancia es mayor a 50 km, se aplica L10.00 por cada km adicional

### Cálculo de Fecha de Entrega

- **Tiempo de procesamiento**: 2 días fijos
- **Tiempo de transporte**: 1 día por cada 100 km (se redondea hacia arriba)

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd ambiente-de-desarrollo
```

2. Instalar dependencias:
```bash
npm install
```

## Uso

Ejecutar el programa:
```bash
node index.js
```

## Parámetros

Los parámetros del envío están definidos en el código dentro del archivo `index.js`:

```javascript
const pesoPaquete = 10; // en libras
const distanciaEnvio = 75; // en kilómetros
```

Modifica estos valores según necesites para diferentes cálculos.

## Ejemplo de Salida

```
=== CALCULADORA DE COSTO DE ENVÍO ===

📦 Parámetros del envío:
   Peso del paquete: 10 LB
   Distancia: 75 km

💰 Desglose de costos:
Costo base: L50.00
Recargo por peso: L100.00
Recargo por distancia: L250.00
Costo total: L400.00

📅 Fecha estimada de entrega: 2025-01-10
```

## Tecnologías Utilizadas

- Node.js
- colors (paquete para colorear la salida en consola)

## Estructura del Proyecto

```
.
├── index.js          # Programa principal
├── package.json      # Configuración del proyecto
├── .gitignore        # Archivos ignorados por Git
└── README.md         # Documentación del proyecto
```

## Autor

Desarrollado como parte del curso de Ambiente de Desarrollo - CEUTEC

## Licencia

ISC

