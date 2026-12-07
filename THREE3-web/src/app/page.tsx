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

const MARQUEE = ["Bot con IA", "WhatsApp", "Leads", "CRM", "Reportes", "Seguimiento", "Fidelización", "Google Maps"];

/** Menú: cada sección tiene un video corto (versión liviana) que se ve al pasar el cursor o al abrir el menú en el celular. */
const MENU = [
  { href: "#demo", t: "Qué es", d: "Cómo funciona tu bot de fidelización", v: "svc_chatbot", escritorio: true },
  { href: "#cafeterias", t: "Cafeterías", d: "Reels para tu cafetería", v: "svc_crm", escritorio: true },
  { href: "#planes", t: "Planes", d: "Elige cómo empezar", v: "svc_sheets", escritorio: true },
  { href: "#proceso", t: "Cómo funciona", d: "Cinco pasos, sin sorpresas", v: "svc_conecta", escritorio: true },
  { href: "#despues", t: "Funcionalidades", d: "Reportes, CRM y seguimiento", v: "svc_crm", escritorio: true },
  { href: "#preguntas", t: "Preguntas", d: "Antes de decidir", v: "svc_idiomas", escritorio: true },
];

export default function Home() {
  return (
    <>
      <div className="progreso" aria-hidden="true" />
      <nav aria-label="Principal">
        <div className="navprev" id="navprev" hidden aria-hidden="true">
          <video muted loop playsInline preload="none" />
          <p />
        </div>
        <div className="w nav-in">
          <a className="brand" href="#top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/assets/logo.webp" width={34} height={34} />
            THREE3
          </a>
          <div className="links">
            {MENU.filter((m) => m.escritorio).map((m) => (
              <a key={m.href} href={m.href} data-prev={m.v} data-desc={m.d}>{m.t}</a>
            ))}
          </div>
          <div className="nav-act">
            <AgendarBtn evento="nav" corto="Diagnóstico" />
            <button type="button" className="burger" id="burger" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú">
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="menu" id="menu" hidden>
          <div className="w">
            {MENU.map((m, i) => (
              <a key={m.href} href={m.href} className="mi" style={{ "--i": i } as React.CSSProperties}>
                <video className="mthumb" muted loop playsInline preload="none" data-v={m.v} aria-hidden="true" tabIndex={-1} />
                <span><b>{m.t}</b><small>{m.d}</small></span>
              </a>
            ))}
            <a href="#instagram" className="mi mi-s" style={{ "--i": MENU.length } as React.CSSProperties}><span><b>Instagram</b></span></a>
            <Link href="/legal" className="mi mi-s" style={{ "--i": MENU.length + 1 } as React.CSSProperties}><span><b>Información legal</b></span></Link>
          </div>
        </div>
      </nav>

      <main>
      <div className="w">
        <header className="hero" id="top">
          <div className="hero-copy">
            <h1>
              Automatiza tus ventas.
              <br />
              Cada cliente queda <em>registrado</em>.
            </h1>
            <p className="lead">
              Un bot que captura datos automáticamente, registra cada interesado y te envía reportes. Comienza con diagnóstico gratis: 3 minutos, sin tarjeta requerida.
            </p>
            <div className="cta">
              <AgendarBtn evento="hero" />
              <a className="btn ghost" href="#planes">Ver planes</a>
            </div>
          </div>
          <div className="hero-media">
            <LoopVideo base="/videos/hero_loop" poster="/videos/posters/hero_loop.webp" label="Tri, la mascota de THREE3, atendiendo a un cliente" />
          </div>
          <div className="proof">
            <div><b>1000+</b>negocios confían en nosotros</div>
            <div><b>Gratis</b>diagnóstico en 3 minutos</div>
            {PRECIOS_BAJO_CLIC ? <div><b>Por escrito</b>propuesta antes de pagar</div> : <div><b>S/ 2,000</b>pago inicial desde</div>}
          </div>
        </header>
      </div>

      <div className="mq" aria-hidden="true">
        <div>
          {[...MARQUEE, ...MARQUEE].map((x, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span>{x}</span>
              <span style={{ color: "var(--cy)" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <Demo />

      <section id="cafeterias" className="tc-sec">
        <div className="w">
          <Reveal className="tc-wrap">
            <div className="tc-top">
              <div className="tc-copy">
                <span className="mono">Para cafeterías</span>
                <h2>Reels que llenan tu cafetería</h2>
                <p className="tc-sub">Contenido profesional con tus bebidas y tu marca, listo para publicar.</p>
                <ul className="tc-pts">
                  <li><b>15 s</b> con sonido, listos para Instagram</li>
                  <li><b>Tu marca</b> aparece al final del reel</li>
                  <li><b>Recompra</b> con sellos digitales por WhatsApp</li>
                </ul>
                <div className="cta">
                  <a className="btn" href="/cafeterias">Ver Tree Coffee en vivo →</a>
                  <a className="btn ghost" href="https://wa.me/51934467321?text=Hola%20THREE3%2C%20quiero%20agendar%20una%20llamada%20privada%20para%20mi%20cafeter%C3%ADa">Agendar llamada privada</a>
                </div>
              </div>
              <div className="tc-media">
                <LoopVideo base="/videos/cafe_loop" poster="/videos/posters/cafe_loop.webp" label="Barra de una cafetería con la máquina de espresso y una taza de café" />
                <span className="tc-badge">Reel de 15 s · con sonido</span>
              </div>
            </div>
            <ul className="tc-packs tc-steps" aria-label="Cómo trabajamos">
              <li><small>Paso 1</small><b>Llamada privada</b><span>Conversamos sobre tu cafetería, tu carta y tu objetivo.</span></li>
              <li><small>Paso 2</small><b>Propuesta a tu medida</b><span>Aprobamos el concepto de cada reel antes de producir.</span></li>
              <li><small>Paso 3</small><b>Reels listos</b><span>Producimos y entregamos en 72 h desde tu aprobación.</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <Planes />

      <Proceso />

      <Despues />

      <Security />

      <PricingComparison />

      <Testimonials />

      <Instagram />

      <Faq />

      <section className="final" id="final">
        <div className="w">
          <span className="mono">Empieza hoy</span>
          <h2 style={{ marginTop: 12 }}>Hablemos de tu negocio</h2>
          <div className="cta" style={{ justifyContent: "center" }}>
            <AgendarBtn evento="final" />
            <a className="btn ghost" href="#planes">Ver planes</a>
          </div>
        </div>
      </section>

      </main>

      <div className="w">
        <footer>
          <span>© 2026 THREE3. Todos los derechos reservados.</span>
          <span>
            <Link href="/legal#privacidad">Privacidad</Link> · <Link href="/legal#terminos">Términos</Link> ·{" "}
            <Link href="/legal#consumidor">Consumidor</Link> · <Link href="/legal">Información legal</Link>
          </span>
        </footer>
      </div>
      <div className="sticky-cta" id="sticky" hidden>
        <AgendarBtn evento="sticky" />
      </div>
      <ActivarDialog />
      {/* Bot propio de THREE3: solo aparece cuando el cliente "three3" existe y está activo en la base */}
      <Script src="/widget.js" data-cliente="three3" strategy="afterInteractive" />
      <Script src="/activar.js" strategy="afterInteractive" />
      <Script src="/ui.js" strategy="afterInteractive" />
      {process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />}
    </>
  );
}
