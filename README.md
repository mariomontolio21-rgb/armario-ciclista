# Armario ciclista

Web que te dice qué ropa de ciclismo ponerte según el tiempo de donde estás, la hora de salida, la duración, la disciplina y la intensidad.

- El tiempo viene de [Open-Meteo](https://open-meteo.com/) (sin clave).
- Cada persona guarda su armario en su propio navegador (localStorage); no hay servidor.
- Para usarla como app: en Safari, Compartir → «Añadir a pantalla de inicio».

## Diario de comidas

En [`comida/`](comida/) hay otra web, independiente, para registrar calorías y macros.

- Alimentos básicos con valores aproximados en `comida/alimentos.js`; los envasados se buscan en [Open Food Facts](https://world.openfoodfacts.org/) (sin clave).
- El diario se guarda en el navegador (localStorage), con copia de seguridad para exportar e importar.
- Con una foto se lee el código de barras en el propio dispositivo ([ZXing](https://github.com/zxing-js/library), Apache 2.0). Si no hay código, el plato se puede calcular con Gemini usando la clave de cada persona, que se guarda solo en su navegador.
