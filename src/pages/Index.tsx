// src/pages/Index.tsx

import { useState, useEffect, useRef } from "react";
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Shield, Zap, Download, Settings, Star, Users, ChevronLeft, ChevronRight, Play, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/znx-logo.png";
import { useRevealOnScroll } from "@/hooks/use-reveal-on-scroll";
import { useInteractiveShine } from "@/hooks/use-interactive-shine";
import { usePlanTabs } from "@/hooks/use-plan-tabs";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { AuthForm } from "@/components/auth/AuthForm";
import { UserProfile } from "@/components/auth/UserProfile";

const showcase1 = "https://i.ibb.co/qL9RPWXm/image.png";
const showcase2 = "https://i.ibb.co/CKNk1bmd/image.png";
const pricingCardImg = "https://i.ibb.co/gMJp12qr/zenix.png";

// COMENTÁRIO DO DESENVOLVEDOR (CORREÇÃO DE DUPLICIDADE):
// Este componente agora renderiza APENAS o gatilho (botão) para abrir o modal, ou o perfil do usuário.
// O componente <Dialog> em si foi movido para o nível mais alto da página para garantir que exista apenas uma instância dele.
const AuthTrigger = ({ token, isMobile = false }) => {
  if (token) {
    return <UserProfile />;
  }

  const desktopClasses = "hidden md:inline-flex text-xs font-light uppercase tracking-wide rounded-full hover:bg-transparent hover:text-foreground hover:border-foreground duration-200";
  const mobileClasses = "mt-8 text-lg font-light uppercase tracking-wide rounded-full hover:bg-transparent hover:text-foreground hover:border-foreground duration-200";

  return (
    <DialogTrigger asChild>
      <Button variant="outline" className={isMobile ? mobileClasses : desktopClasses}>
        Painel do Cliente
      </Button>
    </DialogTrigger>
  );
};


