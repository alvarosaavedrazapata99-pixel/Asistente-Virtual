import type { Metadata } from "next";
import Link from "next/link";
import empresa from "@/config/empresa.config.json";
import planes from "@/config/planes.config.json";
import s from "./legal.module.css";

/** Los datos vacíos en empresa.config.json no se muestran: la página nunca enseña marcadores de borrador. */
const lleno = (v?: string) => (v ?? "").trim();
const ACLARACION = planes.aclaracion;
const titular = lleno(empresa.razon_social) || "THREE3";
const libro = lleno((empresa as { libro_reclamaciones?: string }).libro_reclamaciones);

export const metadata: Metadata = {
  title: "Información legal · THREE3",
  description: "Política de privacidad, términos del servicio y política de consumidor de THREE3.",
};

export default function Legal() {
  const correo = lleno(empresa.correo);
  const mail = <a href={`mailto:${correo}`}>{correo}</a>;
  const proveedor = [
    lleno(empresa.razon_social) && `Razón social: ${lleno(empresa.razon_social)}`,
    lleno(empresa.ruc) && `RUC: ${lleno(empresa.ruc)}`,
    lleno(empresa.domicilio) && `Domicilio: ${lleno(empresa.domicilio)}`,
  ].filter(Boolean) as string[];
  return (
    <div className={`${s.page} legal-plain`}>
      <header className={s.marca}>
        <Link href="/" className={s.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/assets/logo.webp" width={30} height={30} />
          THREE3
        </Link>
        <Link href="/" className={s.volver}>← Volver al sitio</Link>
      </header>
      <main>
        <h1>Información legal</h1>
        <p className={s.meta}>Actualizado el 21 de diciembre de 2026.</p>

        <nav className={s.idx} aria-label="Contenido">
          <ol>
            <li><a href="#privacidad">Política de privacidad</a></li>
            <li><a href="#terminos">Términos del servicio</a></li>
            <li><a href="#consumidor">Política de consumidor</a></li>
            <li><a href="#derechos">Derechos reservados</a></li>
            <li><a href="#proveedor">Datos de contacto</a></li>
          </ol>
        </nav>

        <h2 id="privacidad">1. Política de privacidad</h2>
        <p>El tratamiento de datos personales se rige por la Ley N.º 29733, Ley de Protección de Datos Personales, y su reglamento. El responsable del tratamiento es {titular}.</p>
        <h3>Qué datos recogemos</h3>
        <p>Los que escribes en el formulario, el diagnóstico o el chat: nombre, nombre de tu negocio (opcional), correo o celular, las respuestas del diagnóstico (rubro, volumen de consultas, canales, urgencia, rango de inversión) y el detalle de lo que necesitas. No pedimos datos sensibles.</p>
        <h3>Para qué los usamos</h3>
        <p>Solo para responder tu solicitud y coordinar tu diagnóstico gratis. No los vendemos ni los usamos para otros fines sin pedirte antes tu consentimiento.</p>
        <h3>Consentimiento</h3>
        <p>Antes de enviar el formulario debes marcar una casilla, que no viene premarcada, para autorizar el uso de tus datos. Puedes retirar tu consentimiento en cualquier momento.</p>
        <h3>Cuánto tiempo los conservamos</h3>
        <p>Mientras los necesitemos para atender tu solicitud. Si nos pides que los eliminemos, los eliminamos.</p>
        <h3>Con quién los compartimos</h3>
        <p>Solo con los proveedores técnicos que hacen funcionar el servicio: alojamiento web (Cloudflare), base de datos (Supabase) y envío de correos (Resend). Los pagos con Mercado Pago los procesa Mercado Pago; THREE3 no guarda datos de tu tarjeta.</p>
        <h3>Tus derechos</h3>
        <p>Puedes pedir acceso, rectificación, cancelación y oposición (derechos ARCO) escribiendo a {mail}. Si consideras que no atendimos tu pedido, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p>
        <h3>Seguridad</h3>
        <p>La web usa HTTPS, el formulario tiene protección contra spam y no se envían datos personales en la dirección (URL) de la página. Si ocurre un incidente que afecte tus datos, lo comunicaremos como exige la normativa.</p>
        <h3>Medición anónima</h3>
        <p>Nuestras páginas de enlaces miden visitas y clics de forma anónima, sin cookies ni datos que te identifiquen.</p>

        <h2 id="terminos">2. Términos del servicio</h2>
        <ul>
          <li>El diagnóstico automático es gratis, toma unos 3 minutos y no te obliga a contratar. Sus cifras son estimaciones orientativas calculadas con lo que respondes, no una garantía de resultados. Si lo pides, una persona lo revisa contigo en una llamada breve.</li>
          <li>Antes de empezar recibes una propuesta escrita con alcance, plazo y precio en soles (S/). El servicio empieza cuando aceptas esa propuesta, y el precio final es el de la propuesta aceptada.</li>
          <li>Los planes de bots tienen un pago inicial y una mensualidad. La mensualidad incluye plataforma, IA, vigilancia, copias de seguridad, horas de mejora y un reporte.</li>
          <li>{ACLARACION}</li>
          <li>Los pagos en línea se procesan con Mercado Pago. Mientras no se anuncie lo contrario, funcionan solo en modo de prueba y no se cobra dinero real.</li>
          <li>Nuestros asistentes virtuales se identifican como inteligencia artificial dentro de la conversación (Ley N.º 31814). Los entregables pasan por revisión humana.</li>
          <li>Cada entrega incluye por escrito su alcance de uso. El cliente declara que el material que aporta es suyo o tiene permiso para usarlo.</li>
          <li>Las condiciones de cancelación, suspensión y responsabilidad quedan por escrito en la propuesta que aceptas.</li>
        </ul>

        <h2 id="consumidor">3. Política de consumidor</h2>
        <p>Informamos de forma clara el precio, la moneda, el alcance y las condiciones antes de que pagues, conforme al Código de Protección y Defensa del Consumidor (Ley N.º 29571).</p>
        {libro ? (
          <p><a className={s.libro} href={libro} target="_blank" rel="noopener noreferrer">Libro de Reclamaciones virtual</a></p>
        ) : null}
        <p>Para una consulta, una queja o un reclamo, escríbenos a {mail}. Las condiciones de reembolso quedan por escrito en la propuesta.</p>

        <h2 id="derechos">4. Derechos reservados</h2>
        <p>Los textos, diseños, videos, animaciones, personajes, código y modelos 3D de este sitio están protegidos por el Decreto Legislativo N.º 822, Ley sobre el Derecho de Autor. El nombre THREE3, su logotipo y el personaje Tri pertenecen a {titular}.</p>
        <p>© 2026 THREE3. Todos los derechos reservados. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización escrita del titular.</p>

        <h2 id="proveedor">5. Datos de contacto</h2>
        {proveedor.length > 0 && <p>{proveedor.join(". ")}.</p>}
        <p>Correo: {mail}. WhatsApp: +{empresa.whatsapp.replace(/^51/, "51 ").replace(/(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3")}.</p>

        <p className={s.pie}>© 2026 THREE3. Todos los derechos reservados. <Link href="/">Volver al sitio</Link></p>
      </main>
    </div>
  );
}
