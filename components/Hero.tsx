import { ArrowDown, ArrowUpRight, Smartphone, Palette, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[350px] bg-blue-600/[0.07] blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] bg-indigo-500/[0.04] blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Studio descriptor pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-neutral-300 mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="tracking-wide">Webs modernas para negocios</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6 sm:mb-8">
            Una web que haga crecer{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
              tu negocio.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-neutral-400 font-normal leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12">
            Diseñamos sitios modernos, rápidos y adaptados a cada negocio. Desde
            la idea hasta la publicación.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16 sm:mb-20">
            <a
              href="#trabajos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white text-black font-semibold text-base hover:bg-neutral-200 transition-all duration-200 shadow-[0_0_25px_rgba(255,255,255,0.12)] group"
            >
              <span>Ver trabajos</span>
              <ArrowDown className="w-4 h-4 text-black group-hover:translate-y-0.5 transition-transform duration-200" />
            </a>

            <a
              href="#contacto"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white font-medium text-base border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              <span>Quiero una web</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </a>
          </div>

          {/* Key Indicators */}
          <div className="pt-8 border-t border-white/[0.06] w-full max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-neutral-400 text-sm">
              <div className="flex items-center justify-center sm:justify-start gap-2.5 px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <Smartphone className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-medium text-neutral-300">Responsive</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2.5 px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <Palette className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-medium text-neutral-300">
                  Diseño personalizado
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2.5 px-4 py-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-medium text-neutral-300">
                  Publicación online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
