const appointments = [
  {
    time: "10:00 • 10/06/2026",
    value: "R$ 500,00",
    client: "Alice Souza",
    phone: "(11) 96554-3322",
    services: ["Moreno Iluminado (P, M e G) (R$ 500,00)"],
  },
  {
    time: "10:00 • 10/06/2026",
    value: "R$ 290,00",
    client: "Mariana Costa",
    phone: "(11) 97722-1144",
    services: [
      "Escova & Hidratação Modello (R$ 240,00)",
      "Esmaltação - Pés (R$ 25,00)",
      "Esmaltação - Mãos (R$ 25,00)",
    ],
  },
  {
    time: "10:00 • 10/06/2026",
    value: "R$ 500,00",
    client: "Isadora Mendonça",
    phone: "(11) 98872-4431",
    services: ["Escova Progressiva Sem Formol (Médio) (R$ 500,00)"],
  },
  {
    time: "14:00 • 10/06/2026",
    value: "R$ 150,00",
    client: "Beatriz Paiva",
    phone: "(11) 94332-6677",
    services: ["Maquiagem Especial (R$ 150,00)"],
  },
]

export default function ScheduleSection() {
  return (
    <section className="w-full py-16 bg-[#FBF9F9] text-[#1B1C1C] font-sans antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TEXTO DE INTRODUÇÃO DA SEÇÃO DA AGENDA */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B1C1C] tracking-tight mb-4">
            Agendas e Horários Inteligentes
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Gerencie a fila de agendamentos com extrema fluidez e converta
            reservas para comandas instantaneamente, integrando o atendimento
            ao caixa em um clique.
          </p>
        </div>

        {/* CONTAINER PRINCIPAL DO INTERFACE DO APP */}
        <div className="w-full bg-[#FBF9F9] p-2 md:p-6 rounded-xl border border-black/5">
          {/* Header Superior Interno */}
          <div className="bg-white border border-black/5 rounded-xl p-5 flex justify-between items-center mb-6 shadow-sm">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1B1C1C]">
                Agendas e Horários
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Gerencie a fila de agendamentos e converta reservas para
                comandas instantaneamente.
              </p>
            </div>
            <button className="bg-black text-white text-xs font-bold px-5 py-2.5 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity uppercase tracking-wider cursor-pointer">
              <span>📅</span> Agendar Horário
            </button>
          </div>

          {/* Grid de Cards de Agendamento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((appt, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5 flex flex-col justify-between shadow-sm min-h-[280px]"
              >
                {/* Top Info Card (Hora e Valor) */}
                <div>
                  <div className="flex justify-between items-center border-b border-gray-50 pb-3 mb-3">
                    <span className="bg-gray-100 text-[#1B1C1C] font-medium text-[11px] px-2.5 py-1 rounded-full flex items-center gap-1">
                      🕒 {appt.time}
                    </span>
                    <span className="text-xs font-bold text-gray-900">
                      {appt.value}
                    </span>
                  </div>

                  {/* Dados do Cliente */}
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-gray-900">
                      {appt.client}
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {appt.phone}
                    </p>
                  </div>

                  {/* Linha Pontilhada de Divisão */}
                  <div className="w-full border-b border-dashed border-gray-300 my-3" />

                  {/* Lista de Serviços Solicitados */}
                  <div className="space-y-2 mt-3">
                    {appt.services.map((service, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-gray-700 flex items-start gap-2 leading-relaxed"
                      >
                        <span className="text-[#775a19] mt-0.5">✂</span>
                        <span>{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer do Card (Ações) */}
                <div className="flex gap-2 mt-6 border-t border-gray-50 pt-4">
                  <button className="flex-1 bg-[#059669]/5 border border-[#059669]/20 text-[#059669] text-xs font-bold py-2.5 rounded-xl hover:bg-[#059669]/10 transition-colors text-center cursor-pointer">
                    Gerar Comanda
                  </button>
                  <button className="border border-gray-200 text-gray-500 p-2.5 rounded-xl bg-white hover:bg-gray-50 transition-colors flex items-center justify-center w-10 h-10 cursor-pointer">
                    ✏️
                  </button>
                  <button className="border border-red-100 text-red-500 p-2.5 rounded-xl bg-red-50/20 hover:bg-red-50 transition-colors flex items-center justify-center w-10 h-10 cursor-pointer">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
