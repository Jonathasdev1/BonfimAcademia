import { useEffect, useRef, useState } from "react";

/* =========================================================
   HERO SLIDES DATA
   Edit these to change the hero carousel content
   ========================================================= */
const HERO_SLIDES = [
  {
    bg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
    headline: "Transforme seu corpo na Full Trainers",
    sub: "Treinos personalizados, estrutura moderna e resultados reais.",
  },
  {
    bg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80",
    headline: "Supere seus limites todo dia",
    sub: "Equipamentos de alto nível e instrutores qualificados para o seu sucesso.",
  },
  {
    bg: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80",
    headline: "Sua evolução começa aqui",
    sub: "4 unidades, acesso total e programas personalizados para você.",
  },
];

/* =========================================================
   GALLERY IMAGES
   Replace these URLs with real gym photos
   ========================================================= */
const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Área de musculação",
  },
  {
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&q=80",
    alt: "Equipamentos modernos",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
    alt: "Sala de funcional",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",
    alt: "Área cardio",
  },
  {
    src: "https://images.unsplash.com/photo-1553536337-6f3b37a11e93?w=600&q=80",
    alt: "Sala de ginástica",
  },
  {
    src: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=600&q=80",
    alt: "Vestiário premium",
  },
];

/* =========================================================
   PLANS DATA
   Edit prices and descriptions here
   ========================================================= */
const PLANS = [
  {
    name: "Plano Mensal",
    price: "R$ 99",
    period: "/mês",
    description: "Acesso ilimitado à academia por 1 mês",
    features: [
      "Acesso a 1 unidade",
      "Musculação e cardio",
      "Avaliação física gratuita",
      "Suporte de instrutores",
    ],
    featured: false,
    cta: "Matricule-se",
  },
  {
    name: "Plano Trimestral",
    price: "R$ 79",
    period: "/mês",
    description: "3 meses de treino com desconto especial",
    features: [
      "Acesso a todas as 4 unidades",
      "Musculação, cardio e funcional",
      "Avaliação física gratuita",
      "Personal trainer incluso",
      "Suporte nutricional básico",
    ],
    featured: true,
    badge: "Mais popular",
    cta: "Matricule-se",
  },
  {
    name: "Plano Anual",
    price: "R$ 59",
    period: "/mês",
    description: "Investimento anual com o melhor custo-benefício",
    features: [
      "Acesso a todas as 4 unidades",
      "Todos os programas inclusos",
      "Personal trainer incluso",
      "Suporte nutricional completo",
      "Congelamento de plano",
    ],
    featured: false,
    cta: "Matricule-se",
  },
];

/* =========================================================
   CONTACT CONFIG
   Edit phone number and Instagram handle here
   ========================================================= */
const WHATSAPP_NUMBER = "5512991307272"; // Change to your number (country code + number, no spaces)
const INSTAGRAM_HANDLE = "fulltrainers"; // Change to your Instagram handle
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Gostaria de saber mais sobre os planos da Full Trainers.");

/* =========================================================
   NAV LINKS
   ========================================================= */
const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#planos", label: "Planos" },
  { href: "#contato", label: "Contato" },
];

/* =========================================================
   STATS
   ========================================================= */
const STATS = [
  { number: "4", label: "Unidades" },
  { number: "15+", label: "Anos de experiência" },
  { number: "5.000+", label: "Alunos ativos" },
  { number: "50+", label: "Profissionais" },
];

/* =========================================================
   MAIN APP
   ========================================================= */
