# 🚀 Desarrollo Local — Tree-Coffee

## Setup Inicial

### 1. **Instalar Node.js** (si no lo tienes)
Descarga desde [nodejs.org](https://nodejs.org/) (versión LTS recomendada)

Verifica que esté instalado:
```bash
node --version
npm --version
```

### 2. **Iniciar el servidor local**

Abre PowerShell o CMD en la carpeta del proyecto y ejecuta:

```bash
node server.js
```

O si prefieres usar npm:
```bash
npm start
```

Deberías ver:
```
🚀 THREE3 Tree-Coffee en línea
📍 http://localhost:3000
💾 Leads guardados en: data/leads.json
```

### 3. **Abrir en navegador**

Ve a: `http://localhost:3000`

---

## 📝 Testing Local

### Validar Seguridad
```
✓ Abre DevTools (F12)
✓ Verifica Console (sin errores)
✓ Tab "Security" (green checkmark)
✓ Tab "Network" (content-types correctos)
```

### Validar Formulario
```
✓ Haz click en botón "Agendar llamada"
✓ Debe abrirse modal de captura
✓ Llena: email, teléfono, negocio
✓ Click en "Agendar ahora"
✓ Debe mostrar "✓ Listo! Te contactaremos pronto"
```

### Validar Leads Guardados
Los leads se guardan en: `data/leads.json`

Contenido esperado:
```json
[
  {
    "id": 1733397600000,
    "email": "ejemplo@cafe.com",
    "phone": "+51912345678",
    "business": "Mi Cafetería",
    "source": "web",
    "timestamp": "2026-12-05T14:30:00.000Z",
    "userAgent": "web"
  }
]
```

---

## 🔒 Seguridad Integrada

### Backend (server.js)
- ✅ Validación de email
- ✅ Validación de teléfono peruano (+51)
- ✅ Sanitización de inputs
- ✅ Prevención de directory traversal
- ✅ Límite de tamaño de payload
- ✅ Deduplicación (24h)

### Frontend (index.html)
- ✅ CSP headers
- ✅ CSRF protection (mismo origen)
- ✅ Validación de inputs antes de envío
- ✅ Sanitización de salida

### Headers HTTP
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
```

---

## 🧪 Testing Manual

### 1. Email válido
✓ Acepta: `cafe@example.com`
✗ Rechaza: `cafe@`, `@example.com`, `cafe.example.com`

### 2. Teléfono válido
✓ Acepta: `+51912345678`, `51912345678`, `+51 9 1234 5678`
✗ Rechaza: `1234567890`, `+1234567890`

### 3. Negocio
✓ Acepta: `Café La Esquina` (2+ caracteres)
✗ Rechaza: `A` (muy corto)

### 4. Duplicados
Si envías el mismo email dentro de 24h:
```json
{
  "success": false,
  "error": "Email registrado recientemente"
}
```

---

## 📊 Logs y Debugging

### Ver logs del servidor
En la consola donde ejecutaste `node server.js` verás:

```
✓ Lead guardado: cafe@example.com
Error guardando lead: [error details]
Error en POST /api/leads: [error details]
```

### Ver en DevTools
1. Abre DevTools (F12)
2. Ve a "Network"
3. Filtra por "api/leads"
4. Haz click en el request
5. Ve a "Response" para ver la respuesta

---

## 🛑 Parar el servidor

Presiona `Ctrl + C` en la consola

---

## 📦 Deploy (Próximo paso)

Para deployment en producción:
- Usar plataforma como Heroku, Vercel, Railway
- Configurar base de datos (MongoDB, Supabase)
- Agregar email service (SendGrid, Mailgun)
- Implementar HTTPS
- Agregar rate limiting

---

## 🚨 Troubleshooting

### "Port 3000 is already in use"
Cambia el puerto en `server.js`:
```js
const PORT = 3001; // O cualquier puerto libre
```

### "Cannot find module..."
Asegúrate de estar en la carpeta correcta:
```bash
cd E:\Tree-Coffee
node server.js
```

### Formulario no envía datos
Abre DevTools → Console → Network → revisa errores

### CSS/Imágenes no cargan
Verifica que las rutas en `src/index.html` sean relativas:
```html
<!-- ✓ Correcto -->
<img src="../assets/images/m1.jpg">

<!-- ✗ Incorrecto -->
<img src="assets/images/m1.jpg">
```

---

**Listo para desarrollar. ¿Preguntas?** 🎯
