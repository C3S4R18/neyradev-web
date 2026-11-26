/** @type {import('tailwindcss').Config} */

// Sin `safelist`: las clases de acento que antes se construían en runtime
// (`bg-${color}-500`) ahora son literales dentro de los mapas ACCENT de
// App.jsx, así que Tailwind las encuentra escaneando el código.
// El safelist anterior generaba ~3000 clases y casi ninguna se usaba.

export default {
  // `hover:` solo con ratón: en móvil el toque deja el hover pegado.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Tokens semánticos. El valor real vive en src/index.css como triplete
      // RGB, para que <alpha-value> pueda aplicar opacidad.
      colors: {
        page: "rgb(var(--page) / <alpha-value>)",
        "page-alt": "rgb(var(--page-alt) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-deep": "rgb(var(--surface-deep) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--ink-soft) / <alpha-value>)",
        "ink-faint": "rgb(var(--ink-faint) / <alpha-value>)",
        veil: "rgb(var(--veil) / <alpha-value>)",
        // Un único acento. `accent` es el relleno de botones; `accent-ink` es
        // el mismo violeta ajustado para texto (más claro en oscuro).
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-hover": "rgb(var(--accent-hover) / <alpha-value>)",
        "accent-ink": "rgb(var(--accent-ink) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      // Curvas más marcadas que las de Tailwind: `ease-out` responde al
      // instante y `ease-in-out` se nota en lo que se mueve por pantalla.
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
    },
  },
  plugins: [],
}
