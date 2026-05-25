type Props = {
  code: string;
  name: string;
  description: string;
  items: string[];
  accent?: boolean;
};

export default function LicenseCard({ code, name, description, items, accent }: Props) {
  return (
    <div
      className={`relative border p-8 flex flex-col gap-6 transition-colors duration-200 group hover:border-[var(--color-ap-yellow)] ${
        accent
          ? "border-[var(--color-ap-yellow)] bg-[var(--color-ap-yellow)]/5"
          : "border-[var(--color-ap-border)] bg-[var(--color-ap-surface)]"
      }`}
    >
      {accent && (
        <span className="absolute top-0 right-6 -translate-y-1/2 text-[10px] font-black tracking-widest uppercase bg-[var(--color-ap-yellow)] text-[var(--color-ap-dark)] px-3 py-1">
          Más popular
        </span>
      )}

      {/* Código de licencia */}
      <div className="flex items-end gap-3">
        <span
          className="text-7xl font-black leading-none text-[var(--color-ap-yellow)]"
          style={{ fontFamily: "var(--font-big-shoulders)" }}
        >
          {code}
        </span>
        <span className="text-sm font-bold tracking-widest uppercase text-[var(--color-ap-muted)] mb-2">
          Licencia
        </span>
      </div>

      {/* Nombre y descripción */}
      <div>
        <p className="font-bold text-[var(--color-ap-cream)] tracking-wide">{name}</p>
        <p className="text-sm text-[var(--color-ap-muted)] mt-1 leading-relaxed">{description}</p>
      </div>

      {/* Lista de lo que incluye */}
      <ul className="flex flex-col gap-2 mt-auto">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-ap-muted)]">
            <span className="text-[var(--color-ap-yellow)] mt-0.5">—</span>
            {item}
          </li>
        ))}
      </ul>

      <a
        href="#contacto"
        className="mt-2 text-sm font-black tracking-widest uppercase text-[var(--color-ap-dark)] bg-[var(--color-ap-yellow)] px-6 py-3 text-center hover:bg-[var(--color-ap-orange)] hover:text-white transition-colors duration-200"
      >
        Inscribirme
      </a>
    </div>
  );
}
