import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PROPERTIES_CATALOG } from './src/data/properties.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Fila de recepção em memória da sessão do servidor (sem expor dados via GET público).
// Em produção, configure LEAD_WEBHOOK_URL / PARTNER_WEBHOOK_URL ou conecte o banco de dados.
interface StoredRecord {
  protocol: string;
  receivedAt: string;
  payload: Record<string, unknown>;
}
const sessionLeadQueue: StoredRecord[] = [];
const sessionPartnerQueue: StoredRecord[] = [];

function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidBrazilianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

function generateProtocol(prefix: string): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${datePart}-${randomPart}`;
}

async function forwardToWebhook(
  url: string | undefined,
  token: string | undefined,
  body: Record<string, unknown>
): Promise<{ forwarded: boolean }> {
  if (!url || !url.startsWith('http')) {
    return { forwarded: false };
  }
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    return { forwarded: response.ok };
  } catch {
    return { forwarded: false };
  }
}

async function startServer() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  // Cabeçalhos básicos de segurança (sem quebrar preview em iframe)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // ---------------------------------------------------------------------------
  // SEO Dinâmico: robots.txt e sitemap.xml (incluindo URLs individuais de cada empreendimento)
  // ---------------------------------------------------------------------------
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(
      /\/$/,
      ''
    );
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(
      /\/$/,
      ''
    );
    const today = new Date().toISOString().split('T')[0];

    const staticRoutes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/empreendimentos', priority: '0.9', changefreq: 'daily' },
      { path: '/sobre', priority: '0.7', changefreq: 'monthly' },
      { path: '/seja-um-corretor', priority: '0.7', changefreq: 'monthly' },
      { path: '/contato', priority: '0.8', changefreq: 'monthly' },
      { path: '/privacidade', priority: '0.3', changefreq: 'yearly' },
    ];

    const propertyRoutes = PROPERTIES_CATALOG.map((property) => ({
      path: `/empreendimentos/${property.slug}`,
      priority: '0.85',
      changefreq: 'weekly',
    }));

    const urls = [...staticRoutes, ...propertyRoutes]
      .map(
        (route) => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
      )
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

    res.type('application/xml').send(xml);
  });

  // ---------------------------------------------------------------------------
  // API Pública do Catálogo (Preparada para futura integração com DB/CMS)
  // ---------------------------------------------------------------------------
  app.get('/api/properties', (_req, res) => {
    res.json({
      source: 'belettati_catalog',
      total: PROPERTIES_CATALOG.length,
      items: PROPERTIES_CATALOG,
    });
  });

  app.get('/api/properties/:slug', (req, res) => {
    const property = PROPERTIES_CATALOG.find((item) => item.slug === req.params.slug);
    if (!property) {
      res.status(404).json({ error: 'Empreendimento não encontrado.' });
      return;
    }
    res.json({ item: property });
  });

  // ---------------------------------------------------------------------------
  // Motor de Conversão: Recepção segura de Leads (LGPD + Anti-Spam + UTM)
  // ---------------------------------------------------------------------------
  app.post('/api/leads', async (req, res) => {
    const body = req.body ?? {};

    // Honeypot anti-spam: responde sucesso silencioso para bots sem processar
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(201).json({
        ok: true,
        protocol: generateProtocol('BLT'),
        message: 'Solicitação recebida com sucesso.',
      });
      return;
    }

    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 30);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const lgpdConsent = Boolean(body.lgpdConsent);

    if (name.length < 2) {
      res.status(400).json({ error: 'Informe seu nome completo para o atendimento.' });
      return;
    }
    if (!isValidBrazilianPhone(phone)) {
      res.status(400).json({ error: 'Informe um número de WhatsApp ou telefone válido com DDD.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Informe um endereço de e-mail válido.' });
      return;
    }
    if (!lgpdConsent) {
      res.status(400).json({
        error: 'É necessário concordar com a Política de Privacidade para enviarmos o retorno.',
      });
      return;
    }

    const protocol = generateProtocol('BLT');
    const receivedAt = new Date().toISOString();

    const structuredLead = {
      protocol,
      receivedAt,
      name,
      phone,
      email,
      propertyId: sanitizeText(body.propertyId, 64) || null,
      propertyName: sanitizeText(body.propertyName, 160) || null,
      subject: sanitizeText(body.subject, 120) || 'Atendimento comercial',
      preferredChannel: sanitizeText(body.preferredChannel, 30) || 'WhatsApp',
      message: sanitizeText(body.message, 800) || null,
      originPage: sanitizeText(body.originPage, 200) || '/',
      originSection: sanitizeText(body.originSection, 100) || 'formulario',
      lgpdConsent: true,
      utm: {
        utm_source: sanitizeText(body.utm?.utm_source, 100) || null,
        utm_medium: sanitizeText(body.utm?.utm_medium, 100) || null,
        utm_campaign: sanitizeText(body.utm?.utm_campaign, 140) || null,
        utm_term: sanitizeText(body.utm?.utm_term, 140) || null,
        utm_content: sanitizeText(body.utm?.utm_content, 140) || null,
        gclid: sanitizeText(body.utm?.gclid, 140) || null,
        fbclid: sanitizeText(body.utm?.fbclid, 140) || null,
        landing_page: sanitizeText(body.utm?.landing_page, 240) || '/',
        referrer: sanitizeText(body.utm?.referrer, 240) || 'direto',
      },
    };

    sessionLeadQueue.push({ protocol, receivedAt, payload: structuredLead });
    if (sessionLeadQueue.length > 200) {
      sessionLeadQueue.shift();
    }

    const webhookResult = await forwardToWebhook(
      process.env.LEAD_WEBHOOK_URL,
      process.env.LEAD_WEBHOOK_TOKEN,
      structuredLead
    );

    res.status(201).json({
      ok: true,
      protocol,
      receivedAt,
      crmForwarded: webhookResult.forwarded,
      message:
        'Cadastro recebido com segurança. Um consultor da BELETTATI dará sequência ao seu atendimento.',
    });
  });

  // ---------------------------------------------------------------------------
  // Captação de Corretores Parceiros
  // ---------------------------------------------------------------------------
  app.post('/api/partners', async (req, res) => {
    const body = req.body ?? {};

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(201).json({
        ok: true,
        protocol: generateProtocol('PRC'),
        message: 'Inscrição recebida com sucesso.',
      });
      return;
    }

    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 30);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const region = sanitizeText(body.region, 120);
    const creciStatus = sanitizeText(body.creciStatus, 80);
    const lgpdConsent = Boolean(body.lgpdConsent);

    if (name.length < 2) {
      res.status(400).json({ error: 'Informe seu nome completo.' });
      return;
    }
    if (!isValidBrazilianPhone(phone)) {
      res.status(400).json({ error: 'Informe um número de WhatsApp válido com DDD.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Informe um e-mail profissional válido.' });
      return;
    }
    if (region.length < 2) {
      res.status(400).json({ error: 'Informe sua cidade ou região de atuação.' });
      return;
    }
    if (!lgpdConsent) {
      res.status(400).json({
        error: 'É necessário concordar com a Política de Privacidade para concluir o cadastro.',
      });
      return;
    }

    const protocol = generateProtocol('PRC');
    const receivedAt = new Date().toISOString();

    const structuredPartner = {
      protocol,
      receivedAt,
      name,
      phone,
      email,
      creciStatus: creciStatus || 'CRECI Ativo',
      creciNumber: sanitizeText(body.creciNumber, 40) || null,
      region,
      experienceYears: sanitizeText(body.experienceYears, 60) || null,
      specialty: sanitizeText(body.specialty, 140) || null,
      lgpdConsent: true,
      utm: {
        utm_source: sanitizeText(body.utm?.utm_source, 100) || null,
        utm_medium: sanitizeText(body.utm?.utm_medium, 100) || null,
        utm_campaign: sanitizeText(body.utm?.utm_campaign, 140) || null,
        utm_term: sanitizeText(body.utm?.utm_term, 140) || null,
        utm_content: sanitizeText(body.utm?.utm_content, 140) || null,
        gclid: sanitizeText(body.utm?.gclid, 140) || null,
        fbclid: sanitizeText(body.utm?.fbclid, 140) || null,
        landing_page: sanitizeText(body.utm?.landing_page, 240) || '/seja-um-corretor',
        referrer: sanitizeText(body.utm?.referrer, 240) || 'direto',
      },
    };

    sessionPartnerQueue.push({ protocol, receivedAt, payload: structuredPartner });
    if (sessionPartnerQueue.length > 200) {
      sessionPartnerQueue.shift();
    }

    const webhookResult = await forwardToWebhook(
      process.env.PARTNER_WEBHOOK_URL,
      process.env.LEAD_WEBHOOK_TOKEN,
      structuredPartner
    );

    res.status(201).json({
      ok: true,
      protocol,
      receivedAt,
      crmForwarded: webhookResult.forwarded,
      message:
        'Perfil recebido com sucesso. Nossa coordenação comercial entrará em contato para apresentar o modelo de parceria.',
    });
  });

  // ---------------------------------------------------------------------------
  // Frontend Serving (Vite Middleware em Dev / Dist em Produção)
  // ---------------------------------------------------------------------------
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build de produção não encontrado.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BELETTATI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
