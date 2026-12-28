---
translationKey: "apps"
order: 3
name: "Apps front-end"
h1: "Desarrollo front-end para tu producto."
h1Alt: "La app web de tu producto, conectada a tu API."
lead: "Interfaces en React y TypeScript para aplicaciones web, dashboards y design systems. El back-end y la API son tuyos; nosotros hacemos las pantallas que usa tu usuario."
problem: "API lista y ninguna pantalla, o una interfaz que se traba."
outcome: "App web rápida, accesible y con el código en tu repositorio."
chips:
  - "React"
  - "TypeScript"
  - "Dashboards"
  - "Design system"
segments:
  - "Startups"
  - "SaaS B2B"
  - "Agencias"
  - "Equipos de producto"
keywordH2:
  - "Desarrollo front-end: lo que entregamos"
  - "Aplicación web en React, del prototipo al código en tu repositorio"
symptomsTitle: "¿Reconoces alguno de estos?"
symptoms:
  - quote: "Tenemos la API, nos falta la interfaz."
  - quote: "El dashboard se traba cuando entran muchos datos."
  - quote: "Cada pantalla tiene un botón distinto."
  - quote: "El equipo de back-end está improvisando las pantallas."
  - quote: "Necesitamos una demo para un inversor o un cliente."
deliverables:
  - title: "Pantallas en React y TypeScript conectadas a tu API"
    text: "Login, listas, formularios y flujos completos sobre tu API REST o GraphQL, con los estados de carga, error y vacío."
  - title: "Dashboard en React con muchos datos"
    text: "Tablas con filtro, orden y paginación, y gráficos que no se traban con miles de filas."
  - title: "Design system y biblioteca de componentes"
    text: "Tokens de color y tipografía, componentes con variantes y documentación, al nivel de Prisma UI, nuestra biblioteca open source."
  - title: "Mapas e interfaces interactivas"
    text: "Mapas con filtro, búsqueda y ruta, y pantallas con animación que funcionan al tacto y con 4G."
  - title: "React, TypeScript y Tailwind, con accesibilidad y rendimiento medidos"
    text: "Herramientas conocidas del mercado, y teclado, lector de pantalla, contraste y Core Web Vitals revisados antes de cada entrega."
  - title: "Código en tu repositorio, con handoff"
    text: "Commits en el repositorio de tu equipo desde el primer día, README, componentes documentados y una reunión de traspaso."
processTitle: "Cómo entramos en tu producto"
steps:
  - name: "Conversación técnica"
    time: "Día 1"
    text: "Entendemos el producto, la API, el diseño y quién va a mantener el código."
  - name: "Alcance de las pantallas"
    time: "Hasta 1 semana"
    text: "Pantallas, estados, integraciones y prioridades definidos antes de empezar."
  - name: "Sprints con vista previa"
    time: "Cada 1 a 2 semanas"
    text: "Cada entrega se publica en un enlace de vista previa para que el equipo pruebe y comente."
  - name: "Entrega y handoff"
    time: "Al final del alcance"
    text: "Código revisado y documentado en tu repositorio, y traspaso al equipo."
casesTitle: "Productos que ganaron interfaz"
faqTitle: "Preguntas sobre desarrollo front-end"
# draft: solo dudas que ninguna sección de la página responde (revisar con el estudio)
faq:
  - q: "¿Trabajan con nuestro diseño y nuestro equipo?"
    a: "Sí. Seguimos el Figma y el design system de ustedes, o creamos uno, y trabajamos en el repositorio del equipo con pull requests que se pueden revisar."
  - q: "¿Firman NDA?"
    a: "Sí, antes de ver el producto."
  # confirmar: o estúdio faz PWA ou app nativo (React Native)?
  - q: "¿Hacen aplicaciones para iPhone y Android?"
    a: "Hacemos aplicaciones web: abren en el navegador del celular y de la computadora, sin pasar por la tienda. Las apps nativas para App Store y Google Play no son nuestro foco."
  # confirmar: o estúdio configura CI/CD e a hospedagem do front-end?
  - q: "¿Se ocupan del deploy?"
    a: "Configuramos la publicación del front-end en la infraestructura que tu equipo ya usa, o sugerimos una si todavía no existe."
  - q: "¿Toman un front-end ya empezado?"
    a: "Sí. Primero leemos el código y te decimos qué vale la pena mantener, qué refactorizar y qué reescribir. El presupuesto viene después de esa lectura."
  # confirmar: atende times de fora do Brasil? em quais idiomas?
  - q: "¿Trabajan con equipos fuera de Brasil?"
    a: "Sí. Las reuniones, los pull requests y la documentación pueden ser en español, inglés o portugués, en un horario que funcione para los dos husos."
relatedCases:
  - "prisma-ui"
  - "mapa-turistico-sao-bento"
  - "portfolio"
