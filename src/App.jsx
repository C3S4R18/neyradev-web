import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useIsPresent } from 'framer-motion';
import { FaAndroid, FaDatabase, FaGamepad, FaGithub, FaInstagram, FaLaptopCode, FaLinkedin, FaMobileAlt, FaNodeJs, FaReact, FaServer, FaWhatsapp } from "react-icons/fa";
import { SiFirebase, SiGoogledrive, SiJetpackcompose, SiKotlin, SiMysql, SiNextdotjs, SiPhp, SiPostgresql, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiWhatsapp } from "react-icons/si";
// Iconos de interfaz en trazo (Lucide): un solo estilo en toda la web.
// Los logos de marcas siguen saliendo de Si/Fa.
import { LuArrowRight, LuArrowUp, LuArrowUpRight, LuCheck, LuChevronDown, LuChevronLeft, LuChevronRight, LuDownload, LuImages, LuMenu, LuMessageCircle, LuMoon, LuSend, LuSun, LuTrendingUp, LuX } from "react-icons/lu";
import { useI18n } from './i18n/context';
import { DETECTED_LANG, HAS_CHOSEN_LANG, LANGUAGES } from './i18n/config';
import Flag from './i18n/Flag';
import DevDataToggle from './dev/DevDataToggle';
import { SOCIAL_LINKS, CONTACT_EMAIL } from './data/social';

// Endpoint del formulario (Formspree, Web3Forms, Resend...). Sin esta variable
// el formulario abre el correo del visitante, que es lo que hacía antes.
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
import { useTheme } from './theme/context';
import { useCurrency } from './currency/context';
import { CURRENCIES, formatPrice } from './currency/config';

// Rellena marcadores tipo {name} en las cadenas traducidas.
const fill = (template, values) =>
  Object.entries(values).reduce((acc, [key, value]) => acc.replaceAll(`{${key}}`, value), template);

// --- DATOS ---


// --- DATOS NO TRADUCIBLES ---
// Iconos, colores, imágenes, precios y nombres de tecnología viven aquí.
// Todo el texto visible está en src/i18n/locales/*.js, enlazado por `key`.

// --- ACENTOS DE COLOR ---
// Clases literales, no plantillas: Tailwind escanea el código y no puede
// resolver `bg-${color}-500`. Antes esto se cubría con un safelist de ~3000
// clases; ahora solo existen las que se usan de verdad.

const TECH_STACK = [
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Supabase", icon: <SiSupabase /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Kotlin", icon: <SiKotlin /> },
  { name: "Android", icon: <FaAndroid /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
];

const SERVICES_META = [
  { key: "backend", icon: <SiPhp />, tags: ["PHP", "Node.js", "MySQL"] },
  { key: "mobile", icon: <FaMobileAlt />, tags: ["Kotlin", "Android Studio", "Material Design"] },
  { key: "web", icon: <SiNextdotjs />, tags: ["Next.js", "React", "SEO"] },
];

const PRICING_META = [
  {
    key: "web",
    price: "600",
    popular: false,
    tiers: [
      { key: "webInfo", price: "600", popular: false },
      { key: "webDyn", price: "1200", popular: true },
      { key: "webShop", price: "2500", popular: false },
    ],
  },
  {
    key: "app",
    price: "800",
    popular: false,
    tiers: [
      { key: "appBasic", price: "800", popular: false },
      { key: "appInter", price: "1800", popular: true },
      { key: "appComplex", price: "3500", popular: false },
    ],
  },
  {
    key: "fullstack",
    price: "1500",
    popular: true,
    tiers: [
      { key: "fsStart", price: "1500", popular: false },
      { key: "fsPro", price: "3000", popular: true },
      { key: "fsEnterprise", price: "5500", popular: false },
    ],
  },
];

// Claves de filtro: el texto visible sale de t.projects.filters[clave].
const FILTERS = ["todos", "empresarial", "fullstack", "web", "movil"];

