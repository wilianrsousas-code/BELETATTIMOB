import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import {
  getFilterOptions,
  getRealProperties,
} from '../data/properties';
import { Link, useRouter } from '../lib/router';
import { applyPageSeo } from '../lib/seo';
import { ResilientImage } from '../components/ResilientImage';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import { WhatsAppAction } from '../components/WhatsAppAction';

const HERO_IMAGE = '/src/assets/images/hero_beletati_architecture_1795105628388.jpg';

const COVERAGE_REGIONS = [
  {
    index: '01',
    title: 'Jundiaí — SP',
    description:
      'Lançamentos e projetos residenciais próximos a áreas verdes com fácil ligação às rodovias Anhanguera e Bandeirantes.',
    to: '/empreendimentos?regiao=Jundia%C3%AD%20%E2%80%94%20SP',
    cta: 'Ver em Jundiaí',
  },
  {
    index: '02',
    title: 'Franco da Rocha — SP',
    description:
      'Condomínios fechados com lazer completo, mobilidade integrada à CPTM e condições facilitadas de financiamento.',
    to: '/empreendimentos?regiao=Franco%20da%20Rocha%20%E2%80%94%20SP',
    cta: 'Ver em Franco da Rocha',
  },
  {
    index: '03',
    title: 'São Paulo — SP',
    description:
      'Consultoria para imóveis residenciais, lançamentos e oportunidades patrimoniais em eixos estratégicos da capital.',
    to: '/empreendimentos?regiao=S%C3%A3o%20Paulo%20%E2%80%94%20SP',
    cta: 'Ver em São Paulo',
  },
  {
    index: '04',
    title: 'Busca sob medida',
    description:
      'Procura um perfil específico de metragem, valor ou construtora? Nossa equipe faz a curadoria personalizada.',
    to: '/contato#formulario-atendimento',
    cta: 'Solicitar curadoria',
  },
];

