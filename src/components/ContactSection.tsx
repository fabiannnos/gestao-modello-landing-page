export default function ContactSection() {
  return (
    <section id="fale-conosco" className="py-32 px-[20px] md:px-[64px] bg-cream">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column — Contact Info */}
          <div className="space-y-8">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold">
              — Contato
            </span>

            <div>
              <h2 className="font-serif text-[32px] leading-[1.2] font-semibold md:text-[40px] md:leading-[1.15] text-graphite mb-6">
                Vamos conversar?
              </h2>
              <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600 max-w-md">
                Entre em contato conosco e descubra como o Gestão Modello vai
                elevar a eficiência, o controle financeiro e a organização do
                seu salão de beleza.
              </p>
            </div>

            <div className="space-y-6">
              <a
                href="https://wa.me/5581999982848"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <span className="material-symbols-outlined text-gold text-[24px] mt-0.5">
                  call
                </span>
                <div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-charcoal-400 block mb-0.5">
                    Telefone / WhatsApp
                  </span>
                  <span className="font-sans text-[16px] font-semibold text-graphite group-hover:text-gold transition-colors">
                    (81) 99998-2848
                  </span>
                </div>
              </a>

              <a
                href="mailto:contato@modello.com.br"
                className="flex items-start gap-4 group"
              >
                <span className="material-symbols-outlined text-gold text-[24px] mt-0.5">
                  mail
                </span>
                <div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-charcoal-400 block mb-0.5">
                    E-mail
                  </span>
                  <span className="font-sans text-[16px] font-semibold text-graphite group-hover:text-gold transition-colors">
                    contato@modello.com.br
                  </span>
                </div>
              </a>

              <a
                href="https://instagram.com/gestaomodello"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <span className="material-symbols-outlined text-gold text-[24px] mt-0.5">
                  photo_camera
                </span>
                <div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-charcoal-400 block mb-0.5">
                    Instagram
                  </span>
                  <span className="font-sans text-[16px] font-semibold text-graphite group-hover:text-gold transition-colors">
                    @gestaomodello
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column — Consultor Card */}
          <div className="w-full">
            <div className="bg-white rounded-xl border border-charcoal-100 p-10 md:p-12 shadow-[0px_20px_40px_rgba(0,0,0,0.04)]">
              <h3 className="font-serif text-[24px] leading-[1.3] font-semibold text-graphite mb-4">
                Fale com um Consultor
              </h3>
              <p className="font-sans text-[14px] leading-[1.6] text-charcoal-600 mb-8">
                Escolha o canal que preferir e retornaremos o mais breve
                possível para entender a realidade do seu salão.
              </p>

              <a
                href="https://wa.me/5581999982848?text=Olá!%20Acessei%20o%20site%20e%20gostaria%20de%20falar%20com%20um%20consultor%20sobre%20o%20Gestão%20Modello."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-graphite text-white py-4 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] mb-4 hover:opacity-90 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Comercial
              </a>

              <a
                href="mailto:contato@modello.com.br"
                className="flex items-center justify-center gap-3 w-full bg-transparent border border-graphite text-graphite py-4 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-charcoal-50 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  mail
                </span>
                Enviar E-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
