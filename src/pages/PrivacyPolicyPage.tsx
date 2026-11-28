import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { applyPageSeo } from '../lib/seo';

interface PrivacyPolicyPageProps {
  onOpenCookieSettings: () => void;
}

export function PrivacyPolicyPage({ onOpenCookieSettings }: PrivacyPolicyPageProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'Política de Privacidade e LGPD | BELETTATI',
      description:
        'Transparência sobre coleta, uso, cookies, rastreamento e proteção de dados pessoais na plataforma BELETTATI conforme a Lei nº 13.709/2018 (LGPD).',
      path: '/privacidade',
    });
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-14 lg:py-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#5EEAD4]">LGPD · Lei nº 13.709/2018</p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-balance">
            Política de Privacidade e Proteção de Dados
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-white/80 leading-relaxed">
            A BELETTATI trata a privacidade dos visitantes, interessados em imóveis e corretores parceiros com rigor técnico, transparência e conformidade à Lei Geral de Proteção de Dados Pessoais.
          </p>
        </div>
      </section>

      <article className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10 text-[#334155] leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
            1. Dados coletados e finalidade
          </h2>
          <p className="text-sm sm:text-base">
            Coletamos exclusivamente os dados necessários para prestar o atendimento solicitado nos formulários da plataforma: nome completo, telefone/WhatsApp, endereço de e-mail, empreendimento de interesse, preferência de contato e, no caso de corretores parceiros, informações profissionais como registro CRECI e região de atuação.
          </p>
          <p className="text-sm sm:text-base">
            Também registramos parâmetros de origem da navegação (como página de entrada e tags UTM de campanhas) exclusivamente para mensurar a eficiência de nossos canais de divulgação e encaminhar o atendimento corretamente.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
            2. Bases legais para o tratamento
          </h2>
          <p className="text-sm sm:text-base">
            O tratamento de dados pessoais realizado pela BELETTATI fundamenta-se nas hipóteses previstas na LGPD, em especial: (i) consentimento explícito do titular ao enviar formulários ou aceitar cookies não essenciais; (ii) execução de procedimentos preliminares relacionados a negociações imobiliárias a pedido do titular; e (iii) cumprimento de obrigações legais ou regulatórias aplicáveis ao setor imobiliário.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
            3. Cookies, analytics e tecnologias de rastreamento
          </h2>
          <p className="text-sm sm:text-base">
            A plataforma está preparada para operar com cookies estritamente essenciais e, somente mediante consentimento do visitante, ferramentas de mensuração e mídia paga (Google Analytics 4, Google Tag Manager e Meta Pixel). Nenhuma tag de analytics ou marketing é ativada sem sua autorização explícita.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white text-sm font-semibold min-h-[44px] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Gerenciar preferências de cookies</span>
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
            4. Compartilhamento e segurança das informações
          </h2>
          <p className="text-sm sm:text-base">
            Não comercializamos dados pessoais. As informações enviadas nos formulários são acessadas apenas por consultores autorizados da BELETTATI ou, quando estritamente necessário ao atendimento solicitado, compartilhadas com a construtora ou incorporadora responsável pelo empreendimento escolhido pelo próprio cliente.
          </p>
          <p className="text-sm sm:text-base">
            Adotamos práticas técnicas de proteção contra envios automatizados, sanitização de dados e não exposição pública de registros de clientes em rotas da aplicação.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
            5. Direitos do titular (Art. 18 da LGPD)
          </h2>
          <p className="text-sm sm:text-base">
            Você pode solicitar, a qualquer momento: confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos ou desatualizados, eliminação de dados tratados com consentimento, revogação do consentimento e informações sobre eventual compartilhamento.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-[#F6F8FA] border border-[#E2E8F0] space-y-2">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
            Canal de Privacidade e Encarregado de Dados (DPO)
          </h2>
          <p className="text-sm text-[#475569]">
            Para exercer seus direitos previstos na LGPD ou esclarecer dúvidas sobre esta política, entre em contato pelo e-mail:{' '}
            <a
              href={`mailto:${siteConfig.channels.privacyEmail}`}
              className="font-semibold text-[#0D7A6F] underline underline-offset-2"
            >
              {siteConfig.channels.privacyEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
