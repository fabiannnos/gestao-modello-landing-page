import { useState } from "react"

function Modal({
  type,
  onClose,
}: {
  type: "trial" | "demo"
  onClose: () => void
}) {
  const isTrial = type === "trial"
  const whatsappUrl = isTrial
    ? "https://wa.me/5581999982848?text=Olá!%20Gostaria%20de%20solicitar%20um%20teste%20grátis%20do%20Gestão%20Modello."
    : "https://wa.me/5581999982848?text=Olá!%20Gostaria%20de%20agendar%20uma%20demonstração%20do%20Gestão%20Modello."

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-[20px]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-8 md:p-10 max-w-md w-full shadow-xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="material-symbols-outlined text-[40px] text-gold mb-4 block">
          {isTrial ? "science" : "visibility"}
        </span>

        <h3 className="font-serif text-[22px] font-semibold text-graphite mb-3">
          {isTrial
            ? "Testes Grátis Suspensos"
            : "Demonstração sob Consulta"}
        </h3>

        <p className="font-sans text-[14px] leading-[1.6] text-charcoal-600 mb-6">
          {isTrial
            ? "No momento os testes gratuitos estão temporariamente suspensos. Clique no botão abaixo para solicitar via WhatsApp e analisaremos seu caso."
            : "As demonstrações são realizadas por um consultor. Clique no botão abaixo para solicitar via WhatsApp e agendaremos o melhor horário para você."}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full bg-graphite text-white py-3.5 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] mb-3 hover:opacity-90 transition-opacity"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          {isTrial ? "Solicitar Teste Grátis" : "Solicitar Demonstração"}
        </a>

        <button
          onClick={onClose}
          className="font-sans text-[12px] text-charcoal-400 hover:text-graphite transition-colors underline cursor-pointer"
        >
          Voltar
        </button>
      </div>
    </div>
  )
}

