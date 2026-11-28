import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { applyPageSeo } from '../lib/seo';
import { getStoredUtm, trackConversionEvent } from '../lib/tracking';
import {
  isValidBrazilianPhone,
  isValidEmail,
  submitPartnerApplication,
} from '../lib/submissions';
import { Link } from '../lib/router';

const PARTNER_BENEFITS = [
  {
    index: '01.',
    title: 'Portfólio multimarcas de alto valor',
    description:
      'Atue com diferentes empreendimentos, tipologias e construtoras parceiras em vez de depender de uma única oferta comercial.',
  },
  {
    index: '02.',
    title: 'Estrutura digital orientada à geração de demanda',
    description:
      'Páginas individuais por empreendimento, rastreamento de campanhas e fluxo organizado para transformar acessos em atendimentos qualificados.',
  },
  {
    index: '03.',
    title: 'Posicionamento profissional e suporte comercial',
    description:
      'Material de apoio padronizado, processos transparentes e foco em relacionamento consultivo com compradores.',
  },
  {
    index: '04.',
    title: 'Relação ética e transparente',
    description:
      'Regras claras de parceria, respeito ao registro profissional (CRECI) e governança sobre oportunidades comerciais.',
  },
];

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function PartnerBrokerPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [creciStatus, setCreciStatus] = useState<
    'CRECI Ativo' | 'Estagiário TTI' | 'Em processo de registro' | 'Imobiliária / Equipe parceira'
  >('CRECI Ativo');
  const [creciNumber, setCreciNumber] = useState('');
  const [region, setRegion] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    protocol: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    applyPageSeo({
      title: 'Seja um Corretor Parceiro | BELETTATI',
      description:
        'Integre a operação comercial da BELETTATI como corretor parceiro em Jundiaí, Franco da Rocha e São Paulo.',
      path: '/seja-um-corretor',
    });
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim().toLowerCase();

    if (name.trim().length < 2) {
      setErrorMessage('Informe seu nome completo.');
      return;
    }
    if (!isValidBrazilianPhone(phone)) {
      setErrorMessage('Informe um WhatsApp profissional válido com DDD.');
      return;
    }
    if (!isValidEmail(trimmedEmail)) {
      setErrorMessage('Informe um e-mail profissional válido.');
      return;
    }
    if (region.trim().length < 2) {
      setErrorMessage('Informe sua cidade ou região de atuação.');
      return;
    }
    if (!lgpdConsent) {
      setErrorMessage('Confirme a concordância com a Política de Privacidade para concluir o cadastro.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitPartnerApplication({
        name: name.trim(),
        phone,
        email: trimmedEmail,
        creciStatus,
        creciNumber: creciNumber.trim() || undefined,
        region: region.trim(),
        experienceYears: experienceYears || undefined,
        specialty: specialty.trim() || undefined,
        lgpdConsent,
        utm: getStoredUtm(),
        website: websiteHoneypot,
      });

      if (!result.ok) {
        setErrorMessage(result.error);
        setIsSubmitting(false);
        return;
      }

      trackConversionEvent('partner_application', {
        creci_status: creciStatus,
        region: region.trim(),
        transport: result.transport,
      });
      trackConversionEvent('form_submit', {
        origin_section: 'partner_broker_page',
      });

      setConfirmation({
        protocol: result.protocol,
        message: result.message,
      });
      setName('');
      setPhone('');
      setEmail('');
      setCreciNumber('');
      setRegion('');
      setExperienceYears('');
      setSpecialty('');
      setLgpdConsent(false);
    } catch {
      setErrorMessage('Erro de conexão temporário. Tente novamente ou fale pelo WhatsApp (19) 99302-4145.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Banner */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#5EEAD4]">Parceria Comercial</p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-[1.12] tracking-tight text-balance">
            Seja um corretor parceiro da BELETTATI.
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Buscamos profissionais e equipes atuantes em Jundiaí, Franco da Rocha e São Paulo comprometidos com atendimento consultivo e alta performance na venda de empreendimentos.
          </p>
        </div>
      </section>

      {/* Benefícios + Formulário */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0D7A6F]">Modelo de atuação</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Estrutura pensada para quem vende com seriedade
              </h2>
            </div>

            <div className="space-y-4">
              {PARTNER_BENEFITS.map((item) => (
                <div
                  key={item.index}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#0D7A6F] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Cadastre seu perfil profissional
            </h2>
            <p className="mt-1.5 mb-6 text-sm text-[#475569]">
              Preencha os dados essenciais para nossa coordenação comercial entrar em contato.
            </p>

            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-[#EEF8F6] border border-[#0D7A6F]/25 p-6 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                      Cadastro de parceria recebido
                    </h3>
                    <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                      {confirmation.message}
                    </p>
                    <p className="mt-2 text-xs font-mono text-[#475569] tabular-nums">
                      Protocolo: {confirmation.protocol}
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="mt-4 text-xs font-semibold text-[#0B1F3A] underline underline-offset-4 cursor-pointer"
                    >
                      Cadastrar outro profissional
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="partner-website">Website</label>
                  <input
                    id="partner-website"
                    type="text"
                    tabIndex={-1}
                    value={websiteHoneypot}
                    onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="partner-name" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Nome completo *
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="partner-phone" className="block text-xs font-medium text-[#334155] mb-1.5">
                      WhatsApp profissional *
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      required
                      inputMode="numeric"
                      placeholder="(00) 00000-0000"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatPhone(e.target.value));
                        if (errorMessage) setErrorMessage(null);
                      }}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] tabular-nums min-h-[46px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-email" className="block text-xs font-medium text-[#334155] mb-1.5">
                      E-mail profissional *
                    </label>
                    <input
                      id="partner-email"
                      type="email"
                      required
                      placeholder="nome@dominio.com.br"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="partner-creci-status" className="block text-xs font-medium text-[#334155] mb-1.5">
                      Situação profissional *
                    </label>
                    <select
                      id="partner-creci-status"
                      value={creciStatus}
                      onChange={(e) =>
                        setCreciStatus(
                          e.target.value as
                            | 'CRECI Ativo'
                            | 'Estagiário TTI'
                            | 'Em processo de registro'
                            | 'Imobiliária / Equipe parceira'
                        )
                      }
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                    >
                      <option value="CRECI Ativo">CRECI Ativo</option>
                      <option value="Estagiário TTI">Estagiário TTI</option>
                      <option value="Em processo de registro">Em processo de registro</option>
                      <option value="Imobiliária / Equipe parceira">
                        Imobiliária / Equipe parceira
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="partner-creci-number" className="block text-xs font-medium text-[#334155] mb-1.5">
                      Número do CRECI (opcional)
                    </label>
                    <input
                      id="partner-creci-number"
                      type="text"
                      placeholder="Ex.: 000000-F"
                      value={creciNumber}
                      onChange={(e) => setCreciNumber(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="partner-region" className="block text-xs font-medium text-[#334155] mb-1.5">
                      Cidade / Região de atuação *
                    </label>
                    <input
                      id="partner-region"
                      type="text"
                      required
                      placeholder="Ex.: Jundiaí, Franco da Rocha ou São Paulo"
                      value={region}
                      onChange={(e) => {
                        setRegion(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-exp" className="block text-xs font-medium text-[#334155] mb-1.5">
                      Tempo de experiência
                    </label>
                    <select
                      id="partner-exp"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                    >
                      <option value="">Selecione</option>
                      <option value="Iniciando no mercado">Iniciando no mercado</option>
                      <option value="1 a 3 anos">1 a 3 anos</option>
                      <option value="3 a 7 anos">3 a 7 anos</option>
                      <option value="Acima de 7 anos">Acima de 7 anos</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="partner-specialty" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Segmento principal de atuação (opcional)
                  </label>
                  <input
                    id="partner-specialty"
                    type="text"
                    placeholder="Ex.: Lançamentos, médio e alto padrão, loteamentos, prontos"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0B1F3A] min-h-[46px]"
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={lgpdConsent}
                    onChange={(e) => {
                      setLgpdConsent(e.target.checked);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="mt-1 w-4 h-4 accent-[#0D7A6F] shrink-0"
                    required
                  />
                  <span className="text-xs text-[#475569] leading-relaxed">
                    Autorizo o uso dos dados informados pela BELETTATI para avaliação de parceria comercial, conforme a{' '}
                    <Link to="/privacidade" className="underline font-medium text-[#0B1F3A]">
                      Política de Privacidade (LGPD)
                    </Link>
                    .
                  </span>
                </label>

                {errorMessage && (
                  <div
                    role="alert"
                    className="text-xs font-medium px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D7A6F] hover:bg-[#0B635B] text-white text-sm font-semibold min-h-[48px] cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isSubmitting ? 'Enviando cadastro...' : 'Enviar cadastro de parceiro'}</span>
                </button>

                <p className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Informações tratadas de forma confidencial pela coordenação comercial.</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
