const hours = [
  { day: "Lunes a Viernes", time: "8:00 — 20:00" },
  { day: "Sábados",         time: "9:00 — 14:00" },
  { day: "Domingos",        time: "Cerrado" },
];

export default function Contact() {
  return (
    <section id="contacto" className="bg-[var(--color-ap-surface)] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--color-ap-yellow)]" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-yellow)]">
              Contacto
            </span>
          </div>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none text-[var(--color-ap-cream)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            Empezá<br />
            <span className="text-[var(--color-ap-yellow)]">hoy mismo</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-ap-border)]">

          {/* Horarios + datos */}
          <div className="bg-[var(--color-ap-dark)] p-10 flex flex-col gap-8">
            <div>
              <p className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-muted)] mb-4">Horarios</p>
              <ul className="flex flex-col gap-3">
                {hours.map(({ day, time }) => (
                  <li key={day} className="flex justify-between items-center border-b border-[var(--color-ap-border)] pb-3">
                    <span className="text-sm text-[var(--color-ap-muted)]">{day}</span>
                    <span className="text-sm font-bold text-[var(--color-ap-cream)]">{time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-muted)]">Datos</p>
              <p className="text-sm text-[var(--color-ap-muted)]">📍 Av. Libertador 1250, Buenos Aires</p>
              <p className="text-sm text-[var(--color-ap-muted)]">📞 +54 11 4567-8900</p>
              <p className="text-sm text-[var(--color-ap-muted)]">✉️ info@autopro.com.ar</p>
            </div>
          </div>

          {/* CTA WhatsApp + formulario simple */}
          <div className="bg-[var(--color-ap-dark)] p-10 flex flex-col gap-6 justify-between">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-muted)]">Escribinos</p>
              <input
                type="text"
                placeholder="Tu nombre"
                className="bg-transparent border border-[var(--color-ap-border)] text-[var(--color-ap-cream)] placeholder:text-[var(--color-ap-muted)] px-4 py-3 text-sm outline-none focus:border-[var(--color-ap-yellow)] transition-colors duration-200"
              />
              <input
                type="tel"
                placeholder="Tu teléfono"
                className="bg-transparent border border-[var(--color-ap-border)] text-[var(--color-ap-cream)] placeholder:text-[var(--color-ap-muted)] px-4 py-3 text-sm outline-none focus:border-[var(--color-ap-yellow)] transition-colors duration-200"
              />
              <select className="bg-[var(--color-ap-dark)] border border-[var(--color-ap-border)] text-[var(--color-ap-muted)] px-4 py-3 text-sm outline-none focus:border-[var(--color-ap-yellow)] transition-colors duration-200">
                <option value="">Licencia de interés</option>
                <option>Licencia A — Moto</option>
                <option>Licencia B — Auto</option>
                <option>Licencia C — Camión</option>
                <option>Licencia D — Transporte</option>
              </select>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/5491145678900?text=Hola%2C%20quiero%20información%20sobre%20las%20licencias"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-black text-sm tracking-widest uppercase px-6 py-4 hover:bg-[#1ebe57] transition-colors duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.118 1.523 5.845L0 24l6.29-1.497A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.372l-.36-.213-3.732.888.948-3.64-.234-.374A9.818 9.818 0 1112 21.818z"/>
                </svg>
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                className="border border-[var(--color-ap-yellow)] text-[var(--color-ap-yellow)] font-black text-sm tracking-widest uppercase px-6 py-4 hover:bg-[var(--color-ap-yellow)] hover:text-[var(--color-ap-dark)] transition-colors duration-200"
              >
                Enviar consulta →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
