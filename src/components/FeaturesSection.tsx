function KanbanCard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white aspect-video rounded-xl border border-charcoal-100 overflow-hidden p-3 md:p-4 shadow-sm">
        <div className="w-full h-full bg-[#FBF9F9] text-[#1B1C1C] font-['Inter'] p-3 text-left border border-black/5 rounded-xl shadow-sm overflow-x-auto">
          {/* Kanban Header / Top Controls */}
          <div className="flex gap-2 mb-3 bg-white p-2 border border-black/5 rounded-xl justify-start items-center">
            <div className="bg-black text-white text-[10px] font-bold px-3 py-1.5 rounded-lg">Painel Kanban de Hoje</div>
            <div className="text-gray-500 text-[10px] px-3 py-1.5">Histórico e Manutenção de Comandas</div>
          </div>

          {/* Search and Action Bar */}
          <div className="bg-white border border-black/5 rounded-xl p-2.5 flex gap-3 items-center mb-3">
            <div className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-[10px] text-gray-400 flex items-center gap-2">
              🔍 Buscar por código comanda, cliente ou serviço...
            </div>
            <div className="border border-gray-200 rounded-lg px-2 py-1.5 text-[10px] text-gray-700 bg-white hidden sm:block">Junho ▼</div>
            <div className="border border-gray-200 rounded-lg px-2 py-1.5 text-[10px] text-gray-700 bg-white hidden sm:block">2026 ▼</div>
            <div className="bg-black text-white text-[10px] font-bold px-4 py-1.5 rounded-lg uppercase tracking-wider whitespace-nowrap">Abrir Comanda</div>
          </div>

          {/* Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2" style={{ minWidth: 500 }}>
            {/* Coluna ABERTA */}
            <div className="bg-[#EFEDED]/40 border border-black/5 rounded-xl p-2.5 space-y-2.5">
              <div className="flex justify-between items-center text-[11px] font-bold px-1">
                <span className="flex items-center gap-1.5 text-blue-600">● ABERTA <span className="bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full text-[9px]">2</span></span>
                <span className="text-gray-700">R$ 490,00</span>
              </div>

              {/* Card Alice */}
              <div className="bg-white border border-black/5 rounded-xl p-2.5 shadow-sm space-y-1.5 text-[10px]">
                <div className="flex justify-between text-gray-400 text-[8px] font-mono"><span>::: CMD-002</span> <div className="flex gap-1">✏️ 🗑️</div></div>
                <div className="font-bold text-gray-900 text-[11px]">Alice Souza</div>
                <div className="text-gray-500 flex justify-between"><span>Coloração Raiz</span> <span className="text-gray-400">(Elza)</span></div>
                <div className="text-gray-500 flex justify-between border-b border-gray-100 pb-1"><span>Coloração Raiz</span> <span className="text-gray-400">(Elza)</span></div>
                <div className="flex justify-between font-bold text-gray-700 pt-0.5"><span>TOTAL COMANDA</span> <span className="text-[#775a19]">R$ 390,00</span></div>
                <button className="w-full bg-[#fed488]/20 border border-[#fed488] text-[#775a19] py-1.5 rounded-lg font-bold uppercase text-[8px] tracking-wider cursor-pointer">Iniciar Atendimento</button>
              </div>

              {/* Card Ricardo */}
              <div className="bg-white border border-black/5 rounded-xl p-2.5 shadow-sm space-y-1.5 text-[10px]">
                <div className="flex justify-between text-gray-400 text-[8px] font-mono"><span>::: CMD-004</span> <div className="flex gap-1">✏️ 🗑️</div></div>
                <div className="font-bold text-gray-900 text-[11px]">Ricardo Rocha</div>
                <div className="text-gray-500 flex justify-between border-b border-gray-100 pb-1"><span>Corte Masculino</span> <span className="text-gray-400">(Elza)</span></div>
                <div className="flex justify-between font-bold text-gray-700 pt-0.5"><span>TOTAL COMANDA</span> <span className="text-[#775a19]">R$ 100,00</span></div>
                <button className="w-full bg-[#fed488]/20 border border-[#fed488] text-[#775a19] py-1.5 rounded-lg font-bold uppercase text-[8px] tracking-wider cursor-pointer">Iniciar Atendimento</button>
              </div>
            </div>

            {/* Coluna EM ATENDIMENTO */}
            <div className="bg-[#EFEDED]/40 border border-black/5 rounded-xl p-2.5 space-y-2.5">
              <div className="flex justify-between items-center text-[11px] font-bold px-1">
                <span className="flex items-center gap-1.5 text-amber-500">● EM ATENDIMENTO <span className="bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full text-[9px]">1</span></span>
                <span className="text-gray-700">R$ 100,00</span>
              </div>

              {/* Card Fabiano */}
              <div className="bg-white border-2 border-emerald-500/30 rounded-xl p-2.5 shadow-sm space-y-1.5 text-[10px]">
                <div className="flex justify-between text-gray-400 text-[8px] font-mono"><span>::: CMD-0001</span> <div className="flex gap-1">✏️ 🗑️</div></div>
                <div className="font-bold text-gray-900 text-[11px]">Fabiano Santos</div>
                <div className="text-gray-500 flex justify-between border-b border-gray-100 pb-1"><span>Corte Masculino</span> <span className="text-gray-400">(Alessandra)</span></div>
                <div className="flex justify-between font-bold text-gray-700 pt-0.5"><span>TOTAL COMANDA</span> <span className="text-[#775a19]">R$ 100,00</span></div>
                <button className="w-full bg-emerald-50 border border-emerald-200 text-emerald-700 py-1.5 rounded-lg font-bold uppercase text-[8px] tracking-wider cursor-pointer">Faturar Comanda</button>
              </div>
            </div>

            {/* Coluna CONCLUÍDA */}
            <div className="bg-[#EFEDED]/40 border border-black/5 rounded-xl p-2.5 space-y-2.5">
              <div className="flex justify-between items-center text-[11px] font-bold px-1">
                <span className="flex items-center gap-1.5 text-emerald-600">● CONCLUÍDA <span className="bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full text-[9px]">1</span></span>
                <span className="text-gray-700">R$ 600,00</span>
              </div>

              {/* Card Beatriz */}
              <div className="bg-white border border-black/5 rounded-xl p-2.5 shadow-sm space-y-1.5 text-[10px]">
                <div className="border border-gray-400 rounded p-1.5 flex justify-between font-mono text-[8px] font-bold text-emerald-700 bg-emerald-50/50">
                  <span>::: CMD-003</span> <span>R$ 600,00</span>
                </div>
                <div className="font-bold text-gray-900 text-[11px]">Beatriz Paiva</div>
                <div className="grid grid-cols-3 gap-1 pt-0.5">
                  <div className="border border-gray-200 text-center py-1 rounded text-[8px] text-gray-600">✏️ Editar</div>
                  <div className="border border-red-200 text-red-600 text-center py-1 rounded text-[8px]">🗑️ Excluir</div>
                  <div className="border border-emerald-200 text-emerald-600 text-center py-1 rounded text-[8px] bg-emerald-50/30">🚀 Recibo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 className="font-serif text-[24px] leading-[1.3] font-semibold">
        Kanban de Comandas Automático
      </h3>
      <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600">
        Acompanhe cada etapa do atendimento — da recepção ao pagamento — com
        uma interface visual de colunas:{" "}
        <span className="text-charcoal-800 font-semibold">Aberta</span>,{" "}
        <span className="text-gold font-semibold">Em Atendimento</span> e{" "}
        <span className="text-emerald font-semibold">Concluída</span>.
      </p>
    </div>
  )
}

