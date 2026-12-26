# Horno: guía del Compact Naboo

Web app instalable para aprender a usar un horno combi Lainox Compact Naboo más allá de lo básico.

- **Clima:** mapa interactivo de temperatura contra humedad, avance de funciones usadas y ruta de 12 prácticas.
- **Funciones:** 21 funciones con qué hacen, cuándo usarlas y dónde están en la pantalla.
- **Recetas:** 15 programas por fases, con gráfica, sonda, ingredientes escalables y planificador hacia atrás.
- **Tablas:** conversión desde horno casero, temperaturas de núcleo y puntos de arranque.
- **Mi horno:** modelo, límites de carga, limpieza y diagnóstico.

HTML, CSS y JavaScript sin dependencias ni compilación. Funciona sin conexión. El avance se guarda en el dispositivo.

## Publicar

Settings, Pages, "Deploy from a branch", rama `main`, carpeta `/ (root)`. Queda en `https://juanpablogza1.github.io/lainox/`.

## Editar

| Archivo | Contenido |
| --- | --- |
| `js/recetas.js` | Recetas, ruta y tablas |
| `js/funciones.js` | Funciones del horno |
| `js/clima.js` | Punto de rocío, zonas y gráficas |
| `js/app.js` | Pantallas |

`npm test` valida rangos de temperatura, sonda, alcohol, cargas y cobertura de la ruta. Al publicar cambios, sube el número de caché en `sw.js`.

## Fuentes

Guía de uso Lainox LA90028011, ficha técnica de la gama Naboo Boosted y tabla de temperaturas mínimas de USDA FSIS. Los tiempos y recetas son puntos de partida propios, no de Lainox, y no se han probado en el equipo. Proyecto personal sin relación con Lainox. Tipografía Sofia Sans, licencia OFL.
