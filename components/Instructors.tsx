import InstructorCard from "./InstructorCard";

const instructors = [
  {
    photo: "https://i.pravatar.cc/300?img=11",
    name: "Martín Rodríguez",
    role: "Instructor Senior",
    experience: "14 años formando conductores. Especialista en licencias C y D para transporte profesional.",
    licenses: ["B", "C", "D"],
  },
  {
    photo: "https://i.pravatar.cc/300?img=47",
    name: "Laura Castillo",
    role: "Instructora Principal",
    experience: "9 años de experiencia. Reconocida por su paciencia con alumnos sin experiencia previa.",
    licenses: ["A", "B"],
  },
  {
    photo: "https://i.pravatar.cc/300?img=52",
    name: "Federico Peralta",
    role: "Instructor de Manejo",
    experience: "6 años en la academia. Especialista en práctica nocturna y manejo en ruta.",
    licenses: ["B", "C"],
  },
];

export default function Instructors() {
  return (
    <section id="instructores" className="bg-[var(--color-ap-surface)] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[var(--color-ap-yellow)]" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[var(--color-ap-yellow)]">
              El equipo
            </span>
          </div>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none text-[var(--color-ap-cream)]"
            style={{ fontFamily: "var(--font-big-shoulders)" }}
          >
            Tus<br />
            <span className="text-[var(--color-ap-yellow)]">instructores</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--color-ap-border)]">
          {instructors.map((inst) => (
            <InstructorCard key={inst.name} {...inst} />
          ))}
        </div>
      </div>
    </section>
  );
}
