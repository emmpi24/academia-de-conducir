import LicenseCard from "./LicenseCard";

const licenses = [
  {
    code: "A",
    name: "Motovehículos",
    description: "Motos, cuadriciclos y similares. Incluye teoría vial y práctica en circuito.",
    items: ["Teoría vial completa", "Práctica en circuito cerrado", "Práctica en tránsito real", "Simulador de maniobras"],
    accent: false,
  },
  {
    code: "B",
    name: "Automóviles",
    description: "Autos particulares hasta 3.500 kg. La licencia más solicitada.",
    items: ["Teoría vial completa", "20 clases de práctica", "Práctica nocturna incluida", "Simulador de manejo"],
    accent: true,
  },
  {
    code: "C",
    name: "Camiones",
    description: "Vehículos de carga de más de 3.500 kg. Habilitación profesional.",
    items: ["Teoría + reglamento de cargas", "Práctica en vehículo real", "Maniobras de marcha atrás", "Gestión de documentación"],
    accent: false,
  },
  {
    code: "D",
    name: "Transporte de pasajeros",
    description: "Colectivos, minibuses y transporte escolar. Requiere licencia B vigente.",
    items: ["Normativa de transporte público", "Práctica en unidad real", "Primeros auxilios", "Gestión de emergencias"],
    accent: false,
  },
];

export default function Licenses() {
  return (
    <section id="licencias" className="bg-[var(--color-ap-dark)] py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header de sección */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--color-ap-yellow)]" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-yellow)]">
              Formación
            </span>
          </div>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none text-[var(--color-ap-cream)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            Elegí tu<br />
            <span className="text-[var(--color-ap-yellow)]">licencia</span>
          </h2>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-ap-border)]">
          {licenses.map((lic) => (
            <LicenseCard key={lic.code} {...lic} />
          ))}
        </div>
      </div>
    </section>
  );
}
