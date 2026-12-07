import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { rateLimit } from './middleware/rateLimit.js';
import { securityHeaders, corsHeaders } from './middleware/security.js';
import { validateLead, sanitize } from './utils/validation.js';
import { handleError, AppError, ValidationError, DuplicateError, DatabaseError } from './utils/errors.js';
import { logger } from './utils/logger.js';
import { config, validateConfig } from './config/env.js';
import { getGoogleSheetsClient } from './integrations/googleSheets.js';

validateConfig();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFile = path.join(__dirname, 'data', 'leads.json');

// Inicializar Supabase
let supabase = null;
if (config.SUPABASE_URL && config.SUPABASE_ANON_KEY) {
  supabase = createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  logger.info('✅ Supabase conectado');
} else {
  logger.warn('⚠️ Supabase no configurado, usando archivo local');
  if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
  }
}

// Inicializar Resend
const resend = config.RESEND_API_KEY ? new Resend(config.RESEND_API_KEY) : null;
if (resend) {
  logger.info('✅ Resend configurado');
} else {
  logger.warn('⚠️ Resend no configurado');
}

// Inicializar Google Sheets
const sheetsClient = getGoogleSheetsClient({
  GOOGLE_SHEET_ID: process.env.GOOGLE_SHEET_ID,
  GOOGLE_SHEET_TAB: process.env.GOOGLE_SHEET_TAB || 'leads',
  GOOGLE_CREDENTIALS: process.env.GOOGLE_CREDENTIALS,
});

if (process.env.GOOGLE_SHEET_ID) {
  sheetsClient.initializeSheet().catch(e => logger.error('Sheets init error', e));
  logger.info('✅ Google Sheets configurado');
} else {
  logger.warn('⚠️ Google Sheets no configurado');
}

// Tipos MIME
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

// Enviar emails
async function sendEmails(email, business) {
  if (!resend) {
    logger.warn('Resend no configurado, emails no enviados');
    return;
  }

  try {
    // Email al cliente
    await resend.emails.send({
      from: config.FROM_EMAIL,
      to: email,
      subject: '✨ ¡Bienvenido a THREE3! Tu reel ya está en camino',
      html: `
        <h2>Hola ${sanitize(business)},</h2>
        <p>Gracias por registrarte en <strong>Tree-Coffee</strong>.</p>
        <p>En los próximos 3 días, tu primer reel estará listo. Te lo enviaremos por correo.</p>
        <p><strong>¿Qué sigue?</strong></p>
        <ul>
          <li>Tu sistema de lealtad con recompra cada 6 bebidas</li>
          <li>Contenido que convierte: reels profesionales cada semana</li>
          <li>Seguimiento automático de clientes</li>
        </ul>
        <p>Preguntas: <a href="https://wa.me/51934467321">WhatsApp +51 934467321</a></p>
        <p>¡Tu café merece ser visto!</p>
      `
    });

    // Email a THREE3
    await resend.emails.send({
      from: config.FROM_EMAIL,
      to: config.THREE3_EMAIL,
      subject: `🎯 Nuevo lead: ${business}`,
      html: `
        <h3>Nuevo registro en Tree-Coffee</h3>
        <p><strong>Negocio:</strong> ${sanitize(business)}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Hora:</strong> ${new Date().toLocaleString('es-PE')}</p>
      `
    });

    logger.info(`Emails enviados para: ${email}`);

    // Sync to Google Sheets if configured
    if (process.env.GOOGLE_SHEET_ID) {
      sheetsClient.appendLead({
        email,
        phone: '', // Will be passed in context
        business,
        source: 'email',
      }).catch(e => logger.error('Sheets sync error', e));
    }
  } catch (error) {
    logger.error('Error enviando emails', error);
  }
}

