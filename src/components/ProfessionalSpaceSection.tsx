export default function ProfessionalSpaceSection() {
  return (
    <section className="w-full py-16 bg-[#faf8f5] text-[#1e1e1e] font-sans antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TEXTO DE INTRODUÇÃO DA SEÇÃO */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1c1c1c] tracking-tight mb-4">
            Transparência total para sua equipe parceira.
          </h2>
          <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
            Seus profissionais contam com um acesso restrito e síncrono. Eles acompanham o próprio 
            desempenho, o faturamento gerado e o extrato de comissões em tempo real, eliminando 
            discussões e erros de fechamento.
          </p>
        </div>

        {/* MOCKUP REAL DA ÁREA DO PROFISSIONAL */}
        <div className="w-full bg-[#fdfbf7] rounded-xl shadow-md border border-[#eaddcd] overflow-hidden">
          
          {/* Top Bar */}
          <div className="w-full bg-white border-b border-[#f0ebd8] px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Mini Logo Simulada */}
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-[#6b4c7c] to-[#a380b8] flex items-center justify-center text-white font-bold text-xs">
                M
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1c1c1c] tracking-wide">Deda e Elza Ltda</h4>
                <p className="text-[10px] text-[#6b4c7c] font-bold uppercase tracking-wider">Área do Profissional</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-right sm:text-right">
              <div className="text-xs">
                <span className="font-bold text-[#1c1c1c] block">Elza Salviano</span>
                <span className="text-[#666666] block text-[11px]">OUTROS • TEL: </span><span className="text-[#666666] text-[11px] blur-[3px] select-none">(81) 98738-7343</span>
              </div>
              <button className="text-xs font-semibold text-[#c8374d] border border-[#f5d6da] bg-[#fff5f6] px-3 py-1.5 rounded-full hover:bg-[#fbdad3] transition-colors">
                Sair da conta
              </button>
            </div>
          </div>

          {/* Header Interno de Filtros */}
          <div className="px-6 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#1c1c1c]">Painel de Comissões</h3>
              <p className="text-xs text-[#666666] mt-1">Acompanhe seu desempenho de atendimentos e comissões provisionadas.</p>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex flex-col w-1/2 sm:w-28">
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#999999] mb-1">Mês</label>
                <select className="bg-white border border-[#dcd6cd] rounded px-2 py-1.5 text-xs font-medium text-[#1c1c1c] focus:outline-none focus:border-[#967d59]">
                  <option>Junho</option>
                </select>
              </div>
              <div className="flex flex-col w-1/2 sm:w-28">
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#999999] mb-1">Ano</label>
                <select className="bg-white border border-[#dcd6cd] rounded px-2 py-1.5 text-xs font-medium text-[#1c1c1c] focus:outline-none focus:border-[#967d59]">
                  <option>2026</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid Principal: Indicadores + Gráfico */}
          <div className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-4 gap-4">
            
            {/* Card 1: Total de Serviços */}
            <div className="bg-white rounded-xl border border-[#ede9e2] p-6 flex flex-col justify-between items-center text-center h-44">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#967d59] flex items-center gap-1">
                ✂ TOTAL DE SERVIÇOS
              </span>
              <span className="text-5xl font-serif font-bold text-[#1c1c1c]">3</span>
              <span className="text-[11px] text-[#777777]">Atendimentos no período de Junho</span>
            </div>

            {/* Card 2: Faturamento Gerado */}
            <div className="bg-white rounded-xl border border-[#ede9e2] p-6 flex flex-col justify-between items-center text-center h-44">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666]">
                FATURAMENTO GERADO
              </span>
              <span className="text-3xl font-serif font-bold text-[#1c1c1c]">R$ 490,00</span>
              <span className="text-[11px] text-[#777777]">Valor comanda integral pré-comissão</span>
            </div>

            {/* Card 3: Sua Comissão Líquida */}
            <div className="bg-white rounded-xl border border-[#ede9e2] p-6 flex flex-col justify-between items-center text-center h-44">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#967d59] flex items-center gap-1">
                🔒 SUA COMISSÃO LÍQUIDA
              </span>
              <span className="text-3xl font-serif font-bold text-[#967d59]">R$ 234,43</span>
              <span className="text-[11px] text-[#777777]">Taxa de repasse direto: 50%</span>
            </div>

            {/* Card 4: Mix de Serviços (Gráfico) */}
            <div className="bg-white rounded-xl border border-[#ede9e2] p-4 flex flex-col justify-between h-44">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#967d59]">
                MIX DE SERVIÇOS
              </span>
              
              <div className="flex items-center justify-around gap-2 my-2">
                {/* Donut Chart Simulado em CSS puro */}
                <div className="relative w-16 h-16 rounded-full flex items-center justify-center" style={{ background: 'conic-gradient(#5c462b 0% 67%, #1c1c1c 67% 100%)' }}>
                  <div className="absolute w-12 h-12 rounded-full bg-white flex flex-col items-center justify-center text-center">
                    <span className="text-[7px] uppercase tracking-wider text-[#999999] font-bold">TOP</span>
                    <span className="text-[9px] font-bold text-[#1c1c1c] -mt-0.5">Coloração</span>
                  </div>
                </div>
                
                {/* Legendas */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#1c1c1c]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#5c462b]"></span>
                    <span>Coloração (67%)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#1c1c1c]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1c1c1c]"></span>
                    <span>Corte (33%)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Tabela Inferior: Relação de Serviços */}
          <div className="px-6 pb-6">
            <div className="bg-white rounded-xl border border-[#ede9e2] overflow-hidden">
              
              {/* Header da Tabela */}
              <div className="px-4 py-3 bg-[#faf8f5] border-b border-[#ede9e2] flex justify-between items-center">
                <h4 className="text-xs font-bold text-[#1c1c1c] tracking-wide uppercase">Relação de Serviços Executados</h4>
                <span className="text-[10px] font-bold tracking-wider text-[#666666] uppercase">3 Atendimentos Concluídos</span>
              </div>
              
              {/* Info complementar do extrato */}
              <div className="px-4 py-2 bg-[#fdfbf7] text-[11px] text-[#888888] border-b border-[#ede9e2]">
                Extrato de recebidos do profissional de acordo com as comandas dadas como concluídas.
              </div>

              {/* Wrapper de Overflow para Mobile */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#fdfbf7] text-[10px] uppercase font-bold tracking-wider text-[#888888] border-b border-[#ede9e2]">
                      <th className="px-4 py-3">Data Lanc.</th>
                      <th className="px-4 py-3">Código da Comanda</th>
                      <th className="px-4 py-3">Cliente</th>
                      <th className="px-4 py-3">Serviço Prestado</th>
                      <th className="px-4 py-3">Valor do Serviço</th>
                      <th className="px-4 py-3 text-center">Status</th>
                      <th className="px-4 py-3 text-right">Sua Comissão</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f2eee7] text-xs text-[#1c1c1c]">
                    
                    {/* Linha 1 */}
                    <tr className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-4 py-4.5 text-[#888888] font-medium">10/06/2026</td>
                      <td className="px-4 py-4.5">
                        <span className="bg-[#f0ebd8] text-[#5c462b] font-mono text-[10px] px-1.5 py-0.5 rounded font-bold">CMD-002</span>
                      </td>
                      <td className="px-4 py-4.5 font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#f3ede2] text-[#967d59] flex items-center justify-center text-[10px] font-bold">AL</span>
                          Alice Souza
                        </div>
                      </td>
                      <td className="px-4 py-4.5 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-3.5 rounded-sm bg-[#5c462b]"></span>
                        Coloração Raiz
                      </td>
                      <td className="px-4 py-4.5 font-bold">R$ 180,00</td>
                      <td className="px-4 py-4.5 text-center">
                        <span className="bg-[#fef9e7] text-[#967d59] border border-[#fbe9b9] text-[10px] font-bold px-2.5 py-0.5 rounded-full">Pendente</span>
                      </td>
                      <td className="px-4 py-4.5 text-right font-bold text-[#967d59]">R$ 85,70</td>
                    </tr>

                    {/* Linha 2 */}
                    <tr className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-4 py-4.5 text-[#888888] font-medium">10/06/2026</td>
                      <td className="px-4 py-4.5">
                        <span className="bg-[#f0ebd8] text-[#5c462b] font-mono text-[10px] px-1.5 py-0.5 rounded font-bold">CMD-002</span>
                      </td>
                      <td className="px-4 py-4.5 font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#f3ede2] text-[#967d59] flex items-center justify-center text-[10px] font-bold">AL</span>
                          Alice Souza
                        </div>
                      </td>
                      <td className="px-4 py-4.5 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-3.5 rounded-sm bg-[#5c462b]"></span>
                        Coloração Raiz
                      </td>
                      <td className="px-4 py-4.5 font-bold">R$ 210,00</td>
                      <td className="px-4 py-4.5 text-center">
                        <span className="bg-[#fef9e7] text-[#967d59] border border-[#fbe9b9] text-[10px] font-bold px-2.5 py-0.5 rounded-full">Pendente</span>
                      </td>
                      <td className="px-4 py-4.5 text-right font-bold text-[#967d59]">R$ 99,98</td>
                    </tr>

                    {/* Linha 3 */}
                    <tr className="hover:bg-[#faf8f5] transition-colors">
                      <td className="px-4 py-4.5 text-[#888888] font-medium">10/06/2026</td>
                      <td className="px-4 py-4.5">
                        <span className="bg-[#f0ebd8] text-[#5c462b] font-mono text-[10px] px-1.5 py-0.5 rounded font-bold">CMD-004</span>
                      </td>
                      <td className="px-4 py-4.5 font-bold">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-[#f3ede2] text-[#967d59] flex items-center justify-center text-[10px] font-bold">RI</span>
                          Ricardo Rocha
                        </div>
                      </td>
                      <td className="px-4 py-4.5 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-3.5 rounded-sm bg-[#5c462b]"></span>
                        Corte Masculino
                      </td>
                      <td className="px-4 py-4.5 font-bold">R$ 100,00</td>
                      <td className="px-4 py-4.5 text-center">
                        <span className="bg-[#fef9e7] text-[#967d59] border border-[#fbe9b9] text-[10px] font-bold px-2.5 py-0.5 rounded-full">Pendente</span>
                      </td>
                      <td className="px-4 py-4.5 text-right font-bold text-[#967d59]">R$ 48,75</td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Footer interno sutil e síncrono */}
          <div className="w-full bg-[#faf8f5] border-t border-[#ede9e2] px-6 py-3 text-center text-[10px] text-[#999999]">
            © 2026 Gestão Modello • Todos os dados síncronos e processados • Desenvolvido para a Excelência em Gestão
          </div>

        </div>

      </div>
    </section>
  )
}
