interface Step {
  number: string;
  title: string;
  description: string;
  detail: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Hablamos",
    description: "Nos contás qué hace tu negocio y qué necesitás.",
    detail: "Relevamos tu actividad, objetivos y estilo deseado.",
  },
  {
    number: "02",
    title: "Diseñamos",
    description: "Construimos una propuesta visual adaptada a tu marca.",
    detail: "Desarrollamos una estructura clara, moderna y de alto impacto.",
  },
  {
    number: "03",
    title: "Publicamos",
    description: "Revisamos el resultado y dejamos tu web online.",
    detail: "Ajustamos los últimos detalles y conectamos tu dominio.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 md:py-32 relative scroll-mt-12">
      {/* Background divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-blue-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span className="tracking-wide uppercase font-semibold">Proceso</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
            Simple y directo.
          </h2>
          <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed">
            Sin burocracia ni procesos complicados. Tres etapas claras para tener
            tu web lista.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 sm:p-10 rounded-2xl md:rounded-3xl bg-[#0e1118]/60 border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Step Number Tag */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl sm:text-4xl font-mono font-bold text-white/20 group-hover:text-blue-400/80 transition-colors duration-300">
                    {step.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-neutral-700 group-hover:bg-blue-500 transition-colors" />
                </div>

                {/* Step Title */}
                <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
                  {step.title}
                </h3>

                {/* Main Instruction Text */}
                <p className="text-neutral-200 text-base leading-relaxed mb-4">
                  &ldquo;{step.description}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.05] mt-6">
                <p className="text-xs text-neutral-400 leading-normal">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
