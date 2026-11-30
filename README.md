# Sistema de Información Estudiantil (SIE)

**Actividad:** Diseño de interfaces responsivas  
**Materia:** Diseño de Interfaces  
**Institución:** Universidad Autónoma de San Luis Potosí  
**Periodo académico presentado:** 2025-2026/II

**Autores:**

- Fernando Hernández Torres
- Alejandra Mendez Niño

## 1. Descripción del proyecto

El presente proyecto consiste en el desarrollo de una interfaz web responsiva para un Sistema de Información Estudiantil inspirado en los servicios académicos utilizados por los estudiantes.

La aplicación permite representar visualmente el inicio académico, el resumen de materias inscritas, las entregas pendientes, los avisos institucionales, el calendario de actividades y las calificaciones.

El objetivo principal es aplicar los principios de diseño de interfaces, organización visual, accesibilidad básica y adaptación responsiva mediante tecnologías web fundamentales.

## 2. Objetivo general

Diseñar e implementar una interfaz gráfica clara, funcional y adaptable para la consulta de información académica estudiantil.

## 3. Objetivos específicos

- Aplicar una estructura semántica con HTML5.
- Diseñar una interfaz adaptable para dispositivos móviles, tabletas y equipos de escritorio.
- Organizar la información mediante componentes reutilizables.
- Implementar navegación entre diferentes vistas.
- Utilizar Web Components y Shadow DOM.
- Representar un flujo funcional de consulta académica.
- Facilitar la búsqueda de materias, entregas y avisos.
- Aplicar criterios de usabilidad y accesibilidad.

## 4. Tecnologías empleadas

- HTML5
- CSS3
- JavaScript moderno
- Web Components
- Shadow DOM
- Módulos ES
- SVG para los iconos

El proyecto no utiliza frameworks, bases de datos ni servicios externos. Esto permite concentrarse en la lógica del front-end y en la implementación de componentes web.

## 5. Alcance del sistema

El sistema ofrece las siguientes secciones:

- Página de inicio
- Materias inscritas
- Calificaciones
- Entregas pendientes
- Detalle de una entrega
- Avisos académicos
- Detalle de un aviso
- Calendario de actividades
- Resultados de búsqueda
- Navegación mediante barras lateral y superior

## 6. Funcionamiento

Al abrir la aplicación, se muestra la página de inicio. Desde ella es posible:

- Consultar el resumen académico.
- Revisar las entregas próximas.
- Consultar los avisos.
- Abrir el calendario.
- Acceder a las materias inscritas.
- Buscar información relacionada con el periodo académico.

La navegación se realiza mediante eventos personalizados y fragmentos identificados con `#`. Por ejemplo:

```text
index.html#inicio
index.html#calificaciones
index.html#entregas
index.html#calendario
index.html#avisos
```

La información presentada corresponde a datos de ejemplo definidos dentro del proyecto.

## 7. Arquitectura del proyecto

```text
Act_4_2_HernandezTorres_Fernando_MendezNi-o_Alejandra/
├── css/
│   └── global.css
├── js/
│   ├── components/
│   ├── data.js
│   ├── main.js
│   ├── SIEElement.js
│   ├── styles.js
│   └── utils.js
├── vistas/
├── Iconos/
├── index.html
└── LICENSE
```

### 7.1 Página principal

El archivo `index.html` contiene el encabezado institucional, la barra de herramientas, el menú lateral y el contenedor principal de las vistas.

### 7.2 Componentes

Los componentes se encuentran en `js/components/`.

Cada componente representa una parte reutilizable de la interfaz, como:

- Encabezado institucional
- Barra de herramientas
- Menú lateral
- Resumen académico
- Calendario
- Lista de entregas
- Avisos
- Calificaciones
- Formulario de entrega

### 7.3 Vistas

Las vistas se encuentran en `vistas/`.

Su estructura permite mantener separada la presentación de cada sección, mientras que la clase `vistas/vista.js` proporciona el comportamiento común utilizado para insertar el contenido.

### 7.4 Datos

Los datos de ejemplo se encuentran en `js/data.js`.

Incluyen:

