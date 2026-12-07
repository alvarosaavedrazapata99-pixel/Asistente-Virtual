import Link from "next/link";
import Script from "next/script";
import { ActivarDialog } from "@/components/ActivarDialog";
import { AgendarBtn } from "@/components/AgendarBtn";
import { Despues, Faq, Proceso } from "@/components/Confianza";
import { Demo } from "@/components/Demo";
import { Security } from "@/components/Security";
import { PricingComparison } from "@/components/PricingComparison";
import { Testimonials } from "@/components/Testimonials";
import { Instagram } from "@/components/Instagram";
import { LoopVideo } from "@/components/LoopVideo";
import { Reveal } from "@/components/Reveal";
import { Planes } from "@/components/Planes";
import { PRECIOS_BAJO_CLIC } from "@/lib/planes";

// MARQUEE: Features principales
const MARQUEE = [
  "Fidelización Automática",
  "Bot con IA",
  "WhatsApp Nativo",
  "Leads + CRM",
  "Reportes en Vivo",
  "Google Maps Gratis",
  "Seguimiento 24/7",
  "Club de Sellos Digital",
];

// MENU: 5 items principales (Stripe-level clarity)
const MENU = [
  {
    href: "#demo",
    t: "Cómo funciona",
    d: "Mira tu bot en acción",
    v: "svc_chatbot",
    escritorio: true,
  },
  {
    href: "#planes",
    t: "Planes",
    d: "Desde S/ 2,000 + S/ 450/mes",
    v: "svc_sheets",
    escritorio: true,
  },
  {
    href: "#proceso",
    t: "Proceso",
    d: "5 pasos, sin sorpresas",
    v: "svc_conecta",
    escritorio: true,
  },
  {
    href: "#funcionalidades",
    t: "Funcionalidades",
    d: "Fidelización + Automatización",
    v: "svc_crm",
    escritorio: true,
  },
  {
    href: "#preguntas",
    t: "Preguntas",
    d: "Todo lo que necesitas saber",
    v: "svc_idiomas",
    escritorio: true,
  },
];

// STATS: Números que importan (HubSpot-style)
const STATS = [
  { number: "1000+", label: "Negocios confían en THREE3" },
  { number: "+40%", label: "Aumento en clientes recurrentes" },
  { number: "24/7", label: "Atención automática sin descanso" },
];

