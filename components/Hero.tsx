// Fotos de autos/conducción de Unsplash — distribuidas por todo el hero
const floatingImages = [
  { src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=360&h=240&fit=crop", top: "4%",   left: "2%",   delay: "0s",   duration: "8s"  },
  { src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=320&h=215&fit=crop", top: "4%",   left: "36%",  delay: "3s",   duration: "9s"  },
  { src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=340&h=225&fit=crop", top: "4%",   right: "2%",  delay: "6s",   duration: "7s"  },
  { src: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=300&h=200&fit=crop", top: "38%",  left: "1%",   delay: "1.5s", duration: "10s" },
  { src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=320&h=215&fit=crop", top: "40%",  right: "1%",  delay: "4.5s", duration: "8.5s"},
  { src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=310&h=205&fit=crop",    top: "70%",  left: "2%",   delay: "2s",   duration: "7.5s"},
  { src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=280&h=190&fit=crop",    top: "68%",  left: "34%",  delay: "5s",   duration: "9.5s"},
  { src: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=330&h=220&fit=crop", top: "70%",  right: "2%",  delay: "1s",   duration: "8s"  },
  { src: "https://images.unsplash.com/photo-1471479917193-f00955256257?w=290&h=195&fit=crop", top: "38%",  left: "36%",  delay: "3.5s", duration: "10s" },
  { src: "https://images.unsplash.com/photo-1534093607318-f025413f49cb?w=315&h=210&fit=crop", top: "38%",  right: "34%", delay: "7s",   duration: "7s"  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--color-ap-dark)]">

      {/* Imágenes flotantes en b&n — detrás de todo el contenido */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        {floatingImages.map(({ src, top, left, right, delay, duration }, i) => (
          <div
            key={i}
            className="absolute overflow-hidden"
            style={{
              top, left, right,
              animationName: "floatFade",
              animationDuration: duration,
              animationDelay: delay,
              animationIterationCount: "infinite",
              animationTimingFunction: "ease-in-out",
              animationFillMode: "both",
            } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              width={200}
              height={135}
              className="block object-cover"
              style={{ filter: "grayscale(100%) brightness(0.35)" }}
            />
          </div>
        ))}
      </div>

      {/* Número gigante decorativo */}
      <span
        aria-hidden="true"
        className="absolute right-[-2rem] top-1/2 -translate-y-1/2 text-[28vw] font-black leading-none select-none pointer-events-none z-0"
        style={{
          fontFamily: "var(--font-big-shoulders)",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255,209,0,0.06)",
        }}
      >
        B
      </span>

      {/* Líneas de ruta discontinuas */}
      <div aria-hidden="true" className="absolute left-[10%] top-0 bottom-0 flex flex-col gap-6 opacity-20 z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="w-px h-12 bg-[var(--color-ap-yellow)]" />
        ))}
      </div>
      <div aria-hidden="true" className="absolute right-[10%] top-0 bottom-0 flex flex-col gap-6 opacity-10 hidden md:flex z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="w-px h-12 bg-[var(--color-ap-yellow)]" />
        ))}
      </div>

      {/* Contenido — encima de las imágenes */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">

        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-px bg-[var(--color-ap-yellow)]" />
          <span className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-yellow)]">
            Academia de conducción
          </span>
        </div>

        <h1
          className="text-[clamp(3.5rem,10vw,9rem)] font-black leading-[0.9] uppercase mb-8"
          style={{ fontFamily: "var(--font-big-shoulders)" }}
        >
          <span className="block text-[var(--color-ap-cream)]">Manejá</span>
          <span className="block text-[var(--color-ap-yellow)]">con</span>
          <span className="block text-[var(--color-ap-cream)]">confianza.</span>
        </h1>

        <p className="text-lg text-[var(--color-ap-muted)] max-w-md mb-12 leading-relaxed">
          Formación profesional para licencias <strong className="text-[var(--color-ap-cream)]">A, B, C y D</strong>.
          Instructores certificados, simulador incluido, turnos flexibles.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#licencias"
            className="inline-block bg-[var(--color-ap-yellow)] text-[var(--color-ap-dark)] font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-[var(--color-ap-orange)] hover:text-white transition-colors duration-200"
          >
            Ver licencias →
          </a>
          <a
            href="#contacto"
            className="inline-block border border-[var(--color-ap-border)] text-[var(--color-ap-cream)] font-medium text-sm tracking-widest uppercase px-8 py-4 hover:border-[var(--color-ap-yellow)] hover:text-[var(--color-ap-yellow)] transition-colors duration-200"
          >
            Contactar
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg border-t border-[var(--color-ap-border)] pt-10">
          {[
            { num: "12+", label: "Años de experiencia" },
            { num: "3.800", label: "Alumnos egresados" },
            { num: "98%", label: "Tasa de aprobación" },
          ].map(({ num, label }) => (
            <div key={label}>
              <p
                className="text-4xl font-black text-[var(--color-ap-yellow)]"
                style={{ fontFamily: "var(--font-big-shoulders)" }}
              >
                {num}
              </p>
              <p className="text-xs text-[var(--color-ap-muted)] mt-1 leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
