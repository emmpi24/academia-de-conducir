export default function Footer() {
  return (
    <footer className="bg-[var(--color-ap-dark)] border-t border-[var(--color-ap-border)]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span
            className="text-xl font-black tracking-widest text-[var(--color-ap-yellow)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            AUTO
          </span>
          <span
            className="text-xl font-black tracking-widest text-[var(--color-ap-cream)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            PRO
          </span>
        </div>

        <p className="text-xs text-[var(--color-ap-muted)] tracking-widest">
          © 2026 AutoPro Academia de Conducción. Todos los derechos reservados.
        </p>

        <div className="flex gap-6">
          {["Licencias", "Instructores", "Precios", "Contacto"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs font-medium tracking-widest uppercase text-[var(--color-ap-muted)] hover:text-[var(--color-ap-yellow)] transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
