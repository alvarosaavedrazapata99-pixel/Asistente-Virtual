import empresa from "@/config/empresa.config.json";
import reels from "@/config/reels.config.json";
import { LoopVideo } from "./LoopVideo";
import { Reveal } from "./Reveal";

const wa = (texto: string) => `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
const desde = reels.precio_desde as number | null;
const precio: number | null = typeof desde === "number" && desde > 0 ? desde : null;
const caso = reels.caso.permiso_escrito && reels.caso.video_base ? reels.caso : null;

const RUBROS = ["Restaurantes", "Cafeterías", "Tiendas", "Salones y spas", "Gimnasios", "Hoteles"];

/** Reels para negocios: el servicio que hoy se vende, arriba en la página de inicio. */
export function Reels() {
  return (
    <section id="reels" className="tc-sec">
      <div className="w">
        <Reveal className="tc-wrap">
          <div className="tc-top">
            <div className="tc-copy">
              <span className="mono">Reels para tu negocio</span>
              <h2>Reels que hacen que te visiten</h2>
              <p className="tc-sub">Videos de 15 segundos con tu producto real, tu local y tu marca, listos para Instagram y TikTok.</p>
              <ul className="tc-pts">
                <li><b>15 s</b> con sonido, en formato vertical</li>
                <li><b>Tu producto real</b>, grabado en tu local</li>
                <li><b>Tu logo</b> al cierre de cada reel</li>
              </ul>
              {precio !== null && (
                <p className="reel-precio">
                  <small>Reel desde</small>
                  <b>S/ {precio.toLocaleString("en-US")}</b>
                  <span>Precio final por escrito antes de producir.</span>
                </p>
              )}
              <div className="cta">
                <a className="btn amb" href={wa("Hola THREE3, quiero un reel para mi negocio")} target="_blank" rel="noopener noreferrer" data-ev="reels:wa">Pedir mi reel por WhatsApp</a>
                <a className="btn ghost" href="/cafeterias">Ver ejemplos para cafeterías</a>
              </div>
            </div>
            <div className="tc-media">
              {caso ? (
                <LoopVideo base={caso.video_base} poster={caso.poster} label={`Reel para ${caso.negocio}`} />
              ) : (
                <LoopVideo base="/videos/cafe_loop" poster="/videos/posters/cafe_loop.webp" label="Barra de una cafetería con la máquina de espresso y una taza de café" />
              )}
              <span className="tc-badge">{caso ? `${caso.negocio} · ${caso.rubro}` : "Ejemplo · reel de 15 s"}</span>
            </div>
          </div>
          <ul className="reel-rubros" aria-label="Rubros">
            {RUBROS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <ul className="tc-packs tc-steps" aria-label="Cómo trabajamos">
            <li><small>Paso 1</small><b>Nos escribes</b><span>Nos cuentas de tu negocio y qué quieres mostrar.</span></li>
            <li><small>Paso 2</small><b>Apruebas la idea</b><span>Te enviamos el concepto del reel antes de grabar.</span></li>
            <li><small>Paso 3</small><b>Reel listo</b><span>Grabamos y lo entregamos en 72 h desde tu aprobación.</span></li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
