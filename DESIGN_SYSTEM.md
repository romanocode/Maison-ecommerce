# MAISON — Sistema de diseño

> Documento de referencia oficial para todo el equipo. Los desarrolladores de las vistas Catálogo, Producto, Carrito y Pago **deben** seguir estas reglas. No se debe introducir ningún color, tipografía, botón o estilo nuevo sin la aprobación del equipo.

---

## 1. Identidad visual de MAISON

MAISON es una marca de moda contemporánea francesa. Su identidad visual se basa en la sobriedad: fondos neutros, fotografía editorial, tipografía serif de fuerte carácter, amplios espacios en blanco y detalles precisos. El lujo se expresa a través de la contención — nunca mediante la sobrecarga.

## 2. Concepto y personalidad de marca

- **Lema**: L'Art de S'habiller
- **Personalidad**: sofisticada, exclusiva, sencilla, moderna
- **Tonos editoriales**: frases cortas, elegantes, nunca comerciales ni agresivas
- **A evitar**: colores saturados, degradados, sombras exageradas, emojis, animaciones espectaculares, texto centrado en exceso

## 3. Paleta de colores (tokens)

| Token | HEX | Uso |
|---|---|---|
| `noir` | `#171717` | Texto principal, fondo del footer, botones primarios |
| `ivory` | `#F7F5F0` | Fondo principal de las páginas |
| `sable` | `#D8D0C4` | Fondos de tarjetas, separadores suaves, placeholders de imágenes |
| `taupe` | `#A69A89` | Etiquetas de sección, rótulos secundarios, acentos discretos |
| `blanc` | `#FFFFFF` | Tarjetas sobre fondo marfil, superficies de contraste |

Definidos como tokens de Tailwind en el `tailwind.config` de cada página (`colors.noir`, `colors.ivory`, `colors.sable`, `colors.taupe`, `colors.blanc`). Utilizar únicamente estos cinco colores y sus opacidades (`text-noir/60`, `border-noir/10`, etc.).

## 4. Tipografías y jerarquía

Familias de Google Fonts:

- **Cormorant Garamond** — títulos, lemas, elementos de marca. Token de Tailwind: `font-titre`
- **DM Sans** — navegación, botones, descripciones, textos corrientes. Token de Tailwind: `font-texte`

Jerarquía (escritorio → móvil):

| Nivel | Escritorio | Móvil | Peso |
|---|---|---|---|
| H1 | 48–64 px | 36–40 px | Cormorant 500, interlineado 1.1 |
| H2 | 32–40 px | 28–32 px | Cormorant 500, interlineado 1.15 |
| H3 | 22–28 px | 20 px | DM Sans 500 |
| Texto | 14–16 px | 14 px | DM Sans 400, interlineado 1.5–1.6 |
| Etiquetas | 11–12 px | 11 px | DM Sans 500, mayúsculas, `tracking-[0.2em]` |

## 5. Sistema de espaciado

Base múltiplo de 4 px. Utilizar las escalas de Tailwind (`p-4` = 16 px, `mt-6` = 24 px, etc.).

- Contenedor de página: `max-w-7xl` con `px-4 sm:px-6 lg:px-8`
- Separación entre secciones: `py-16 md:py-24`
- Espaciado interno de las tarjetas: `gap-5 md:gap-8`
- Espaciado generoso siempre; nunca comprimir para «que quepa»

## 6. Botones

**Botón principal** (`.btn-principal`, definido en `css/styles.css`):

- Fondo `noir`, texto `ivory`, borde `noir`
- `text-[12px] uppercase tracking-[0.18em]`, padding `16px 36px`
- Hover: fondo transparente, texto `ivory` (o `noir` sobre fondo claro — añadir la clase `sur-clair`)
- Sin esquinas redondeadas, sin sombra

**Botón secundario / enlace de acción**:

- Texto `12px` en mayúsculas con borde inferior `border-b border-noir`
- Hover: el color y el borde pasan a `taupe`

No crear nunca un botón con un estilo distinto sin validación.

## 7. Enlaces

- Navegación (`.nav-lien`): `12px` mayúsculas `tracking-[0.18em]`, subrayado animado al pasar el cursor (1 px, de izquierda a derecha), hover `taupe`
- Footer (`.footer-lien`): `ivory` al 75 % de opacidad, hover `sable`, sin subrayado
- Enlaces de contenido: mismo color que el texto, borde inferior fino al pasar el cursor
- Estado activo del selector de idioma (`.langue-activa`): texto `noir` en negrita; el inactivo va atenuado

## 8. Navbar

Estructura fija (`fixed top-0`) reutilizable en las cinco vistas — copiar el bloque `<header id="navbar">` de `index.html`:

- Altura: `h-14` (móvil) / `h-16` (escritorio), más la banda de anuncios negra superior (`h-8`)
- Fondo `ivory/95` con desenfoque (`backdrop-blur`), borde inferior `noir/10`
- Distribución: logotipo a la izquierda · navegación centrada (las 5 vistas) · acciones a la derecha
- Logotipo: Cormorant, `tracking-[0.35em]`, 20–24 px, enlace a `index.html`
- Acciones: búsqueda, FR/ES, cuenta, carrito (iconos SVG de 20 px, trazo 1.5)
- El panel de búsqueda y el menú de usuario se abren debajo de la barra
- En móvil: botón de menú que abre la navegación a pantalla completa

## 9. Footer

Fondo `noir`, texto `ivory`. Copiar el bloque `<footer>` de `index.html`:

- Cuatro columnas en escritorio (marca + 3 columnas de enlaces), dos columnas en móvil
- Títulos de columna: `11px` mayúsculas `taupe tracking-[0.2em]`
- Enlaces: `.footer-lien`, `14px`
- Barra final: derechos de autor `© 2026 MAISON. Tous droits réservés.` + borde superior `ivory/15`

