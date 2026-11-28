import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, trackConversionEvent } from '../lib/tracking';
import { useRouter } from '../lib/router';

interface WhatsAppActionProps {
  label?: string;
  propertyId?: string;
  propertyName?: string;
  contextLabel: string;
  variant?: 'primary' | 'secondary' | 'dark' | 'subtle';
  size?: 'md' | 'lg';
  className?: string;
  onFallbackConsult?: () => void;
}

export function WhatsAppAction({
  label = 'Falar no WhatsApp',
  propertyId,
  propertyName,
  contextLabel,
  variant = 'primary',
  size = 'md',
  className = '',
  onFallbackConsult,
}: WhatsAppActionProps) {
  const { navigate } = useRouter();
  const whatsappUrl = buildWhatsAppUrl({ propertyName, contextLabel });

  const variantClasses: Record<NonNullable<WhatsAppActionProps['variant']>, string> = {
    primary:
      'bg-[#0D7A6F] text-white hover:bg-[#0B635B] shadow-xs',
    secondary:
      'bg-white text-[#0B1F3A] border border-[#CBD5E1] hover:border-[#0B1F3A] hover:bg-[#F6F8FA]',
    dark:
      'bg-white text-[#0B1F3A] hover:bg-[#EEF2F6]',
    subtle:
      'bg-[#EEF8F6] text-[#0B635B] hover:bg-[#DCF1ED]',
  };

  const sizeClasses =
    size === 'lg'
      ? 'px-6 py-3.5 text-sm font-semibold min-h-[48px]'
      : 'px-4 py-2.5 text-sm font-semibold min-h-[44px]';

  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer';

  const handleTrack = () => {
    trackConversionEvent('whatsapp_click', {
      property_id: propertyId,
      property_name: propertyName,
      placement: contextLabel,
      channel_configured: Boolean(whatsappUrl),
    });
  };

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrack}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses} ${className}`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  const handleFallbackClick = () => {
    handleTrack();
    if (onFallbackConsult) {
      onFallbackConsult();
      return;
    }
    const query = propertyName
      ? `?empreendimento=${encodeURIComponent(propertyName)}&canal=whatsapp#formulario-atendimento`
      : '?canal=whatsapp#formulario-atendimento';
    navigate(`/contato${query}`);
  };

  return (
    <button
      type="button"
      onClick={handleFallbackClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
