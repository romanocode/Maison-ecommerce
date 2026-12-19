# MAISON — E-commerce de moda contemporánea francesa

> **L'Art de S'habiller**

## Descripción general

MAISON es una marca ficticia de moda contemporánea francesa. Este proyecto consiste en el desarrollo de su tienda en línea, comenzando por la página de inicio (`index.html`), que establece el sistema de diseño que utilizará el resto del equipo.

El proyecto forma parte de una práctica colaborativa de desarrollo web. Cada integrante del equipo desarrolla una vista:

| Vista | Archivo | Responsable |
|---|---|---|
| Inicio | `index.html` | (este repositorio — hecha) |
| Catálogo | `catalog.html` | integrante 2 |
| Producto | `product.html` | integrante 3 |
| Carrito | `cart.html` | integrante 4 |
| Pago (Checkout) | `checkout.html` | integrante 5 |

## Concepto de la marca

MAISON combina la elegancia francesa, el minimalismo y prendas esenciales atemporales. La identidad transmite sofisticación, exclusividad, sencillez y modernidad. Referencias estéticas: COS, ARKET, Massimo Dutti y las marcas editoriales de la moda francesa (sin copiar diseños existentes).

- **Mercado**: Francia
- **Idiomas de la interfaz**: francés y español (selector FR/ES)
- **Moneda**: euro (€)

## Objetivo del proyecto

Entregar una página de inicio profesional, lista para presentar a un cliente, y documentar un sistema de diseño (ver [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)) para que las vistas Catálogo, Producto, Carrito y Pago mantengan una coherencia visual perfecta.

## Tecnologías utilizadas

- HTML5 semántico
- CSS3 (hoja personalizada `css/styles.css`, reservada para ajustes no prácticos en Tailwind)
- **Tailwind CSS vía CDN** — decisión documentada: el CDN facilita el prototipado y evita cualquier cadena de compilación. Para pasar a producción habría que sustituirlo por la CLI de Tailwind (archivo `tailwind.config.js` + purga de clases no utilizadas).
- JavaScript Vanilla (ningún framework)
- Google Fonts: Cormorant Garamond (títulos) + DM Sans (interfaz)

**No se utiliza voluntariamente**: React, Next.js, Vue, Angular, TypeScript, Bootstrap, Vite, ni ningún otro framework o librería.

## Funcionalidades implementadas

- Barra de anuncio superior con aviso de envío
- Navbar fija y responsive: logotipo, navegación con las 5 vistas del proyecto, buscador, selector FR/ES, cuenta y carrito
- Menú móvil a pantalla completa
- Panel de búsqueda (redirige al catálogo con la palabra clave)
- Menú de usuario desplegable
- Selector de idioma funcional FR/ES: traduce toda la página (navegación, hero, secciones, etiquetas, banner, footer y mensajes del buscador), detecta el idioma del navegador y recuerda la elección del visitante
- Hero editorial con fotografía de campaña
- Sección Novedades (4 productos, etiqueta NEW, interacción al pasar el cursor)
- Sección Los Imprescindibles (4 productos, etiqueta BESTSELLER)
- Cinta deslizante con el lema de la marca
- Banner editorial con llamada a la acción
- Animaciones de aparición de secciones al hacer scroll
- Footer de tres columnas + derechos de autor
- Datos estructurados Schema.org (Organization, WebSite, Product) en JSON-LD
- Diseño responsive (móvil, tablet, escritorio) sin desbordamiento horizontal

**No implementado voluntariamente**: backend, autenticación real, inventario real, pasarela de pago. Ninguna funcionalidad se simula como real.

## Estructura de carpetas

```
proyecto/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
├── assets/
│   ├── images/          (hero, products/ — actualmente: fotos vía URL)
│   └── icons/
│
├── README.md
│
└── DESIGN_SYSTEM.md
```

Nota: las fotografías se referencian actualmente por URL (banca de imágenes libre de derechos). Para una entrega final, descargar las imágenes a `assets/images/` y actualizar los atributos `src`.

## Instrucciones para ejecutar el proyecto

No se necesita ninguna instalación ni compilación.

1. Clonar o descargar la carpeta del proyecto.
2. Abrir `index.html` en un navegador.

O bien, con un servidor local (recomendado):

```bash
# desde la carpeta del proyecto
python3 -m http.server 8080
# luego abrir http://localhost:8080
```

## Organización del trabajo colaborativo

- **Este repositorio** contiene la página de inicio y el sistema de diseño de referencia.
- Los demás integrantes desarrollan sus vistas en la misma carpeta, reutilizando la navbar y el footer existentes (copiar el bloque `<header>` y `<footer>` de `index.html`).
- Toda nueva pantalla, tipografía, botón o estilo debe respetar [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) y ser validado por el equipo antes de añadirse.
- El JavaScript compartido (menú, búsqueda, cuenta, selector de idioma) se encuentra en `js/main.js`; no duplicar esa lógica en otros archivos.
- Las traducciones FR/ES viven en el objeto `TRADUCCIONES` de `js/main.js`; al añadir textos nuevos a cualquier vista, añadir también sus claves de traducción.

## Flujo de trabajo Git

```
main            → rama estable, siempre entregable
├── feature/…   → una rama por funcionalidad o por vista
```

Convenciones:

1. Crear una rama desde `main`: `git checkout -b feature/catalogo`
2. Commits cortos y descriptivos: `feat: añadir filtros del catálogo`
3. Pull Request hacia `main` con revisión de un compañero antes de fusionar
4. Nunca trabajar directamente sobre `main`

## Estado actual del desarrollo

- [x] Página de inicio (`index.html`) — terminada
- [x] Sistema de diseño (`DESIGN_SYSTEM.md`) — terminado
- [ ] Catálogo (`catalog.html`) — pendiente
- [ ] Producto (`product.html`) — pendiente
- [ ] Carrito (`cart.html`) — pendiente
- [ ] Pago (`checkout.html`) — pendiente
