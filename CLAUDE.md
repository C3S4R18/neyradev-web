# NeyraDev — portafolio de César Neyra

Web de una sola página. React 19 + Vite (rolldown) + Tailwind 3.4 + framer-motion. Despliega Vercel al hacer push a `main` (https://neyradev-web.vercel.app).

## Comandos

- `npm run dev`: servidor local en 5173. Con `?data=worst`, `?data=one` o `?data=empty` carga datos de prueba (solo en desarrollo, ver abajo).
- `npm run build`: compila y genera las 9 páginas por idioma, `robots.txt` y `sitemap.xml`.
- `npm run lint`, `npm test` (vitest, 61 tests) y `npm run check:locales` (los 9 idiomas con las mismas claves).
- `npm run images`: convierte a WebP lo que haya en `public/img-proyectos/`, reescribe las rutas en `App.jsx` y regenera la foto y `og-image.png`.

Antes de dar algo por terminado: lint, tests, `check:locales` y build en verde. Después, revisarlo en el navegador a 390 px y a 1440 px, en modo claro y oscuro.

## Dónde está cada cosa

- `src/App.jsx`: todas las secciones y componentes. Los datos que no se traducen (proyectos, precios, iconos) están arriba, en `*_META`.
- `src/i18n/locales/*.js`: todo el texto visible. Una clave nueva va en los 9 idiomas.
- `src/index.css`: tokens de color, animaciones de entrada y `.press`.
- `tailwind.config.js`: colores semánticos, fuentes y curvas.
- `src/dev/`: datos de prueba e interruptor. No llegan a producción.
- `design/`: análisis de diseño de la versión anterior (`/taste`).

## Rediseño de noviembre de 2026: qué cambió

- **Un solo acento** (violeta) y neutros tintados. Fuera los brillos de neón, los degradados en texto y los colores distintos por tarjeta.
- **Fuente Geist + Geist Mono** (Google Fonts, cargada en `index.html`). Antes se usaba la del sistema, que se veía distinta en cada equipo.
- **Quitado:**
  - cursor propio, halo que seguía al ratón, partículas, grano y barra de progreso;
  - cinta infinita de logos, máquina de escribir y contadores animados;
  - botón de subir;
  - "100 % clientes satisfechos" (no es verificable).
- **CV:** descarga directa, y el botón cambia a "Descargado". Antes había un "instalador" de ~4 s con temas de Kratos, Mario y similares.
- **Menú:** translúcido. Los enlaces se ven desde 1024 px; por debajo, menú hamburguesa (en alemán y euskera no caben en tablet).
- **Proyectos:**
  - filtros en un control segmentado con pastilla deslizante y el número de proyectos de cada categoría;
  - capturas al 100 %;
  - una imagen que falla muestra las iniciales del proyecto;
  - el orden es el de `PROJECTS_META` (lo de Ruag primero) y ya no depende del título.
- **Detalle de proyecto, chat y modal de idioma:** son una hoja que sube desde abajo en móvil y aparecen centrados o anclados en escritorio.
- **Planes:** tarjetas de igual altura. "Más popular" va sobre el borde y el precio usa cifras tabulares.
- **Imágenes:** todas en WebP (de 5,4 MB a 1,1 MB). `og-image.png` usa los colores nuevos.

## Reglas de diseño

**Color**
- Usa solo los tokens: `page`, `page-alt`, `surface`, `ink`, `ink-soft`, `ink-faint`, `veil`, `accent`, `accent-hover`, `accent-ink`.
- No uses `purple-400`, `cyan-500` y similares: no tienen contraste en modo claro.
- `accent` es el relleno de botones; `accent-ink` es el violeta para texto e iconos.
- Verde solo para "disponible" y "enviado"; rojo solo para errores.
- Profundidad con borde de 1 px (`border-veil/[0.08]`). La sombra se reserva para lo que flota: modales, chat y la tarjeta popular.

**Tipografía**
- Títulos en `font-semibold` con tracking negativo: display `-0.045em`, sección `-0.04em`, tarjeta `-0.02em`.
- Texto de lectura a 15–19 px con `leading-relaxed`.
- Etiquetas de sección, insignias y stack en `font-mono` a 11–12 px, mayúsculas y `tracking-[0.06–0.08em]`.
- Cifras (precios, contadores) en `tabular-nums`, sin cortarlas nunca.

**Forma**
- Radios: botones y chips en `rounded-full`, campos `rounded-xl`, tarjetas `rounded-3xl` o `rounded-[22px]`, imagen dentro de tarjeta `rounded-[15px]` (concéntrica al padding de 8 px).
- Contenedor `max-w-6xl` con `px-5 md:px-8`. Secciones con `py-20 md:py-28`.
- La cabecera de sección es siempre `<SectionHeading>`.

**Movimiento** (Emil Kowalski / Apple)
- Pulsar: `.press` (escala 0,97, 140 ms). En tarjetas grandes, `.card-lift` (0,99). Nada crece al pasar el ratón.
- Las entradas se hacen en CSS (`anim-pop`, `anim-rise`, `anim-fade`, `anim-sheet`, `anim-modal`, `anim-chat` en `index.css`) con `--ease-out` o `--ease-drawer`. Terminan visibles aunque el hilo principal esté ocupado.
- Nunca condiciones la visibilidad a que una animación de framer-motion se complete: ya dejó tarjetas invisibles una vez.
- Las salidas se hacen con `<ExitLayer>` (fundido de 150 ms) dentro de `AnimatePresence`. Mientras sale, la capa deja pasar los clics.
- Pastillas deslizantes con `layoutId` y muelle sin rebote (`bounce: 0, duration: 0.35`).
- Nada en bucle infinito: ni pulsos, ni marquesinas, ni pings. La excepción es el indicador de "escribiendo" del chat, que dura menos de un segundo.
- `hover:` solo con ratón (`future.hoverOnlyWhenSupported`). `MotionConfig reducedMotion="user"` y el CSS de `prefers-reduced-motion` reducen el resto.

**Accesibilidad**
- Botones e iconos de al menos 40–44 px.
- `aria-label` en todo botón que solo tenga icono.
- Escape cierra modal, galería, chat, menú y selector de idioma. La galería también responde a las flechas.
- El foco visible usa el color `accent-ink`. Los campos de texto llevan su propio anillo.

**Casos extremos**
- Al tocar algo que pinta datos, pruébalo con `?data=worst`:
  - títulos largos y sin espacios;
  - proyecto sin capturas;
  - imagen rota;
  - stack de 6 piezas;
  - textos largos en los planes.
- Pruébalo también en `/de/` y `/eu/` a 320 px.
- Los textos sin espacios llevan `[overflow-wrap:anywhere]`.

## Ojo con

- ESLint no detecta componentes JSX sin importar (no hay `eslint-plugin-react`). Tras tocar las importaciones de iconos, abre la web y revisa la consola.
- El panel del navegador de Claude congela `requestAnimationFrame`: las salidas de framer-motion parecen colgadas ahí, pero no en un navegador normal.
- `SHOW_TESTIMONIALS = false`: las reseñas del locale son de muestra. No se publican hasta tener reseñas reales.