relatedPosts: []
# draft: svc-escolha comparison (written by us, to review with the client)
comparacao:
  criteria:
    - "Empieza en días"
    - "Código en tu repositorio"
    - "Vistas previas frecuentes"
    - "Hablas con quien programa"
    - "Se queda en el equipo"
  options:
    - name: "Carmassi Studio"
      text: "Un estudio pequeño de front-end: React y TypeScript en tu repositorio, con vista previa cada 1 o 2 semanas."
      cells:
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "partial", note: "por sprint, si quieres" }
    - name: "Freelance suelto"
      text: "Rápido de contratar y bueno para tareas puntuales. La calidad y la disponibilidad varían mucho."
      cells:
        - { v: "yes" }
        - { v: "partial", note: "acuérdalo antes" }
        - { v: "partial", note: "depende de la persona" }
        - { v: "yes" }
        - { v: "partial", note: "si tiene agenda" }
    - name: "Contratar en planilla"
      text: "Alguien del equipo, con contexto del producto todos los días. Toma tiempo encontrarlo y es un costo fijo."
      cells:
        - { v: "no", note: "semanas o meses de selección" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
        - { v: "yes" }
    - name: "Agencia"
      text: "Equipo grande y muchos servicios juntos. Bueno para un alcance amplio, más lento para empezar."
      cells:
        - { v: "partial", note: "después del área comercial" }
        - { v: "partial", note: "a veces en su repositorio" }
        - { v: "yes" }
        - { v: "no", note: "pasa por el gerente de proyecto" }
        - { v: "partial", note: "contrato de mantenimiento" }
draft: true
---

<!-- guia:recebe -->

Toda aplicación web tiene dos mitades. El back-end guarda los datos, aplica las reglas y expone una API. El front-end es lo que corre en el navegador: las pantallas, los formularios, la navegación y cada clic que se convierte en una llamada a esa API. Desarrollo front-end es construir esa segunda mitad.

Contratar solo el front-end tiene sentido cuando la otra mitad ya tiene dueño. Los casos más comunes:

- **Startup con back-end listo y ninguna pantalla.** El equipo técnico construyó la API y necesita a alguien dedicado a la interfaz.
- **SaaS B2B con una interfaz vieja.** El producto funciona, pero las pantallas se traban, cada página tiene su estilo y nadie quiere tocarla.
- **Agencia con un proyecto de producto.** El diseño está en Figma y falta quien lo convierta en código que se pueda mantener.
- **Demo para un inversor o un cliente.** Un prototipo navegable, con datos de ejemplo, que puede convertirse en el producto después.

Si lo que necesitas es un sitio para presentar tu empresa y recibir contactos, el camino es otro: mira [desarrollo web](/es/servicios/desarrollo-web). Esta página trata de interfaces de producto.

## Pantallas en React y TypeScript conectadas a tu API

El back-end es de tu equipo: no hacemos back-end, conectamos las pantallas a la API que ya tienen. Y el front-end es tan bueno como su conversación con esa API. Antes de escribir pantallas, leemos la documentación (OpenAPI, Swagger, GraphQL o una colección de Postman) y acordamos con tu equipo el formato de las respuestas, los errores y la autenticación.

Cada pantalla se piensa con todos sus estados, no solo el camino feliz: cargando, vacío, error, sin permiso, sesión expirada. Esos estados son los que separan una app que parece terminada de una que parece demo. Para datos que cambian usamos caché y revalidación (con bibliotecas como TanStack Query), para que la pantalla no parpadee ni pida lo mismo dos veces.

Si la API todavía no existe, acordamos el contrato con quien la va a construir y trabajamos sobre datos simulados. Back-end y front-end avanzan en paralelo y se encuentran en el medio.

## Dashboard en React con muchos datos

El dashboard es donde la interfaz más suele trabarse. Mil filas renderizadas de una vez vuelven lento cualquier navegador. Por eso las tablas usan paginación en el servidor o virtualización (solo existen en pantalla las filas visibles), filtros y orden que no recargan la página y gráficos que redibujan solo lo que cambió.

También resolvemos lo que espera quien usa un dashboard: filtros que quedan en la URL para compartir la misma vista, exportación cuando tiene sentido y un diseño que funciona en una laptop pequeña, no solo en un monitor grande.

## Design system y biblioteca de componentes

Cuando cada pantalla tiene un botón distinto, el problema no es solo visual, es de mantenimiento: cada cambio se vuelve diez cambios. Un design system lo resuelve con una sola fuente para colores, tipografía, espaciados y componentes.

Armamos u ordenamos el tuyo: tokens de diseño, componentes con variantes y estados (cargando, deshabilitado, error) y una documentación que el equipo consulta antes de crear algo nuevo. Lo hacemos también con lo nuestro: [Prisma UI](/es/casos/prisma-ui) tiene 13 componentes React tipados en TypeScript que se instalan en cualquier proyecto shadcn/ui con la CLI.

## Mapas e interfaces interactivas

Un mapa con muchos puntos y una pantalla con animación pesan rápido en el celular. Por eso cuidamos lo que carga primero, filtros y búsqueda que responden sin recargar la página y áreas táctiles del tamaño del dedo. La animación ayuda a entender qué cambió y nunca deja al usuario esperando.

El [Mapa Turístico de São Bento do Sapucaí](/es/casos/mapa-turistico-sao-bento) es un ejemplo: más de 40 lugares en un mapa interactivo que funciona en el celular, sin instalar una app.

## React, TypeScript y Tailwind, con accesibilidad y rendimiento medidos

La base es **React con TypeScript**. React porque es la biblioteca de interfaz más usada del mercado, así tu equipo encuentra gente para mantener el código después. TypeScript porque los tipos detectan errores antes de que lleguen al usuario y dejan claro el formato de cada dato que viene de la API.

Alrededor entra lo que pida el proyecto: **Next.js** cuando hay rutas, renderizado en el servidor o páginas públicas que deben indexarse; **Astro** cuando la mayor parte es contenido con algunas partes interactivas; una SPA simple con Vite cuando todo queda detrás de un login. El estilo va en **Tailwind CSS**, y los componentes base (menús, diálogos, pestañas, selectores) salen de **Radix UI** o **shadcn/ui**, que ya resuelven teclado y foco. Si tu equipo ya usa otro stack, lo evaluamos juntos.

### Accesibilidad

La accesibilidad entra desde la primera pantalla, no al final. En la práctica: todo flujo funciona solo con teclado, el foco es visible, los campos tienen etiqueta, los mensajes de error los lee el lector de pantalla y el contraste de colores cumple WCAG AA. Eso ayuda a quien lo necesita y también a quien usa el producto ocho horas al día y quiere atajos.

### Rendimiento

Una interfaz lenta parece rota. Medimos el tiempo de carga y los Core Web Vitals en cada entrega, dividimos el código por ruta para que el usuario descargue solo lo que va a usar y cuidamos las imágenes, las fuentes y la cantidad de JavaScript en la primera pantalla.

## Código en tu repositorio, con handoff

El código es tuyo desde el primer commit. Trabajamos en ramas con pull requests que se pueden revisar, siguiendo las reglas de lint y formato que ya usan.

Al final del alcance, el handoff incluye:

- un README con cómo correr, probar y publicar el proyecto;
- componentes documentados y organizados por carpeta;
- variables de entorno e integraciones listadas;
- una reunión de traspaso con quien va a mantener el código.

Nada queda atado a una cuenta, herramienta o servidor nuestro.

<!-- guia:processo -->

## Cuánto tarda el front-end de una aplicación web

El plazo sale del alcance. En la primera semana listamos las pantallas, los estados y las integraciones, y el cronograma viene de ahí, en sprints de 1 a 2 semanas que terminan en una vista previa.

Lo que más acelera: una API documentada y estable y un diseño ya listo en Figma. Lo que más retrasa: una API que cambia cada semana y decisiones de producto todavía abiertas.

<!-- guia:preco -->

## Cuánto cuesta contratar a un desarrollador front-end

No hay precio de lista para el front-end, porque el trabajo cambia mucho de un producto a otro. Lo que define el precio:

- **Número de pantallas y de estados.** Una lista con filtros, edición y permisos da mucho más trabajo que una pantalla estática.
- **Integraciones.** Cuántos endpoints, autenticación, pagos, mapas, subida de archivos.
- **Diseño.** Con el Figma listo, el trabajo es implementar; sin diseño, entra crear las pantallas y el design system.

Cobramos por **alcance cerrado** (pantallas definidas, precio y plazo fijos) o **por sprint** (un bloque de trabajo con prioridades revisadas en cada entrega). El presupuesto sale del alcance de las pantallas, en la primera semana.

<!-- confirmar: rango de precio o valor del sprint, si quieres publicar algún número -->

<!-- guia:escolha -->

## Cómo contratar a un desarrollador front-end freelance

Contratar a un desarrollador front-end freelance o a un estudio pequeño suele ser más rápido que abrir una vacante, y tiene sentido para un proyecto con inicio y fin o para reforzar al equipo en un momento de prisa. Antes de cerrar, revisa:

1. **Proyectos en línea.** Abre los enlaces, pruébalos en el celular, navega con el teclado.
2. **Código.** Pide un repositorio o una biblioteca pública para ver cómo organiza los componentes.
3. **La conversación técnica.** Quien hace buen front-end pregunta por la API, los estados de error y quién va a mantener el código.

<!-- confirmar: cómo presentar el estudio (una persona o un equipo) y si el nombre de João entra en el párrafo de abajo -->

Detrás de Carmassi Studio hay un desarrollador front-end que trabaja con React, TypeScript, Astro y Tailwind todos los días. Puedes ver el trabajo en los casos del [Mapa Turístico de São Bento do Sapucaí](/es/casos/mapa-turistico-sao-bento) y de [Prisma UI](/es/casos/prisma-ui).

¿Tienes una API esperando interfaz o un producto que necesita un front-end mejor? [Cuéntanos qué tienes hoy](/es/contacto) y te respondemos con los próximos pasos.
