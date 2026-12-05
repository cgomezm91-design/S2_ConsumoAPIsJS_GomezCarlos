Catálogo de Productos - Consumo de API Externa

Descripción
Aplicación web Frontend la cual consume datos reales desde una API pública, los procesa de forma inmutable y los renderiza dinámicamente en el DOM con soporte para filtrado, búsqueda, cálculo de estadísticas y manejo controlado de errores.

API utilizada
- Fake Store API: https://fakestoreapi.com/products

Instrucciones de ejecución
Debido al uso de módulos ES6 (`type="module"`), el proyecto debe ejecutarse mediante un servidor local:
Usando Visual Studio Code
1. Clona o descarga este repositorio:
   git clone https://github.com/cgomezm91-design/S2_ConsumoAPIsJS_GomezCarlos.git
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Instala la extensión Live Server (en caso de no estar instalada).
4. Haz clic derecho sobre `index.html` y selecciona "Open with Live Server".

Flujo de datos
1. Consumo (`src/api.js`): `fetchProducts()` realiza la petición HTTP con `fetch` y `async/await`, validando el estado de la respuesta (`response.ok`), fallos de red y estructura del JSON.
2. Procesamiento (`src/utils.js`): `transformProducts()` mapea y formatea los campos relevantes usando destructuración sin mutar el arreglo original. `filterProducts()` filtra por categoría y texto, y `calculateSummary()` calcula el total y precio promedio con `reduce`.
3. Integración al DOM (`src/dom.js` y `src/main.js`): `main.js` coordina la carga inicial y los eventos de usuario, delegando a `dom.js` el renderizado de tarjetas, categorías, resumen y mensajes de estado (carga, éxito o error).

Vista previa
![Vista previa del catálogo de productos](./assets/img/preview.png)