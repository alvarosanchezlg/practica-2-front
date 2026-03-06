FRONT - PRÁCTICA 2:

En esta práctica he desarrollado una aplicación utilizando Next.js que consume la API pública de REST Countries.

La aplicación muestra un listado de países y permite navegar a una página de detalle de cada uno mediante rutas dinámicas.

En la página principal se muestran los países indicando:

* Bandera
* Nombre del país
* Población

Además, incluye un buscador que permite filtrar los países por nombre.

También es posible navegar a diferentes regiones del mundo (Europa, Asia, África, América y Oceanía) para ver únicamente los países pertenecientes a esa región.

Cuando se pulsa sobre un país, se accede a una página de detalle donde se muestra información más específica.

En la página de detalle de cada país se muestran datos como:

* Nombre oficial
* Capital
* Subregión
* Lenguajes
* Monedas

También incluye un botón para volver a la página principal.

---

INSTALACIÓN Y EJECUCIÓN

Comando para instalar las dependencias necesarias:

npm install

Comando para arrancar el proyecto:

npm run dev

Una vez ejecutado el proyecto se abre en el navegador la siguiente dirección:

http://localhost:3000

---

CÓMO SE HA REALIZADO EL PROYECTO:

El proyecto se ha creado utilizando Next.js, lo que permite trabajar con rutas automáticas basadas en la estructura de carpetas.

La aplicación funciona de la siguiente manera:

Al cargar la página principal se realiza una petición a la API de REST Countries para obtener el listado de países.

Los países se muestran en forma de tarjetas, donde aparece la bandera, el nombre y la población.

Se incluye un buscador que permite filtrar los países por nombre en tiempo real.

También se pueden seleccionar diferentes regiones para ver solo los países pertenecientes a esa región.

Cuando el usuario pulsa sobre un país, se navega a una ruta dinámica donde se muestran más detalles sobre ese país.

En la página de detalle se realiza otra petición a la API para obtener la información completa del país seleccionado.

Para la organización del código se ha utilizado una estructura de carpetas sencilla:

app/ → contiene las páginas principales de la aplicación.

app/region/[region]/ → página para mostrar países filtrados por región.

app/country/[name]/ → ruta dinámica para mostrar los detalles de cada país.

components/ → componentes reutilizables como las tarjetas de países.

lib/ → funciones encargadas de hacer las peticiones a la API.

types/ → definición de los tipos utilizados en TypeScript.

globals.css → estilos generales de la aplicación.

---

PROBLEMAS ENCONTRADOS Y SOLUCIONES:

Uno de los principales problemas fue trabajar con la estructura de datos de la API, ya que algunos campos como lenguajes o monedas vienen como objetos anidados.

La solución fue recorrer estos objetos utilizando Object.values() para poder mostrar correctamente los datos en pantalla.

Otro problema fue la navegación entre páginas utilizando rutas dinámicas de Next.js, ya que al principio las peticiones devolvían errores 404.

Esto se solucionó codificando correctamente los parámetros de la URL utilizando encodeURIComponent().

También fue necesario gestionar correctamente las peticiones a la API para evitar errores cuando los datos no se cargaban correctamente.

---

CONCLUSIÓN FINAL:

Con esta práctica he aprendido a trabajar con Next.js y su sistema de rutas, tanto rutas normales como rutas dinámicas.

También me ha servido para entender mejor cómo consumir una API externa y mostrar la información en diferentes páginas.

Además, he practicado cómo organizar el proyecto separando componentes, lógica de API y páginas.

En general, esta práctica me ha ayudado a entender mejor el funcionamiento de Next.js y la navegación entre páginas en aplicaciones web.
