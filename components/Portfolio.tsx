import Image from "next/image";
import { ExternalLink, Sparkles, ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  name: string;
  category: string;
  style: string;
  description: string;
  demoUrl: string;
  displayUrl: string;
  badgeText: string;
  mainImage: string;
  secondaryImage?: string;
  tags: string[];
  themeColor: string;
}

const projects: Project[] = [
  {
    id: "santo-barber",
    name: "SANTO BARBER",
    category: "Barbería",
    style: "Premium / Editorial",
    description:
      "Una identidad digital sofisticada para una barbería contemporánea.",
    demoUrl: "https://santo-barber-demo.vercel.app/",
    displayUrl: "santo-barber-demo.vercel.app",
    badgeText: "Proyecto conceptual / Demo",
    mainImage: "/projects/santo-hero.jpg",
    secondaryImage: "/projects/santo-service.jpg",
    tags: ["Turnos online", "Identidad visual", "Diseño oscuro editorial"],
    themeColor: "from-amber-500/10 to-transparent",
  },
  {
    id: "alma",
    name: "ALMA",
    category: "Nutrición & Bienestar",
    style: "Profesional / Editorial",
    description:
      "Una presencia digital cálida y cercana para una profesional de nutrición.",
    demoUrl: "https://alma-nutricion-demo.vercel.app/",
    displayUrl: "alma-nutricion-demo.vercel.app",
    badgeText: "Proyecto conceptual / Demo",
    mainImage: "/projects/alma-hero.jpg",
    secondaryImage: "/projects/alma-about.jpg",
    tags: ["Planes nutricionales", "Contacto directo", "Estética limpia"],
    themeColor: "from-emerald-500/10 to-transparent",
  },
  {
    id: "steel",
    name: "STEEL",
    category: "Performance & Training",
    style: "Industrial / Deportivo",
    description:
      "Una landing de alto impacto para un centro de entrenamiento.",
    demoUrl: "https://steel-performance-demo.vercel.app/",
    displayUrl: "steel-performance-demo.vercel.app",
    badgeText: "Proyecto conceptual / Demo",
    mainImage: "/projects/steel-hero.jpg",
    secondaryImage: "/projects/steel-facility.jpg",
    tags: ["Membresías", "Programas de fuerza", "Alta conversión"],
    themeColor: "from-red-500/10 to-transparent",
  },
  {
    id: "casa-nord",
    name: "CASA NORD",
    category: "Mobiliario & Interiorismo",
    style: "Catálogo",
    description:
      "Una experiencia digital premium para una marca de mobiliario contemporáneo, con catálogo de productos, categorías, proyectos a medida y contacto directo.",
    demoUrl: "https://casa-nord-six.vercel.app/",
    displayUrl: "casa-nord-six.vercel.app",
    badgeText: "Proyecto conceptual / Demo",
    mainImage: "/projects/casa-nord-hero.jpg",
    secondaryImage: "/projects/casa-nord-detail.jpg",
    tags: ["Catálogo", "Fichas de producto", "Proyectos a medida"],
    themeColor: "from-orange-500/10 to-transparent",
  },
];

export default function Portfolio() {
  return (
    <section id="trabajos" className="py-24 md:py-32 relative scroll-mt-12">
      {/* Background divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-blue-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="tracking-wide uppercase font-semibold">Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
            Trabajos seleccionados.
          </h2>
          <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed">
            Algunas de las experiencias digitales que podemos crear para
            distintos tipos de negocios.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group relative rounded-2xl md:rounded-3xl bg-[#0e1118]/80 border border-white/[0.08] hover:border-white/20 transition-all duration-300 overflow-hidden shadow-xl"
            >
              {/* Subtle ambient accent gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.themeColor} opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              <div className="relative p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Preview / Browser Showcase (7 cols) */}
                <div
                  className={`lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.12] bg-[#07080b] shadow-2xl group/preview cursor-pointer"
                    aria-label={`Ver proyecto en vivo ${project.name}`}
                  >
                    {/* Browser Chrome Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#13161f] border-b border-white/[0.08] text-xs text-neutral-400">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-black/40 border border-white/[0.06] text-[11px] font-mono text-neutral-300 truncate max-w-[200px] sm:max-w-[280px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="truncate">{project.displayUrl}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-400 group-hover/preview:text-blue-400 transition-colors">
                        <span className="hidden sm:inline">Demo en vivo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Visual Media Composition */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                      <Image
                        src={project.mainImage}
                        alt={`Vista previa de ${project.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 700px"
                        className="object-cover object-top group-hover/preview:scale-[1.03] transition-transform duration-700 ease-out"
                        priority={index === 0}
                      />

                      {/* Secondary floating preview thumbnail on tablet/desktop */}
                      {project.secondaryImage && (
                        <div className="hidden sm:block absolute bottom-4 right-4 w-36 sm:w-44 aspect-[4/3] rounded-lg overflow-hidden border-2 border-white/20 shadow-2xl group-hover/preview:translate-y-[-4px] transition-transform duration-500 bg-black/80">
                          <Image
                            src={project.secondaryImage}
                            alt={`Detalle ${project.name}`}
                            fill
                            sizes="180px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                      )}

                      {/* Hover Overlay Hint */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent opacity-30 group-hover/preview:opacity-10 transition-opacity" />
                    </div>
                  </a>
                </div>

                {/* Project Details & Information (5 cols) */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    {/* Category & Style Badge */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                        {project.category}
                      </span>
                      <span className="text-neutral-600 text-xs">·</span>
                      <span className="text-xs text-neutral-400 font-medium">
                        {project.style}
                      </span>
                    </div>

                    {/* Project Name */}
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3 group-hover:text-blue-100 transition-colors">
                      {project.name}
                    </h3>

                    {/* Description */}
                    <p className="text-neutral-300 text-base leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions & Discrete Tag */}
                  <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-all duration-200 shadow-md group/btn"
                    >
                      <span>Ver proyecto</span>
                      <ArrowUpRight className="w-4 h-4 text-black group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* Discrete Conceptual Project Note */}
                    <div className="flex items-center gap-1.5 text-xs text-neutral-400 bg-white/[0.03] px-3 py-1.5 rounded-md border border-white/[0.05]">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                      <span>{project.badgeText}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
