const plans = [
  {
    name: "Básico",
    price: "$45.000",
    description: "Ideal para quienes tienen algo de experiencia previa.",
    items: ["10 clases de manejo", "Teoría vial online", "1 examen de práctica", "Soporte por WhatsApp"],
    cta: "Empezar",
    highlight: false,
  },
  {
    name: "Completo",
    price: "$72.000",
    description: "El paquete más elegido. Incluye todo lo necesario para aprobar.",
    items: ["20 clases de manejo", "Teoría vial + simulador", "Exámenes ilimitados", "Clases nocturnas", "Soporte prioritario"],
    cta: "Elegir Completo",
    highlight: true,
  },
  {
    name: "Intensivo",
    price: "$95.000",
    description: "Para obtener la licencia en el menor tiempo posible.",
    items: ["30 clases de manejo", "Simulador ilimitado", "Clases en ruta y autopista", "Exámenes ilimitados", "Instructor dedicado"],
    cta: "Empezar ya",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="bg-[var(--color-ap-dark)] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--color-ap-yellow)]" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-yellow)]">
              Inversión
            </span>
          </div>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none text-[var(--color-ap-cream)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            Planes y<br />
            <span className="text-[var(--color-ap-yellow)]">precios</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--color-ap-border)]">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col gap-6 p-8 ${
                plan.highlight
                  ? "bg-[var(--color-ap-yellow)]/5 border border-[var(--color-ap-yellow)]"
                  : "bg-[var(--color-ap-surface)]"
              }`}
            >
              {plan.highlight && (
                <span className="absolute top-0 right-6 -translate-y-1/2 text-[10px] font-black tracking-widest uppercase bg-[var(--color-ap-yellow)] text-[var(--color-ap-dark)] px-3 py-1">
                  Más elegido
                </span>
              )}

              <div>
                <p className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-muted)]">{plan.name}</p>
                <p
                  className="text-5xl font-black text-[var(--color-ap-cream)] mt-2"
                  style={{ fontFamily: "var(--font-big-shoulders)" }}
                >
                  {plan.price}
                </p>
                <p className="text-sm text-[var(--color-ap-muted)] mt-2 leading-relaxed">{plan.description}</p>
              </div>

              <ul className="flex flex-col gap-2.5 flex-1">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-ap-muted)]">
                    <span className="text-[var(--color-ap-yellow)] font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className={`text-center text-sm font-black tracking-widest uppercase px-6 py-3 transition-colors duration-200 ${
                  plan.highlight
                    ? "bg-[var(--color-ap-yellow)] text-[var(--color-ap-dark)] hover:bg-[var(--color-ap-orange)] hover:text-white"
                    : "border border-[var(--color-ap-border)] text-[var(--color-ap-cream)] hover:border-[var(--color-ap-yellow)] hover:text-[var(--color-ap-yellow)]"
                }`}
              >
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
