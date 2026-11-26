// Datos de prueba para desarrollo: `?data=worst | one | empty`.
//
// Cambia los datos en su origen (las fichas de proyecto y los textos del
// idioma), nunca el marcado: así se prueba el componente real con los peores
// casos realistas. Solo se carga con `npm run dev`; en producción App.jsx no
// llega a importarlo.
import { LANGUAGES } from "../i18n/config";
import { loadLocale } from "../i18n/loaders";

export const DATA_MODES = [
  ["", "Demo"],
  ["worst", "Peor caso"],
  ["one", "Uno"],
  ["empty", "Vacío"],
];

export async function applyDataMode(mode, { projects }) {
  if (mode === "empty") {
    projects.length = 0;
    return;
  }
  if (mode === "one") {
    projects.length = 1;
    return;
  }
  if (mode !== "worst") return;

  // Un fallo distinto en cada una de las primeras tarjetas, como en datos reales.
  const byKey = Object.fromEntries(projects.map((p) => [p.key, p]));

  // Nombre largo de cliente y stack de seis piezas con nombres largos.
  byKey.ruag.title = "Sistema Integral de Gestión de Inventarios y Ventas Multisede";
  byKey.ruag.stack = ["Next.js 14 (App Router)", "Supabase Realtime Subscriptions", "Android Jetpack Compose", "PostgreSQL", "Edge Functions", "Tailwind CSS"];

  // Nombre de repositorio sin espacios: no hay dónde partir la línea.
  byKey.ssoma.title = "Plataforma_Trazabilidad_Agroexportadora_v2";

  // Proyecto de una letra y sin capturas.
  byKey.jormard.title = "Q";
  byKey.jormard.gallery = [];
  delete byKey.jormard.cover;

  // Captura que ya no existe en el servidor (imagen rota).
  byKey.aldia.gallery = ["/img-proyectos/no-existe.webp"];
  delete byKey.aldia.cover;

  for (const { code } of LANGUAGES) {
    const t = await loadLocale(code);
    const items = t.projects.items;
    items.ruag = {
      ...items.ruag,
      subtitle: "Plataforma de trazabilidad para cooperativas agroexportadoras del norte del Perú con sincronización sin conexión",
    };
    t.pricing.categories.fullstack.features[0] =
      "Todo lo del Plan Web + App Móvil, con panel de administración multiempresa y roles por sede";
  }
}
