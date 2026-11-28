import React, { useEffect, useMemo } from 'react';
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig, hasWhatsAppConfigured } from '../config/siteConfig';
import { useRouter } from '../lib/router';
import { applyPageSeo } from '../lib/seo';
import { LeadForm } from '../components/LeadForm';
import { WhatsAppAction } from '../components/WhatsAppAction';

export function ContactPage() {
  const { search } = useRouter();

  const { preselectedPropertyName, fromWhatsAppChannel } = useMemo(() => {
    const params = new URLSearchParams(search);
    return {
      preselectedPropertyName: params.get('empreendimento') || undefined,
      fromWhatsAppChannel: params.get('canal') === 'whatsapp',
    };
  }, [search]);

  useEffect(() => {
    applyPageSeo({
      title: 'Contato e Atendimento Consultivo | BELETTATI',
      description:
        'Fale com um consultor da BELETTATI pelo WhatsApp (19) 99302-4145, formulário ou e-mail para atendimento em Jundiaí, Franco da Rocha e São Paulo.',
      path: '/contato',
    });
  }, []);

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Cabeçalho */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#5EEAD4]">Canais de atendimento</p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-balance">
            Fale com um consultor BELETTATI
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Tire dúvidas sobre empreendimentos, solicite plantas e condições comerciais atualizadas ou agende uma conversa consultiva.
          </p>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Canais diretos */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
                  Atendimento direto
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Escolha o canal mais prático para iniciar seu atendimento com nossa equipe comercial.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-[#EEF8F6] border border-[#0D7A6F]/20 space-y-3">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B1F3A]">WhatsApp Comercial</h3>
                      {hasWhatsAppConfigured() && (
                        <p className="mt-0.5 text-sm font-semibold text-[#0D7A6F] tabular-nums">
                          {siteConfig.channels.whatsappDisplay}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                        {hasWhatsAppConfigured()
                          ? 'Atendimento rápido para envio de apresentações, plantas e agendamento de visitas.'
                          : 'Utilize o formulário ao lado para receber retorno rápido de nossa equipe comercial pelo WhatsApp.'}
                      </p>
                    </div>
                  </div>
                  {hasWhatsAppConfigured() && (
                    <WhatsAppAction
                      label="Iniciar conversa no WhatsApp"
                      propertyName={preselectedPropertyName}
                      contextLabel="pagina_contato"
                      variant="primary"
                      className="w-full"
                    />
                  )}
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#EEF2F6]">
                  <Mail className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1F3A]">E-mail profissional</h3>
                    <a
                      href={`mailto:${siteConfig.channels.contactEmail}`}
                      className="mt-0.5 block text-sm text-[#0D7A6F] hover:underline font-medium"
                    >
                      {siteConfig.channels.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#EEF2F6]">
                  <Clock className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1F3A]">Horário de atendimento</h3>
                    <p className="mt-0.5 text-sm text-[#475569]">
                      {siteConfig.channels.businessHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#EEF2F6]">
                  <MapPin className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1F3A]">Área de atuação</h3>
                    <p className="mt-0.5 text-sm text-[#475569]">
                      {siteConfig.brand.region}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário principal */}
          <div
            id="formulario-atendimento"
            className="lg:col-span-7 scroll-mt-24 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
              Envie sua solicitação de atendimento
            </h2>
            <p className="mt-1.5 mb-6 text-sm text-[#475569] leading-relaxed">
              {fromWhatsAppChannel && !hasWhatsAppConfigured()
                ? 'Preencha seus dados abaixo para receber o retorno diretamente no seu WhatsApp assim que o atendimento for iniciado.'
                : 'Informe seus dados de contato e, se desejar, selecione o empreendimento de interesse.'}
            </p>

            {preselectedPropertyName && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-xs text-[#334155]">
                Empreendimento selecionado:{' '}
                <strong className="text-[#0B1F3A]">{preselectedPropertyName}</strong>
              </div>
            )}

            <LeadForm
              key={preselectedPropertyName || 'default'}
              originPage="/contato"
              originSection="contact_page_form"
              propertyName={preselectedPropertyName}
              defaultSubject={
                preselectedPropertyName
                  ? `Atendimento sobre ${preselectedPropertyName}`
                  : 'Solicitação de atendimento geral'
              }
              showPropertySelector={!preselectedPropertyName}
              showMessageField
              submitLabel="Enviar solicitação"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
