import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { applyPageSeo } from '../lib/seo';
import { Link } from '../lib/router';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppAction } from '../components/WhatsAppAction';

const ABOUT_IMAGE = '/src/assets/images/prop_urbano_living_1795105628631.jpg';

const PILLARS = [
  {
    index: '01.',
    title: 'Visão multimarcas sem viés',
    description:
      'A BELETTATI comercializa projetos de diferentes construtoras e incorporadoras em Jundiaí, Franco da Rocha e São Paulo. Essa independência permite apresentar opções alinhadas ao orçamento, à localização e ao prazo do comprador.',
  },
  {
    index: '02.',
    title: 'Critério técnico em cada indicação',
    description:
      'Avaliamos implantação, tipologia, liquidez regional e proposta construtiva para que cada reunião economize tempo e eleve a qualidade da decisão.',
  },
  {
    index: '03.',
    title: 'Clareza comercial do início ao contrato',
    description:
      'Fluxos de pagamento, custos envolvidos, prazos de obra e documentação são tratados com transparência antes de qualquer assinatura.',
  },
  {
    index: '04.',
    title: 'Operação digital aliada ao atendimento humano',
    description:
      'Usamos tecnologia para facilitar busca, comparação e resposta rápida — mantendo o consultor responsável no centro do relacionamento.',
  },
];

const JOURNEY_STEPS = [
  {
    step: 'Etapa 01',
    title: 'Diagnóstico do objetivo',
    detail:
      'Entendemos se a compra busca moradia imediata, planejamento familiar, primeiro imóvel ou composição patrimonial.',
  },
  {
    step: 'Etapa 02',
    title: 'Seleção comparativa',
    detail:
      'Apresentamos empreendimentos aderentes entre diferentes construtoras, comparando plantas, entorno e estágio de obra.',
  },
  {
    step: 'Etapa 03',
    title: 'Visita e validação técnica',
    detail:
      'Acompanhamos visitas presenciais ou apresentações detalhadas de decorados, maquetes e memoriais descritivos.',
  },
  {
    step: 'Etapa 04',
    title: 'Negociação e fechamento seguro',
    detail:
      'Apoiamos a organização da proposta, revisão de condições comerciais e encaminhamento documental junto à incorporadora.',
  },
];

export function AboutPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Sobre a BELETTATI — Inteligência em Negócios Imobiliários',
      description:
        'Conheça o modelo consultivo, os princípios de transparência e a estrutura multimarcas da BELETTATI em Jundiaí, Franco da Rocha e São Paulo.',
      path: '/sobre',
    });
  }, []);

  return (
    <div className="bg-white">
      {/* Cabeçalho institucional */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#5EEAD4]">Institucional</p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-[1.12] tracking-tight text-balance">
            Uma imobiliária contemporânea orientada à inteligência de negócio.
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            A BELETTATI atua na comercialização de empreendimentos imobiliários em Jundiaí, Franco da Rocha e São Paulo com método, critério técnico e respeito absoluto ao patrimônio de quem compra.
          </p>
        </div>
      </section>

      {/* Posicionamento + Imagem */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#0D7A6F]">Nosso posicionamento</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] text-balance">
              Comprar um imóvel exige informação confiável — não excesso de promessas.
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              O mercado imobiliário reúne dezenas de construtoras, estágios de obra e estruturas financeiras diferentes. Sem curadoria adequada, comparar alternativas se torna desgastante e arriscado.
            </p>
            <p className="text-base text-[#475569] leading-relaxed">
              Nossa atuação foi desenhada para inverter essa lógica: organizamos o portfólio de maneira transparente, filtramos oportunidades reais e conduzimos cada atendimento com postura consultiva, ética profissional e acompanhamento estruturado.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/empreendimentos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white text-sm font-semibold min-h-[44px]"
              >
                <span>Conhecer a vitrine</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <WhatsAppAction
                label="Conversar com a equipe"
                contextLabel="sobre_posicionamento"
                variant="secondary"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <ResilientImage
                src={ABOUT_IMAGE}
                alt="Ambiente interno arquitetônico contemporâneo com iluminação natural"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pilares de atuação */}
      <section className="py-16 lg:py-20 bg-[#F6F8FA] border-y border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0D7A6F]">Compromisso comercial</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
              Pilares que guiam nossa operação
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="h-full bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7"
              >
                <span className="font-mono text-xs font-semibold text-[#0D7A6F] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0B1F3A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona o atendimento */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0D7A6F]">Método BELETTATI</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
              Como conduzimos sua jornada de aquisição
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-5 border-t-2 border-[#0B1F3A]/15"
              >
                <p className="font-mono text-xs font-semibold text-[#0D7A6F]">{item.step}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Convite final para compradores e corretores */}
          <div className="mt-16 rounded-2xl bg-[#0B1F3A] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Pronto para avaliar seu próximo imóvel ou atuar conosco?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/80">
                Fale com nossa equipe comercial ou conheça o programa para corretores parceiros.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contato#formulario-atendimento"
                className="px-6 py-3.5 rounded-xl bg-[#0D7A6F] hover:bg-[#129487] text-white text-sm font-semibold min-h-[48px] inline-flex items-center"
              >
                Falar com consultor
              </Link>
              <Link
                to="/seja-um-corretor"
                className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold min-h-[48px] inline-flex items-center gap-1.5"
              >
                <span>Seja um corretor parceiro</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
