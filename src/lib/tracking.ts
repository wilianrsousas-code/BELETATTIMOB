import { siteConfig, hasWhatsAppConfigured } from '../config/siteConfig';
import type { ConsentPreferences, UtmAttribution } from '../types/realEstate';

const UTM_STORAGE_KEY = 'beletati_utm_attribution_v1';
const CONSENT_STORAGE_KEY = 'beletati_lgpd_consent_v1';

export type ConversionEventName =
  | 'view_property'
  | 'whatsapp_click'
  | 'form_submit'
  | 'request_consultation'
  | 'lead_registered'
  | 'partner_application';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __beletatiLoadedScripts?: {
      gtm?: boolean;
      ga4?: boolean;
      meta?: boolean;
    };
  }
}

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
] as const;

/**
 * Captura e preserva parâmetros UTM, GCLID e FBCLID na sessão de navegação
 * para atribuição correta de campanhas de Google Ads e Meta Ads no lead.
 */
export function captureAndPersistUtm(): UtmAttribution {
  if (typeof window === 'undefined') {
    return {
      landing_page: '/',
      referrer: '',
      captured_at: new Date().toISOString(),
    };
  }

  let existing: UtmAttribution | null = null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (raw) {
      existing = JSON.parse(raw) as UtmAttribution;
    }
  } catch {
    existing = null;
  }

  const params = new URLSearchParams(window.location.search);
  const incoming: Partial<UtmAttribution> = {};
  let hasIncomingCampaignParam = false;

  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      incoming[key] = val;
      hasIncomingCampaignParam = true;
    }
  }

  const merged: UtmAttribution = {
    landing_page: existing?.landing_page || window.location.pathname + window.location.search,
    referrer: existing?.referrer || document.referrer || 'direto',
    captured_at: existing?.captured_at || new Date().toISOString(),
    ...(existing ?? {}),
    ...(hasIncomingCampaignParam ? incoming : {}),
  };

  try {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Sessão privada pode bloquear storage; mantém objeto em memória
  }

  return merged;
}

export function getStoredUtm(): UtmAttribution {
  return captureAndPersistUtm();
}

export function getStoredConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentPreferences;
    if (typeof parsed.analytics === 'boolean' && typeof parsed.marketing === 'boolean') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsentPreferences(prefs: {
  analytics: boolean;
  marketing: boolean;
}): ConsentPreferences {
  const full: ConsentPreferences = {
    essential: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
    } catch {
      // Ignore storage errors
    }
    applyTrackingScripts(full);
  }

  return full;
}

/**
 * Inicializa GTM, GA4 e Meta Pixel somente quando:
 * 1) Um ID real foi configurado via variáveis de ambiente; e
 * 2) O usuário concedeu consentimento LGPD correspondente.
 */
export function applyTrackingScripts(consent: ConsentPreferences): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  window.__beletatiLoadedScripts = window.__beletatiLoadedScripts || {};
  window.dataLayer = window.dataLayer || [];

  // Sinalização de Consent Mode para GTM/GA4
  window.dataLayer.push({
    event: 'beletati_consent_update',
    analytics_storage: consent.analytics ? 'granted' : 'denied',
    ad_storage: consent.marketing ? 'granted' : 'denied',
    ad_user_data: consent.marketing ? 'granted' : 'denied',
    ad_personalization: consent.marketing ? 'granted' : 'denied',
  });

  // Google Tag Manager
  const gtmId = siteConfig.tracking.gtmId;
  if (
    gtmId &&
    (consent.analytics || consent.marketing) &&
    !window.__beletatiLoadedScripts.gtm
  ) {
    window.__beletatiLoadedScripts.gtm = true;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  }

  // Google Analytics 4
  const ga4Id = siteConfig.tracking.ga4MeasurementId;
  if (ga4Id && consent.analytics && !window.__beletatiLoadedScripts.ga4) {
    window.__beletatiLoadedScripts.ga4 = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);

    // GA4 exige push do objeto Arguments (não um Array literal) na dataLayer
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { anonymize_ip: true });
  }

  // Meta Pixel (Facebook & Instagram Ads)
  const metaPixelId = siteConfig.tracking.metaPixelId;
  if (metaPixelId && consent.marketing && !window.__beletatiLoadedScripts.meta) {
    window.__beletatiLoadedScripts.meta = true;
    const fbqQueue: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[][];
      loaded?: boolean;
      version?: string;
    } = function (...args: unknown[]) {
      if (fbqQueue.callMethod) {
        fbqQueue.callMethod(...args);
      } else {
        fbqQueue.queue?.push(args);
      }
    };
    fbqQueue.queue = [];
    fbqQueue.loaded = true;
    fbqQueue.version = '2.0';
    window.fbq = fbqQueue;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

/**
 * Dispara eventos de conversão padronizados para GTM (dataLayer), GA4 e Meta Pixel,
 * anexando automaticamente a atribuição UTM preservada na sessão.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  payload: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;
  const consent = getStoredConsent();
  const utm = getStoredUtm();

  const eventPayload = {
    ...payload,
    page_path: window.location.pathname,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
    utm_content: utm.utm_content,
    utm_term: utm.utm_term,
  };

  if (consent?.analytics || consent?.marketing) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...eventPayload,
    });
  }

  if (consent?.analytics && typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventPayload);
  }

  if (consent?.marketing && typeof window.fbq === 'function') {
    const metaEventMap: Record<ConversionEventName, string> = {
      view_property: 'ViewContent',
      whatsapp_click: 'Contact',
      form_submit: 'Lead',
      request_consultation: 'Schedule',
      lead_registered: 'CompleteRegistration',
      partner_application: 'SubmitApplication',
    };
    window.fbq('track', metaEventMap[eventName], eventPayload);
  }
}

/**
 * Monta o link de atendimento via WhatsApp com mensagem contextualizada
 * (empreendimento e campanha). Quando nenhum número real estiver configurado,
 * retorna null para o componente acionar o fluxo alternativo de atendimento.
 */
export function buildWhatsAppUrl(params: {
  propertyName?: string;
  contextLabel?: string;
}): string | null {
  if (!hasWhatsAppConfigured()) {
    return null;
  }

  const utm = getStoredUtm();
  const lines = [
    params.propertyName
      ? `Olá, equipe BELETTATI! Gostaria de receber informações sobre ${params.propertyName}.`
      : 'Olá, equipe BELETTATI! Gostaria de falar com um consultor imobiliário.',
  ];

  if (params.contextLabel) {
    lines.push(`Origem: ${params.contextLabel}`);
  }
  if (utm.utm_campaign) {
    lines.push(`Referência de campanha: ${utm.utm_campaign}`);
  }

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${siteConfig.channels.whatsappNumber}?text=${text}`;
}
