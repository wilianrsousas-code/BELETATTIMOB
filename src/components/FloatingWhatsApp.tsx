import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, trackConversionEvent } from '../lib/tracking';
import { useRouter } from '../lib/router';

interface FloatingWhatsAppProps {
  currentPropertyId?: string;
  currentPropertyName?: string;
}

export function FloatingWhatsApp({
  currentPropertyId,
  currentPropertyName,
}: FloatingWhatsAppProps) {
  const { navigate, pathname } = useRouter();
  const whatsappUrl = buildWhatsAppUrl({
    propertyName: currentPropertyName,
    contextLabel: `botao_flutuante_${pathname}`,
  });

  const handleTrack = () => {
    trackConversionEvent('whatsapp_click', {
      property_id: currentPropertyId,
      property_name: currentPropertyName,
      placement: 'floating_button',
      channel_configured: Boolean(whatsappUrl),
    });
  };

  // Posicionado acima da barra LGPD e do widget/drawer inferior do Netlify em mobile, tablet e desktop
  const commonClass =
    'fixed right-4 bottom-28 sm:bottom-24 sm:right-6 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0D7A6F] hover:bg-[#0B635B] text-white text-sm font-semibold shadow-lg ring-1 ring-black/10 transition-transform duration-150 hover:-translate-y-0.5 min-h-[48px] cursor-pointer';

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrack}
        aria-label="Iniciar atendimento pelo WhatsApp da BELETTATI"
        className={commonClass}
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        handleTrack();
        if (currentPropertyName) {
          const formEl = document.getElementById('interesse');
          if (formEl) {
            formEl.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        navigate('/contato?canal=whatsapp#formulario-atendimento');
      }}
      aria-label="Solicitar atendimento rápido pelo WhatsApp da BELETTATI"
      className={commonClass}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Atendimento</span>
    </button>
  );
}