const PROJECTS_META = [
  {
    key: "ruag",
    title: "Ruag",
    category: "empresarial",
    badge: "current",
    link: "https://ruag-app-web.vercel.app/",
    gallery: [
      "/img-proyectos/Ruag-System-Banner.webp",
      "/img-proyectos/ruag-login.webp",
      "/img-proyectos/ruag-dashboard.webp",
      "/img-proyectos/ruag-movil1.webp",
      "/img-proyectos/ruag-movil2.webp",
      "/img-proyectos/ruag-movil3.webp",
      "/img-proyectos/ruag-movil4.webp",
      "/img-proyectos/ruag-movil5.webp",
      "/img-proyectos/ruag-movil6.webp",
      "/img-proyectos/ruag-movil7.webp",
      "/img-proyectos/ruag-movil8.webp",
    ],
    stack: ["Next.js 14 (App Router)", "TypeScript", "Vercel Edge Functions", "SWR"],
    techStackIcons: [<SiNextdotjs key="next" />, <SiTypescript key="ts" />, <SiVercel key="vercel" />, <SiTailwindcss key="tw" />],
  },
  {
    key: "jornada",
    title: "Ruag Jornada",
    category: "fullstack",
    badge: "corporate",
    link: "#",
    gallery: [
      "/img-proyectos/Banner-Ruag-Jornada.png",
      "/img-proyectos/Captura-1-Jornada.png",
      "/img-proyectos/Captura-2-Jornada.png",
      "/img-proyectos/Captura-3-Jornada.png",
      "/img-proyectos/Captura-4-Jornada.png",
      "/img-proyectos/Captura-5-Jornada.png",
      "/img-proyectos/Captura-6-Jornada.png",
      "/img-proyectos/Captura-7-Jornada.png",
      "/img-proyectos/Captura-8-Jornada.png",
      "/img-proyectos/Captura-9-Jornada.png",
      "/img-proyectos/Captura-10-Jornada.png",
      "/img-proyectos/Captura-11-Jornada.png",
      "/img-proyectos/Captura-12-Jornada.png",
      "/img-proyectos/Captura-13-Jornada.png",
      "/img-proyectos/Captura-14-Jornada.png",
      "/img-proyectos/Captura-15-Jornada.png",
      "/img-proyectos/Captura-16-Jornada.png",
    ], // TODO (César): /img-proyectos/jornada-*.png
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    techStackIcons: [<SiNextdotjs key="next" />, <SiTypescript key="ts" />, <SiSupabase key="supa" />, <SiPostgresql key="pg" />],
  },
  {
    key: "ssoma",
    title: "Ruag SSOMA Files",
    category: "web",
    badge: "corporate",
    link: "#",  
    gallery: [
      "/img-proyectos/Banner-SsomaFiles.webp",
      "/img-proyectos/SsomaFiles-Web-Pwa.webp",
      "/img-proyectos/SsomaFiles-1.webp",
      "/img-proyectos/SsomaFiles-2.webp",
      "/img-proyectos/SsomaFiles-3.webp",
      "/img-proyectos/SsomaFiles-4.webp",
    ], // /img-proyectos/ssoma-*.png
    stack: ["Next.js", "TypeScript", "Supabase Storage", "Tailwind CSS"],
    techStackIcons: [<SiNextdotjs key="next" />, <SiTypescript key="ts" />, <SiSupabase key="supa" />, <SiTailwindcss key="tw" />],
  },
  // Apps propias, aún sin ficha pública en Google Play (2026-11): por eso
  // llevan "En desarrollo". Las capturas salen de sus videos promocionales.
  {
    key: "numerixy",
    title: "Numerixy",
    category: "movil",
    badge: "wip",
    link: "#",
    cover: "/img-proyectos/numerixy-banner.webp",
    gallery: [
      "/img-proyectos/numerixy-banner.webp",
      "/img-proyectos/numerixy-1.webp",
      "/img-proyectos/numerixy-2.webp",
      "/img-proyectos/numerixy-3.webp",
      "/img-proyectos/numerixy-4.webp",
      "/img-proyectos/numerixy-5.webp",
      "/img-proyectos/numerixy-6.webp",
      "/img-proyectos/numerixy-7.webp",
      "/img-proyectos/numerixy-8.webp",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Firebase Auth & Firestore", "DataStore", "Lottie"],
    techStackIcons: [<SiKotlin key="kt" />, <SiJetpackcompose key="compose" />, <SiFirebase key="fb" />, <FaGamepad key="game" />],
  },
  {
    key: "stikmotion",
    title: "Stikmotion",
    category: "movil",
    badge: "wip",
    link: "https://stikmotion.vercel.app",
    cover: "/img-proyectos/stikmotion-banner.webp",
    gallery: [
      "/img-proyectos/stikmotion-banner.webp",
      "/img-proyectos/stikmotion-1.webp",
      "/img-proyectos/stikmotion-2.webp",
      "/img-proyectos/stikmotion-3.webp",
      "/img-proyectos/stikmotion-4.webp",
      "/img-proyectos/stikmotion-5.webp",
      "/img-proyectos/stikmotion-6.webp",
      "/img-proyectos/stikmotion-7.webp",
      "/img-proyectos/stikmotion-8.webp",
    ],
    stack: ["Kotlin", "Jetpack Compose", "ML Kit", "Google Drive API", "WorkManager"],
    techStackIcons: [<SiKotlin key="kt" />, <SiJetpackcompose key="compose" />, <SiGoogledrive key="drive" />, <SiWhatsapp key="wa" />],
  },
  {
    key: "jormard",
    title: "Bodega Jormard",
    cover: "/img-proyectos/jormard-DashAdmin.webp",
    category: "fullstack",
    badge: "success",
    link: "#",
    gallery: [
      "/img-proyectos/logo-jormard.webp",
      "/img-proyectos/jormard-DashAdmin.webp",
      "/img-proyectos/jormard-DashCliente.webp",
      "/img-proyectos/BJ-1.webp",
      "/img-proyectos/BJ-2.webp",
      "/img-proyectos/BJ-3.webp",
      "/img-proyectos/BJ-4.webp",
      "/img-proyectos/BJ-5.webp",
      "/img-proyectos/BJ-6.webp",
    ],
    stack: ["Next.js", "Supabase Auth & DB", "PostgreSQL", "Android (Kotlin)"],
    techStackIcons: [<SiSupabase key="supa" />, <SiPostgresql key="pg" />, <SiNextdotjs key="next" />, <SiKotlin key="kt" />],
  },
  {
    key: "aldia",
    title: "Aldia Express",
    cover: "/img-proyectos/ADE-DashAdmin.webp",
    category: "web",
    badge: null,
    link: "#",
    gallery: ["/img-proyectos/ADE-Logo.webp", "/img-proyectos/ADE-DashAdmin.webp", "/img-proyectos/ADE-DashCliente.webp"],
    stack: ["PHP 8", "MySQL", "Bootstrap 5", "JQuery"],
    techStackIcons: [<SiPhp key="php" />, <SiMysql key="sql" />, <FaServer key="srv" />],
  },
  {
    key: "esaf",
    title: "App Móvil ESAF",
    category: "movil",
    badge: null,
    link: "#",
    gallery: [
      "/img-proyectos/Esaf-logo.webp",
      "/img-proyectos/Esaf-movil-1.webp",
      "/img-proyectos/Esaf-movil-2.webp",
      "/img-proyectos/Esaf-movil-3.webp",
    ],
    stack: ["Kotlin", "Room Database", "Retrofit", "Coroutines"],
    techStackIcons: [<SiKotlin key="kt" />, <FaAndroid key="android" />, <FaDatabase key="db" />],
  },
  {
    key: "cinnamo",
    title: "CinnamoDiary",
    category: "movil",
    badge: "personal",
    link: "#",
    gallery: [
      "/img-proyectos/cinnamo-1.webp",
      "/img-proyectos/cinnamo-2.webp",
      "/img-proyectos/cinnamo-3.webp",
      "/img-proyectos/cinnamo-4.webp",
      "/img-proyectos/cinnamo-5.webp",
      "/img-proyectos/cinnamo-6.webp",
      "/img-proyectos/cinnamo-7.webp",
      "/img-proyectos/cinnamo-8.webp",
    ],
    stack: ["Kotlin", "Supabase", "Material You", "Coroutines"],
    techStackIcons: [<SiKotlin key="kt" />, <FaAndroid key="android" />, <FaDatabase key="db" />],
  },
  {
    key: "led",
    title: "Letrero LED Pro",
    category: "movil",
    badge: null,
    link: "#",
    gallery: ["/img-proyectos/led-1.webp", "/img-proyectos/led-2.webp", "/img-proyectos/led-3.webp", "/img-proyectos/led-4.webp"],
    stack: ["Kotlin", "Canvas API", "Android Studio", "Custom Views"],
    techStackIcons: [<SiKotlin key="kt" />, <FaAndroid key="android" />, <FaLaptopCode key="code" />],
  },
  {
    key: "spin",
    title: "SpinLoryx",
    category: "movil",
    badge: null,
    link: "#",
    gallery: [
      "/img-proyectos/spin-1.webp",
      "/img-proyectos/spin-2.webp",
      "/img-proyectos/spin-3.webp",
      "/img-proyectos/spin-4.webp",
      "/img-proyectos/spin-5.webp",
    ],
    stack: ["Kotlin", "Android Animation Framework", "UX/UI Design"],
    techStackIcons: [<SiKotlin key="kt" />, <FaAndroid key="android" />, <FaGamepad key="game" />],
  },
];

// --- DATOS DE PRUEBA (solo desarrollo) ---
// `?data=worst | one | empty` cambia los datos por casos extremos realistas
// (nombres largos, sin capturas, imagen rota...) para ver qué se rompe. En
// producción import.meta.env.DEV es false: el bloque y el módulo no llegan al
// bundle.
if (import.meta.env.DEV) {
  const mode = new URLSearchParams(location.search).get("data");
  if (mode) {
    const { applyDataMode } = await import("./dev/data-modes.js");
    await applyDataMode(mode, { projects: PROJECTS_META });
  }
}

// Las reseñas de abajo son TEXTO DE MUESTRA, no opiniones reales: llevan nombre,
// cargo y empresa que suenan verificables. Publicarlas como si fueran reales es
// un riesgo de reputación (y en España, publicidad engañosa), así que la sección
// queda apagada.
//
// Para encenderla: consigue reseñas reales, cámbialas en los 9 archivos de
// src/i18n/locales/ (clave `testimonials.items`) y pon esto en true.
const SHOW_TESTIMONIALS = false;

const TESTIMONIALS_META = [
  { key: "jorge", name: "Jorge Ramírez", initials: "JR", rating: 5 },
  { key: "maria", name: "María Delgado", initials: "MD", rating: 5 },
  { key: "luis", name: "Luis Ferrer", initials: "LF", rating: 5 },
  { key: "ana", name: "Ana Torres", initials: "AT", rating: 5 },
  { key: "diego", name: "Diego Salas", initials: "DS", rating: 5 },
  { key: "carla", name: "Carla Mendoza", initials: "CM", rating: 5 },
];

const TIMELINE_META = [
  { key: "ruag", active: true },
  { key: "freelance", active: false },
  { key: "backend", active: false },
];

// --- PANTALLA DE ENTRADA ---
//
// La anterior era una consola falsa de 3,3 s ("Bypassing UI security
// protocols... [SUCCESS]") que se veía en cada visita. Tres problemas: retrasa
// el contenido en la métrica que Google mide, el tono de hacker no encaja con
// vender software a empresas, y repetirla en cada carga cansa.
//
// Esta dura 1,3 s, sale una vez por sesión, sigue el tema claro/oscuro y se
// salta entera si el visitante pidió menos animación.
const SPLASH_SESSION_KEY = "neyradev:splash-shown";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const splashAlreadyShown = () => {
  try {
    return sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
  } catch {
    return false;
  }
};

const markSplashShown = () => {
  try {
    sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
  } catch {
    // Sin sessionStorage se volverá a ver; no es grave.
  }
};

// Se decide al cargar el módulo, fuera del render.
const SHOULD_SHOW_SPLASH = !splashAlreadyShown() && !prefersReducedMotion();

const SplashScreen = ({ onComplete }) => {
  const { t } = useI18n();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    markSplashShown();
    // El desmontaje lo manda el temporizador, no el final de una animación:
    // si la animación no corre, la pantalla se quita igual.
    const fade = setTimeout(() => setLeaving(true), 950);
    const done = setTimeout(onComplete, 1450);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[99999] bg-page flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative z-10 flex flex-col items-center">
        {/* Retrato con anillo que se dibuja */}
        <div className="relative w-28 h-28 splash-pop">
          <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="56" fill="none" stroke="rgb(var(--veil) / 0.12)" strokeWidth="3" />
            <circle
              cx="60" cy="60" r="56" fill="none" strokeWidth="3" strokeLinecap="round"
              stroke="rgb(var(--accent-ink))" className="splash-ring"
            />
          </svg>
          <img
            src="/mi-foto.webp"
            alt=""
            className="absolute inset-[10px] w-[calc(100%-20px)] h-[calc(100%-20px)] rounded-full object-cover"
          />
        </div>

        <h1 className="mt-7 text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-ink splash-rise">
          Neyra<span className="text-accent-ink">Dev</span>
        </h1>

        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft splash-rise splash-rise-delay">
          {t.hero.roles[0]}
        </p>

        <div className="mt-8 w-40 h-px bg-veil/15 overflow-hidden rounded-full">
          <div className="h-full w-full bg-accent splash-bar"></div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTES UI ---

// Clases de botón compartidas: también las usan enlaces que no pasan por
// NeonButton (descarga del CV, CTA del menú).
const BTN_BASE = "press inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[15px] font-semibold select-none whitespace-nowrap";
const BTN_PRIMARY = "bg-accent text-white hover:bg-accent-hover";
const BTN_GHOST = "bg-surface text-ink border border-veil/15 hover:bg-veil/5";

const NeonButton = ({ children, icon, iconEnd, href, primary = true, onClick, disabled = false, className = "" }) => {
  const cls = `${BTN_BASE} ${primary ? BTN_PRIMARY : BTN_GHOST} ${className}`;
  const content = (
    <>
      {icon && <span className="text-lg flex-shrink-0" aria-hidden="true">{icon}</span>}
      {children}
      {iconEnd && <span className="text-lg flex-shrink-0" aria-hidden="true">{iconEnd}</span>}
    </>
  );

  // Sin `href` es un botón: `onClick` si lo hay, y si no el submit del formulario.
  if (onClick || !href) {
    return (
      <button onClick={onClick} disabled={disabled} className={`${cls} disabled:opacity-60 disabled:pointer-events-none`}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {content}
    </a>
  );
};

// Descarga directa. Antes había un "instalador" de ~4 s con una barra falsa
// antes de bajar el PDF: retrasaba justo lo que el visitante pidió.
const CvButton = ({ className = "" }) => {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  return (
    <a
      href="/cv-cesar-neyra.pdf"
      download="CV_Cesar_Neyra_FullStack.pdf"
      onClick={() => setDone(true)}
      className={`${BTN_BASE} ${BTN_PRIMARY} ${className}`}
    >
      {/* La clave remonta el contenido para que el cambio de texto se funda. */}
      <span key={done ? "done" : "idle"} className="anim-fade inline-flex items-center gap-2">
        {done ? <LuCheck className="text-lg" aria-hidden="true" /> : <LuDownload className="text-lg" aria-hidden="true" />}
        {done ? t.hero.cvDone : t.hero.ctaCV}
      </span>
    </a>
  );
};

// --- CAPA QUE SE CIERRA ---
// Modales, menú y chat salen con un fundido corto. Mientras salen dejan pasar
// los clics: quien toca justo después de cerrar no debe chocar con una capa
// que ya no se ve. La entrada la hace el CSS (`anim-*`), no esto.
const ExitLayer = ({ className = "", children, ...rest }) => {
  const isPresent = useIsPresent();
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className={`${className}${isPresent ? "" : " pointer-events-none"}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// --- CABECERA DE SECCIÓN ---
// Etiqueta en mono, título grande con tracking negativo y entradilla. La
// usan todas las secciones para que la jerarquía sea siempre la misma.
const SectionHeading = ({ label, title, sub, className = "" }) => (
  <div className={`min-w-0 max-w-2xl ${className}`}>
    {label && <p className="font-mono text-xs tracking-[0.08em] uppercase text-ink-faint">{label}</p>}
    <h2 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">{title}</h2>
    {sub && <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{sub}</p>}
  </div>
);

// Etiqueta de tecnología: mono, pequeña, sin borde.
const TechTag = ({ children }) => (
  <span className="inline-flex items-center h-6 px-2 rounded-md bg-veil/[0.05] font-mono text-xs text-ink-soft whitespace-nowrap">{children}</span>
);

// Portada del proyecto: la primera captura salvo que haya una mejor.
const coverOf = (project) => project.cover ?? project.gallery[0] ?? null;

// Iniciales para un proyecto sin capturas: un hueco gris, nunca una imagen rota.
const initialsOf = (title) => title.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

// Portada con respaldo: sin captura, o si la imagen no carga (borrada,
// renombrada), se ven las iniciales en vez del icono de imagen rota.
const ProjectCover = ({ project, className = "", initialsClassName = "", lazy = true }) => {
  const src = coverOf(project);
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`w-full h-full flex items-center justify-center font-semibold tracking-[-0.04em] text-ink-faint/50 ${initialsClassName}`}>
        {initialsOf(project.title)}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt=""
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      width="640"
      height="360"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

// --- COMPONENTE GALERÍA INDEPENDIENTE (LIGHTBOX) ---
const GalleryModal = ({ images, title, onClose }) => {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const total = images.length;
  const go = useCallback((step) => setIndex((prev) => (prev + step + total) % total), [total]);

  // Flechas y Escape: es lo que se espera de un visor de fotos.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <ExitLayer
      role="dialog"
      aria-modal="true"
      aria-label={`${title} · ${t.projects.modal.gallery}`}
      className="anim-fade fixed inset-0 z-[10001] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label={t.projects.modal.close}
        className="press absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
      >
        <LuX className="text-xl" aria-hidden="true" />
      </button>

      <div className="w-full h-full flex items-center justify-center p-4 md:p-16" onClick={(e) => e.stopPropagation()}>
        <img
          key={index}
          src={images[index]}
          decoding="async"
          className="anim-fade max-w-full max-h-full object-contain rounded-lg"
          alt={`${t.projects.modal.galleryAlt} ${index + 1}/${total}`}
        />
      </div>

      {total > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            aria-label="←"
            className="press absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <LuChevronLeft className="text-xl" aria-hidden="true" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            aria-label="→"
            className="press absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <LuChevronRight className="text-xl" aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-white/10 font-mono text-xs text-white tabular-nums">
            {index + 1} / {total}
          </div>
        </>
      )}
    </ExitLayer>
  );
};

// --- MODAL PRINCIPAL DE PROYECTO (INFO) ---
// En móvil sube como hoja desde abajo; en escritorio aparece centrado.
const ProjectModal = ({ project, onClose }) => {
  const { t } = useI18n();
  const [viewMode, setViewMode] = useState('business');
  const [showGallery, setShowGallery] = useState(false);
  const m = t.projects.modal;

  // Escape cierra el detalle; con la galería abierta, Escape es de la galería.
  useEffect(() => {
    if (showGallery) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showGallery, onClose]);

  // Sin esto la página de detrás se desplaza al hacer scroll dentro del modal.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const tabs = [
    { key: 'business', label: m.tabBusiness },
    { key: 'tech', label: m.tabTech },
  ];

  return (
    <>
      <ExitLayer
        className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center sm:p-6"
      >
        <div className="anim-fade absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} aria-hidden="true"></div>

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          className="anim-modal relative w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88vh] overflow-y-auto overscroll-contain custom-scrollbar bg-surface rounded-t-[28px] sm:rounded-[28px] border border-veil/[0.08] shadow-[0_1px_2px_rgba(14,13,20,0.08),0_32px_80px_-24px_rgba(14,13,20,0.45)]"
        >
          <div className="relative aspect-[2/1] bg-page-alt">
            <ProjectCover project={project} lazy={false} initialsClassName="text-5xl" />
            <button
              onClick={onClose}
              aria-label={m.close}
              className="press absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-surface/80 backdrop-blur-xl text-ink"
            >
              <LuX className="text-lg" aria-hidden="true" />
            </button>
            {project.gallery.length > 0 && (
              <button
                onClick={() => setShowGallery(true)}
                className="press absolute left-4 bottom-4 h-9 px-3.5 inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-xl text-white text-[13px] font-semibold"
              >
                <LuImages className="text-base" aria-hidden="true" />
                {m.gallery} · {project.gallery.length}
              </button>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">
              <span>{t.projects.filters[project.category]}</span>
              {project.badge && (
                <>
                  <span className="w-[3px] h-[3px] rounded-full bg-ink-faint/50" aria-hidden="true"></span>
                  <span className="text-accent-ink">{t.projects.badges[project.badge]}</span>
                </>
              )}
            </div>
            <h2 id="project-title" className="mt-2.5 text-[28px] sm:text-[34px] leading-tight font-semibold tracking-[-0.035em]">{project.title}</h2>
            <p className="mt-1 text-base text-ink-soft">{project.copy.subtitle}</p>

            <div role="tablist" aria-label={project.title} className="mt-6 flex p-1 rounded-full bg-veil/[0.05]">
              {tabs.map((tab) => {
                const on = viewMode === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setViewMode(tab.key)}
                    className={`relative flex-1 h-9 rounded-full text-sm font-medium transition-colors ${on ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="project-tab-pill"
                        transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                        className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_2px_rgba(14,13,20,0.08)] ring-1 ring-veil/[0.08]"
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Cambio instantáneo: se alterna a menudo y animarlo solo lo frena. */}
            <div role="tabpanel" className="mt-6">
              {viewMode === 'business' ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">{m.problem}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink">{project.copy.problem}</p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">{m.solution}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink">{project.copy.solution}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-accent/[0.08]">
                    <LuTrendingUp className="text-lg text-accent-ink flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-[15px] leading-relaxed font-medium text-ink">{project.copy.impact}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">{m.architecture}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink">{project.copy.architecture}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">{m.stack}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.techStackIcons.map((icon, i) => (
                        <span key={i} className="w-9 h-9 flex items-center justify-center rounded-xl bg-veil/[0.05] text-lg text-ink-soft" aria-hidden="true">{icon}</span>
                      ))}
                      {project.stack.map((item) => <TechTag key={item}>{item}</TechTag>)}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint">{m.challenge}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink">{project.copy.challenges}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <NeonButton onClick={onClose} primary={false} className="w-full sm:w-auto">{m.close}</NeonButton>
              {project.link !== "#" ? (
                <NeonButton href={project.link} iconEnd={<LuArrowUpRight />} className="w-full sm:w-auto">{m.visit}</NeonButton>
              ) : (
                <NeonButton href={SOCIAL_LINKS.whatsapp} iconEnd={<LuArrowUpRight />} className="w-full sm:w-auto">{m.quote}</NeonButton>
              )}
            </div>
          </div>
        </div>
      </ExitLayer>

      {/* LIGHTBOX DE GALERÍA (ENCIMA DEL MODAL) */}
      <AnimatePresence>
        {showGallery && <GalleryModal images={project.gallery} title={project.title} onClose={() => setShowGallery(false)} />}
      </AnimatePresence>
    </>
  );
};

