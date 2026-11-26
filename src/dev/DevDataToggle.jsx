import { DATA_MODES } from "./data-modes";

// Interruptor de datos de prueba, abajo en el centro. Solo en desarrollo.
// Gris y neutro a propósito: es herramienta, no parte del diseño.
export default function DevDataToggle() {
  const current = new URLSearchParams(location.search).get("data") ?? "";

  return (
    <nav
      aria-label="Datos de prueba"
      style={{
        // Por debajo de los modales (10000+): no tapa sus botones.
        position: "fixed", left: "50%", bottom: 12, transform: "translateX(-50%)", zIndex: 9000,
        display: "flex", gap: 2, padding: 3, borderRadius: 999, background: "#e5e5ea",
        font: "12px system-ui, sans-serif", boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
      }}
    >
      {DATA_MODES.map(([value, label]) => {
        const url = new URL(location.href);
        if (value) url.searchParams.set("data", value);
        else url.searchParams.delete("data");
        return (
          <a
            key={label}
            href={url.pathname + url.search}
            aria-current={value === current ? "true" : undefined}
            style={{
              padding: "4px 10px", borderRadius: 999, color: "#111", textDecoration: "none",
              background: value === current ? "#fff" : "transparent",
            }}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
