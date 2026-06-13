import HeroSection from "./HeroSection"
import FeaturesSection from "./FeaturesSection"
import TaxConfigSection from "./TaxConfigSection"
import EnterprisePlanSection from "./EnterprisePlanSection"
import ProfessionalSpaceSection from "./ProfessionalSpaceSection"
import ContactSection from "./ContactSection"
import ScheduleSection from "./ScheduleSection"

function Header() {
  return (
    <header className="bg-cream border-b border-charcoal-100 sticky top-0 z-50">
      <nav className="flex justify-between items-center w-full px-[20px] md:px-[64px] max-w-[1280px] mx-auto h-20">
        <div className="flex items-center">
          <img
            src="/logo.jpg"
            alt="Gestão Modello"
            className="h-8 w-auto object-contain mr-3"
          />
          <span className="font-serif text-[24px] leading-[1.3] font-bold text-graphite">
            Gestão Modello
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="font-sans text-[16px] leading-[1.6] text-graphite font-bold border-b-2 border-graphite hover:text-graphite transition-colors"
          >
            Funcionalidades
          </a>
          <a
            href="#planos"
            className="font-sans text-[16px] leading-[1.6] text-charcoal-500 hover:text-graphite transition-colors"
          >
            Planos
          </a>
          <a
            href="#fale-conosco"
            className="font-sans text-[16px] leading-[1.6] text-charcoal-500 hover:text-graphite transition-colors"
          >
            Fale Conosco
          </a>
        </div>
        <a
          href="https://gestao.modello.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-graphite text-white px-6 py-2.5 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] hover:opacity-80 transition-opacity"
        >
          Acessar Ambiente
        </a>
      </nav>
    </header>
  )
}