function FinanceCard() {
  return (
    <div className="flex flex-col gap-6 mt-0 md:mt-24">
      <div className="bg-white aspect-video rounded-xl border border-charcoal-100 overflow-hidden p-3 md:p-4 shadow-sm">
        <div className="w-full h-full bg-[#FBF9F9] text-[#1B1C1C] font-['Inter'] p-3 text-left border border-black/5 rounded-xl shadow-sm overflow-x-auto">
          {/* Top Finance Header */}
          <div className="bg-white border border-black/5 rounded-xl p-3 flex flex-wrap justify-between items-center mb-3 gap-2">
            <div>
              <h2 className="font-['Playfair_Display'] text-sm md:text-base font-bold text-[#1B1C1C]">Painel Financeiro & DRE</h2>
              <p className="text-[9px] text-gray-500 mt-0.5">Visão geral do faturamento, controle de fluxo de caixa por competência/caixa e DRE.</p>
            </div>
            <div className="flex gap-2 items-center text-[9px]">
              <div className="border border-black flex rounded overflow-hidden">
                <span className="bg-black text-white px-2 py-1 font-bold text-[9px]">VENCIMENTO</span>
                <span className="bg-white text-gray-700 px-2 py-1 text-[9px]">PAGAMENTO</span>
              </div>
              <div className="border border-gray-200 rounded px-2 py-1 bg-white text-[9px]">Junho ▼</div>
              <div className="border border-gray-200 rounded px-2 py-1 bg-white text-[9px]">2026 ▼</div>
            </div>
          </div>

          {/* Three Main Boxes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
            <div className="bg-white border-b-4 border-emerald-500 border border-black/5 rounded-xl p-2.5 shadow-sm flex justify-between items-start">
              <div>
                <span className="text-[8px] font-bold tracking-wider text-gray-400 uppercase block mb-0.5">Fluxo Total Recebido (Caixa)</span>
                <span className="text-sm font-bold text-emerald-600">R$ 0,00</span>
                <span className="text-[8px] text-gray-400 block mt-0.5">Receitas liquidadas dentro deste período.</span>
              </div>
              <div className="w-5 h-5 rounded bg-emerald-50 flex items-center justify-center text-emerald-500 text-[10px]">📈</div>
            </div>
            <div className="bg-white border-b-4 border-amber-500 border border-black/5 rounded-xl p-2.5 shadow-sm flex justify-between items-start">
              <div>
                <span className="text-[8px] font-bold tracking-wider text-amber-600 uppercase block mb-0.5">Contas a Receber</span>
                <span className="text-sm font-bold text-amber-700">R$ 600,00</span>
                <span className="text-[8px] text-gray-400 block mt-0.5">Lançamentos emitidos a prazo para final do mês.</span>
              </div>
              <div className="w-5 h-5 rounded bg-amber-50 flex items-center justify-center text-amber-500 text-[10px]">💼</div>
            </div>
            <div className="bg-white border-b-4 border-rose-500 border border-black/5 rounded-xl p-2.5 shadow-sm flex justify-between items-start">
              <div>
                <span className="text-[8px] font-bold tracking-wider text-rose-600 uppercase block mb-0.5">Contas a Pagar</span>
                <span className="text-sm font-bold text-rose-600">R$ 0,00</span>
                <span className="text-[8px] text-gray-400 block mt-0.5">Despesas e faturas de fornecedores pendentes.</span>
              </div>
              <div className="w-5 h-5 rounded bg-rose-50 flex items-center justify-center text-rose-500 text-[10px]">!</div>
            </div>
          </div>

          {/* Operational Sub-Menu */}
          <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 text-[9px] border-b border-gray-100">
            <span className="bg-black text-white px-3 py-1.5 rounded font-bold whitespace-nowrap">Geral & Duplicatas (Vendas a Prazo)</span>
            <span className="border border-gray-200 bg-white px-3 py-1.5 rounded whitespace-nowrap text-gray-600">Contas a Pagar</span>
            <span className="border border-gray-200 bg-white px-3 py-1.5 rounded whitespace-nowrap text-gray-600">Contas a Receber</span>
            <span className="border border-gray-200 bg-white px-3 py-1.5 rounded whitespace-nowrap text-gray-600">Apuração de Comissões</span>
            <span className="border border-gray-200 bg-white px-3 py-1.5 rounded whitespace-nowrap text-gray-600">📤 Exportar</span>
            <span className="bg-black text-white px-3 py-1.5 rounded font-bold ml-auto whitespace-nowrap">+ Lançamento</span>
          </div>

          {/* Main split content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3" style={{ minWidth: 500 }}>
            {/* Left Side: Caderno de Pendentes Table */}
            <div className="lg:col-span-2 space-y-2">
              <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-2.5 flex justify-between items-center text-[11px]">
                <div>
                  <h4 className="font-bold text-gray-900">Duplicatas em Aberto (Caderno de Pendentes)</h4>
                  <p className="text-[9px] text-gray-500">Contas a receber originárias de comanda concluída sob Duplicata/Anotação.</p>
                </div>
                <span className="bg-rose-50 text-rose-600 font-bold border border-rose-100 px-2 py-0.5 rounded-full text-[9px] whitespace-nowrap">1 Clientes Pendentes</span>
              </div>
              <div className="bg-white border border-black/5 rounded-xl overflow-hidden shadow-sm text-[9px]">
                <div className="grid grid-cols-5 bg-gray-50 p-2 font-bold text-gray-400 border-b border-gray-100 uppercase tracking-wider text-[8px]">
                  <span>Cliente</span>
                  <span className="col-span-2">Procedimentos</span>
                  <span>Valor Duplicata</span>
                  <span className="text-center">Ação</span>
                </div>
                <div className="grid grid-cols-5 p-2.5 items-center border-b border-gray-50">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-900">Beatriz Paiva</span>
                    <span className="text-[8px] text-gray-400">(11) 94332-6677</span>
                  </div>
                  <div className="col-span-2 text-gray-600">Luzes M + Reconstrução M</div>
                  <div className="font-bold text-[#775a19]">R$ 600,00</div>
                  <div className="text-center">
                    <button className="bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold px-2.5 py-1 rounded-md text-[8px] cursor-pointer">Dar Baixa</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Quick Metrics Sidebar */}
            <div className="space-y-2">
              <div className="bg-[#1A1A1A] text-white p-3 rounded-xl relative overflow-hidden">
                <h4 className="font-['Playfair_Display'] text-[11px] font-bold text-amber-400">Apuração do Mês atual</h4>
                <p className="text-[8px] text-white/60 mt-1">O faturamento operacional bruto atingiu o patamar esperado de metas.</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[8px] text-white/50">Porcentagem de Liquidez (Caixa)</span>
                  <span className="text-xl font-bold font-mono text-white/20">0%</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[5%]" />
                </div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-2.5 shadow-sm text-[9px] space-y-1.5">
                <span className="font-bold text-gray-400 uppercase tracking-wider text-[8px] block mb-1">Serviços Populares</span>
                <div className="flex justify-between"><span>Corte Feminino</span> <span className="font-bold text-[#775a19]">42% faturamento</span></div>
                <div className="flex justify-between"><span>Coloração Premium</span> <span className="font-bold text-[#775a19]">28% faturamento</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 className="font-serif text-[24px] leading-[1.3] font-semibold">
        Painel Financeiro & DRE
      </h3>
      <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600">
        Fluxo de caixa projetado e realizado, contas a receber e duplicatas em
        aberto. Saiba exatamente o quanto seu salão lucrou hoje, nesta semana
        ou no mês.
      </p>
    </div>
  )
}