export default function HeroSection() {
  const [modalType, setModalType] = useState<"trial" | "demo" | null>(null)

  return (
    <section className="relative overflow-hidden px-[20px] md:px-[64px] pt-20 pb-32">
      {modalType && (
        <Modal type={modalType} onClose={() => setModalType(null)} />
      )}

      <div className="mx-auto flex max-w-[1280px] flex-col items-center text-center">
        <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-6">
          Minimalismo & Precisão
        </span>

        <h1 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[48px] md:leading-[1.1] md:tracking-[-0.02em] max-w-4xl mb-8 text-graphite">
          A gestão do seu salão em alta definição.
        </h1>

        <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600 max-w-2xl mb-12">
          Sofisticação e controle total em uma única plataforma. Esqueça
          planilhas e comandas perdidas. Controle agendamentos, comissões
          profissionais e faturamento com zero complicação.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <button
            onClick={() => setModalType("trial")}
            className="cursor-pointer bg-graphite text-white px-10 py-4 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-all hover:scale-[1.02]"
          >
            Começar Teste Grátis
          </button>
          <button
            onClick={() => setModalType("demo")}
            className="cursor-pointer bg-transparent border border-graphite text-graphite px-10 py-4 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] transition-all hover:bg-charcoal-50"
          >
            Ver Demonstração
          </button>
        </div>

        <div className="w-full relative max-w-5xl mx-auto rounded-xl overflow-hidden bg-white shadow-[0px_20px_40px_rgba(0,0,0,0.04)] border border-charcoal-100">
          <div className="h-10 bg-[#f5f3f3] border-b border-charcoal-100 flex items-center px-4 gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ba1a1a]/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#c5a059]/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#059669]/30" />
            <div className="ml-4 font-sans text-[10px] text-charcoal-400 uppercase tracking-[0.05em] font-semibold">
              Dashboard — Gestão Modello
            </div>
          </div>
          <div className="w-full bg-[#FBF9F9] text-[#1B1C1C] font-['Inter'] p-3 md:p-5 text-left text-[14px]">
            {/* Top Header Card */}
            <div className="bg-white border border-black/5 rounded-xl p-4 flex justify-between items-center mb-4 shadow-sm">
              <div>
                <h2 className="font-['Playfair_Display'] text-lg md:text-xl font-bold text-[#1B1C1C]">Dashboard Administrativo</h2>
                <p className="text-[11px] text-gray-500 mt-1">Visão geral do faturamento do salão, contas em aberto, serviços e repasses de comissão.</p>
              </div>
              <div className="hidden sm:flex gap-2">
                <div className="border border-gray-200 rounded px-3 py-1 text-[11px] bg-white flex items-center gap-2 text-gray-700">Junho <span className="text-[10px]">▼</span></div>
                <div className="border border-gray-200 rounded px-3 py-1 text-[11px] bg-white flex items-center gap-2 text-gray-700">2026 <span className="text-[10px]">▼</span></div>
              </div>
            </div>

            {/* KPI Grid (4 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              <div className="bg-white border border-black/5 rounded-xl p-3 flex justify-between items-start shadow-sm">
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-red-600 uppercase block mb-1">Contas a Pagar em Aberto</span>
                  <span className="text-lg font-bold text-red-600">R$ 0,00</span>
                  <span className="text-[10px] text-gray-400 block mt-1">0 lançamentos pendentes</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center text-red-500 font-bold text-sm">!</div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-3 flex justify-between items-start shadow-sm">
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-blue-600 uppercase block mb-1">Duplicatas a Receber</span>
                  <span className="text-lg font-bold text-blue-600">R$ 600,00</span>
                  <span className="text-[10px] text-blue-400 block mt-1">1 faturamento pendente</span>
                </div>
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 text-[11px]">📄</div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-3 flex justify-between items-start shadow-sm">
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-gray-500 uppercase block mb-1">Faturamento Bruto</span>
                  <span className="text-lg font-bold text-gray-900">R$ 600,00</span>
                  <span className="text-[10px] text-gray-400 block mt-1">À Vista: R$ 0,00 | Duplicatas: R$ 600,00</span>
                </div>
                <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 text-[11px]">📈</div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-3 flex justify-between items-start shadow-sm">
                <div>
                  <span className="text-[9px] font-bold tracking-wider text-emerald-600 uppercase block mb-1">Resultado Caixa (Mês)</span>
                  <span className="text-lg font-bold text-emerald-600">R$ 0,00</span>
                  <span className="text-[10px] text-gray-400 block mt-1">Recebido à Vista - Despesas Pagas</span>
                </div>
                <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500 text-[11px]">✓</div>
              </div>
            </div>

            {/* Main Line Chart Card */}
            <div className="bg-white border border-black/5 rounded-xl p-4 mb-4 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold tracking-wider text-[#775a19] uppercase">Evolução de Fluxo de Caixa Diário (Última Semana)</span>
                <span className="text-[9px] text-gray-400">Visão Semanal de Caixa</span>
              </div>
              <div className="w-full h-36 md:h-40 relative">
                <svg className="w-full h-full" viewBox="0 0 800 140" preserveAspectRatio="xMidYMid meet">
                  <line x1="0" y1="20" x2="800" y2="20" stroke="#f0f0f0" strokeWidth="1" />
                  <line x1="0" y1="55" x2="800" y2="55" stroke="#f0f0f0" strokeWidth="1" />
                  <line x1="0" y1="90" x2="800" y2="90" stroke="#f0f0f0" strokeWidth="1" />
                  <line x1="0" y1="125" x2="800" y2="125" stroke="#e0dcd8" strokeWidth="1.5" />
                  <text x="5" y="24" className="text-[8px] fill-gray-400">R$1200</text>
                  <text x="5" y="59" className="text-[8px] fill-gray-400">R$600</text>
                  <text x="5" y="94" className="text-[8px] fill-gray-400">R$300</text>
                  <text x="5" y="132" className="text-[8px] fill-gray-400">R$0</text>
                  <g className="text-[8px] fill-gray-400" transform="translate(0, 140)">
                    <text x="40">03/06</text><text x="160">04/06</text><text x="280">05/06</text>
                    <text x="400">06/06</text><text x="520">07/06</text><text x="640">08/06</text>
                    <text x="750">09/06</text>
                  </g>
                  <path d="M 40,125 L 160,125 L 280,125 L 400,125 L 520,125 L 640,125 L 760,125" fill="none" stroke="#c07d65" strokeWidth="2" />
                  <path d="M 40,125 L 160,125 L 280,125 L 400,125 L 520,125 L 640,125 Q 700,115 760,22" fill="none" stroke="#C5A059" strokeWidth="2" />
                  <circle cx="760" cy="22" r="3.5" fill="white" stroke="#C5A059" strokeWidth="2" />
                  <circle cx="640" cy="125" r="2.5" fill="white" stroke="#c07d65" strokeWidth="2" />
                </svg>
              </div>
              <div className="flex justify-center gap-4 text-[9px] mt-1 font-bold text-gray-500">
                <span className="flex items-center gap-1"><span className="text-[#c07d65]">▬</span> Despesa (R$)</span>
                <span className="flex items-center gap-1"><span className="text-[#C5A059]">▬</span> Faturamento (R$)</span>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-black/5 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">Principais Serviços</span>
                  <span className="text-[9px] text-gray-400">Volumetria</span>
                </div>
                <div className="flex justify-center items-center h-24">
                  <div className="w-20 h-20 rounded-full border-[6px] border-t-blue-500 border-b-emerald-400 border-l-transparent border-r-transparent rotate-45" />
                </div>
                <div className="text-[10px] space-y-1 text-gray-700 mt-2">
                  <div className="flex justify-between"><span>● Luzes M</span> <span className="font-bold">1 atendimentos</span></div>
                  <div className="flex justify-between"><span>● Reconstrução M</span> <span className="font-bold">1 atendimentos</span></div>
                </div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">Formas de Pagamento</span>
                  <span className="text-[9px] text-gray-400">Receitas Faturadas</span>
                </div>
                <div className="flex justify-center items-center h-24">
                  <div className="w-20 h-20 rounded-full border-[6px] border-[#d48c4e]" />
                </div>
                <div className="flex justify-between text-[10px] text-gray-700 mt-3 border-t border-gray-100 pt-2">
                  <span>● Caderno/Duplicata</span>
                  <span className="font-bold">R$ 600,00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
