type Props = {
  name: string;
  role: string;
  experience: string;
  licenses: string[];
  photo: string;
};

export default function InstructorCard({ name, role, experience, licenses, photo }: Props) {
  return (
    <div className="border border-[var(--color-ap-border)] bg-[var(--color-ap-surface)] p-8 flex flex-col gap-5 hover:border-[var(--color-ap-yellow)] transition-colors duration-200">

      {/* Foto */}
      <div className="w-20 h-20 border-2 border-[var(--color-ap-yellow)] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt={name} className="w-full h-full object-cover grayscale" />
      </div>

      {/* Info */}
      <div>
        <p className="font-bold text-[var(--color-ap-cream)] text-lg">{name}</p>
        <p className="text-sm text-[var(--color-ap-yellow)] tracking-widest uppercase mt-0.5">{role}</p>
        <p className="text-sm text-[var(--color-ap-muted)] mt-2">{experience}</p>
      </div>

      {/* Licencias que enseña */}
      <div className="flex gap-2 mt-auto">
        {licenses.map((l) => (
          <span
            key={l}
            className="text-xs font-black border border-[var(--color-ap-border)] text-[var(--color-ap-muted)] px-2 py-1 tracking-widest"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
