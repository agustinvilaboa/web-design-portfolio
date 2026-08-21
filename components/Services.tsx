import { Layout, Smartphone, MessageCircle, Globe2 } from "lucide-react";

interface Service {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  highlight: string;
}

const services: Service[] = [
  {
    icon: Layout,
    title: "Diseño web",
    description: "Diseño visual personalizado según la identidad del negocio.",
    highlight: "Identidad & Estética",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description:
      "La web funciona correctamente en celular, tablet y computadora.",
    highlight: "Mobile First",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp integrado",
    description:
      "Botones y llamadas a la acción para facilitar el contacto con clientes.",
    highlight: "Conversión Directa",
  },
  {
    icon: Globe2,
    title: "Publicación online",
    description: "Nos encargamos de dejar el sitio funcionando en internet.",
    highlight: "Puesta en Marcha",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32 relative scroll-mt-12">
      {/* Background divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-blue-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="tracking-wide uppercase font-semibold">Servicios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
            Lo que hacemos.
          </h2>
          <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed">
            Soluciones web directas y enfocadas en presentar tu negocio de forma
            impecable ante tus clientes.
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative p-8 sm:p-10 rounded-2xl md:rounded-3xl bg-[#0e1118]/60 border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Subtle top indicator */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                    {service.title}
                  </h3>

                  <p className="text-neutral-300 text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.05] flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-400 group-hover:text-blue-400 transition-colors">
                    {service.highlight}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-neutral-700 group-hover:bg-blue-400 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