const DIFFERENTIALS = [
  {
    number: '01.',
    title: 'Curadoria multimarcas independente',
    description:
      'Atuamos com diferentes construtoras e incorporadoras em Jundiaí, Franco da Rocha e São Paulo. A recomendação parte do seu objetivo real.',
  },
  {
    number: '02.',
    title: 'Leitura técnica e comparativa',
    description:
      'Organizamos plantas, metragens, itens de lazer, localização e condições de financiamento lado a lado para decisões seguras.',
  },
  {
    number: '03.',
    title: 'Atendimento consultivo sem atrito',
    description:
      'Do primeiro contato no WhatsApp à visita ao decorado e assinatura de contrato, você conta com acompanhamento próximo e objetivo.',
  },
  {
    number: '04.',
    title: 'Segurança documental e transparência',
    description:
      'Priorizamos clareza contratual, conformidade legal e proteção rigorosa aos seus dados pessoais sob as diretrizes da LGPD.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const realProperties = getRealProperties();
  const { regions, propertyTypes, stages } = getFilterOptions();

  const [quickType, setQuickType] = useState('');
  const [quickRegion, setQuickRegion] = useState('');
  const [quickStage, setQuickStage] = useState('');

  useEffect(() => {
    applyPageSeo({
      title: 'BELETTATI — Inteligência em Negócios Imobiliários',
      description:
        'Empreendimentos selecionados em Jundiaí, Franco da Rocha e São Paulo com atendimento consultivo e segurança na BELETTATI.',
      path: '/',
      ogImage: HERO_IMAGE,
    });
  }, []);

  const handleQuickSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (quickType) params.set('tipo', quickType);
    if (quickRegion) params.set('regiao', quickRegion);
    if (quickStage) params.set('estagio', quickStage);
    const query = params.toString();
    navigate(query ? `/empreendimentos?${query}` : '/empreendimentos');
  };

  return (
    <div>
      {/* 1. HERO PRINCIPAL */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Proposta de valor */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#5EEAD4] tracking-wide">
                  BELETTATI · Jundiaí, Franco da Rocha e São Paulo
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.2rem,4.1vw,3.55rem)] font-bold leading-[1.08] tracking-tight text-balance text-white">
                  Empreendimentos selecionados para comprar com clareza e segurança.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                  Conectamos compradores e investidores aos projetos certos de múltiplas construtoras na região de Jundiaí, Franco da Rocha e São Paulo, com consultoria técnica e atendimento ágil.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/empreendimentos"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D7A6F] hover:bg-[#129487] text-white text-sm font-semibold transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <span>Explorar empreendimentos</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <WhatsAppAction
                    label="Falar no WhatsApp"
                    contextLabel="home_hero"
                    variant="dark"
                    size="lg"
                  />
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-xs sm:text-sm">
                <div>
                  <p className="font-semibold text-white">Atuação regional</p>
                  <p className="mt-0.5 text-white/65">Jundiaí, Franco e SP</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Portfólio multimarcas</p>
                  <p className="mt-0.5 text-white/65">Múltiplas construtoras</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Atendimento direto</p>
                  <p className="mt-0.5 text-white/65 tabular-nums">(19) 99302-4145</p>
                </div>
              </div>
            </div>

            {/* Fotografia arquitetônica 16:9 */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-white/10">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Fachada contemporânea de empreendimento residencial ao entardecer"
                  priority
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071529]/85 via-[#071529]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                  <span>Inteligência em Negócios Imobiliários</span>
                  <Link
                    to="/empreendimentos"
                    className="inline-flex items-center gap-1 font-semibold text-[#5EEAD4] hover:text-white whitespace-nowrap"
                  >
                    <span>Ver vitrine</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Barra de busca rápida */}
          <form
            onSubmit={handleQuickSearch}
            aria-label="Busca rápida de empreendimentos"
            className="mt-10 bg-white text-[#0B1F3A] rounded-2xl p-4 sm:p-5 shadow-xl border border-white/20"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              <div className="lg:col-span-3">
                <label htmlFor="quick-type" className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Tipo de imóvel
                </label>
                <select
                  id="quick-type"
                  value={quickType}
                  onChange={(e) => setQuickType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
                >
                  <option value="">Todos os tipos</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-4">
                <label htmlFor="quick-region" className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Região de atuação
                </label>
                <select
                  id="quick-region"
                  value={quickRegion}
                  onChange={(e) => setQuickRegion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
                >
                  <option value="">Todas as cidades</option>
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label htmlFor="quick-stage" className="block text-xs font-semibold text-[#475569] mb-1.5">
                  Estágio da obra
                </label>
                <select
                  id="quick-stage"
                  value={quickStage}
                  onChange={(e) => setQuickStage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
                >
                  <option value="">Qualquer estágio</option>
                  {stages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#0D7A6F] text-white text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Buscar imóveis</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. SEÇÃO DEDICADA — EMPREENDIMENTOS REAIS EM COMERCIALIZAÇÃO */}
      <section id="empreendimentos-destaque" className="scroll-mt-24 py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0D7A6F]">
                Empreendimentos em comercialização
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] text-balance">
                Destaques reais em Jundiaí e Franco da Rocha
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Conheça em detalhes os projetos ativos na carteira da BELETTATI. Cada empreendimento possui página exclusiva com plantas, diferenciais, localização e atendimento direto.
              </p>
            </div>

            <Link
              to="/empreendimentos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#0D7A6F] transition-colors whitespace-nowrap min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Abrir vitrine completa</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {realProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. REGIÕES DE ATUAÇÃO E OPORTUNIDADES */}
      <section className="py-16 lg:py-20 bg-[#F6F8FA] border-y border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0D7A6F]">Atuação comercial</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] text-balance">
              Presença estratégica em Jundiaí, Franco da Rocha e São Paulo
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COVERAGE_REGIONS.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="h-full group bg-white border border-[#E2E8F0] hover:border-[#0B1F3A]/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-150 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-medium text-[#0D7A6F] tabular-nums">
                    <span>{item.index}</span>
                    <MapPin className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1F3A] group-hover:text-[#0D7A6F] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0D7A6F]">
                  <span>{item.cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. APRESENTAÇÃO INSTITUCIONAL & DIFERENCIAIS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-[#0D7A6F]">Sobre a BELETTATI</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] leading-tight text-balance">
                Inteligência comercial a serviço da sua decisão imobiliária.
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                A BELETTATI substitui a busca fragmentada por uma experiência consultiva clara. Atuamos com diferentes construtoras na região de Jundiaí, Franco da Rocha e São Paulo para apresentar alternativas coerentes com o perfil financeiro, familiar ou patrimonial de cada cliente.
              </p>
              <p className="text-base text-[#475569] leading-relaxed">
                Nossa operação combina tecnologia de atendimento, leitura criteriosa de produto e acompanhamento próximo em todas as etapas da aquisição.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/sobre"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>Conhecer a BELETTATI</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/seja-um-corretor"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0D7A6F] min-h-[44px]"
                >
                  <span>Seja um corretor parceiro</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DIFFERENTIALS.map((item) => (
                <div
                  key={item.number}
                  className="h-full p-6 rounded-2xl bg-[#F6F8FA] border border-[#E2E8F0]"
                >
                  <span className="font-mono text-xs font-semibold text-[#0D7A6F] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHAMADA PARA ATENDIMENTO & CAPTAÇÃO DE LEADS */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#5EEAD4]">Atendimento consultivo</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-balance">
                Receba uma seleção personalizada de empreendimentos.
              </h2>
              <p className="text-base text-white/80 leading-relaxed max-w-xl">
                Informe seus dados de contato para conversar com um especialista da BELETTATI. Enviamos plantas, simulação de financiamento e disponibilidade atualizada em Jundiaí, Franco da Rocha e São Paulo.
              </p>

              <ul className="pt-2 space-y-3 text-sm text-white/85">
                <li>01. Retorno objetivo pelo WhatsApp (19) 99302-4145, ligação ou e-mail</li>
                <li>02. Comparação clara entre construtoras, plantas e financiamento</li>
                <li>03. Agendamento facilitado de visita ao decorado ou apresentação online</li>
              </ul>

              <div className="pt-4">
                <WhatsAppAction
                  label="Atendimento imediato no WhatsApp"
                  contextLabel="home_cta_bottom"
                  variant="dark"
                  size="lg"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                Solicite contato de um consultor
              </h3>
              <p className="mt-1 mb-6 text-sm text-white/75">
                Preencha apenas os dados essenciais para agilizarmos seu atendimento.
              </p>
              <LeadForm
                originPage="/"
                originSection="home_bottom_cta"
                defaultSubject="Seleção personalizada de empreendimentos"
                showPropertySelector
                compact
                darkSurface
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
