/**
 * Configurações centrais da plataforma BELETTATI.
 * Identificadores de rastreamento e canais comerciais são lidos via variáveis
 * de ambiente (VITE_*) sem códigos fictícios.
 */

const readEnv = (key: string): string => {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (env?.[key] ?? '').trim();
};

export const siteConfig = {
  brand: {
    name: 'BELETTATI',
    tagline: 'Inteligência em Negócios Imobiliários',
    shortDescription:
      'Imobiliária contemporânea orientada à curadoria de empreendimentos, análise comparativa e atendimento consultivo em Jundiaí, Franco da Rocha e São Paulo.',
    creci: readEnv('VITE_CRECI_CODE'),
    region:
      readEnv('VITE_HEADQUARTERS_REGION') ||
      'Região de Jundiaí, Franco da Rocha e São Paulo — SP',
  },
  channels: {
    // Somente dígitos em formato internacional, ex.: 5519993024145
    whatsappNumber: (readEnv('VITE_WHATSAPP_NUMBER') || '5519993024145').replace(/\D/g, ''),
    whatsappDisplay: readEnv('VITE_WHATSAPP_DISPLAY') || '(19) 99302-4145',
    contactEmail: readEnv('VITE_CONTACT_EMAIL') || 'contato@belettati.com.br',
    privacyEmail: readEnv('VITE_PRIVACY_EMAIL') || 'privacidade@belettati.com.br',
    businessHours: 'Segunda a sexta, 8h30 às 19h · Sábados, 9h às 14h',
  },
  tracking: {
    ga4MeasurementId: readEnv('VITE_GA4_MEASUREMENT_ID'),
    gtmId: readEnv('VITE_GTM_ID'),
    metaPixelId: readEnv('VITE_META_PIXEL_ID'),
  },
} as const;

export const hasWhatsAppConfigured = (): boolean => siteConfig.channels.whatsappNumber.length >= 10;