// Guardar lead
async function saveLead(email, phone, business, source) {
  const now = new Date();

  try {
    // Si Supabase está disponible, guardar ahí
    if (supabase) {
      // Verificar duplicados (últimas 24h)
      const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000).toISOString();
      const { data: existing, error: checkError } = await supabase
        .from('leads')
        .select('id')
        .eq('email', email)
        .gte('created_at', oneDayAgo);

      if (checkError) throw new DatabaseError(checkError.message);
      if (existing && existing.length > 0) {
        throw new DuplicateError();
      }

      // Insertar en Supabase
      const { data, error } = await supabase
        .from('leads')
        .insert([
          {
            email,
            phone,
            business: sanitize(business),
            source: source || 'web',
            user_agent: 'web',
          },
        ])
        .select();

      if (error) throw new DatabaseError(error.message);

      logger.info(`Lead guardado en Supabase: ${email}`);

      // Enviar emails en background
      sendEmails(email, business).catch(e => logger.error('Email error', e));

      // Sync to Google Sheets en background
      if (process.env.GOOGLE_SHEET_ID) {
        sheetsClient.appendLead({
          email,
          phone,
          business: sanitize(business),
          source: source || 'web',
        }).catch(e => logger.error('Sheets sync error', e));
      }

      return { success: true, id: data[0].id };
    }

    // Fallback a archivo local
    const leads = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000);
    const isDuplicate = leads.some(
      (l) => l.email === email && new Date(l.timestamp) > oneDayAgo
    );

    if (isDuplicate) {
      throw new DuplicateError();
    }

    const newLead = {
      id: Date.now(),
      email,
      phone,
      business: sanitize(business),
      source,
      timestamp: now.toISOString(),
      userAgent: 'web',
    };

    leads.push(newLead);
    fs.writeFileSync(dataFile, JSON.stringify(leads, null, 2));

    logger.info(`Lead guardado en archivo: ${email}`);
    return { success: true, id: newLead.id };
  } catch (error) {
    throw error instanceof AppError ? error : new DatabaseError('Error guardando lead');
  }
}

// Servidor
const server = http.createServer((req, res) => {
  // Enhanced security headers
  securityHeaders(req, res);

  // CORS dinámico desde config
  const allowedOrigins = [
    'http://localhost:3000',
    config.CORS_ORIGIN,
    'https://three3agency.com',
    'https://www.three3agency.com',
  ].filter(Boolean);

  corsHeaders(req, res, allowedOrigins);

  // POST: Captura de leads
  if (req.method === 'POST' && req.url === '/api/leads') {
    // Apply rate limiting
    if (!rateLimit(req, res)) {
      return;
    }

    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
      if (body.length > 1000) {
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Payload too large' }));
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        let data;
        try {
          data = JSON.parse(body);
        } catch {
          throw new ValidationError('JSON inválido');
        }

        // Validar con Zod
        const validation = validateLead(data);
        if (!validation.success) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: validation.error,
          }));
          return;
        }

        const { email, phone, business, source } = validation.data;
        const result = await saveLead(email, phone, business, source);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, id: result.id }));
      } catch (error) {
        handleError(res, error);
      }
    });
    return;
  }

  // GET: Health check
  if (req.method === 'GET' && req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      supabase: supabase ? 'connected' : 'disconnected',
      resend: resend ? 'connected' : 'disconnected',
    }));
    return;
  }

  // GET: Servir archivos estáticos
  let filePath;

  if (req.url.startsWith('/assets/')) {
    filePath = path.join(__dirname, req.url);
  } else {
    filePath = path.join(__dirname, 'src', req.url === '/' ? 'index.html' : req.url);
  }

  // Prevenir directory traversal
  const realPath = path.resolve(filePath);
  const srcDir = path.resolve(path.join(__dirname, 'src'));
  const assetsDir = path.resolve(path.join(__dirname, 'assets'));

  if (!realPath.startsWith(srcDir) && !realPath.startsWith(assetsDir)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - No encontrado</h1>');
    return;
  }

  // Si sigue sin existir
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Recurso no encontrado</h1>');
    return;
  }

  // Es un directorio
  if (fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Leer y servir archivo
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 - Error interno</h1>');
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    res.end(data);
  });
});

server.listen(config.PORT, () => {
  logger.info(`THREE3 Tree-Coffee en línea`);
  logger.info(`http://localhost:${config.PORT}`);
  logger.info(`Leads guardados en: data/leads.json`);
});

// Manejo de errores global
process.on('uncaughtException', (error) => {
  logger.error('Error no capturado', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Promise rechazada sin manejo', { reason, promise });
});
