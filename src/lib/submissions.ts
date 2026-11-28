import type {
  LeadSubmissionPayload,
  PartnerSubmissionPayload,
} from '../types/realEstate';

export interface SubmissionResult {
  ok: true;
  protocol: string;
  message: string;
  transport: 'api' | 'webhook' | 'netlify_forms';
}

export interface SubmissionError {
  ok: false;
  error: string;
}

const readEnv = (key: string): string => {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (env?.[key] ?? '').trim();
};

export function isValidBrazilianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) return false;
  // Rejeita sequências repetidas como 00000000000 ou 99999999999
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function generateClientProtocol(prefix: string): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${datePart}-${randomPart}`;
}

function encodeFormUrl(fields: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    params.append(key, value ?? '');
  }
  return params.toString();
}

async function tryJsonEndpoint(
  url: string,
  body: unknown
): Promise<{ handled: boolean; result?: SubmissionResult | SubmissionError }> {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Em hospedagem estática (ex.: Netlify SPA redirect), /api/* retorna HTML 200 ou 404
      return { handled: false };
    }

    const data = await response.json();
    if (!response.ok) {
      return {
        handled: true,
        result: {
          ok: false,
          error: data.error || 'Não foi possível concluir o envio. Verifique os dados informados.',
        },
      };
    }

    return {
      handled: true,
      result: {
        ok: true,
        protocol: data.protocol || generateClientProtocol('BLT'),
        message:
          data.message ||
          'Cadastro recebido com segurança. Um consultor da BELETTATI dará sequência ao seu atendimento.',
        transport: url.startsWith('http') ? 'webhook' : 'api',
      },
    };
  } catch {
    return { handled: false };
  }
}

async function submitToNetlifyForms(
  formName: 'belettati-leads' | 'belettati-partners',
  fields: Record<string, string | undefined>
): Promise<boolean> {
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeFormUrl({ 'form-name': formName, ...fields }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Envia leads com suporte híbrido automático:
 * 1) Endpoint externo configurado via VITE_LEAD_FORM_ENDPOINT (se definido);
 * 2) Backend Express (/api/leads) quando rodando em servidor Node.js;
 * 3) Netlify Forms (form-name=belettati-leads) quando publicado em deploy estático no Netlify.
 */
export async function submitLead(
  payload: LeadSubmissionPayload
): Promise<SubmissionResult | SubmissionError> {
  const externalEndpoint = readEnv('VITE_LEAD_FORM_ENDPOINT');
  if (externalEndpoint) {
    const external = await tryJsonEndpoint(externalEndpoint, payload);
    if (external.handled && external.result) {
      return external.result;
    }
  }

  const localApi = await tryJsonEndpoint('/api/leads', payload);
  if (localApi.handled && localApi.result) {
    return localApi.result;
  }

  // Fallback nativo para deploy estático no Netlify (Netlify Forms)
  const protocol = generateClientProtocol('BLT');
  const netlifyOk = await submitToNetlifyForms('belettati-leads', {
    protocol,
    website: payload.website,
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    propertyId: payload.propertyId,
    propertyName: payload.propertyName,
    subject: payload.subject,
    preferredChannel: payload.preferredChannel,
    message: payload.message,
    originPage: payload.originPage,
    originSection: payload.originSection,
    lgpdConsent: payload.lgpdConsent ? 'Aceito' : 'Não aceito',
    utm_source: payload.utm.utm_source,
    utm_medium: payload.utm.utm_medium,
    utm_campaign: payload.utm.utm_campaign,
    utm_term: payload.utm.utm_term,
    utm_content: payload.utm.utm_content,
    gclid: payload.utm.gclid,
    fbclid: payload.utm.fbclid,
    landing_page: payload.utm.landing_page,
    referrer: payload.utm.referrer,
  });

  if (netlifyOk) {
    return {
      ok: true,
      protocol,
      message:
        'Cadastro recebido com segurança. Um consultor da BELETTATI dará sequência ao seu atendimento.',
      transport: 'netlify_forms',
    };
  }

  return {
    ok: false,
    error:
      'Não foi possível enviar o formulário no momento. Clique no botão de WhatsApp (19) 99302-4145 para atendimento imediato.',
  };
}

export async function submitPartnerApplication(
  payload: PartnerSubmissionPayload
): Promise<SubmissionResult | SubmissionError> {
  const externalEndpoint = readEnv('VITE_PARTNER_FORM_ENDPOINT');
  if (externalEndpoint) {
    const external = await tryJsonEndpoint(externalEndpoint, payload);
    if (external.handled && external.result) {
      return external.result;
    }
  }

  const localApi = await tryJsonEndpoint('/api/partners', payload);
  if (localApi.handled && localApi.result) {
    return localApi.result;
  }

  const protocol = generateClientProtocol('PRC');
  const netlifyOk = await submitToNetlifyForms('belettati-partners', {
    protocol,
    website: payload.website,
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    creciStatus: payload.creciStatus,
    creciNumber: payload.creciNumber,
    region: payload.region,
    experienceYears: payload.experienceYears,
    specialty: payload.specialty,
    lgpdConsent: payload.lgpdConsent ? 'Aceito' : 'Não aceito',
    utm_source: payload.utm.utm_source,
    utm_medium: payload.utm.utm_medium,
    utm_campaign: payload.utm.utm_campaign,
    utm_term: payload.utm.utm_term,
    utm_content: payload.utm.utm_content,
    gclid: payload.utm.gclid,
    fbclid: payload.utm.fbclid,
    landing_page: payload.utm.landing_page,
    referrer: payload.utm.referrer,
  });

  if (netlifyOk) {
    return {
      ok: true,
      protocol,
      message:
        'Perfil recebido com sucesso. Nossa coordenação comercial entrará em contato para apresentar o modelo de parceria.',
      transport: 'netlify_forms',
    };
  }

  return {
    ok: false,
    error:
      'Não foi possível concluir o envio agora. Tente novamente ou fale com a BELETTATI pelo WhatsApp (19) 99302-4145.',
  };
}