// --- FILTROS DE PROYECTOS ---
// Las pestañas salen de los datos: una categoría que se quede sin proyectos
// desaparece sola y nunca se ve una rejilla vacía.
const FILTER_COUNTS = FILTERS
  .map((key) => ({
    key,
    count: key === "todos" ? PROJECTS_META.length : PROJECTS_META.filter((p) => p.category === key).length,
  }))
  .filter(({ count }) => count > 0);

const ProjectFilters = ({ active, onChange }) => {
  const { t } = useI18n();
  return (
    // En móvil no caben: se desliza en horizontal y el borde se difumina.
    <div className="max-w-full overflow-x-auto no-scrollbar fade-x md:[-webkit-mask-image:none] md:[mask-image:none] -mx-5 px-5 md:mx-0 md:px-0">
      <div role="group" aria-label={t.projects.label} className="inline-flex gap-0.5 p-1 rounded-full bg-veil/[0.05]">
        {FILTER_COUNTS.map(({ key, count }) => {
          const on = key === active;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              aria-pressed={on}
              className={`relative h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${on ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}
            >
              {on && (
                <motion.span
                  layoutId="filter-pill"
                  transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                  className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_2px_rgba(14,13,20,0.08)] ring-1 ring-veil/[0.08]"
                />
              )}
              <span className="relative">
                {t.projects.filters[key]}
                <span className="ml-1.5 font-mono text-xs text-ink-faint tabular-nums">{count}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index, onOpen }) => {
  const { t } = useI18n();
  const extra = project.stack.length - 3;

  return (
    <button
      onClick={onOpen}
      aria-label={`${t.projects.viewDetails}: ${project.title}`}
      // Al filtrar entran escalonadas, 40 ms entre una y otra y como mucho 240 ms.
      style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
      className="anim-rise card-lift group w-full h-full text-left flex flex-col p-2 rounded-[22px] border border-veil/[0.08] bg-surface hover:border-veil/[0.16] hover:shadow-[0_1px_2px_rgba(14,13,20,0.04),0_16px_32px_-20px_rgba(46,16,101,0.3)]"
    >
      <div className="aspect-video rounded-[15px] overflow-hidden bg-page-alt">
        <ProjectCover project={project} className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" initialsClassName="text-4xl" />
      </div>
      <div className="px-3 pt-4 pb-2.5 flex flex-col flex-grow w-full min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-[0.06em] uppercase text-ink-faint">
          <span>{t.projects.filters[project.category]}</span>
          {project.badge && (
            <>
              <span className="w-[3px] h-[3px] rounded-full bg-ink-faint/50" aria-hidden="true"></span>
              <span className="text-accent-ink">{t.projects.badges[project.badge]}</span>
            </>
          )}
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink [overflow-wrap:anywhere]">{project.title}</h3>
        <p className="mt-0.5 text-sm text-ink-soft">{t.projects.items[project.key].subtitle}</p>
        <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tag) => <TechTag key={tag}>{tag}</TechTag>)}
          {extra > 0 && <TechTag>+{extra}</TechTag>}
        </div>
      </div>
    </button>
  );
};

// --- FORMULARIO DE CONTACTO ---
// Etiquetas visibles encima de cada campo: las flotantes desaparecían al
// escribir y en móvil se solapaban con el texto.
const FIELD = "w-full rounded-xl border border-veil/15 bg-page px-3.5 text-base text-ink placeholder:text-ink-faint transition-[border-color,box-shadow] duration-150 focus:outline-none focus:border-accent-ink focus:ring-4 focus:ring-accent/15";

const ContactForm = () => {
  const { t } = useI18n();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // idle -> sending -> (sent | mail | error)
  const [status, setStatus] = useState('idle');
  const timers = useRef([]);
  const isSubmitting = status === 'sending';
  const f = t.contact.form;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const subject = fill(f.subject, { name: formData.name });

    // Con endpoint configurado el mensaje llega de verdad al buzón. Sin él,
    // seguimos abriendo el correo del visitante: es lo único posible sin
    // servidor, pero depende de que esa persona pulse enviar.
    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...formData, subject, _subject: subject }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }

    const body = `${f.bodyName}: ${formData.name}\n${f.bodyEmail}: ${formData.email}\n\n${f.bodyMessage}:\n${formData.message}`;
    const query = `su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&${query}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const timer = setTimeout(() => {
      // Si el navegador bloquea la ventana emergente, window.open devuelve null
      // y el mensaje se perdía en silencio. Ahí caemos al cliente de correo
      // del sistema, que no depende de tener sesión en Gmail.
      const win = window.open(gmailUrl, "_blank", "noopener,noreferrer");
      if (!win) window.location.href = mailtoUrl;
      setStatus('mail');
    }, 600);

    timers.current.push(timer);
  };

  const reset = () => {
    setStatus('idle');
    setFormData({ name: '', email: '', message: '' });
  };

  if (status === 'sent' || status === 'mail' || status === 'error') {
    return <ContactSent status={status} onReset={reset} />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 md:p-8 rounded-3xl bg-surface border border-veil/[0.08] shadow-[0_1px_2px_rgba(14,13,20,0.04),0_24px_48px_-32px_rgba(46,16,101,0.3)] flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-ink">{f.name}</label>
        <input id="name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={handleChange} className={`${FIELD} h-12`} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-ink">{f.email}</label>
        <input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} className={`${FIELD} h-12`} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-ink">{f.message}</label>
        <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleChange} className={`${FIELD} py-3 min-h-[8.5rem] resize-y`}></textarea>
      </div>
      <NeonButton className="w-full mt-1" disabled={isSubmitting} iconEnd={isSubmitting ? null : <LuSend />}>
        {isSubmitting ? f.sending : f.send}
      </NeonButton>
    </form>
  );
};

// Nunca afirmamos "mensaje enviado": lo único que sabemos es que hemos abierto
// el cliente de correo. Quien envía es el visitante.
// Tres desenlaces distintos, y cada uno dice la verdad: "enviado" solo cuando
// el servidor lo confirmó, "hemos abierto tu correo" cuando depende del
// visitante, y el error cuando falló.
const ContactSent = ({ status, onReset }) => {
  const { t } = useI18n();
  const f = t.contact.form;
  const failed = status === 'error';

  const heading = failed ? f.errorTitle : status === 'sent' ? f.sentTitle : f.okTitle;
  const body = failed ? f.errorBody : status === 'sent' ? f.sentBody : f.okBody;

  return (
    <div
      role={failed ? 'alert' : 'status'}
      className="anim-pop p-8 md:p-10 rounded-3xl bg-surface border border-veil/[0.08] text-center flex flex-col items-center gap-4"
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center ${failed ? 'bg-red-500/10' : 'bg-green-500/10'}`}>
        {failed ? <LuX className="text-2xl text-red-400" aria-hidden="true" /> : <LuCheck className="text-2xl text-green-400" aria-hidden="true" />}
      </div>
      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{heading}</h3>
      <p className="text-ink-soft text-[15px] leading-relaxed max-w-sm">{body}</p>

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="text-accent-ink font-semibold text-sm underline underline-offset-4 [overflow-wrap:anywhere]"
      >
        {f.writeTo} {CONTACT_EMAIL}
      </a>

      <button onClick={onReset} className="mt-1 text-ink-faint hover:text-ink text-sm transition-colors underline underline-offset-4">
        {f.again}
      </button>
    </div>
  );
};

// --- CHAT DIRECTO ---
const TypingIndicator = () => (
  <div className="flex gap-1 px-3.5 py-3 bg-veil/[0.07] rounded-[18px] rounded-bl-md w-fit" aria-hidden="true">
    {[0, 0.15, 0.3].map((delay) => (
      <motion.span
        key={delay}
        animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 0.9, repeat: Infinity, delay }}
        className="w-1.5 h-1.5 bg-ink-faint rounded-full"
      />
    ))}
  </div>
);

// Panel de contacto rápido. El campo de texto abre WhatsApp con el mensaje ya
// redactado. En móvil es una hoja que sube desde abajo; en escritorio, un
// panel que crece desde el botón (abajo a la derecha).
const SmartAssistant = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [showTyping, setShowTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, showTyping]);

  // Saludo por pasos, con los cambios de estado dentro de los temporizadores.
  useEffect(() => {
    if (!open || messages.length > 0) return;
    const timers = [];
    timers.push(setTimeout(() => {
      setMessages([{ from: "bot", text: t.chat.greeting1 }]);
      timers.push(setTimeout(() => {
        setMessages((prev) => [...prev, { from: "bot", text: t.chat.greeting2 }]);
        setShowTyping(false);
        // En móvil el foco abriría el teclado y taparía la hoja.
        if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
      }, 700));
    }, 500));
    return () => timers.forEach(clearTimeout);
  }, [open, messages.length, t]);

  // Escape cierra el panel; es lo que espera cualquiera que use teclado.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleOpen = () => {
    if (!open && messages.length === 0) setShowTyping(true);
    setOpen(!open);
  };

  const sendDraft = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { from: "me", text }, { from: "note", text: t.chat.sentNote }]);
    setDraft("");
    window.open(`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const quickActions = [
    { text: t.chat.actions.services, onClick: () => goTo("servicios") },
    { text: t.chat.actions.experience, onClick: () => goTo("proyectos") },
    { text: t.chat.actions.pricing, onClick: () => goTo("planes") },
    { text: t.chat.actions.quote, link: SOCIAL_LINKS.whatsapp },
  ];
  const chip = "press inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-veil/10 bg-veil/[0.04] hover:bg-veil/[0.08] text-sm text-ink";

  return (
    // Por debajo de los modales (z 10000) y por encima de la barra (z 50).
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[60]">
      <AnimatePresence>
        {open && (
          <ExitLayer key="chat">
            <div className="anim-fade sm:hidden fixed inset-0 bg-black/50" onClick={() => setOpen(false)} aria-hidden="true"></div>
            <div
              role="dialog"
              aria-label={t.chat.title}
              className="anim-chat fixed inset-x-0 bottom-0 max-h-[85dvh] rounded-t-3xl sm:absolute sm:inset-x-auto sm:bottom-[4.5rem] sm:right-0 sm:w-[23rem] sm:max-h-none sm:rounded-3xl bg-surface border border-veil/10 shadow-[0_1px_2px_rgba(14,13,20,0.08),0_24px_60px_-20px_rgba(14,13,20,0.45)] flex flex-col overflow-hidden"
            >
              {/* Asa de la hoja: solo en móvil. */}
              <div className="sm:hidden flex justify-center pt-2" aria-hidden="true">
                <span className="w-9 h-[5px] rounded-full bg-veil/20"></span>
              </div>

              <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-veil/[0.06]">
                <div className="relative flex-shrink-0">
                  <img src="/mi-foto.webp" alt="" width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 rounded-full object-cover" />
                  <span className="absolute -bottom-px -right-px w-3 h-3 bg-green-500 border-2 border-surface rounded-full" aria-hidden="true"></span>
                </div>
                <div className="min-w-0 flex-grow">
                  <h2 className="font-semibold text-ink text-[15px] leading-tight truncate">{t.chat.title}</h2>
                  <p className="text-[13px] text-ink-soft truncate">{t.chat.subtitle}</p>
                </div>
                <button
                  onClick={toggleOpen}
                  aria-label={t.projects.modal.close}
                  className="press w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full bg-veil/[0.06] hover:bg-veil/[0.1] text-ink-soft hover:text-ink"
                >
                  <LuX aria-hidden="true" />
                </button>
              </div>

              <div className="px-4 sm:px-5 py-4 max-h-64 overflow-y-auto overscroll-contain flex flex-col gap-2 custom-scrollbar" aria-live="polite">
                {messages.map((msg, i) => {
                  if (msg.from === "note") {
                    return (
                      <p key={i} className="anim-fade text-xs text-ink-faint leading-relaxed text-center px-2 py-1">
                        {msg.text}
                      </p>
                    );
                  }
                  const mine = msg.from === "me";
                  return (
                    <div
                      key={i}
                      className={`anim-rise px-3.5 py-2.5 rounded-[18px] text-[15px] leading-snug max-w-[85%] [overflow-wrap:anywhere] ${
                        mine ? "bg-accent text-white rounded-br-md self-end" : "bg-veil/[0.07] text-ink rounded-bl-md self-start"
                      }`}
                    >
                      {msg.text}
                    </div>
                  );
                })}
                {showTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>

              <div className="px-4 sm:px-5 pb-4">
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-ink-faint mb-2">{t.chat.suggestions}</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((qa) =>
                    qa.link ? (
                      <a key={qa.text} href={qa.link} target="_blank" rel="noreferrer" className={chip}>
                        <FaWhatsapp className="text-base text-green-500" aria-hidden="true" /> {qa.text}
                      </a>
                    ) : (
                      <button key={qa.text} onClick={qa.onClick} className={chip}>
                        {qa.text}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Escribir: el texto se envía por WhatsApp, no se queda en el aire */}
              <form onSubmit={sendDraft} className="flex items-center gap-2 px-3 sm:px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-veil/[0.06]">
                <label htmlFor="chat-draft" className="sr-only">{t.chat.inputPlaceholder}</label>
                <input
                  id="chat-draft"
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.chat.inputPlaceholder}
                  className="flex-grow min-w-0 h-11 px-4 rounded-full border border-veil/10 bg-veil/[0.04] text-base sm:text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent-ink focus:ring-4 focus:ring-accent/15 transition-[border-color,box-shadow]"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  aria-label={t.chat.send}
                  className="press w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-full bg-accent text-white hover:bg-accent-hover disabled:opacity-40 disabled:pointer-events-none"
                >
                  <LuArrowUp className="text-lg" aria-hidden="true" />
                </button>
              </form>
            </div>
          </ExitLayer>
        )}
      </AnimatePresence>

      {/* En móvil, con la hoja abierta, el botón se oculta: la hoja ya tiene su X. */}
      <button
        onClick={toggleOpen}
        aria-label={t.chat.title}
        aria-expanded={open}
        className={`press w-14 h-14 rounded-full items-center justify-center bg-accent text-white hover:bg-accent-hover shadow-[0_1px_2px_rgba(0,0,0,0.2),0_12px_28px_-8px_rgb(var(--accent)/0.6)] ${open ? "hidden sm:flex" : "flex"}`}
      >
        <span key={open ? "x" : "chat"} className="anim-pop flex" aria-hidden="true">
          {open ? <LuX className="text-xl" /> : <LuMessageCircle className="text-2xl" />}
        </span>
      </button>
    </div>
  );
};

// --- SECCIÓN DE TESTIMONIOS (apagada: ver SHOW_TESTIMONIALS) ---
// Rejilla quieta en vez de cinta infinita: una reseña se lee, no se persigue.
const TestimonialsSection = () => {
  const { t } = useI18n();

  return (
    <section id="testimonios" className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28">
      <SectionHeading label={t.testimonials.label} title={t.testimonials.heading} sub={t.testimonials.sub} />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TESTIMONIALS_META.map((person) => {
          const copy = t.testimonials.items[person.key];
          return (
            <figure key={person.key} className="flex flex-col p-6 rounded-3xl bg-surface border border-veil/[0.08]">
              <blockquote className="text-[15px] leading-relaxed text-ink">“{copy.text}”</blockquote>
              <figcaption className="mt-auto pt-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-accent/[0.12] text-accent-ink flex items-center justify-center font-semibold text-sm flex-shrink-0" aria-hidden="true">
                  {person.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink truncate">{person.name}</span>
                  <span className="block text-[13px] text-ink-faint truncate">{copy.role}</span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
};

// --- SECCIÓN DE PRECIOS DINÁMICA ---

// Tarjeta de plan. "Más popular" se marca con el borde y una etiqueta, sin
// brillos ni parpadeos: la diferencia se lee, no compite con el resto.
const PlanCard = ({ title, subtitle, fromLabel, price, description, features, badge, action }) => (
  <article
    className={`relative flex flex-col h-full p-6 md:p-7 rounded-3xl bg-surface border ${
      badge
        ? 'border-accent-ink/55 shadow-[inset_0_0_0_1px_rgb(var(--accent-ink)/0.25),0_24px_48px_-24px_rgb(var(--accent)/0.45)]'
        : 'border-veil/[0.08]'
    }`}
  >
    {/* La etiqueta va sobre el borde: no ocupa sitio, así el título y el
        precio quedan a la misma altura que en las otras tarjetas. */}
    {badge && (
      <span className="absolute -top-3 left-6 h-6 inline-flex items-center px-2.5 rounded-full bg-accent text-white text-xs font-semibold whitespace-nowrap">
        {badge}
      </span>
    )}
    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{title}</h3>
    <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>
    <div className="mt-7 flex flex-col gap-0.5">
      {fromLabel && <span className="text-[13px] text-ink-faint">{fromLabel}</span>}
      {/* Cifras tabulares: no bailan al cambiar de moneda. Nunca se cortan. */}
      <span className="text-[2.75rem] md:text-5xl leading-[1.05] font-semibold tracking-[-0.035em] tabular-nums whitespace-nowrap">{price}</span>
    </div>
    <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{description}</p>
    <div className="h-px bg-veil/[0.08] my-6"></div>
    <ul className="flex flex-col gap-3 flex-grow">
      {features.map((feat) => (
        <li key={feat} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink-soft">
          <LuCheck className="text-lg text-accent-ink flex-shrink-0 mt-px" aria-hidden="true" />
          <span>{feat}</span>
        </li>
      ))}
    </ul>
    <div className="mt-7">{action}</div>
  </article>
);

const PricingSection = () => {
    const { t } = useI18n();
    const { currency } = useCurrency();
    // Guardamos solo la clave: al cambiar de idioma la vista sigue siendo válida.
    const [selectedKey, setSelectedKey] = useState(null);
    const selectedCategory = selectedKey ? PRICING_META.find(p => p.key === selectedKey) : null;
    const selectedCopy = selectedKey ? t.pricing.categories[selectedKey] : null;
    const backRef = useRef(null);

    // El botón pulsado desaparece al cambiar de vista: el foco pasa a "Volver"
    // para que quien navega con teclado no se pierda.
    useEffect(() => {
        if (selectedKey) backRef.current?.focus({ preventScroll: true });
    }, [selectedKey]);

    // Los mensajes de WhatsApp llevan el precio ya convertido a la moneda del visitante.
    const quoteLink = (msg, price) =>
        `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(fill(msg, { price: formatPrice(price, currency) }))}`;

    return (
        <section id="planes" className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <SectionHeading
                    label={t.pricing.label}
                    title={selectedCopy ? fill(t.pricing.headingDetail, { category: selectedCopy.title }) : t.pricing.heading}
                    sub={selectedCopy ? t.pricing.subDetail : t.pricing.sub}
                />
                <CurrencySwitcher />
            </div>

            {selectedCategory && (
                <button
                    ref={backRef}
                    onClick={() => setSelectedKey(null)}
                    className="press mt-8 inline-flex items-center gap-1.5 h-9 pl-2.5 pr-4 rounded-full border border-veil/10 bg-veil/[0.04] hover:bg-veil/[0.08] text-sm font-medium text-ink-soft hover:text-ink"
                >
                    <LuChevronLeft className="text-base" aria-hidden="true" /> {t.pricing.back}
                </button>
            )}

            {/* La clave remonta la rejilla al cambiar de vista: entra con un
                desplazamiento corto en CSS, sin depender de framer-motion. */}
            <div key={selectedKey ?? 'categorias'} className={`anim-rise ${selectedCategory ? 'mt-6' : 'mt-10'} grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch`}>
                {!selectedCategory
                    ? PRICING_META.map((plan) => {
                        const copy = t.pricing.categories[plan.key];
                        return (
                            <PlanCard
                                key={plan.key}
                                title={copy.title}
                                subtitle={copy.subtitle}
                                fromLabel={t.pricing.from}
                                price={formatPrice(plan.price, currency)}
                                description={copy.description}
                                features={copy.features}
                                badge={plan.popular ? t.pricing.popular : null}
                                action={
                                    <NeonButton onClick={() => setSelectedKey(plan.key)} primary={plan.popular} className="w-full">
                                        {copy.actionText}
                                    </NeonButton>
                                }
                            />
                        );
                    })
                    : selectedCategory.tiers.map((tier) => {
                        const tierCopy = t.pricing.tiers[tier.key];
                        return (
                            <PlanCard
                                key={tier.key}
                                title={tierCopy.title}
                                subtitle={tierCopy.subtitle}
                                fromLabel={t.pricing.from}
                                price={formatPrice(tier.price, currency)}
                                description={tierCopy.description}
                                features={tierCopy.features}
                                badge={tier.popular ? t.pricing.recommended : null}
                                action={
                                    <NeonButton href={quoteLink(tierCopy.whatsappMsg, tier.price)} primary={tier.popular} icon={<FaWhatsapp />} className="w-full">
                                        {t.pricing.quote}
                                    </NeonButton>
                                }
                            />
                        );
                    })}
            </div>

            {currency !== "PEN" && (
                <p className="text-ink-faint text-[13px] text-center max-w-2xl mx-auto mt-8 leading-relaxed">
                    {t.pricing.approxNote}
                </p>
            )}
        </section>
    );
};

// --- SELECTOR DE IDIOMA ---

// Los id de sección son fijos: no se traducen ni cambian con el idioma.
const SECTION_IDS = ['servicios', 'proyectos', 'testimonios', 'planes', 'trayectoria', 'contacto'];

// Conservamos el índice original para no desalinear las etiquetas de t.nav.links
// cuando alguna sección está oculta.
const NAV_SECTIONS = SECTION_IDS
  .map((id, i) => ({ id, i }))
  .filter(({ id }) => SHOW_TESTIMONIALS || id !== 'testimonios');

const LanguageSwitcher = ({ className = "", up = false }) => {
  const { lang, t, changeLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Cierra al hacer clic fuera o con Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t.lang.switcherAria}
        aria-expanded={open}
        className="press flex items-center gap-2 h-10 px-3 rounded-full border border-veil/10 bg-veil/[0.04] hover:bg-veil/[0.08] text-[13px] font-semibold text-ink"
      >
        <Flag code={lang} className="w-[18px] h-3" />
        <span className="uppercase">{lang}</span>
        <LuChevronDown className={`text-xs text-ink-faint transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.12 }}
            // Crece desde el botón que lo abre, no desde el centro.
            className={`anim-pop absolute right-0 w-56 max-h-[60vh] overflow-y-auto custom-scrollbar bg-surface border border-veil/10 rounded-2xl shadow-[0_1px_2px_rgba(14,13,20,0.08),0_16px_40px_-12px_rgba(14,13,20,0.35)] p-1.5 z-50 ${
              up ? 'bottom-full mb-2 origin-bottom-right' : 'top-full mt-2 origin-top-right'
            }`}
          >
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  onClick={() => { changeLang(l.code); setOpen(false); }}
                  className={`w-full flex items-center gap-2.5 px-3 h-10 rounded-xl text-sm transition-colors text-left ${
                    l.code === lang ? 'bg-accent/[0.1] text-ink font-medium' : 'text-ink-soft hover:bg-veil/[0.05] hover:text-ink'
                  }`}
                >
                  <Flag code={l.code} className="w-5 h-3.5" />
                  <span className="flex-grow truncate">{l.native}</span>
                  {l.code === lang && <LuCheck className="text-accent-ink flex-shrink-0" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <span className="sr-only">{current?.native}</span>
    </div>
  );
};

const ThemeToggle = ({ className = "" }) => {
  const { t } = useI18n();
  const { theme } = useTheme();
  const { toggleTheme } = useTheme();
  const goingLight = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={goingLight ? t.theme.toLight : t.theme.toDark}
      title={goingLight ? t.theme.toLight : t.theme.toDark}
      className={`press w-10 h-10 flex items-center justify-center rounded-full border border-veil/10 bg-veil/[0.04] hover:bg-veil/[0.08] text-ink ${className}`}
    >
      {/* Se pulsa a menudo: un fundido corto basta, sin giros. */}
      <span key={theme} className="anim-pop flex" aria-hidden="true">
        {goingLight ? <LuSun className="text-lg" /> : <LuMoon className="text-lg" />}
      </span>
    </button>
  );
};

// Los precios base están en soles; esto solo cambia cómo se muestran.
// Un <select> nativo: en móvil abre la rueda del sistema, que es lo más cómodo.
const CurrencySwitcher = () => {
  const { t } = useI18n();
  const { currency, changeCurrency } = useCurrency();

  return (
    <label htmlFor="currency" className="inline-flex items-center gap-2.5 text-[13px] text-ink-soft flex-shrink-0">
      {t.currency.label}
      <span className="relative inline-flex">
        <select
          id="currency"
          value={currency}
          onChange={(e) => changeCurrency(e.target.value)}
          aria-label={t.currency.switcherAria}
          className="appearance-none h-9 pl-3.5 pr-8 rounded-full border border-veil/15 bg-surface text-sm font-semibold text-ink tabular-nums cursor-pointer hover:bg-veil/[0.04] transition-colors"
        >
          {Object.keys(CURRENCIES).map((code) => (
            <option key={code} value={code} className="bg-surface text-ink">
              {code}
            </option>
          ))}
        </select>
        <LuChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-faint" aria-hidden="true" />
      </span>
    </label>
  );
};

// Se muestra solo en la primera visita (después, la elección vive en localStorage).
const LanguageModal = ({ onClose }) => {
  const { lang, t, changeLang } = useI18n();

  return (
    <ExitLayer
      className="fixed inset-0 z-[100001] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div className="anim-fade absolute inset-0 bg-black/55 backdrop-blur-sm" aria-hidden="true"></div>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lang-title"
        className="anim-modal relative w-full sm:max-w-lg bg-surface border border-veil/10 rounded-t-[28px] sm:rounded-[28px] p-6 md:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_32px_80px_-24px_rgba(14,13,20,0.5)]"
      >
        <h2 id="lang-title" className="text-2xl md:text-[28px] font-semibold tracking-[-0.03em] text-ink">{t.lang.modalTitle}</h2>
        <p className="mt-2 text-ink-soft text-[15px] leading-relaxed">{t.lang.modalSubtitle}</p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[45vh] overflow-y-auto custom-scrollbar">
          {LANGUAGES.map((l) => {
            const on = l.code === lang;
            return (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                aria-pressed={on}
                className={`press relative flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border text-left ${
                  on ? 'border-accent-ink/60 bg-accent/[0.08] text-ink' : 'border-veil/10 text-ink-soft hover:bg-veil/[0.04]'
                }`}
              >
                <Flag code={l.code} className="w-7 h-5" />
                <span className="min-w-0 flex-grow">
                  <span className="block font-semibold text-sm truncate">{l.native}</span>
                  {/* La etiqueta va en el idioma que propuso el navegador, no en
                      el seleccionado: antes saltaba a cualquier opción pulsada. */}
                  {l.code === DETECTED_LANG && (
                    <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-accent-ink leading-tight">
                      {t.lang.detected}
                    </span>
                  )}
                </span>
                {on && <LuCheck className="text-accent-ink text-sm flex-shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <NeonButton onClick={onClose} className="mt-6 w-full">
          {t.lang.confirm}
        </NeonButton>
      </div>
    </ExitLayer>
  );
};

// --- MENÚ MÓVIL (PANTALLA COMPLETA, FUERA DEL NAV) ---
const MobileMenu = ({ open, onClose, onNavigate }) => {
  const { t } = useI18n();

  // Bloquea scroll del body mientras el menú está abierto.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  // Escape cierra, igual que en el resto de capas.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <ExitLayer
          role="dialog"
          aria-modal="true"
          aria-label="NeyraDev"
          className="anim-fade fixed inset-0 z-[100000] lg:hidden flex flex-col bg-page"
        >
          <div className="flex items-center justify-between h-16 px-5 border-b border-veil/[0.08]">
            <div className="flex items-center gap-2.5 font-semibold text-base">
              <img src="/mi-foto.webp" alt="" width="28" height="28" decoding="async" className="w-7 h-7 rounded-full object-cover" />
              NeyraDev
            </div>
            <button
              aria-label={t.nav.closeMenu}
              onClick={onClose}
              className="press w-10 h-10 flex items-center justify-center rounded-full border border-veil/10 bg-veil/[0.04] text-ink"
            >
              <LuX className="text-lg" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-grow flex flex-col justify-center px-5 overflow-y-auto">
            {NAV_SECTIONS.map(({ id, i }, index) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                style={{ animationDelay: `${60 + index * 40}ms` }}
                className="anim-rise group flex items-center justify-between py-4 border-b border-veil/[0.06] text-left"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-ink-faint w-6 tabular-nums">0{index + 1}</span>
                  <span className="text-[28px] font-semibold tracking-[-0.03em] text-ink group-active:text-accent-ink transition-colors">{t.nav.links[i]}</span>
                </span>
                <LuChevronRight className="text-ink-faint text-xl" aria-hidden="true" />
              </button>
            ))}
          </nav>

          <div className="px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-5">
            <div className="flex justify-center">
              <LanguageSwitcher up />
            </div>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`${BTN_BASE} ${BTN_PRIMARY} w-full`}
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" /> {t.nav.whatsappCta}
            </a>
            <div className="flex justify-center gap-2">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-11 h-11 flex items-center justify-center rounded-full text-2xl text-ink-soft hover:text-ink"><FaGithub /></a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 flex items-center justify-center rounded-full text-2xl text-ink-soft hover:text-ink"><FaLinkedin /></a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-11 h-11 flex items-center justify-center rounded-full text-2xl text-ink-soft hover:text-ink"><FaInstagram /></a>
            </div>
          </div>
        </ExitLayer>
      )}
    </AnimatePresence>
  );
};

// --- APP PRINCIPAL ---
function App() {
  const { t, lang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(SHOULD_SHOW_SPLASH);
  // Solo en la primera visita: si ya hay idioma guardado, no se pregunta.
  const [showLangModal, setShowLangModal] = useState(!HAS_CHOSEN_LANG);
  const closeSplash = useCallback(() => setShowSplash(false), []);

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("todos");

  // "Escalabilidad, Seguridad y Experiencia de Usuario": la conjunción
  // cambia por idioma (y, i, eta, and, et, e, und...).
  const specialties = useMemo(() => {
    try {
      return new Intl.ListFormat(lang, { type: "conjunction" }).format(t.hero.specialties);
    } catch {
      return t.hero.specialties.join(", ");
    }
  }, [lang, t]);

  const blockScroll = showSplash || showLangModal;
  useEffect(() => {
    document.body.style.overflow = blockScroll ? 'hidden' : 'auto';
  }, [blockScroll]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // El orden es el de PROJECTS_META (lo de Ruag va primero allí). Antes se
  // ordenaba según si el título empezaba por "Ruag": al renombrar un proyecto
  // cambiaba de sitio sin que nadie lo pidiera.
  const filteredProjects = activeFilter === "todos"
    ? PROJECTS_META
    : PROJECTS_META.filter(p => p.category === activeFilter);

  // Une la ficha del proyecto (iconos, imágenes) con sus textos del idioma activo.
  const withCopy = (project) => ({ ...project, copy: t.projects.items[project.key] });

  return (
    <div className="relative min-h-screen bg-page text-ink font-sans selection:bg-accent selection:text-white overflow-x-hidden">
      
      {/* Pantalla de entrada. Sin AnimatePresence a propósito: se desmonta por
          temporizador, no al terminar una animación de salida. Si esa animación
          se quedase a medias, taparía la web entera. */}
      {showSplash && <SplashScreen onComplete={closeSplash} />}

      {/* Elección de idioma: solo la primera visita, y después del splash */}
      <AnimatePresence>
        {!showSplash && showLangModal && <LanguageModal onClose={() => setShowLangModal(false)} />}
      </AnimatePresence>

      <SmartAssistant />
      {import.meta.env.DEV && <DevDataToggle />}

      <AnimatePresence>
        {selectedProject && <ProjectModal project={withCopy(selectedProject)} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>

      {/* --- NAVBAR ---
          Material translúcido: el contenido pasa por debajo y se intuye, en
          vez de una franja opaca que recorta la página. */}
      <header className="fixed top-0 inset-x-0 z-50 bg-page/75 backdrop-blur-xl backdrop-saturate-150 border-b border-veil/[0.08]">
        <div className="max-w-6xl mx-auto h-16 px-5 md:px-8 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 font-semibold text-base tracking-[-0.01em] text-ink flex-shrink-0"
          >
            <img src="/mi-foto.webp" alt="" width="28" height="28" decoding="async" className="w-7 h-7 rounded-full object-cover" />
            NeyraDev
          </button>

          {/* Desde 1024 px: en alemán o euskera los enlaces no caben junto a
              los controles en una tablet. Por debajo, menú. */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_SECTIONS.filter(({ id }) => id !== 'contacto').map(({ id, i }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="px-3 py-2 rounded-full text-sm font-medium text-ink-soft hover:text-ink hover:bg-veil/5 transition-colors"
              >
                {t.nav.links[i]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher className="hidden lg:block" />
            <button
              onClick={() => scrollToSection('contacto')}
              className={`${BTN_BASE} ${BTN_PRIMARY} !h-9 !px-4 !text-sm hidden lg:inline-flex`}
            >
              {t.nav.links[5]}
            </button>
            <button
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="press lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-veil/10 bg-veil/[0.04] text-ink"
            >
              <LuMenu className="text-lg" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* --- MENÚ MÓVIL (fuera del nav: fixed relativo al viewport) --- */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={scrollToSection} />

      <main>
      {/* --- HERO --- */}
      <section id="hero" className="max-w-6xl mx-auto px-5 md:px-8 pt-28 md:pt-36 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start min-w-0">
          <div className="flex items-center gap-3.5">
            {/* En móvil la foto va pequeña junto al nombre; en escritorio, grande a la derecha. */}
            <img
              src="/mi-foto.webp"
              alt=""
              width="64"
              height="64"
              fetchPriority="high"
              className="lg:hidden w-16 h-16 rounded-full object-cover border border-veil/10 flex-shrink-0"
            />
            <div className="flex flex-col items-start gap-1.5 min-w-0">
              <span className="inline-flex items-center gap-2 h-7 px-3 rounded-full border border-veil/10 bg-surface font-mono text-[11px] tracking-[0.08em] uppercase text-ink-soft">
                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.18)]" aria-hidden="true"></span>
                {t.hero.badge}
              </span>
              <span className="font-mono text-xs text-ink-soft">César Neyra · {t.hero.roles[0]}</span>
            </div>
          </div>

          <h1 className="mt-7 text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
            {t.hero.titleLine}
            <br />
            <span className="text-accent-ink">{t.hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-[17px] md:text-[19px] leading-relaxed text-ink-soft">
            {t.hero.desc} {t.hero.specialtiesIntro} {specialties}.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <CvButton className="w-full sm:w-auto" />
            <button onClick={() => scrollToSection('proyectos')} className={`${BTN_BASE} ${BTN_GHOST} w-full sm:w-auto`}>
              {t.hero.ctaPortfolio}
              <LuArrowRight className="text-lg" aria-hidden="true" />
            </button>
          </div>

          <dl className="mt-12 grid grid-cols-2 sm:flex gap-3 sm:gap-10 w-full sm:w-auto">
            {[["3+", t.hero.stats.years], ["15+", t.hero.stats.projects]].map(([value, label]) => (
              <div
                key={label}
                className="flex flex-col-reverse gap-0.5 p-4 sm:p-0 rounded-2xl border sm:border-0 border-veil/[0.08] bg-veil/[0.02] sm:bg-transparent"
              >
                <dt className="text-[13px] text-ink-faint">{label}</dt>
                <dd className="text-[28px] md:text-[32px] font-semibold tracking-[-0.03em] tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden lg:block lg:col-span-5 relative">
          {/* Retrato 3:4 (la foto original es vertical): el recuadro del nombre
              queda sobre la camisa y no tapa la cara. */}
          <div className="aspect-[3/4] max-h-[min(72vh,640px)] mx-auto rounded-[28px] overflow-hidden border border-veil/[0.08] bg-page-alt shadow-[0_1px_2px_rgba(14,13,20,0.06),0_24px_48px_-24px_rgba(46,16,101,0.3)]">
            <img src="/mi-foto-retrato.webp" alt="César Neyra" width="768" height="1024" fetchPriority="high" className="w-full h-full object-cover object-top" />
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-surface/80 backdrop-blur-xl backdrop-saturate-150 border border-veil/[0.06]">
            <div className="min-w-0">
              <div className="text-[15px] font-semibold tracking-[-0.01em] truncate">César Neyra</div>
              <div className="text-[13px] text-ink-soft truncate">Full Stack · Web &amp; Android</div>
            </div>
            <button
              onClick={() => scrollToSection('contacto')}
              className="flex-shrink-0 inline-flex items-center gap-1 text-[13px] font-semibold text-accent-ink hover:underline underline-offset-4"
            >
              {t.nav.links[5]}
              <LuArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* --- STACK ---
          Antes era una cinta infinita de logos grises: movimiento constante
          y sin nombres. Ahora está quieta y se lee. */}
      <section aria-label={t.projects.modal.stack} className="max-w-6xl mx-auto px-5 md:px-8 pb-20 md:pb-28">
        <div className="border-t border-veil/[0.08] pt-7 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <span className="font-mono text-xs tracking-[0.08em] uppercase text-ink-faint flex-shrink-0">{t.projects.modal.stack}</span>
          <ul className="flex flex-wrap gap-2">
            {TECH_STACK.map(({ name, icon }) => (
              <li key={name} className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full border border-veil/10 bg-surface text-sm font-medium text-ink-soft">
                <span className="text-base flex-shrink-0" aria-hidden="true">{icon}</span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

{/* --- SERVICIOS --- */}
      <section id="servicios" className="max-w-6xl mx-auto px-5 md:px-8 pb-20 md:pb-28">
        <SectionHeading label={t.services.label} title={t.services.heading} />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICES_META.map((service) => {
            const copy = t.services.items[service.key];
            return (
              <article key={service.key} className="flex flex-col p-6 md:p-7 rounded-3xl bg-surface border border-veil/[0.08]">
                <div className="w-11 h-11 rounded-2xl bg-accent/[0.1] text-accent-ink flex items-center justify-center text-xl" aria-hidden="true">
                  {service.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{copy.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">{copy.descSimple}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">{t.services.techSpec}</span>{" "}
                  {copy.descTech}
                </p>
                <p className="mt-5 flex items-start gap-2 text-sm font-medium text-ink">
                  <LuCheck className="text-base text-accent-ink flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {copy.businessValue}
                </p>
                <div className="mt-auto pt-6 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => <TechTag key={tag}>{tag}</TechTag>)}
                </div>
              </article>
            );
          })}
        </div>
      </section>

{/* --- PROYECTOS --- */}
      <section id="proyectos" className="bg-page-alt border-y border-veil/[0.06]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading label={t.projects.label} title={t.projects.heading} sub={t.projects.sub} />
            <ProjectFilters active={activeFilter} onChange={setActiveFilter} />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {/* La clave incluye el filtro: al cambiarlo las tarjetas se
                remontan y vuelven a entrar. La entrada es CSS y acaba visible
                aunque el hilo principal esté ocupado. */}
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={`${activeFilter}-${project.key}`}
                project={project}
                index={index}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <NeonButton href={SOCIAL_LINKS.github} primary={false} icon={<FaGithub />}>{t.projects.viewGithub}</NeonButton>
          </div>
        </div>
      </section>

{/* --- TESTIMONIOS (apagados: ver SHOW_TESTIMONIALS) --- */}
      {SHOW_TESTIMONIALS && <TestimonialsSection />}

      {/* --- NUEVA SECCIÓN: PLANES DE INVERSIÓN (PRICING DINÁMICO) --- */}
      <PricingSection />

      {/* --- TRAYECTORIA --- */}
      <section id="trayectoria" className="bg-page-alt border-y border-veil/[0.06]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <SectionHeading className="lg:col-span-4" title={t.timeline.heading} sub={t.timeline.sub} />

          <ol className="lg:col-span-8 relative border-l border-veil/10 ml-1">
            {TIMELINE_META.map((entry) => {
              const copy = t.timeline.items[entry.key];
              return (
                <li key={entry.key} className="relative pl-8 pb-10 last:pb-0">
                  <span
                    className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full ${
                      entry.active ? 'bg-accent-ink ring-4 ring-accent/20' : 'bg-ink-faint/60'
                    }`}
                    aria-hidden="true"
                  ></span>
                  <span className={`font-mono text-xs tracking-[0.06em] uppercase ${entry.active ? 'text-accent-ink' : 'text-ink-faint'}`}>
                    {copy.period}
                  </span>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-ink">{copy.role}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft max-w-2xl">{copy.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* --- CONTACTO --- */}
      <section id="contacto" className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        <div className="lg:col-span-6 lg:pt-2">
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-ink-faint">{t.contact.label}</p>
          <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">
            {t.contact.headingLine}
            <br />
            <span className="text-accent-ink">{t.contact.headingAccent}</span>
          </h2>
          <p className="mt-5 max-w-[32rem] text-[17px] md:text-lg leading-relaxed text-ink-soft">{t.contact.desc}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <NeonButton href={SOCIAL_LINKS.whatsapp} icon={<FaWhatsapp />}>{t.contact.ctaWhatsapp}</NeonButton>
            <NeonButton href={SOCIAL_LINKS.linkedin} primary={false} icon={<FaLinkedin />}>{t.contact.ctaLinkedin}</NeonButton>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </section>

      </main>

      {/* --- FOOTER --- */}
      {/* pb extra en móvil: el botón del chat no tapa el texto. */}
      <footer className="border-t border-veil/[0.08]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6 pb-24 sm:pb-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-ink-faint text-center sm:text-left">
            © {new Date().getFullYear()} NeyraDev. {t.footer.rights}
          </p>
          <div className="flex gap-1">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-10 h-10 flex items-center justify-center rounded-full text-xl text-ink-soft hover:text-ink hover:bg-veil/5 transition-colors"><FaGithub /></a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center rounded-full text-xl text-ink-soft hover:text-ink hover:bg-veil/5 transition-colors"><FaLinkedin /></a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center rounded-full text-xl text-ink-soft hover:text-ink hover:bg-veil/5 transition-colors"><FaInstagram /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
