# Horno: carnes y funciones del Compact Naboo

Web app instalable para un horno combi Lainox Compact Naboo de panel de 7" con una perilla.

- **Carnes:** 30 cortes. Eliges grosor, término y peso; compara métodos, muestra el corte por dentro y arma la receta.
- **Mi pantalla:** simulador del panel: manual, programas de hasta 15 fases, multinivel y JIT, My Naboo, lavado, ajustes, perilla y reloj acelerado. Carga recetas y cortes para probarlos.
- **Recetas:** 15 programas por fases, con la pantalla de cada fase y planificador hacia atrás.
- **Aprender:** funciones, mapa de temperatura y humedad, tablas y cuidado.
- **Ajustes:** tamaño del texto (85 a 150 %), °F o °C, modelo y respaldo del avance.

Publicada en https://juanpablogza1.github.io/lainox/. La versión 1.0 sigue en [`/v1/`](https://juanpablogza1.github.io/lainox/v1/).

HTML, CSS y JavaScript sin dependencias ni compilación. Funciona sin conexión. El avance se guarda en el dispositivo.

## Editar

| Archivo | Contenido |
| --- | --- |
| `js/carnes.js` | Cortes, términos, métodos y pasos |
| `js/termo.js` | Modelo de conducción de calor 1D |
| `js/panel.js` | Réplica fija del panel para recetas |
| `js/motor.js` | Motor del simulador: cámara, carne, fases, niveles y lavado |
| `js/simulador.js` | Pantallas, perilla y prácticas del simulador |
| `js/dibujos.js` | Ilustraciones de cortes |
| `js/rebanada.js` | Rebanada realista según temperatura, grasa y costra |
| `js/recetas.js`, `js/funciones.js` | Recetas, tablas y funciones |
| `js/iconos.js` | Iconos generados con `tools/iconos.py` y reglas por oración |
| `js/app.js`, `js/clima.js` | Pantallas, mapa y gráficas |

`npm test` recorre todos los cortes, grosores y términos: rangos del horno, mínimos de pollo y molida, pasos e iconos. Al publicar cambios, sube el número de caché en `sw.js`.

## Modelo térmico

Placa o cilindro con convección, radiación, evaporación y condensación en la superficie. Ajustado contra tiempos de referencia generales, no contra este horno. Sirve para comparar métodos y dar un punto de partida; la sonda decide.

## Fuentes

Foto del panel, ficha del CVEN061R, manuales Lainox LA90028011 y 90037400 y mínimos de USDA FSIS. Iconos Phosphor (MIT) y Material Design Icons (Apache 2.0). Tipografía Sofia Sans (OFL). Proyecto personal sin relación con Lainox.
