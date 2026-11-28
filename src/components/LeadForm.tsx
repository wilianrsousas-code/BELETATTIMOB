import React, { useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { PROPERTIES_CATALOG } from '../data/properties';
import { getStoredUtm, trackConversionEvent } from '../lib/tracking';
import { isValidBrazilianPhone, isValidEmail, submitLead } from '../lib/submissions';
import { Link } from '../lib/router';
import { WhatsAppAction } from './WhatsAppAction';

interface LeadFormProps {
  originPage: string;
  originSection: string;
  propertyId?: string;
  propertyName?: string;
  defaultSubject?: string;
  showPropertySelector?: boolean;
  showMessageField?: boolean;
  submitLabel?: string;
  compact?: boolean;
  darkSurface?: boolean;
}

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LeadForm({
  originPage,
  originSection,
  propertyId,
  propertyName,
  defaultSubject = 'Informações sobre empreendimento',
  showPropertySelector = false,
  showMessageField = false,
  submitLabel = 'Solicitar atendimento consultivo',
  compact = false,
  darkSurface = false,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedPropertySlug, setSelectedPropertySlug] = useState('');
  const [preferredChannel, setPreferredChannel] = useState<'WhatsApp' | 'Ligação' | 'E-mail'>('WhatsApp');
  const [message, setMessage] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    protocol: string;
    message: string;
  } | null>(null);

  const resolvedProperty = selectedPropertySlug
    ? PROPERTIES_CATALOG.find((item) => item.slug === selectedPropertySlug)
    : undefined;

  const finalPropertyId = propertyId || resolvedProperty?.id;
  const finalPropertyName = propertyName || resolvedProperty?.name;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setErrorMessage('Por favor, informe seu nome completo.');
      return;
    }
    if (!isValidBrazilianPhone(phone)) {
      setErrorMessage('Informe um número de WhatsApp ou telefone válido com DDD.');
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setErrorMessage('Informe um endereço de e-mail válido.');
      return;
    }
    if (!lgpdConsent) {
      setErrorMessage('Confirme a concordância com a Política de Privacidade para enviarmos o retorno.');
      return;
    }

    setIsSubmitting(true);
    const utm = getStoredUtm();

    try {
      const result = await submitLead({
        name: trimmedName,
        phone,
        email: trimmedEmail,
        propertyId: finalPropertyId,
        propertyName: finalPropertyName,
        subject: defaultSubject,
        preferredChannel,
        message: message.trim() || undefined,
        originPage,
        originSection,
        lgpdConsent,
        utm,
        website: websiteHoneypot,
      });

      if (!result.ok) {
        setErrorMessage(result.error);
        setIsSubmitting(false);
        return;
      }

      trackConversionEvent('form_submit', {
        origin_section: originSection,
        property_id: finalPropertyId,
        property_name: finalPropertyName,
        transport: result.transport,
      });
      trackConversionEvent('lead_registered', {
        origin_section: originSection,
        property_id: finalPropertyId,
        preferred_channel: preferredChannel,
      });

      setConfirmation({
        protocol: result.protocol,
        message: result.message,
      });
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setLgpdConsent(false);
    } catch {
      setErrorMessage('Falha temporária de conexão. Tente novamente ou fale pelo WhatsApp (19) 99302-4145.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        className={`rounded-2xl p-6 sm:p-8 border ${
          darkSurface
            ? 'bg-white/10 border-white/20 text-white'
            : 'bg-[#EEF8F6] border-[#0D7A6F]/25 text-[#0B1F3A]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${darkSurface ? 'text-[#5EEAD4]' : 'text-[#0D7A6F]'}`}
            aria-hidden="true"
          />
          <div className="space-y-3">
            <div>
              <h3 className="font-display text-lg font-semibold">
                Solicitação registrada com sucesso
              </h3>
              <p className={`mt-1 text-sm leading-relaxed ${darkSurface ? 'text-white/85' : 'text-[#334155]'}`}>
                {confirmation.message}
              </p>
            </div>
            <p className={`text-xs font-mono tabular-nums ${darkSurface ? 'text-white/75' : 'text-[#475569]'}`}>
              Protocolo: {confirmation.protocol}
              {finalPropertyName ? ` · Referência: ${finalPropertyName}` : ''}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <WhatsAppAction
                label="Agilizar no WhatsApp"
                propertyId={finalPropertyId}
                propertyName={finalPropertyName}
                contextLabel={`pos_formulario_${originSection}`}
                variant={darkSurface ? 'dark' : 'primary'}
              />
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className={`text-xs font-semibold underline underline-offset-4 cursor-pointer min-h-[40px] px-2 ${
                  darkSurface ? 'text-white/85 hover:text-white' : 'text-[#0B1F3A] hover:text-[#0D7A6F]'
                }`}
              >
                Enviar nova solicitação
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const labelClass = darkSurface
    ? 'block text-xs font-medium text-white/85 mb-1.5'
    : 'block text-xs font-medium text-[#334155] mb-1.5';

  const inputClass = darkSurface
    ? 'w-full px-3.5 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:bg-white/15 focus:border-[#5EEAD4] transition-colors min-h-[46px]'
    : 'w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#0D7A6F] transition-colors min-h-[46px]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot invisível para proteção contra robôs */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${originSection}`}>Não preencha este campo</label>
        <input
          id={`website-${originSection}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5' : 'space-y-4'}>
        <div>
          <label htmlFor={`lead-name-${originSection}`} className={labelClass}>
            Nome completo *
          </label>
          <input
            id={`lead-name-${originSection}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Como podemos chamar você?"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`lead-phone-${originSection}`} className={labelClass}>
            WhatsApp ou telefone *
          </label>
          <input
            id={`lead-phone-${originSection}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="numeric"
            placeholder="(00) 00000-0000"
            value={phone}
            onChange={(e) => {
              setPhone(formatBrazilianPhone(e.target.value));
              if (errorMessage) setErrorMessage(null);
            }}
            className={`${inputClass} tabular-nums`}
          />
        </div>

        <div className={compact ? 'sm:col-span-2' : ''}>
          <label htmlFor={`lead-email-${originSection}`} className={labelClass}>
            E-mail *
          </label>
          <input
            id={`lead-email-${originSection}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="voce@exemplo.com.br"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            className={inputClass}
          />
        </div>
      </div>

      {showPropertySelector && !propertyName && (
        <div>
          <label htmlFor={`lead-property-${originSection}`} className={labelClass}>
            Empreendimento de interesse (opcional)
          </label>
          <select
            id={`lead-property-${originSection}`}
            value={selectedPropertySlug}
            onChange={(e) => setSelectedPropertySlug(e.target.value)}
            className={inputClass}
          >
            <option value="" className="text-[#0B1F3A]">
              Quero orientação para escolher o melhor perfil
            </option>
            {PROPERTIES_CATALOG.map((item) => (
              <option key={item.id} value={item.slug} className="text-[#0B1F3A]">
                {item.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Preferência de retorno */}
      <div>
        <span className={labelClass}>Preferência de atendimento</span>
        <div className="grid grid-cols-3 gap-2">
          {(['WhatsApp', 'Ligação', 'E-mail'] as const).map((channel) => {
            const active = preferredChannel === channel;
            return (
              <button
                key={channel}
                type="button"
                onClick={() => setPreferredChannel(channel)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors min-h-[42px] cursor-pointer ${
                  active
                    ? darkSurface
                      ? 'bg-white text-[#0B1F3A] border-white'
                      : 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : darkSurface
                    ? 'bg-white/5 text-white/80 border-white/20 hover:bg-white/10'
                    : 'bg-[#F6F8FA] text-[#475569] border-[#E2E8F0] hover:border-[#0B1F3A]/40'
                }`}
              >
                {channel}
              </button>
            );
          })}
        </div>
      </div>

      {showMessageField && (
        <div>
          <label htmlFor={`lead-message-${originSection}`} className={labelClass}>
            Observações ou perfil desejado (opcional)
          </label>
          <textarea
            id={`lead-message-${originSection}`}
            rows={3}
            placeholder="Conte brevemente a região, metragem ou objetivo da compra."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClass}
          />
        </div>
      )}

      {/* Consentimento LGPD */}
      <label className="flex items-start gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={lgpdConsent}
          onChange={(e) => {
            setLgpdConsent(e.target.checked);
            if (errorMessage) setErrorMessage(null);
          }}
          className="mt-1 w-4 h-4 rounded border-[#CBD5E1] accent-[#0D7A6F] shrink-0"
          required
        />
        <span className={`text-xs leading-relaxed ${darkSurface ? 'text-white/75' : 'text-[#475569]'}`}>
          Concordo com o tratamento dos meus dados para retorno comercial da BELETTATI, conforme a{' '}
          <Link
            to="/privacidade"
            className={`underline underline-offset-2 font-medium ${
              darkSurface ? 'text-[#5EEAD4]' : 'text-[#0B1F3A]'
            }`}
          >
            Política de Privacidade (LGPD)
          </Link>
          .
        </span>
      </label>

      {errorMessage && (
        <div
          role="alert"
          className={`text-xs font-medium px-3.5 py-2.5 rounded-xl border ${
            darkSurface
              ? 'bg-red-500/20 border-red-300/40 text-red-100'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors min-h-[48px] cursor-pointer disabled:opacity-60 ${
          darkSurface
            ? 'bg-[#0D7A6F] hover:bg-[#129487] text-white'
            : 'bg-[#0D7A6F] hover:bg-[#0B635B] text-white'
        }`}
      >
        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isSubmitting ? 'Enviando solicitação...' : submitLabel}</span>
      </button>

      <p className={`flex items-center gap-1.5 text-[11px] ${darkSurface ? 'text-white/60' : 'text-[#64748B]'}`}>
        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Seus dados são protegidos e usados exclusivamente para atendimento consultivo.</span>
      </p>
    </form>
  );
}
