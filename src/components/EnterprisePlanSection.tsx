export default function EnterprisePlanSection() {
  return (
    <section id="planos" className="py-32 px-[20px] md:px-[64px] bg-graphite text-white">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-gold mb-4 block">
              Escalabilidade
            </span>
            <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[48px] md:leading-[1.1] mb-8">
              Investimento que acompanha seu crescimento.
            </h2>
            <p className="font-sans text-[16px] leading-[1.6] text-white/70 mb-8 max-w-lg">
              Nossa precificação é dinâmica e baseada no volume de faturamento
              e número de profissionais. Garanta o melhor ROI para o seu modelo
              de negócio.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">
                  check
                </span>
                <span className="font-sans text-[14px]">
                  Suporte VIP via WhatsApp
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">
                  check
                </span>
                <span className="font-sans text-[14px]">
                  Implementação assistida (Onboarding)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gold">
                  check
                </span>
                <span className="font-sans text-[14px]">
                  Migração de dados inclusa
                </span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md">
            <div className="bg-white text-graphite p-12 rounded-lg text-center border-t-4 border-gold">
              <h3 className="font-serif text-[24px] leading-[1.3] font-semibold mb-2">
                Plano Mensal
              </h3>
              <p className="font-sans text-[14px] text-charcoal-600 mb-8">
                Solução completa para o seu salão
              </p>

              <div className="mb-6 p-6 bg-cream rounded-lg">
                <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] block mb-2">
                  A partir de
                </span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-sans text-[20px] font-semibold">
                    R$
                  </span>
                  <span className="font-serif text-[56px] font-bold tracking-[-0.02em]">
                    120
                  </span>
                  <span className="font-sans text-[14px] text-charcoal-400 font-medium self-end mb-2">
                    /mês
                  </span>
                </div>
              </div>

              <p className="font-sans text-[13px] text-charcoal-600 mb-8 leading-relaxed">
                Incluso no pacote inicial: 1 Administrador + 5 logins para
                Profissionais Síncronos. Para pacotes com mais licenças ou
                salões adicionais, entre em contato.
              </p>

              <a
                href="https://wa.me/5581999982848?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Gestão%20Modello%20e%20valores%20para%20licenças%20adicionais."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-graphite text-white py-5 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] hover:opacity-90 transition-opacity"
              >
                Falar com um Especialista
              </a>

              <p className="font-sans text-[13px] text-charcoal-400 mt-6 italic">
                Sem fidelidade, cancele quando quiser.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