const Index = () => {
  const { token } = useSelector((state: RootState) => state.auth);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState("fivem");
  const [activeFaq, setActiveFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const showcaseCardRef = useRef<HTMLDivElement>(null);
  const tabsContainerRef = usePlanTabs(activeTab);
  const slides = [showcase1, showcase2, pricingCardImg];

  useRevealOnScroll();
  useInteractiveShine(showcaseCardRef);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const features = [
    { icon: Shield, title: "Anti-detecção Avançado", description: "Sistema de proteção de última geração que garante segurança total contra detecções em servidores." },
    { icon: Zap, title: "Performance Otimizada", description: "Projetado para rodar suavemente sem comprometer o desempenho do seu jogo ou dispositivo." },
    { icon: Download, title: "Atualizações Frequentes", description: "Receba atualizações regulares com novos recursos, melhorias e correções de segurança." },
    { icon: Settings, title: "Interface Personalizável", description: "Adapte o menu ao seu estilo com temas, cores e layouts personalizáveis." },
    { icon: Star, title: "Recursos Exclusivos", description: "Acesse funcionalidades únicas que não estão disponíveis em outros menus do mercado." },
    { icon: Users, title: "Suporte Dedicado", description: "Conte com nossa equipe de suporte sempre pronta para ajudar com qualquer dúvida ou problema." }
  ];

  const pricingPlans = [
    { title: "Zenix FiveM Diário (1 DIA)", price: "R$15", features: ["Acesso a todas as funções", "Suporte via Discord", "Acesso por 24 horas"], featured: false },
    { title: "Zenix FiveM Semanal (7 DIAS)", price: "R$35", features: ["Acesso a todas as funções", "Suporte básico", "Configurações simples"], featured: false },
    { title: "Zenix FiveM Mensal (30 DIAS)", price: "R$65", features: ["Todas as features", "Suporte prioritário", "Chaves mensais"], featured: true }
  ];

  const faqs = [
    { question: "O que é o Zenix Project?", answer: "Um hub moderno para FiveM com foco em performance, UX e recursos exclusivos, projetado para oferecer a melhor experiência de jogo possível com segurança e estabilidade." },
    { question: "É detectável pelos servidores?", answer: "Nossa prioridade é a segurança. O Zenix utiliza métodos de proteção de última geração e recebe atualizações constantes para permanecer indetectável pela maioria dos anti-cheats." },
    { question: "Como comprar?", answer: "O processo é simples e rápido. Escolha um dos planos em nossa página, clique em \"Comprar\" e você será redirecionado para a plataforma de pagamento. A entrega da chave é automática após a confirmação." },
    { question: "Recebe atualizações?", answer: "Sim. Nossa equipe trabalha constantemente em melhorias, novos recursos e patches de segurança. As atualizações são disponibilizadas regularmente para todos os nossos clientes ativos." },
    { question: "Tem suporte?", answer: "Oferecemos suporte dedicado através do nosso servidor no Discord. Nossa equipe está pronta para ajudar com qualquer dúvida sobre instalação, configuração ou uso do produto." }
  ];

  return (
    // O <Dialog> agora envolve toda a página. Ele gerencia o estado de abertura
    // e contém o conteúdo do modal, mas não interfere na renderização do resto da página.
    <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
      <div className="relative min-h-screen bg-transparent text-foreground overflow-x-hidden isolate">
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? "bg-black/50 backdrop-blur-lg border-b border-border" : "bg-transparent"}`}>
          <div className="container mx-auto max-w-[1200px] px-6">
            <div className="flex justify-between items-center h-20">
              <a href="#hero" className="flex items-center gap-3 text-foreground no-underline">
                <img src={logo} alt="Zenix Project" className="w-7 h-7" />
                <span className="font-medium text-xl">Zenix Project</span>
              </a>
              <nav className="hidden md:flex gap-10">
                {["Recursos", "Planos", "Demonstração", "FAQ"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-muted-foreground font-light text-xs uppercase tracking-wide hover:text-foreground transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                    {item}
                  </a>
                ))}
              </nav>
              <div className="flex items-center gap-4">
                {/* O componente AuthTrigger é usado aqui para a versão desktop */}
                <AuthTrigger token={token} />
                <button className="md:hidden z-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                  {mobileMenuOpen ? <X/> : (
                    <div className="w-6 h-5 flex flex-col justify-between">
                      <span className="w-full h-0.5 bg-foreground" />
                      <span className="w-full h-0.5 bg-foreground" />
                      <span className="w-full h-0.5 bg-foreground" />
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
          
          <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
              <nav className="flex flex-col items-center justify-center h-full gap-8">
                {["Recursos", "Planos", "Demonstração", "FAQ"].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
                        {item}
                    </a>
                ))}
                <div onClick={() => setMobileMenuOpen(false)}>
                  {/* O componente AuthTrigger é usado aqui para a versão mobile */}
                  <AuthTrigger token={token} isMobile={true} />
                </div>
              </nav>
          </div>
        </header>
        
        <main>
          {/* O conteúdo principal da página permanece o mesmo */}
          <section id="hero" className="pt-40 pb-20 flex items-center justify-center">
            <div className="container max-w-[1200px] px-6">
              <div className="grid lg:grid-cols-2 items-center gap-16 text-center lg:text-left">
                <div data-reveal>
                  <h1 className="hero-title">
                    O menu mais{" "}
                    <span className="highlight">
                      <span className="gradient-completo">completo </span>
                      <span className="gradient-fivem">para FiveM.</span>
                    </span>
                  </h1>
                  <p className="hero-subtitle mx-auto lg:mx-0" data-reveal="delay:0.2s">
                    A Zenix Project é reconhecido como um dos líderes do mercado, com os melhores preços e qualidade excepcional.
                  </p>
                  <div className="hero-cta-group justify-center lg:justify-start flex-wrap" data-reveal="delay:0.4s">
                    <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 shadow-glow hover:shadow-glow-hover transition-all duration-200 hover:scale-105">
                      Ver Planos
                    </Button>
                    <Button size="lg" variant="ghost" className="rounded-full border border-border hover:bg-transparent hover:text-foreground hover:border-foreground duration-200">
                      Ver Demonstração
                    </Button>
                  </div>
                  <ul className="hero-badges justify-center lg:justify-start" data-reveal="delay:0.6s">
                    <li>Atualizações semanais</li>
                    <li>Suporte dedicado</li>
                    <li>Integração rápida</li>
                  </ul>
                </div>
                <div className="hero-image-content w-full max-w-xl mx-auto" data-reveal="delay:0.2s">
                  <div ref={showcaseCardRef} className="showcase-card">
                    <div className="carousel">
                      <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        {slides.map((slide, index) => (
                          <div key={index} className="carousel-slide">
                            <img src={slide} alt={`Showcase ${index + 1}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={prevSlide} className="carousel-arrow prev"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={nextSlide} className="carousel-arrow next"><ChevronRight className="w-5 h-5" /></button>
                    <div className="carousel-dots">
                      {slides.map((_, index) => ( <button key={index} onClick={() => setCurrentSlide(index)} className={`dot ${currentSlide === index ? "active" : ""}`} /> ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="recursos" className="section">
            <div className="container max-w-[1200px] px-6 section-container">
              <h2 className="section-title" data-reveal>RECURSOS EXCLUSIVOS</h2>
              <div className="divider" data-reveal />
              <p className="section-subtitle" data-reveal>Tudo o que você precisa para uma experiência de jogo superior.</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full" data-reveal>
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="feature-card">
                      <div className="feature-icon"><Icon /></div>
                      <h3 className="feature-title">{feature.title}</h3>
                      <p className="feature-description">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="planos" className="section">
            <div className="container max-w-[1200px] px-6 section-container">
              <h2 className="section-title" data-reveal>PLANOS E PREÇOS</h2>
              <div className="divider" data-reveal />
              <p className="section-subtitle" data-reveal>Escolha um jogo/categoria e veja os planos disponíveis.</p>
              <div ref={tabsContainerRef} className="plans-tabs" data-reveal>
                {[{ id: "fivem", label: "FiveM" }, { id: "warzone", label: "Warzone" }, { id: "cs2", label: "CS2" }, { id: "spoofer", label: "Spoofer" }].map((tab) => (
                  <button key={tab.id} data-tab={tab.id} onClick={() => setActiveTab(tab.id)} className={`plan-tab ${activeTab === tab.id ? "active" : ""}`}>
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="w-full" data-reveal>
                {activeTab === "fivem" && (
                  <div className="plan-content active">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                      {pricingPlans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.featured ? "featured" : ""}`}>
                          {plan.featured && <div className="featured-badge">Mais Popular</div>}
                          <div className="card-image-placeholder"><img src={pricingCardImg} alt={plan.title} /></div>
                          <div className="card-content">
                            <h3 className="card-title">{plan.title}</h3>
                            <p className="card-price">{plan.price}</p>
                            <ul className="card-features">
                              {plan.features.map((feature, i) => ( <li key={i}><Check className="w-4 h-4" />{feature}</li> ))}
                            </ul>
                            <div className="card-actions">
                              <Button variant="outline" className="w-full rounded-lg uppercase tracking-wider font-bold">Detalhes</Button>
                              <Button className="w-full rounded-lg shadow-glow hover:shadow-glow-hover transition-all duration-300 uppercase tracking-wider font-bold">Comprar</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab !== "fivem" && ( <div className="plan-content active"><p className="placeholder-text">Planos para {activeTab} em breve.</p></div> )}
              </div>
            </div>
          </section>

          <section id="demonstracao" className="section">
            <div className="container max-w-[1200px] px-6 section-container">
              <h2 className="section-title" data-reveal>DEMONSTRAÇÃO</h2>
              <div className="divider" data-reveal />
              <p className="section-subtitle" data-reveal>Veja o Zenix Project em ação no vídeo abaixo.</p>
              <div className="w-full max-w-4xl" data-reveal>
                <div className="video-player" style={{ backgroundImage: "url(https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg)" }}>
                  <div className="video-play-button"><Play /></div>
                </div>
              </div>
            </div>
          </section>

          <section id="faq" className="section">
            <div className="container max-w-[1200px] px-6 section-container">
              <h2 className="section-title" data-reveal>PERGUNTAS FREQUENTES</h2>
              <div className="divider" data-reveal />
              <p className="section-subtitle" data-reveal>Respostas para as dúvidas mais comuns.</p>
              <div className="faq-accordion" data-reveal>
                {faqs.map((faq, index) => (
                  <div key={index} className={`faq-item ${activeFaq === index ? "active" : ""}`}>
                    <button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} className="faq-question">
                      <span>{faq.question}</span>
                      <div className="faq-icon" />
                    </button>
                    <div className="faq-answer"><p>{faq.answer}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container max-w-[1200px] px-6">
            <div className="grid lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <a href="#hero" className="flex items-center gap-3 text-foreground no-underline mb-4">
                  <img src={logo} alt="Zenix Project" className="w-7 h-7" />
                  <span className="font-medium text-xl">Zenix Project</span>
                </a>
                <p className="footer-tagline">No Zenix Project, combinamos inovação e segurança para entregar os melhores cheats do mercado, garantindo desempenho superior e confiabilidade para você dominar seus jogos favoritos.</p>
              </div>
              <div className="footer-links">
                <h4>Links Rápidos</h4>
                <ul>
                  <li><a href="#hero">Início</a></li><li><a href="#">Jogos</a></li><li><a href="#recursos">Recursos</a></li><li><a href="#planos">Planos</a></li><li><a href="#demonstracao">Demonstração</a></li><li><a href="#faq">FAQ</a></li>
                </ul>
              </div>
              <div className="footer-links">
                <h4>Suporte</h4>
                <ul><li><a href="#">Discord</a></li><li><a href="#">Suporte Prioritário</a></li></ul>
              </div>
              <div className="footer-links">
                <h4>Legal</h4>
                <ul><li><a href="#">Termos de Serviço</a></li><li><a href="#">Privacidade</a></li><li><a href="#">Reembolsos</a></li></ul>
              </div>
            </div>
            <div className="footer-divider" />
            <div className="footer-bottom"><p className="footer-copyright">&copy; 2025 Zenix Project. Todos os direitos reservados.</p></div>
          </div>
        </footer>
      </div>

      {/* O conteúdo do modal (DialogContent) agora vive aqui, no final. */}
      {/* Ele só será visível quando `isAuthModalOpen` for true. */}
      <DialogContent className="bg-transparent border-none p-0 w-full shadow-none">
        <AuthForm onSuccess={() => setIsAuthModalOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default Index;