# tarea-

Ejercicios de JavaScript (`1.js` … `31.js`). Cada archivo define una función,
la exporta y ejecuta sus ejemplos con `console.log` solo cuando se corre
directamente:

```bash
node 5.js
```

## Pruebas

Se usa el runner de pruebas incluido en Node.js (>= 18), sin dependencias externas.

```bash
npm test          # corre las pruebas
npm run coverage  # corre las pruebas con reporte de cobertura
```

Las pruebas están en `test/`, agrupadas por tema:

| Archivo | Ejercicios |
| --- | --- |
| `test/condicionales.test.js` | 1, 2, 3, 5, 6 |
| `test/rangos-conteo.test.js` | 7, 8, 9, 10 |
| `test/arreglos.test.js` | 11, 12, 13, 14, 18, 19, 21, 22, 23 |
| `test/cadenas.test.js` | 15, 16, 17, 20, 31 |
| `test/palabras.test.js` | 24, 25, 27, 28 |
| `test/impresion-matrices.test.js` | 4, 26, 29, 30 |
