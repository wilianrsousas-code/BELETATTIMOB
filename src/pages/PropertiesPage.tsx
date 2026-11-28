import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  filterProperties,
  getAllProperties,
  getFilterOptions,
} from '../data/properties';
import type { PropertyFilterState } from '../types/realEstate';
import { useRouter } from '../lib/router';
import { applyPageSeo } from '../lib/seo';
import { PropertyCard } from '../components/PropertyCard';
import { WhatsAppAction } from '../components/WhatsAppAction';

type CatalogScope = 'all' | 'real' | 'demo';

function parseFiltersFromSearch(search: string): PropertyFilterState {
  const params = new URLSearchParams(search);
  return {
    search: params.get('busca') || '',
    region: params.get('regiao') || '',
    propertyType: params.get('tipo') || '',
    stage: params.get('estagio') || '',
    characteristic: params.get('caracteristica') || '',
  };
}

export function PropertiesPage() {
  const { search, navigate } = useRouter();
  const allProperties = useMemo(() => getAllProperties(), []);
  const options = useMemo(() => getFilterOptions(), []);
  const [scope, setScope] = useState<CatalogScope>('all');
  const [filters, setFilters] = useState<PropertyFilterState>(() =>
    parseFiltersFromSearch(search)
  );

  useEffect(() => {
    setFilters(parseFiltersFromSearch(search));
  }, [search]);

  useEffect(() => {
    applyPageSeo({
      title: 'Empreendimentos em Jundiaí, Franco da Rocha e São Paulo | BELETTATI',
      description:
        'Explore empreendimentos em comercialização pela BELETTATI como Conceito Viver Jundiaí e Eco Vic Horizonte. Filtre por cidade, tipologia e características.',
      path: '/empreendimentos',
    });
  }, []);

  const updateFilter = (key: keyof PropertyFilterState, value: string) => {
    const next = { ...filters, [key]: value };
    setFilters(next);

    const params = new URLSearchParams();
    if (next.search.trim()) params.set('busca', next.search.trim());
    if (next.region) params.set('regiao', next.region);
    if (next.propertyType) params.set('tipo', next.propertyType);
    if (next.stage) params.set('estagio', next.stage);
    if (next.characteristic) params.set('caracteristica', next.characteristic);

    const query = params.toString();
    navigate(query ? `/empreendimentos?${query}` : '/empreendimentos', {
      replace: true,
      preserveScroll: true,
    });
  };

  const resetFilters = () => {
    const empty: PropertyFilterState = {
      search: '',
      region: '',
      propertyType: '',
      stage: '',
      characteristic: '',
    };
    setFilters(empty);
    setScope('all');
    navigate('/empreendimentos', { replace: true, preserveScroll: true });
  };

  const filtered = useMemo(() => {
    const base = filterProperties(allProperties, filters);
    if (scope === 'real') return base.filter((p) => !p.isDemonstrative);
    if (scope === 'demo') return base.filter((p) => p.isDemonstrative);
    return base;
  }, [allProperties, filters, scope]);

  const realFiltered = useMemo(
    () => filtered.filter((item) => !item.isDemonstrative),
    [filtered]
  );
  const demoFiltered = useMemo(
    () => filtered.filter((item) => item.isDemonstrative),
    [filtered]
  );

  const hasActiveFilters = Boolean(
    scope !== 'all' ||
      filters.search ||
      filters.region ||
      filters.propertyType ||
      filters.stage ||
      filters.characteristic
  );

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Cabeçalho da vitrine */}
      <section className="bg-[#0B1F3A] text-white py-12 sm:py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#5EEAD4]">
            Portfólio BELETTATI · Jundiaí, Franco da Rocha e São Paulo
          </p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight text-balance">
            Vitrine de empreendimentos
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Compare projetos de múltiplas construtoras por cidade, tipologia, estágio construtivo e lazer. Acesse a página de cada produto para ver plantas, detalhes e solicitar atendimento.
          </p>
        </div>
      </section>

      {/* Painel de Filtros */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-4">
              <label htmlFor="filter-search" className="block text-xs font-semibold text-[#475569] mb-1.5">
                Buscar por nome, bairro ou construtora
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="filter-search"
                  type="search"
                  placeholder="Ex.: Conceito Viver, Eco Vic, Jundiaí..."
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] min-h-[44px]"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="filter-region" className="block text-xs font-semibold text-[#475569] mb-1.5">
                Cidade / Região
              </label>
              <select
                id="filter-region"
                value={filters.region}
                onChange={(e) => updateFilter('region', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
              >
                <option value="">Todas as regiões</option>
                {options.regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="filter-type" className="block text-xs font-semibold text-[#475569] mb-1.5">
                Tipo de imóvel
              </label>
              <select
                id="filter-type"
                value={filters.propertyType}
                onChange={(e) => updateFilter('propertyType', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
              >
                <option value="">Todos os tipos</option>
                {options.propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="filter-stage" className="block text-xs font-semibold text-[#475569] mb-1.5">
                Disponibilidade
              </label>
              <select
                id="filter-stage"
                value={filters.stage}
                onChange={(e) => updateFilter('stage', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0] text-sm text-[#0B1F3A] min-h-[44px]"
              >
                <option value="">Todos os estágios</option>
                {options.stages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Controles interativos de característica */}
          <div className="pt-4 border-t border-[#EEF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Características:</span>
              </span>
              {options.characteristics.map((char) => {
                const active = filters.characteristic === char;
                return (
                  <button
                    key={char}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFilter('characteristic', active ? '' : char)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] cursor-pointer ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-[#F6F8FA] text-[#475569] hover:text-[#0B1F3A] hover:bg-[#EEF2F6]'
                    }`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7A6F] hover:text-[#0B635B] whitespace-nowrap self-start sm:self-center cursor-pointer min-h-[36px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limpar filtros</span>
              </button>
            )}
          </div>
        </div>

        {/* Segmentação Portfólio Real vs Estrutura Expansível */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar categoria da vitrine"
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-xl self-start max-w-full overflow-x-auto"
          >
            {[
              { id: 'all' as const, label: 'Todos' },
              { id: 'real' as const, label: 'Em comercialização' },
              { id: 'demo' as const, label: 'Modelos demonstrativos' },
            ].map((tab) => {
              const active = scope === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setScope(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[36px] cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#475569] hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-[#475569] tabular-nums">
            Exibindo <strong className="text-[#0B1F3A]">{filtered.length}</strong> de{' '}
            <strong className="text-[#0B1F3A]">{allProperties.length}</strong> registros
          </p>
        </div>

        {/* Grade de resultados separada com clareza */}
        <div className="mt-8 pb-20 space-y-14">
          {filtered.length > 0 ? (
            <>
              {realFiltered.length > 0 && (
                <div>
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-[#0D7A6F]">Portfólio ativo BELETTATI</p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                      Empreendimentos reais em comercialização
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {realFiltered.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                </div>
              )}

              {demoFiltered.length > 0 && (
                <div className={realFiltered.length > 0 ? 'pt-8 border-t border-[#E2E8F0]' : ''}>
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-[#64748B]">Estrutura expansível</p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#0B1F3A]">
                      Modelos demonstrativos para futuros lançamentos
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Registros ilustrativos que demonstram a capacidade da plataforma de receber novos produtos em São Paulo, Jundiaí e Franco da Rocha.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {demoFiltered.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 text-center max-w-xl mx-auto">
              <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                Nenhum empreendimento encontrado com esses critérios
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Remova os filtros atuais ou fale com a equipe BELETTATI para receber indicações sob medida em Jundiaí, Franco da Rocha e São Paulo.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white text-sm font-semibold min-h-[44px] cursor-pointer"
                >
                  Mostrar todos os empreendimentos
                </button>
                <WhatsAppAction
                  label="Pedir busca sob medida"
                  contextLabel="vitrine_sem_resultados"
                  variant="secondary"
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