- Lista de materias
- Actividades del calendario
- Fechas académicas
- Información utilizada por los componentes de la interfaz

### 7.5 Navegación principal

La navegación, el buscador y la selección de páginas se administran desde `js/main.js`.

Esta sección registra los componentes personalizados, controla las vistas visibles y responde a eventos como búsquedas, navegación o mensajes.

## 8. Características responsivas

La interfaz incorpora reglas adaptables para diferentes tamaños de pantalla.

### Escritorio

- Presenta el menú lateral junto al contenido principal.
- Organiza la información en cuadrículas.
- Utiliza un mayor espacio de separación.

### Tablet

- Reduce las dimensiones del menú y la distribución.
- Mantiene una estructura de dos columnas cuando el espacio lo permite.

### Dispositivo móvil

- Presenta el diseño en una sola columna.
- Reduce los tamaños de texto y controles.
- Ajusta los márgenes y espacios interiores.
- Facilita el acceso a los elementos principales.

Las reglas responsivas se encuentran en `css/global.css`.

## 9. Criterios de diseño aplicados

- Jerarquía visual mediante títulos y secciones.
- Uso de tarjetas y contenedores para agrupar información.
- Colores institucionales consistentes.
- Navegación visible y comprensible.
- Contenido organizado por prioridades.
- Controles con estados visibles.
- Retroalimentación mediante mensajes dinámicos.
- Uso de etiquetas y atributos de accesibilidad.
- Adaptación a distintos tamaños de pantalla.

## 10. Uso del sistema

### 10.1 Ejecución local

El proyecto debe ejecutarse mediante un servidor web local debido al uso de módulos de JavaScript.

Desde una terminal ubicada en la carpeta del proyecto:

```bash
python -m http.server 5500
```

Posteriormente, ingresar desde el navegador a:

```text
http://localhost:5500
```

También puede utilizarse la extensión Live Server de Visual Studio Code.

### 10.2 Recorrido recomendado para la evaluación

1. Verificar la carga de la página de inicio.
2. Revisar el resumen académico.
3. Navegar a la sección de calificaciones.
4. Consultar la sección de entregas.
5. Abrir el detalle de una actividad.
6. Seleccionar un archivo desde el formulario de entrega.
7. Agregar un comentario opcional.
8. Verificar el mensaje de preparación de entrega.
9. Consultar los avisos académicos.
10. Navegar al calendario.
11. Realizar una búsqueda por materia, actividad o aviso.
12. Reducir el tamaño de la ventana para comprobar la adaptación responsiva.

## 11. Limitaciones

El proyecto utiliza datos simulados almacenados directamente en archivos JavaScript.

Por esta razón:

- No existe autenticación de usuarios.
- No existe conexión con el sistema académico real.
- Las calificaciones no provienen de una base de datos.
- Los archivos seleccionados no se transmiten a un servidor.
- Los enlaces institucionales no están relacionados con las páginas oficiales.
- El periodo académico mostrado puede seleccionarse únicamente de forma representativa.

La entrega mostrada en el sistema se prepara localmente y comunica al usuario que no ha sido enviada a un servidor.

## 12. Conclusiones

El proyecto permitió integrar conocimientos relacionados con HTML, CSS, JavaScript y diseño responsivo en una interfaz representativa de un sistema académico.

La utilización de componentes personalizados facilita la separación de responsabilidades y permite reutilizar elementos dentro de las diferentes vistas.

La adaptación a distintos tamaños de pantalla, junto con la navegación entre secciones y la organización de la información, contribuye a que la interfaz sea clara y funcional.

## 13. Licencia

Este proyecto se distribuye bajo la licencia MIT.

## 14. Evidencias sugeridas para la evaluación

Se recomienda incluir capturas de pantalla que muestren:

- Página de inicio en escritorio.
- Página de inicio en dispositivo móvil.
- Diseño en tablet.
- Vista de calificaciones.
- Vista de entregas.
- Calendario académico.
- Avisos institucionales.
- Resultados de búsqueda.
- Formulario de carga de entregas.
- Estado mostrado después de preparar una entrega.
