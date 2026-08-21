import { MessageSquare, ArrowUpRight } from "lucide-react";

// =============================================================================
// CONFIGURACIÓN DE CONTACTO / WHATSAPP
// Reemplazá "REEMPLAZAR_CON_MI_NUMERO" por tu número en formato internacional
// sin símbolos '+' ni espacios ni guiones. Ejemplo: "5491123456789"
// =============================================================================
export const WHATSAPP_NUMBER = "5493446565728";

export const WHATSAPP_MESSAGE =
  "Hola, vi tu portfolio de diseño web y me gustaría consultar por una página para mi negocio.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function CTA() {
  return (
    <section id="contacto" className="py-24 md:py-32 relative scroll-mt-12">
      {/* Background divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl md:rounded-[2.5rem] bg-gradient-to-b from-[#111624] via-[#0d101a] to-[#090a0f] border border-blue-500/20 p-8 sm:p-12 md:p-16 lg:p-20 text-center overflow-hidden shadow-2xl">
          {/* Ambient Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[450px] h-[250px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-10 right-10 w-[250px] h-[250px] bg-indigo-600/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative max-w-3xl mx-auto flex flex-col items-center">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400 mb-8 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Empecemos hoy</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              ¿Tu negocio necesita una web?
            </h2>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-neutral-300 max-w-xl mx-auto mb-10 sm:mb-12 font-normal leading-relaxed">
              Contanos qué hacés y te mostramos cómo podría verse.
            </p>

            {/* WhatsApp CTA Button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 sm:py-5 rounded-2xl bg-white text-black font-semibold text-base sm:text-lg hover:bg-neutral-200 transition-all duration-200 shadow-[0_0_30px_rgba(255,255,255,0.15)] group"
            >
              <MessageSquare className="w-5 h-5 text-black fill-black" />
              <span>Hablar por WhatsApp</span>
              <ArrowUpRight className="w-5 h-5 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Reassurance note */}
            <p className="text-xs text-neutral-400 mt-6 tracking-wide">
              Respuesta directa y asesoramiento sin compromiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