export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const slideTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-advance hero carousel
  useEffect(() => {
    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, []);

  // Header scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
          }
        });
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) =>
      observer.observe(el)
    );
    return () => observer.disconnect();
  }, []);

  const goToSlide = (i: number) => {
    setCurrentSlide(i);
    if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5000);
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
  const enrollLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero me matricular na Full Trainers!")}`;
  const instagramLink = `https://instagram.com/${INSTAGRAM_HANDLE}`;

  return (
    <div className="min-h-screen" style={{ background: "#0d0d0d" }}>

      {/* ======================================================
          FIXED HEADER
          ====================================================== */}
      <header
        id="header"
        className={scrolled ? "scrolled" : ""}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          transition: "background 0.3s ease, box-shadow 0.3s ease",
          background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.8)" : "none",
          backdropFilter: scrolled ? "blur(8px)" : "none",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>

            {/* Logo */}
            <a
              href="#inicio"
              onClick={(e) => { e.preventDefault(); scrollTo("#inicio"); }}
              style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}
            >
              <img
                src="/logo-icon.jpg"
                alt="Full Trainers Logo"
                style={{ height: 48, width: 48, borderRadius: "50%", objectFit: "cover", border: "2px solid #d4af37" }}
              />
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem", letterSpacing: "0.1em", color: "#d4af37", lineHeight: 1 }}>
                  Full Trainers
                </div>
                <div style={{ fontSize: "0.6rem", letterSpacing: "0.18em", color: "#aaa", textTransform: "uppercase" }}>
                  Gym & Fitness Academy
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <nav style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden-mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  className={`nav-link${activeSection === link.href.slice(1) ? " active" : ""}`}
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: activeSection === link.href.slice(1) ? "#d4af37" : "#e0e0e0",
                    position: "relative",
                    transition: "color 0.3s ease",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={enrollLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ textDecoration: "none", fontSize: "0.8rem" }}
              >
                Matricule-se
              </a>
            </nav>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="show-mobile"
              style={{
                background: "none", border: "none", cursor: "pointer",
                display: "flex", flexDirection: "column", gap: 5, padding: 4,
              }}
              aria-label="Menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block", width: 26, height: 2,
                    background: "#d4af37",
                    transition: "transform 0.3s ease, opacity 0.3s ease",
                    transform: menuOpen
                      ? i === 0 ? "translateY(7px) rotate(45deg)"
                        : i === 2 ? "translateY(-7px) rotate(-45deg)"
                          : "scaleX(0)"
                      : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>

          {/* Mobile menu */}
          <div
            style={{
              maxHeight: menuOpen ? 400 : 0,
              overflow: "hidden",
              transition: "max-height 0.4s ease",
              background: "rgba(10,10,10,0.98)",
            }}
          >
            <div style={{ padding: "1rem 0", display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                  style={{
                    padding: "0.75rem 1rem",
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "#e0e0e0",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ padding: "0.75rem 1rem" }}>
                <a href={enrollLink} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ textDecoration: "none", fontSize: "0.85rem" }}>
                  Matricule-se
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ======================================================
          HERO SECTION
          ====================================================== */}
      <section
        id="inicio"
        style={{ position: "relative", height: "100vh", minHeight: 600, overflow: "hidden" }}
      >
        {/* Slides */}
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={i}
            style={{
              position: "absolute", inset: 0,
              opacity: currentSlide === i ? 1 : 0,
              transition: "opacity 1.2s ease-in-out",
            }}
          >
            <img
              src={slide.bg}
              alt={`Slide ${i + 1}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
            />
            {/* Dark gradient overlay */}
            <div
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.9) 100%)",
              }}
            />
          </div>
        ))}

        {/* Hero content */}
        <div
          style={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            textAlign: "center", padding: "0 1.5rem", paddingTop: 80,
          }}
        >
          <div style={{ maxWidth: 800 }}>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(212,175,55,0.15)",
                border: "1px solid rgba(212,175,55,0.4)",
                borderRadius: 9999, padding: "0.4rem 1.2rem",
                marginBottom: "1.5rem",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600, fontSize: "0.75rem",
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: "#d4af37",
              }}
              className="animate-fade-in-up"
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#d4af37", display: "inline-block" }} />
              Gym & Fitness Academy
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-in-up animate-delay-100"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
                letterSpacing: "0.04em",
                color: "#fff",
                lineHeight: 1.05,
                marginBottom: "1.2rem",
                textShadow: "0 2px 20px rgba(0,0,0,0.5)",
              }}
            >
              {HERO_SLIDES[currentSlide].headline}
            </h1>

            {/* Sub */}
            <p
              className="animate-fade-in-up animate-delay-200"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                color: "rgba(255,255,255,0.85)",
                marginBottom: "2.5rem",
                maxWidth: 600, margin: "0 auto 2.5rem",
                lineHeight: 1.6,
              }}
            >
              {HERO_SLIDES[currentSlide].sub}
            </p>

            {/* CTA buttons */}
            <div
              className="animate-fade-in-up animate-delay-300"
              style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
            >
              <a href={enrollLink} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ textDecoration: "none" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                Faça sua matrícula
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ textDecoration: "none" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Fale no WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div
          style={{
            position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)",
            display: "flex", gap: 8, alignItems: "center",
          }}
        >
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              style={{
                height: 8,
                width: currentSlide === i ? 28 : 8,
                borderRadius: 9999,
                background: currentSlide === i ? "#d4af37" : "rgba(255,255,255,0.4)",
                border: "none", cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll arrow */}
        <div
          className="hero-arrow"
          style={{
            position: "absolute", bottom: "1rem", left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* ======================================================
          STATS BAR
          ====================================================== */}
      <div style={{ background: "#d4af37", padding: "1.2rem 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "1rem" }}>
          {STATS.map((stat) => (
            <div key={stat.number} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#0d0d0d", lineHeight: 1 }}>
                {stat.number}
              </div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#333", marginTop: 2 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ======================================================
          SOBRE SECTION
          ====================================================== */}
      <section id="sobre" style={{ padding: "6rem 1.5rem", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

          {/* Text */}
          <div className="reveal-left">
            <div style={{ color: "#d4af37", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Quem somos
            </div>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              Sobre a <span>Full Trainers</span>
            </h2>
            <div className="gold-divider" style={{ margin: "0 0 2rem" }} />

            {/* Edit this paragraph with your gym description */}
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              A <strong style={{ color: "#d4af37" }}>Full Trainers</strong> nasceu com uma missão clara: transformar vidas através do fitness. Com mais de 15 anos de experiência no mercado fitness brasileiro, somos referência em treinos personalizados, estrutura de alto nível e resultados comprovados.
            </p>
            <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, marginBottom: "2rem" }}>
              Nossas 4 unidades contam com equipamentos de última geração, profissionais altamente qualificados e programas adaptados para todos os níveis — do iniciante ao atleta. Aqui, cada treino é uma oportunidade de superar seus limites.
            </p>

            {/* Feature icons */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🏋️", text: "Equipamentos premium" },
                { icon: "👨‍🏫", text: "Instrutores certificados" },
                { icon: "📊", text: "Programas personalizados" },
                { icon: "🏆", text: "Resultados garantidos" },
              ].map((item) => (
                <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "#e0e0e0" }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="reveal-right" style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80"
              alt="Interior da Full Trainers"
              style={{
                width: "100%", height: 480, objectFit: "cover",
                borderRadius: 4, display: "block",
              }}
            />
            {/* Gold accent border */}
            <div
              style={{
                position: "absolute", top: -12, left: -12, right: 12, bottom: 12,
                border: "2px solid #d4af37", borderRadius: 4,
                zIndex: -1,
              }}
            />
            {/* Logo overlay badge */}
            <div
              style={{
                position: "absolute", bottom: 24, right: -20,
                background: "#0d0d0d",
                border: "2px solid #d4af37",
                borderRadius: 8,
                padding: "1rem 1.5rem",
                textAlign: "center",
                boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
              }}
            >
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.2rem", color: "#d4af37", lineHeight: 1 }}>15+</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.1em", color: "#aaa", textTransform: "uppercase" }}>
                Anos de<br />Excelência
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          ESTRUTURA / GALLERY SECTION
          ====================================================== */}
      <section id="estrutura" style={{ padding: "6rem 1.5rem", background: "#080808" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Title */}
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ color: "#d4af37", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Conheça nossa academia
            </div>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              Nossa <span>Estrutura</span>
            </h2>
            <div className="gold-divider" />
            <p style={{ fontFamily: "'Montserrat', sans-serif", color: "rgba(255,255,255,0.6)", marginTop: "1.5rem", maxWidth: 500, margin: "1.5rem auto 0" }}>
              Estrutura completa com equipamentos de última geração para o seu melhor desempenho
            </p>
          </div>

          {/* Gallery grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1rem",
            }}
          >
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className={`gallery-item reveal`}
                style={{
                  borderRadius: 4,
                  overflow: "hidden",
                  border: "1px solid rgba(212,175,55,0.15)",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: "100%", height: 240, objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                />
                <div className="overlay" />
                <div
                  style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    padding: "1rem",
                    background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600, fontSize: "0.85rem",
                    color: "#d4af37",
                    letterSpacing: "0.06em",
                  }}
                >
                  {img.alt}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          PLANS SECTION
          ====================================================== */}
      <section id="planos" style={{ padding: "6rem 1.5rem", background: "#0d0d0d" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Title */}
          <div className="reveal" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{ color: "#d4af37", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Invista em você
            </div>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              Nossos <span>Planos</span>
            </h2>
            <div className="gold-divider" />
            <p style={{ fontFamily: "'Montserrat', sans-serif", color: "rgba(255,255,255,0.6)", marginTop: "1.5rem", maxWidth: 480, margin: "1.5rem auto 0" }}>
              Escolha o plano ideal para o seu objetivo e comece sua transformação hoje
            </p>
          </div>

          {/* Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              alignItems: "stretch",
            }}
          >
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card reveal${plan.featured ? " featured" : ""}`}
                style={{
                  borderRadius: 6,
                  padding: "2.5rem 2rem",
                  position: "relative",
                  display: "flex", flexDirection: "column",
                  border: plan.featured ? "2px solid #d4af37" : "1px solid rgba(212,175,55,0.2)",
                  background: plan.featured
                    ? "linear-gradient(135deg, #161610 0%, #1a1a0e 100%)"
                    : "#111",
                  boxShadow: plan.featured ? "0 0 40px rgba(212,175,55,0.15)" : "none",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div
                    style={{
                      position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                      background: "#d4af37", color: "#0d0d0d",
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 700, fontSize: "0.7rem",
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "0.3rem 1.2rem", borderRadius: 9999,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Plan name */}
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "1.4rem", letterSpacing: "0.08em",
                    color: plan.featured ? "#d4af37" : "#fff",
                    marginBottom: "0.5rem",
                  }}
                >
                  {plan.name}
                </div>

                {/* Price */}
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: "0.5rem" }}>
                  <span
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "3.5rem", color: "#d4af37", lineHeight: 1,
                    }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}>
                    {plan.period}
                  </span>
                </div>

                {/* Description */}
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", lineHeight: 1.6 }}>
                  {plan.description}
                </p>

                {/* Divider */}
                <div style={{ height: 1, background: "rgba(212,175,55,0.2)", marginBottom: "1.5rem" }} />

                {/* Features */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                  {plan.features.map((feat) => (
                    <li key={feat} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2.5" style={{ flexShrink: 0 }}>
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.8)" }}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={enrollLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={plan.featured ? "btn-gold" : "btn-outline"}
                  style={{ textDecoration: "none", textAlign: "center", justifyContent: "center" }}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          CONTACT SECTION
          ====================================================== */}
      <section id="contato" style={{ padding: "6rem 1.5rem", background: "#080808" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>

          {/* Title */}
          <div className="reveal">
            <div style={{ color: "#d4af37", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Fale conosco
            </div>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              Entre em <span>Contato</span>
            </h2>
            <div className="gold-divider" />

            <p style={{ fontFamily: "'Montserrat', sans-serif", color: "rgba(255,255,255,0.65)", marginTop: "1.5rem", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "3rem" }}>
              Tire suas dúvidas, agende uma visita ou faça sua matrícula diretamente pelo WhatsApp. Nossa equipe está pronta para te atender!
            </p>
          </div>

          {/* WhatsApp big button */}
          <div className="reveal" style={{ marginBottom: "2rem" }}>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{
                textDecoration: "none",
                fontSize: "1.1rem",
                padding: "1.1rem 3rem",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Falar no WhatsApp
            </a>
          </div>

          {/* Divider */}
          <div className="reveal" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.12)" }} />
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>
              ou nos siga
            </span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.12)" }} />
          </div>

          {/* Instagram */}
          <div className="reveal">
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                textDecoration: "none",
                background: "linear-gradient(135deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D)",
                padding: "0.85rem 2rem",
                borderRadius: 9999,
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 700, fontSize: "0.9rem",
                letterSpacing: "0.06em", textTransform: "uppercase",
                color: "#fff",
                transition: "transform 0.2s ease, box-shadow 0.3s ease",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @{INSTAGRAM_HANDLE}
            </a>
          </div>

          {/* Address / info */}
          <div className="reveal" style={{ marginTop: "3rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                title: "Endereço",
                text: "Av. Ricciotti Paolicchi, 170\nBairro Bonfim, Taubaté - São Paulo - SP",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.02 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.28-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                ),
                title: "Telefone",
                text: "(12) 983207512",
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
                title: "Horário",
                text: "Seg–Sex: 5h45–23h\nSáb: 8h–13h",
              },
            ].map((item) => (
              <div key={item.title} style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                  {item.icon}
                </div>
                <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#d4af37", marginBottom: 4 }}>
                  {item.title}
                </div>
                <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.875rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          FOOTER
          ====================================================== */}
      <footer style={{ background: "#050505", borderTop: "1px solid rgba(212,175,55,0.2)", padding: "3rem 1.5rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "2rem", alignItems: "center", marginBottom: "2rem" }}>

            {/* Logo left */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src="/logo-icon.jpg"
                alt="Full Trainers"
                style={{ height: 44, width: 44, borderRadius: "50%", objectFit: "cover", border: "2px solid #d4af37" }}
              />
              <div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.3rem", letterSpacing: "0.1em", color: "#d4af37" }}>
                  Full Trainers
                </div>
                <div style={{ fontSize: "0.6rem", letterSpacing: "0.16em", color: "#666", textTransform: "uppercase" }}>
                  Gym & Fitness Academy
                </div>
              </div>
            </div>

            {/* Center divider */}
            <div style={{ height: 40, width: 1, background: "rgba(212,175,55,0.2)" }} />

            {/* Social icons right */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              {/* Instagram */}
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "rgba(212,175,55,0.15)", marginBottom: "1.5rem" }} />

          {/* Copyright */}
          <div style={{ textAlign: "center", fontFamily: "'Montserrat', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.04em" }}>
            © 2026 Full Trainers - Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* ======================================================
          FLOATING WHATSAPP BUTTON
          ====================================================== */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Fale no WhatsApp"
        style={{ textDecoration: "none", display: "block" }}
      >
        <div
          style={{
            position: "relative",
            width: 58, height: 58,
            borderRadius: "50%",
            background: "#25D366",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 20px rgba(37,211,102,0.5)",
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </div>
      </a>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          #sobre > div > div {
            grid-template-columns: 1fr !important;
          }
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
        }
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}
