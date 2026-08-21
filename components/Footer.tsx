import Link from "next/link";

export default function Footer() {
  const navLinks = [
    { label: "Trabajos", href: "#trabajos" },
    { label: "Servicios", href: "#servicios" },
    { label: "Proceso", href: "#proceso" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#07080b] py-16 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          {/* Brand & Descriptor */}
          <div className="flex flex-col gap-2">
            <Link
              href="#"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span className="font-sans font-bold tracking-wider text-lg text-white uppercase group-hover:text-blue-400 transition-colors">
                WEB DESIGN
              </span>
            </Link>
            <p className="text-sm text-neutral-400 font-normal">
              Webs modernas para negocios.
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© 2026 WEB DESIGN. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2 bg-white/[0.02] px-3 py-1.5 rounded-md border border-white/[0.04]">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
            <span>Portfolio conceptual</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