export default function Home() {
  return (
    <>
      {/* Progress Bar */}
      <div className="progreso" aria-hidden="true" />

      {/* Navigation - Clean & Simple (WLKR-inspired) */}
      <nav className="nav-wlkr">
        <div className="nav-wlkr-wrapper">
          <a className="nav-brand" href="#top">
            <img alt="THREE3" src="/assets/logo.webp" width={28} height={28} />
            THREE3
          </a>

          <div className="nav-links">
            {MENU.filter((m) => m.escritorio).map((m) => (
              <a key={m.href} href={m.href} className="nav-item">
                {m.t}
              </a>
            ))}
          </div>

          <AgendarBtn evento="nav" corto="Comenzar" />
        </div>
      </nav>

      <main>
        {/* HERO - WLKR Style: Centered, Clean, Powerful */}
        <header className="hero-wlkr" id="top">
          {/* Left Visual */}
          <div className="hero-visual hero-visual-left">
            <LoopVideo
              base="/videos/hero_loop"
              poster="/videos/posters/hero_loop.webp"
              label="Bot respondiendo"
            />
          </div>

          {/* Center Content */}
          <div className="hero-content-wlkr">
            <span className="hero-kicker">● FIDELIZACIÓN AUTOMÁTICA</span>

            <h1 className="hero-title">
              Automatiza tus ventas.
              <br />
              <em>Cada cliente es recurrente.</em>
            </h1>

            <p className="hero-subtitle">
              Un bot de IA que captura datos, registra interesados y te envía reportes.
              <br />
              Comienza hoy con diagnóstico gratis en 3 minutos. Sin tarjeta requerida.
            </p>

            <div className="hero-cta-wlkr">
              <AgendarBtn evento="hero-primary" />
              <Link href="https://treecoffee.three3agency.com" className="btn-secondary">
                Ver demo en vivo →
              </Link>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              {STATS.map((stat, i) => (
                <div key={i} className="stat">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-visual hero-visual-right">
            <LoopVideo
              base="/videos/hero_loop"
              poster="/videos/posters/hero_loop.webp"
              label="Sistema en acción"
            />
          </div>
        </header>

        {/* Marquee: Scroll infinito (Stripe-style) */}
        <div className="mq-premium" aria-hidden="true">
          <div className="mq-track">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((x, i) => (
              <span key={i} className="mq-item">
                {x}
                <span className="mq-dot">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Features Grid (HubSpot-style: 3-4 cols) */}
        <section id="features" className="features-section">
          <div className="w">
            <Reveal className="section-header">
              <span className="mono">Funcionalidades</span>
              <h2>Todo lo que necesitas para crecer</h2>
              <p>Herramientas integradas que trabajan juntas</p>
            </Reveal>

            <Reveal className="features-grid">
              <article className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>Bot de IA Conversacional</h3>
                <p>
                  Responde consultas automáticamente, aprende de cada
                  conversación, mejora mensualmente.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">📱</div>
                <h3>WhatsApp Nativo</h3>
                <p>
                  Conecta directamente con clientes. Sin intermediarios. Usando
                  API oficial de Meta.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">🏆</div>
                <h3>Club de Sellos Digital</h3>
                <p>
                  Programa de fidelización automático. Sellos, recompensas,
                  clientes recurrentes.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Reportes en Vivo</h3>
                <p>
                  Métricas que importan: leads, conversión, clientes perdidos,
                  oportunidades.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">🗺️</div>
                <h3>Google Maps Gratis</h3>
                <p>
                  Completamos tu ficha: fotos, horarios, verificación. Más
                  clientes te encuentran.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">⚙️</div>
                <h3>Integraciones</h3>
                <p>
                  Zapier, Google Sheets, webhooks. Conecta con tus sistemas.
                  Sin límites.
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        {/* Demo Section */}
        <Demo />

        {/* Live Leads CTA Section */}
        <section id="leads-demo" className="leads-cta-section">
          <div className="w">
            <Reveal className="section-header">
              <span className="mono">Resultados en Vivo</span>
              <h2>Sistema de Captura Automática</h2>
              <p>Cada lead se registra automáticamente con nombre, teléfono y estado. Los datos están seguros y organizados.</p>
            </Reveal>

            <div className="cta-leads">
              <article className="leads-benefit">
                <div className="icon">📊</div>
                <h3>Registro Automático</h3>
                <p>Cada cliente que interactúa con tu bot queda guardado en nuestra base de datos</p>
              </article>

              <article className="leads-benefit">
                <div className="icon">🔐</div>
                <h3>Datos Seguros</h3>
                <p>Encriptación de extremo a extremo. Cumplimos LGPD y regulaciones de privacidad</p>
              </article>

              <article className="leads-benefit">
                <div className="icon">📈</div>
                <h3>Reportes Personalizados</h3>
                <p>Accede a tu Sheet privado con métricas de conversión, leads perdidos y oportunidades</p>
              </article>
            </div>

            <div className="cta-leads-action">
              <p>Cada cliente que adquiere THREE3 recibe su propio Google Sheet privado con acceso exclusivo.</p>
              <AgendarBtn evento="leads-cta" />
            </div>
          </div>
        </section>

        {/* Pricing: Tabla + Comparison */}
        <Planes />
        <PricingComparison />

        {/* Proceso: Timeline */}
        <Proceso />

        {/* Funcionalidades */}
        <Despues />

        {/* Security */}
        <Security />

        {/* Testimonials: Social Proof */}
        <Testimonials />

        {/* Instagram */}
        <Instagram />

        {/* FAQ */}
        <Faq />

        {/* Final CTA Section */}
        <section className="final-premium" id="final">
          <div className="w">
            <Reveal className="final-content">
              <span className="kicker">Comienza hoy</span>
              <h2>¿Listo para crecer?</h2>
              <p>
                El diagnóstico es gratis. Sin compromiso. Sin tarjeta de
                crédito.
              </p>
              <div className="cta-final">
                <AgendarBtn evento="final-primary" />
                <div style={{ marginTop: "12px" }}>
                  <Link href="https://treecoffee.three3agency.com" className="btn-secondary">
                    O prueba la demo interactiva primero
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <div className="w">
        <footer className="footer-premium">
          <div className="footer-content">
            <div className="footer-brand">
              <strong>THREE3</strong>
              <p>Fidelización automática para negocios</p>
            </div>
            <nav className="footer-nav">
              <Link href="/legal#privacidad">Privacidad</Link>
              <Link href="/legal#terminos">Términos</Link>
              <Link href="/legal#consumidor">Consumidor</Link>
              <Link href="/legal">Legal</Link>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© 2026 THREE3. Todos los derechos reservados.</span>
            <span>Hecho en Perú 🇵🇪</span>
          </div>
        </footer>
      </div>

      {/* Sticky CTA (Loom-style) */}
      <div className="sticky-cta" id="sticky" hidden>
        <AgendarBtn evento="sticky" />
      </div>

      {/* Dialogs & Scripts */}
      <ActivarDialog />
      <Script
        src="/widget.js"
        data-cliente="three3"
        strategy="afterInteractive"
      />
      <Script src="/activar.js" strategy="afterInteractive" />
      <Script src="/ui.js" strategy="afterInteractive" />
      {process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