function SocialProof() {
  const testimonials = [
    {
      text: "\"O cálculo de comissão que antes demorava dias e gerava brigas, hoje fazemos em 1 clique. O processamento automático eliminou os erros manuais e os atrasos na hora de pagar a equipe.\"",
      author: "Gabriela Mendes",
      role: "Proprietária do Studio G",
    },
    {
      text: "\"Conseguimos atingir zero inadimplência no caderno. O sistema registra cada duplicata pendente vinculada diretamente ao cliente. Não esquecemos nenhum faturamento e a baixa é rápida.\"",
      author: "Marcos Salviano",
      role: "Diretor do Barber Club",
    },
    {
      text: "\"Tivemos um fechamento de caixa sem furos pela primeira vez. Sei exatamente o que entrou à vista, o que ficou anotado e o que está pendente. Adeus rascunhos que sumiam do balcão!\"",
      author: "Elza Costa",
      role: "Gestora do Deda & Elza Ltda",
    },
    {
      text: "\"O controle de pendências ficou impecável. Monitoramos contas a pagar e duplicatas a receber em um único painel integrado. Damos baixa nos recebimentos e o saldo do caixa está sempre exato.\"",
      author: "Mariana Isadora",
      role: "Fundadora da Clínica Unique",
    },
    {
      text: "\"A visão multi-salões unificada salvou a gestão da nossa rede. Controlar todas as nossas unidades e filiais em um único painel centralizado mudou o jogo para nós que somos gestores.\"",
      author: "Ricardo Paiva",
      role: "CEO da Beauty Group",
    },
  ]

  return (
    <section className="py-32 bg-white border-y border-charcoal-100 px-[20px] md:px-[64px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center mb-16">
          <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-4 block">
            Depoimentos Reais
          </span>
          <h2 className="font-serif text-[32px] leading-[1.2] font-semibold">
            Quem usa, aprova.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {testimonials.map((t, i) => (
            <div
              key={t.author}
              className={`bg-white rounded-2xl border border-charcoal-100 p-8 shadow-sm flex flex-col justify-between ${
                i === 1 ? "lg:col-span-2" : ""
              }`}
            >
              <p className="font-sans text-[14px] leading-[1.7] text-charcoal-600 italic mb-6">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 text-gold flex items-center justify-center text-sm font-bold shrink-0">
                  {t.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <span className="font-sans text-[13px] font-bold text-graphite block">
                    {t.author}
                  </span>
                  <span className="font-sans text-[11px] text-charcoal-500">
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PainSection() {
  return (
    <section className="py-32 px-[20px] md:px-[64px] bg-cream">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center mb-24">
          <h2 className="font-serif text-[32px] leading-[1.2] font-semibold mb-6">
            Sua paixão é a beleza. A nossa é a organização.
          </h2>
          <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600 max-w-2xl mx-auto">
            Não deixe que a burocracia ofusque o talento da sua equipe. Compare
            o caos do papel com a clareza do Modello.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="p-10 border border-charcoal-100 rounded-xl bg-white/50 relative overflow-hidden group">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-300 absolute top-6 right-8">
              O CAOS ATUAL
            </span>
            <div className="space-y-6 opacity-60 grayscale">
              <div className="h-2 w-1/2 bg-charcoal-200 rounded" />
              <div className="h-2 w-full bg-charcoal-200 rounded" />
              <div className="h-32 border-2 border-dashed border-charcoal-200 rounded flex items-center justify-center">
                <span className="material-symbols-outlined text-[40px] text-charcoal-300">
                  inventory_2
                </span>
              </div>
              <p className="font-sans text-[14px] italic text-[#ba1a1a]">
                &ldquo;Onde está a comanda da Maria?&rdquo;
              </p>
            </div>
            <div className="absolute inset-0 bg-[rgba(186,26,26,0.05)] opacity-40 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
              <span className="text-[#ba1a1a] font-sans text-[20px] font-semibold tracking-[0.05em] px-6 py-2 border-2 border-[#ba1a1a] rotate-[-12deg]">
                OBSOLETO
              </span>
            </div>
          </div>
          <div className="p-10 border-2 border-graphite rounded-xl bg-white relative overflow-hidden group">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold absolute top-6 right-8">
              MODELLO EXPERIENCE
            </span>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-emerald">
                    check_circle
                  </span>
                </div>
                <div>
                  <h4 className="font-sans text-[20px] leading-[1.5] font-semibold tracking-[0.05em]">
                    Agenda Inteligente
                  </h4>
                  <p className="font-sans text-[14px] text-charcoal-600">
                    Conflitos de horários eliminados automaticamente.
                  </p>
                </div>
              </div>
              <div className="h-40 bg-[#f5f3f3] rounded-lg border border-charcoal-100 p-4">
                <div className="flex justify-between items-center border-b border-charcoal-100 pb-2 mb-4">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.05em]">
                    PROFISSIONAL: GABRIELA
                  </span>
                  <span className="text-emerald font-bold">
                    R$ 4.250,00
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-16 bg-white rounded-md border border-charcoal-50" />
                  <div className="h-16 bg-white rounded-md border border-charcoal-50" />
                  <div className="h-16 bg-white rounded-md border border-charcoal-50" />
                  <div className="h-16 bg-gold/10 rounded-md border border-gold/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsletterSection() {
  return (
    <section className="py-24 bg-white px-[20px] md:px-[64px]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-[32px] leading-[1.2] font-semibold mb-6">
          Pronta para elevar o patamar do seu negócio?
        </h2>
        <p className="font-sans text-[16px] leading-[1.6] text-charcoal-600 mb-12">
          Junte-se a centenas de salões que transformaram sua gestão com o
          Modello.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Seu melhor e-mail"
            className="px-6 py-4 border border-charcoal-200 rounded-lg focus:outline-none focus:border-graphite font-sans text-[14px] w-full sm:max-w-sm"
          />
          <a
            href="https://wa.me/5581999982848?text=Olá!%20Gostaria%20de%20agendar%20uma%20demonstração%20do%20Gestão%20Modello."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-graphite text-white px-10 py-4 rounded-lg font-sans text-[12px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap"
          >
            Agendar Demo
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-cream border-t border-charcoal-100">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto">
        <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
          <div className="flex items-center mb-4">
            <img
              src="/logo.jpg"
              alt="Gestão Modello"
              className="h-8 w-auto object-contain mr-3"
            />
            <span className="font-serif text-[24px] leading-[1.3] font-bold text-graphite">
              Gestão Modello
            </span>
          </div>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-500">
            &copy; 2026 Gestão Modello. Todos os direitos reservados.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <a
            href="#"
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-500 hover:text-gold transition-colors"
          >
            Privacidade
          </a>
          <a
            href="#"
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-500 hover:text-gold transition-colors"
          >
            Termos
          </a>
          <a
            href="https://wa.me/5581999982848"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-500 hover:text-gold transition-colors"
          >
            Contato
          </a>
          <a
            href="#"
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-charcoal-500 hover:text-gold transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-graphite">
      <Header />
      <main>
        <HeroSection />
        <SocialProof />
        <PainSection />
        <ScheduleSection />
        <FeaturesSection />
        <TaxConfigSection />
        <ProfessionalSpaceSection />
        <EnterprisePlanSection />
        <ContactSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  )
}
