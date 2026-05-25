"use client";

import { useState } from "react";

const links = ["Licencias", "Instructores", "Precios", "Contacto"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-ap-border)] bg-[var(--color-ap-dark)]/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-big-shoulders)] text-2xl font-black tracking-widest text-[var(--color-ap-yellow)]">
            AUTO
          </span>
          <span className="font-[family-name:var(--font-big-shoulders)] text-2xl font-black tracking-widest text-[var(--color-ap-cream)]">
            PRO
          </span>
          <span className="ml-2 text-[10px] font-bold tracking-[0.3em] text-[var(--color-ap-muted)] uppercase border border-[var(--color-ap-border)] px-1.5 py-0.5">
            Academia
          </span>
        </a>

        {/* Links desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm font-medium tracking-widest uppercase text-[var(--color-ap-muted)] hover:text-[var(--color-ap-yellow)] transition-colors duration-200"
            >
              {l}
            </a>
          ))}
          <a
            href="#contacto"
            className="text-sm font-black tracking-widest uppercase bg-[var(--color-ap-yellow)] text-[var(--color-ap-dark)] px-5 py-2 hover:bg-[var(--color-ap-orange)] transition-colors duration-200"
          >
            Inscribite
          </a>
        </nav>

        {/* Hamburger mobile */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span className={`block w-6 h-0.5 bg-[var(--color-ap-cream)] transition-transform duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[var(--color-ap-cream)] transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[var(--color-ap-cream)] transition-transform duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Menú mobile desplegable */}
      {open && (
        <nav className="md:hidden border-t border-[var(--color-ap-border)] bg-[var(--color-ap-surface)]">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-sm font-medium tracking-widest uppercase text-[var(--color-ap-muted)] hover:text-[var(--color-ap-yellow)] border-b border-[var(--color-ap-border)]"
            >
              {l}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="block px-6 py-4 text-sm font-black tracking-widest uppercase text-[var(--color-ap-yellow)]"
          >
            Inscribite →
          </a>
        </nav>
      )}
    </header>
  );
}