## 10. Tarjetas de producto

Estructura estándar (`.carte-produit`) — idéntica en todas las secciones:

```
<a href="product.html">
  <div class="relative overflow-hidden bg-sable aspect-[3/4] mb-4">
    <img … class="group-hover:scale-[1.04] transition-transform duration-700">
    <span> Etiqueta (opcional) </span>
  </div>
  <h3 class="text-sm font-medium">Nombre</h3>
  <p class="text-sm text-noir/60 mt-1">Precio,00 €</p>
</a>
```

- Ratio de imagen: `3/4`, `object-cover`, fondo `sable` durante la carga
- Etiqueta: `10px` mayúsculas `tracking-[0.2em]`, esquina superior izquierda
  - `NEW` / `NUEVO`: fondo `noir`, texto `blanc`
  - `BESTSELLER` / `MÁS VENDIDO`: fondo `taupe`, texto `blanc`
- Hover: zoom suave de la imagen (escala 1.04, 700 ms) — nunca un efecto más fuerte
- Cuadrícula: 4 columnas en escritorio (`grid md:grid-cols-4`), carrusel de desplazamiento horizontal en móvil

## 11. Formularios e inputs

- Fondo transparente, borde inferior `noir/30` (sin caja completa)
- Texto `14px` DM Sans, placeholder `noir/40`
- `focus`: contorno de 1 px `noir` con separación de 3 px (ver estilos globales)
- Rótulos: estilo «etiqueta» (11–12 px mayúsculas)
- Botones de formulario: únicamente `.btn-principal`

## 12. Imágenes

- Siempre con `alt` descriptivo en francés (describir la escena, no «imagen de…»)
- `loading="lazy"` excepto en la imagen del hero (`fetchpriority="high"`)
- `object-cover` sistemático, contenedor con fondo `sable`
- Fotografías: luz natural, tonos neutros, estilo editorial, nunca fondos saturados
- Para los banners editoriales, preferir imágenes de cuerpo entero o de sujeto completo (evitar recortes de cabeza)

## 13. Reglas responsive

Puntos de ruptura estándar de Tailwind: `sm` 640 px · `md` 768 px · `lg` 1024 px

- **Móvil**: navbar con menú de pantalla completa; hero `h-[82vh]` con texto abajo; productos en carrusel horizontal (`overflow-x-auto`); footer a 2 columnas
- **Tablet (`sm`–`md`)**: productos al ~45 % de anchura; navbar completa visible desde `lg`
- **Escritorio (`lg`+)**: cuadrículas de 4 columnas; hero centrado verticalmente; footer a 4 columnas
- Prohibido: desbordamiento horizontal (verificar cada sección), texto por debajo de 11 px

## 14. Convenciones de nombres CSS

- Clases utilitarias de Tailwind directamente en el HTML (prioritarias)
- CSS personalizado solo en `css/styles.css` y únicamente para estados complejos; nombres en **kebab-case** sin acentos, con prefijo por rol: `.btn-principal`, `.nav-lien`, `.footer-lien`, `.menu-mobile-lien`, `.carte-produit`, `.grille-produits`, `.langue-option`
- IDs de JavaScript en minúsculas sin acentos: `btn-recherche`, `menu-compte`, `panneau-recherche`, `champ-recherche`
- Atributo `data-i18n` en todo texto traducible; las claves de traducción viven en el objeto `TRADUCCIONES` de `js/main.js` (francés y español)

## 15. Componentes reutilizables

| Componente | Dónde encontrarlo | Reutilización |
|---|---|---|
| Banda de anuncios | `<div id="bandeau-annonce">` en `index.html` | Las 5 vistas |
| Navbar completa | `<header id="navbar">` en `index.html` | Las 5 vistas |
| Menú móvil | `<nav id="menu-mobile">` en `index.html` | Las 5 vistas |
| Footer completo | `<footer>` en `index.html` | Las 5 vistas |
| Tarjeta de producto | `.carte-produit` (sección 10) | Inicio, Catálogo |
| Botón principal | `.btn-principal` | Todas las vistas |
| Enlace «Tout voir» | borde inferior, sección 6 | Inicio, Catálogo |
| Cinta deslizante | `.marquee` | Otras páginas si se desea |
| Animación de aparición | `.reveal` + clase `.reveal-visible` | Otras páginas si se desea |
| Lógica JS compartida | `js/main.js` (incluye el diccionario FR/ES) | Las 5 vistas |

Para reutilizar la navbar/footer: copiar el bloque HTML tal cual, conservar los IDs (la lógica de `main.js` se engancha a ellos) e incluir `<script src="js/main.js"></script>` antes de `</body>`. Los textos con `data-i18n` se traducen automáticamente si se añaden sus claves al diccionario.

## 16. Reglas para mantener la consistencia visual

1. Utilizar solo los 5 colores de la paleta — nunca otra tonalidad
2. Ningún degradado, ninguna sombra fuerte, ningún redondeado en los contenedores
3. Toda nueva clase personalizada pasa primero por la revisión del equipo
4. Los textos de marca (títulos, lemas) van siempre en Cormorant; la interfaz siempre en DM Sans
5. Las etiquetas van siempre en mayúsculas con espaciado de letras amplio
6. Toda imagen tiene un `alt` descriptivo en francés
7. Los precios se muestran en formato `123,00 €` (coma decimal, espacio no separable antes de €)
8. Los enlaces a las otras vistas apuntan a: `catalog.html`, `product.html`, `cart.html`, `checkout.html`
9. Probar cada cambio en móvil, tablet y escritorio antes de fusionar
10. Ante la duda, consultar `index.html` — es la implementación de referencia
