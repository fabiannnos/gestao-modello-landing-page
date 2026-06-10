export default function TaxConfigSection() {
  return (
    <section className="py-32 px-[20px] md:px-[64px] bg-cream">
      <div className="mx-auto max-w-[1280px]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-4 block">
              Transparência Total
            </span>
            <h2 className="font-serif text-[32px] leading-[1.2] font-semibold mb-6">
              Taxas de Cartão Customizadas
            </h2>
            <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600 max-w-3xl mx-auto">
              Configure taxas diferentes por bandeira e parcelamento,
              exatamente como na sua maquininha. Os valores exibidos abaixo são
              ilustrativos — os reais são definidos no ambiente seguro do
              sistema.
            </p>
          </div>

          <div className="w-full bg-[#FBF9F9] text-[#1B1C1C] font-['Inter'] p-4 md:p-6 text-left border border-black/5 rounded-xl shadow-sm overflow-x-auto">
            {/* Sub-menu de Configurações do Salão */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 text-[11px] border-b border-gray-100">
              <span className="border border-gray-200 bg-white px-3 py-1.5 rounded-lg text-gray-600 font-medium whitespace-nowrap">
                Colaboradores
              </span>
              <span className="border border-gray-200 bg-white px-3 py-1.5 rounded-lg text-gray-600 font-medium whitespace-nowrap">
                Serviços do Salão
              </span>
              <span className="border border-gray-200 bg-white px-3 py-1.5 rounded-lg text-gray-600 font-medium whitespace-nowrap">
                Produtos e Estoque
              </span>
              <span className="border border-gray-200 bg-white px-3 py-1.5 rounded-lg text-gray-600 font-medium whitespace-nowrap">
                Clientes
              </span>
              <span className="bg-black text-white px-4 py-1.5 rounded-lg font-bold flex items-center gap-1 whitespace-nowrap">
                💳 Taxas de Cartão
              </span>
              <span className="bg-black text-white px-3 py-1.5 rounded-lg font-bold ml-auto whitespace-nowrap">
                + Cadastrar Novo
              </span>
            </div>

            {/* Header explicativo comercial */}
            <div className="mb-6 bg-white p-4 border border-black/5 rounded-xl shadow-sm">
              <h4 className="font-['Playfair_Display'] text-base font-bold text-gray-950 mb-1">
                Configuração de Taxas Inteligente
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Configure taxas diferentes por bandeira e parcelamento,
                exatamente como na sua maquininha. Os valores exibidos abaixo
                são ilustrativos — os reais são definidos no ambiente seguro do
                sistema.
              </p>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-start gap-2.5 text-xs text-emerald-700 bg-emerald-50/40 p-2.5 rounded-lg border border-emerald-100/50">
                <span className="mt-0.5">💡</span>
                <p className="font-medium leading-relaxed">
                  <strong>Gestão de Repasse Avançada:</strong> O Modello dá
                  controle total sobre as suas margens. Você decide se o salão
                  assume o custo do cartão ou se desconta do profissional
                  parceiro. Configure o abatimento automático em{" "}
                  <strong>0%, 50% ou 100% da taxa</strong> diretamente no
                  cálculo da comissão.
                </p>
              </div>
            </div>

            {/* Tabela de Credenciadoras */}
            <div className="bg-white border border-black/5 rounded-xl shadow-sm text-[10px] overflow-hidden">
              {/* Headings */}
              <div className="grid grid-cols-6 bg-gray-50 p-3 font-bold text-gray-400 border-b border-gray-100 uppercase tracking-wider text-[9px]">
                <span className="col-span-1.5">
                  Credenciadora / Administradora
                </span>
                <span className="text-center">Status</span>
                <span className="col-span-1.5">Taxas Ativas (Débito)</span>
                <span className="col-span-2">Taxas Ativas (Crédito)</span>
                <span className="text-center">Ações</span>
              </div>

              {/* Linha Minizinha */}
              <div className="grid grid-cols-6 p-4 items-center border-b border-gray-50 bg-white">
                <div className="font-bold text-gray-900 text-xs">
                  Minizinha
                </div>
                <div className="text-center">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[9px] font-bold">
                    Ativo
                  </span>
                </div>
                <div className="col-span-1.5 flex flex-wrap gap-1.5 pr-2">
                  {["Visa", "Mastercard", "Elo", "Amex", "Hipercard", "Outros"].map(
                    (b, i) => (
                      <span
                        key={i}
                        className="bg-blue-50 border border-blue-200 text-blue-700 px-1.5 py-0.5 rounded font-mono font-medium whitespace-nowrap"
                      >
                        {b}: <span className="blur-[3px] select-none">1.50%</span>
                      </span>
                    ),
                  )}
                </div>
                <div className="col-span-2 flex flex-wrap gap-1.5 pr-2">
                  {[
                    "Visa 1x",
                    "Visa 2x",
                    "Visa 3x",
                    "Mastercard 1x",
                    "Mastercard 2x",
                    "Mastercard 3x",
                    "Elo 1x",
                    "Elo 2x",
                    "Elo 3x",
                    "Amex 1x",
                    "Amex 2x",
                    "Hipercard 1x",
                    "Outros 1x",
                  ].map((b, i) => (
                    <span
                      key={i}
                      className="bg-purple-50 border border-purple-200 text-purple-700 px-1.5 py-0.5 rounded font-mono font-medium whitespace-nowrap"
                    >
                      {b}: <span className="blur-[3px] select-none">3.50%</span>
                    </span>
                  ))}
                </div>
                <div className="text-center flex justify-center gap-1.5">
                  <button className="border border-gray-300 text-gray-700 font-bold px-2 py-1 rounded bg-white shadow-sm cursor-pointer">
                    ✏️ Editar
                  </button>
                  <button className="border border-red-200 text-red-600 px-2 py-1 rounded bg-red-50/30 cursor-pointer">
                    Remover
                  </button>
                </div>
              </div>

              {/* Linha Mercado Pago */}
              <div className="grid grid-cols-6 p-4 items-center bg-white">
                <div className="font-bold text-gray-900 text-xs">
                  Mercado Pago
                </div>
                <div className="text-center">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[9px] font-bold">
                    Ativo
                  </span>
                </div>
                <div className="col-span-1.5 flex flex-wrap gap-1.5 pr-2">
                  {["Visa", "Mastercard", "Elo", "Amex", "Hipercard", "Outros"].map(
                    (b, i) => (
                      <span
                        key={i}
                        className="bg-blue-50 border border-blue-200 text-blue-700 px-1.5 py-0.5 rounded font-mono font-medium whitespace-nowrap"
                      >
                        {b}: <span className="blur-[3px] select-none">1.25%</span>
                      </span>
                    ),
                  )}
                </div>
                <div className="col-span-2 flex flex-wrap gap-1.5 pr-2">
                  {[
                    "Visa 1x",
                    "Visa 2x",
                    "Visa 3x",
                    "Mastercard 1x",
                    "Mastercard 2x",
                    "Mastercard 3x",
                    "Elo 1x",
                    "Elo 2x",
                    "Elo 3x",
                    "Amex 1x",
                    "Amex 2x",
                    "Hipercard 1x",
                    "Outros 1x",
                  ].map((b, i) => (
                    <span
                      key={i}
                      className="bg-purple-50 border border-purple-200 text-purple-700 px-1.5 py-0.5 rounded font-mono font-medium whitespace-nowrap"
                    >
                      {b}: <span className="blur-[3px] select-none">2.39%</span>
                    </span>
                  ))}
                </div>
                <div className="text-center flex justify-center gap-1.5">
                  <button className="border border-gray-300 text-gray-700 font-bold px-2 py-1 rounded bg-white shadow-sm cursor-pointer">
                    ✏️ Editar
                  </button>
                  <button className="border border-red-200 text-red-600 px-2 py-1 rounded bg-red-50/30 cursor-pointer">
                    Remover
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
