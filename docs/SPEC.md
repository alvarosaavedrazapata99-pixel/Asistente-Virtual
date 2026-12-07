# Especificaciones Técnicas: Tree-Coffee

**Versión:** 2.1.0  
**Última actualización:** 05-12-2026

---

## 📋 Stack Tecnológico

```
Frontend:
├── HTML5 (semántico)
├── CSS3 (minificado inline, Grid/Flexbox)
├── JavaScript vanilla (sin dependencias)
├── Google Fonts (Inter, Fraunces)
└── Video MP4 + Posters JPG

Hosting/Deployment:
├── Ubicación: E:\Tree-Coffee (local)
├── Servidor: (A configurar)
└── Dominio: (A definir)
```

---

## 🎨 Paleta de Colores

```css
--bg: #000000      /* Background oscuro */
--fg: #FFFFFF      /* Foreground blanco */
--mut: #8a8a8a     /* Muted gray */
--line: #1f1f1f    /* Bordes sutiles */
--card: #0b0b0b    /* Fondo cards */
--accent: #e67e22  /* Naranja principal (CTA) */
```

**Accesibilidad:**
- Contraste principal: 21:1 (blanco sobre negro) ✅
- Contraste accent: 7.5:1 (naranja sobre negro) ✅

---

## 📐 Tipografía

| Uso | Font | Peso | Tamaño (Clamp) |
|-----|------|------|-----------------|
| Body | Inter | 400 | 14-17px |
| Heading | Inter | 600 | Responsive |
| Énfasis | Fraunces | 400 italic | Responsive |
| Detalles | Inter | 300-500 | 11-15px |

**Load:** Google Fonts (preconnect + swap)

---

## 📱 Responsive Breakpoints

```css
Mobile:  < 760px   (stack vertical, 1 columna)
Tablet:  760-1120px (2 columnas)
Desktop: > 1120px  (3+ columnas, max-width 1120px)
```

**Videos/Imágenes:**
- Aspect ratios: 2/3 (bebidas), 1/1 (iconos), 9/16 (reels)
- Loading: lazy
- Format: JPG (images), MP4 (videos)

---

## ♿ Accesibilidad (WCAG 2.1 AA)

### Keyboard Navigation
- ✅ Tab order: left-to-right, top-to-bottom
- ✅ Focus outline: 2px naranja (accent)
- ✅ Escape: cierra modal/lightbox
- ✅ Arrow keys: navegación en galería
- ✅ Enter: activar botones/links

### Screen Reader Support
- ✅ Landmark roles: nav, main, section, footer
- ✅ ARIA labels: botones, dialogs, estado
- ✅ Alt text: todas las imágenes
- ✅ aria-pressed: estado toggle
- ✅ aria-hidden: decorativos (canvas)

### Movimiento Reducido
- ✅ `@media(prefers-reduced-motion:reduce)`
- Duración: 0.01ms (desactiva animations)
- Scroll: auto (no smooth)

---

## 🔒 Seguridad

### Content Security Policy
```
default-src 'self'
script-src 'self' 'unsafe-inline' https://fonts.googleapis.com
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com
img-src 'self' data: https:
media-src 'self'
frame-ancestors 'none'
base-uri 'self'
form-action 'self'
```

### Headers HTTP (meta equivalents)
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### URL Validation
- ✅ WhatsApp: solo `https://wa.me/51934467321`
- ✅ Externalización: `rel="noopener noreferrer"`
- ✅ Sanitización en JavaScript

---

## 📊 Performance

### Optimizations
- CSS minificado inline (reducir HTTP requests)
- JavaScript minificado (3 scripts pequeños)
- Lazy loading en imágenes
- Preconnect a Google Fonts
- Video: autoplay muted (stream eficiente)

### Targets (Lighthouse)
```
Performance:   > 85
Accessibility: > 95
Best Practices: > 90
SEO:           > 90
```

---

## 🎬 Componentes Interactivos

### Lightbox Gallery
- Trigger: click en imágenes (.gal, .zoom)
- Controls: botones prev/next, close, keyboard
- Touch: swipe left/right
- Canvas: decorativo (humo de café)

### Video Sound Toggle
- Elemento: #r15 (video con sonido)
- Botón: #r15s
- Estado: aria-pressed (true/false)
- Audio: muted por defecto

### Intersection Observer
- Trigger: `.reveal` elements entran viewport
- Threshold: 12%
- Efecto: añade clase `.on` (opacity/transform)

---

## 📂 Estructura de Assets

```
assets/
├── images/
│   ├── p1.jpg - p6.jpg       (hero + sections)
│   ├── m1.jpg - m4.jpg       (bebidas cuadradas)
│   ├── l1.jpg - l2.jpg       (bebidas landscape)
│   ├── h1.jpg - h2.jpg       (lattes altos)
│   ├── n7.jpg                 (latte + postre)
│   ├── q1.jpg - q6.jpg       (marca QR, sellos)
│   ├── r6.jpg                 (espresso tonic)
│   ├── b0.jpg - b6.jpg       (branding THREE3)
│   ├── rockafe.jpg           (poster video hero)
│   ├── cafe.jpg              (poster video producto)
│   ├── barra.jpg             (poster video reel 15s)
│   └── og-image.jpg          (social share)
│
└── videos/
    ├── rockafe.mp4           (hero video)
    ├── cafe.mp4              (sección producto)
    └── barra.mp4             (reel 15s demo)
```

---

## 🔗 Meta Tags & SEO

```html
<title>Three Coffee | Reels de café + sistema de recompra para cafeterías</title>
<meta name="description" content="Reels de café profesionales y sistema de recompra para cafeterías en Lima. Desde S/120 el reel. Listo en 72h.">

<meta property="og:title" content="Three Coffee: Reels para cafeterías en Lima">
<meta property="og:description" content="Convierte tus bebidas en Reels de Instagram. Desde S/120. Incluye sistema de recompra.">
<meta property="og:image" content="og-image.jpg">
<meta name="theme-color" content="#000000">
```

---

## 📋 Checklist de Deployment

- [ ] Validar con WAVE/Axe DevTools
- [ ] Lighthouse audit (scores > 85)
- [ ] Testing en Firefox, Chrome, Safari, Edge
- [ ] Testing en iPhone, Android (mobile)
- [ ] Verificar loading de fonts (preconnect funciona)
- [ ] Verificar loading de imágenes (lazy funciona)
- [ ] Testing con screen reader (NVDA/JAWS)
- [ ] Testear keyboard navigation completa
- [ ] Verificar CSP en DevTools
- [ ] Verificar no hay console errors/warnings
- [ ] Link checker (todos los links activos)
- [ ] Performance check (< 3s load time)

---

## 🚀 Roadmap Futuro

**Q1 2027:**
- [ ] Form de contacto (captura de emails)
- [ ] A/B testing de CTAs
- [ ] Google Analytics 4 integration
- [ ] Email automation (Mailchimp/Zapier)

**Q2 2027:**
- [ ] Versión en Inglés
- [ ] Comparador de planes interactivo
- [ ] Video testimonial (clientes)
- [ ] Blog de contenido

**Q3 2027:**
- [ ] Mobile app de sellos (PWA)
- [ ] Integración con CRM (HubSpot/Pipedrive)
- [ ] Dashboard de analytics real-time
- [ ] Payment integration (Stripe/Izipay)

---

**Documento vivo.** Actualizar con cambios significativos.