function GatewayCard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white aspect-video rounded-xl border border-charcoal-100 flex items-center justify-center overflow-hidden p-6 relative">
        <span className="absolute top-3 right-3 bg-emerald text-white text-[9px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full">
          Taxa 0% para o Salão
        </span>
        <div className="w-full h-full flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[32px] text-emerald">
              qr_code_scanner
            </span>
            <span className="font-sans text-[16px] font-semibold">Pix</span>
          </div>
          <div className="w-32 h-32 bg-charcoal-50 rounded-lg flex items-center justify-center border-2 border-dashed border-emerald/30">
            <span className="material-symbols-outlined text-[48px] text-charcoal-300">
              QR_code
            </span>
          </div>
          <span className="font-sans text-[10px] text-charcoal-400 uppercase tracking-[0.1em] font-semibold">
            Pix QR Code do Seu Banco
          </span>
        </div>
      </div>
      <h3 className="font-serif text-[24px] leading-[1.3] font-semibold">
        Pix com Tarifa Zero
      </h3>
      <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600">
        Checkout inteligente que gera o QR Code do valor exato da comanda
        usando sua chave Pix. Receba direto na sua conta, elimine custos
        operacionais com gateways e dê baixa no atendimento na mesma hora.
      </p>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section className="py-32 bg-white px-[20px] md:px-[64px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <KanbanCard />
          <FinanceCard />
          <GatewayCard />
        </div>
      </div>
    </section>
  )
}
