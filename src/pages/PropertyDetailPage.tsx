import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  MapPin,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getPropertyBySlug, getRelatedProperties } from '../data/properties';
import { Link } from '../lib/router';
import { applyPageSeo, buildPropertySchema } from '../lib/seo';
import { trackConversionEvent } from '../lib/tracking';
import { ResilientImage } from '../components/ResilientImage';
import { FloorPlanViewer } from '../components/FloorPlanViewer';
import { LeadForm } from '../components/LeadForm';
import { WhatsAppAction } from '../components/WhatsAppAction';
import { PropertyCard } from '../components/PropertyCard';

interface PropertyDetailPageProps {
  slug: string;
}

export function PropertyDetailPage({ slug }: PropertyDetailPageProps) {
  const property = getPropertyBySlug(slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!property) {
      applyPageSeo({
        title: 'Empreendimento não encontrado | BELETTATI',
        description: 'Explore a vitrine completa de empreendimentos da BELETTATI.',
        path: `/empreendimentos/${slug}`,
      });
      return;
    }

    const canonical =
      typeof window !== 'undefined'
        ? `${window.location.origin}/empreendimentos/${property.slug}`
        : `/empreendimentos/${property.slug}`;

    applyPageSeo({
      title: property.seo.title,
      description: property.seo.description,
      path: `/empreendimentos/${property.slug}`,
      ogType: 'article',
      ogImage: property.coverImage,
      jsonLd: buildPropertySchema(property, canonical),
    });

    trackConversionEvent('view_property', {
      property_id: property.id,
      property_slug: property.slug,
      property_name: property.name,
      property_type: property.propertyType,
      property_stage: property.stage,
    });
  }, [property, slug]);

  useEffect(() => {
    if (!lightboxOpen || !property) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % property.gallery.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImageIndex(
          (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, property]);

  if (!property) {
    return (
      <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-xs font-semibold text-[#0D7A6F]">BELETTATI · Vitrine</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0B1F3A]">
          Empreendimento não encontrado
        </h1>
        <p className="mt-3 text-base text-[#475569]">
          O endereço acessado pode ter sido atualizado ou o produto não está mais ativo na vitrine.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/empreendimentos"
            className="px-6 py-3 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold min-h-[44px] inline-flex items-center"
          >
            Ver empreendimentos disponíveis
          </Link>
        </div>
      </section>
    );
  }

  const related = getRelatedProperties(property.id, 3);
  const activePhoto = property.gallery[activeImageIndex] || property.gallery[0];

  const scrollToInterestForm = () => {
    const el = document.getElementById('interesse');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* 1. BANNER PRINCIPAL DO EMPREENDIMENTO (LANDING PAGE DE CONVERSÃO) */}
      <section className="bg-[#0B1F3A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:pb-14">
          {/* Breadcrumb */}
          <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-white/70 min-w-0">
            <Link to="/empreendimentos" className="inline-flex items-center gap-1 hover:text-white shrink-0">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Empreendimentos</span>
            </Link>
            <span aria-hidden="true" className="shrink-0">/</span>
            <span className="text-white/95 truncate">{property.name}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5EEAD4]">
                <span>{property.propertyType}</span>
                <span aria-hidden="true">·</span>
                <span>{property.stage}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-white/75">{property.referenceCode}</span>
                <span aria-hidden="true">·</span>
                <span className="text-white/85">
                  {property.isDemonstrative ? 'Produto demonstrativo' : 'Em comercialização'}
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] text-balance">
                {property.name}
              </h1>

              <p className="mt-3 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                {property.subtitle}
              </p>

              <p className="mt-4 flex items-center gap-2 text-sm text-white/85">
                <MapPin className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <span>{property.location.addressLine || property.location.region}</span>
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={scrollToInterestForm}
                className="px-5 py-3 rounded-xl bg-[#0D7A6F] hover:bg-[#129487] text-white text-sm font-semibold transition-colors min-h-[46px] whitespace-nowrap cursor-pointer"
              >
                Receber tabela e plantas
              </button>
              <WhatsAppAction
                label="WhatsApp direto"
                propertyId={property.id}
                propertyName={property.name}
                contextLabel="landing_hero"
                variant="dark"
                onFallbackConsult={scrollToInterestForm}
              />
            </div>
          </div>

          {/* Faixa técnica resumida */}
          <dl className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <div>
              <dt className="text-xs text-white/60">Incorporação / Construtora</dt>
              <dd className="mt-1 font-semibold text-white">{property.developer}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Metragem</dt>
              <dd className="mt-1 font-semibold text-white tabular-nums">
                {property.areaRangeLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Tipologias</dt>
              <dd className="mt-1 font-semibold text-white">{property.typologySummary}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/60">Disponibilidade</dt>
              <dd className="mt-1 font-semibold text-[#5EEAD4]">{property.availabilityLabel}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. CORPO DA LANDING PAGE (CONTEÚDO + SIDEBAR DE CONVERSÃO FIXA) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Coluna principal */}
          <div className="lg:col-span-8 space-y-14">
            {/* Galeria interativa */}
            <div>
              <div
                className={`relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2E8F0] ${
                  activePhoto.fit === 'contain' ? 'bg-[#0B1F3A]' : 'bg-[#EEF2F6]'
                }`}
              >
                <ResilientImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  priority
                  fallbackTitle={property.name}
                  className={
                    activePhoto.fit === 'contain'
                      ? 'w-full h-full object-contain'
                      : 'w-full h-full object-cover'
                  }
                />
                {property.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Foto anterior"
                      onClick={() =>
                        setActiveImageIndex(
                          (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1F3A]/80 hover:bg-[#0B1F3A] text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Próxima foto"
                      onClick={() =>
                        setActiveImageIndex((prev) => (prev + 1) % property.gallery.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1F3A]/80 hover:bg-[#0B1F3A] text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F3A]/85 hover:bg-[#0B1F3A] text-white text-xs font-semibold backdrop-blur-xs cursor-pointer min-h-[38px]"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ampliar imagem</span>
                </button>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#071529]/85 via-[#071529]/35 to-transparent text-white flex items-center justify-between gap-4 text-xs">
                  <span>{activePhoto.caption}</span>
                  <span className="font-mono tabular-nums shrink-0">
                    {activeImageIndex + 1} / {property.gallery.length}
                  </span>
                </div>
              </div>

              {property.gallery.length > 1 && (
                <div className="mt-3 flex overflow-x-auto gap-2 pb-1 sm:grid sm:grid-cols-6 lg:grid-cols-7 sm:gap-2.5 sm:overflow-visible sm:pb-0">
                  {property.gallery.map((photo, index) => {
                    const isSelected = index === activeImageIndex;
                    return (
                      <button
                        key={photo.src + index}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        aria-label={`Visualizar foto ${index + 1}: ${photo.caption}`}
                        className={`relative w-20 shrink-0 sm:w-auto aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#EEF2F6] ${
                          isSelected
                            ? 'border-[#0D7A6F] opacity-100'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Apresentação comercial */}
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#0D7A6F]">Apresentação comercial</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Visão geral do projeto
              </h2>
              <p className="text-base text-[#334155] leading-relaxed">
                {property.commercialPresentation}
              </p>

              {property.projectFacts && property.projectFacts.length > 0 && (
                <dl className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {property.projectFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="p-4 rounded-xl bg-[#F6F8FA] border border-[#E2E8F0]"
                    >
                      <dt className="text-xs text-[#64748B]">{fact.label}</dt>
                      <dd className="mt-1 font-display text-sm sm:text-base font-bold text-[#0B1F3A] tabular-nums">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="pt-4">
                <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                  Características previstas
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.characteristics.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#334155] py-2 border-b border-[#EEF2F6]"
                    >
                      <Check className="w-4 h-4 text-[#0D7A6F] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Vídeo / Reel oficial do empreendimento (quando disponível) */}
            {property.instagramReelUrl && (
              <div className="pt-4 border-t border-[#E2E8F0] space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0D7A6F]">Apresentação em vídeo</p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                      Conheça o empreendimento em vídeo
                    </h2>
                  </div>
                  <a
                    href={property.instagramReelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7A6F] hover:text-[#0B635B] underline underline-offset-4 whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir Reel oficial no Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="bg-[#F6F8FA] border border-[#E2E8F0] rounded-2xl p-3 sm:p-6 flex justify-center">
                  <iframe
                    src={`${property.instagramReelUrl.replace(/\/?$/, '/')}embed/`}
                    title={`Vídeo oficial — ${property.name}`}
                    className="w-full max-w-[360px] h-[540px] sm:h-[620px] rounded-xl border border-[#E2E8F0] bg-white"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            )}

            {/* Plantas e características */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#0D7A6F]">Tipologias e layout</p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Plantas de referência
                </h2>
              </div>
              <FloorPlanViewer
                key={property.id}
                plans={property.floorPlans}
                isDemonstrative={property.isDemonstrative}
              />
            </div>

            {/* Diferenciais */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0D7A6F]">Atributos construtivos</p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Diferenciais do empreendimento
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {property.differentials.map((diff, idx) => (
                  <div
                    key={diff.title}
                    className="p-5 rounded-2xl bg-[#F6F8FA] border border-[#E2E8F0]"
                  >
                    <span className="font-mono text-xs font-semibold text-[#0D7A6F] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#0B1F3A]">
                      {diff.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {diff.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Localização */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#0D7A6F]">Entorno e conveniência</p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Localização estratégica
                </h2>
              </div>

              <div className="bg-[#F6F8FA] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    {property.location.addressLine || property.location.region}
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">
                    {property.location.neighborhoodContext}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
                  {property.location.proximityPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-[#334155]">
                      <MapPin className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Informações comerciais */}
            <div className="pt-4 border-t border-[#E2E8F0] space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#0D7A6F]">Negociação transparente</p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Informações comerciais
                </h2>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <p className="text-base font-semibold text-[#0B1F3A]">
                  {property.commercialConditions.summary}
                </p>

                <ul className="space-y-2.5">
                  {property.commercialConditions.paymentModalities.map((modality) => (
                    <li key={modality} className="flex items-start gap-2.5 text-sm text-[#334155]">
                      <ShieldCheck className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{modality}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-3 border-t border-[#EEF2F6] text-xs text-[#64748B] leading-relaxed">
                  {property.commercialConditions.disclaimer}
                </p>

                {property.officialReferenceUrl && (
                  <div className="pt-2">
                    <a
                      href={property.officialReferenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D7A6F] hover:text-[#0B635B] underline underline-offset-4"
                    >
                      <span>Página institucional da incorporadora ({property.developer})</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Coluna lateral fixa de conversão */}
          <aside id="interesse" className="lg:col-span-4 scroll-mt-24 lg:sticky lg:top-24 space-y-5">
            <div className="bg-[#F6F8FA] border border-[#E2E8F0] rounded-2xl p-6">
              <p className="text-xs font-semibold text-[#0D7A6F]">Atendimento exclusivo</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0B1F3A]">
                Tenho interesse neste empreendimento
              </h2>
              <p className="mt-1.5 mb-5 text-sm text-[#475569]">
                Receba apresentação completa, plantas detalhadas e disponibilidade atualizada.
              </p>

              <LeadForm
                key={property.id}
                originPage={`/empreendimentos/${property.slug}`}
                originSection={`landing_${property.slug}`}
                propertyId={property.id}
                propertyName={property.name}
                defaultSubject={`Interesse em ${property.name}`}
                submitLabel="Solicitar informações completas"
              />

              <div className="mt-5 pt-5 border-t border-[#E2E8F0]">
                <p className="text-xs text-[#64748B] mb-3">
                  Prefere conversar diretamente com um consultor?
                </p>
                <WhatsAppAction
                  label="Falar sobre este imóvel no WhatsApp"
                  propertyId={property.id}
                  propertyName={property.name}
                  contextLabel={`landing_sidebar_${property.slug}`}
                  variant="secondary"
                  className="w-full"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. OUTROS EMPREENDIMENTOS DA VITRINE */}
      <section className="py-16 bg-[#F6F8FA] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0D7A6F]">Compare opções</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Outros empreendimentos da vitrine
              </h2>
            </div>
            <Link
              to="/empreendimentos"
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#0D7A6F] underline underline-offset-4"
            >
              Ver catálogo completo
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox da Galeria */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeria ampliada de imagens"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#071529]/95 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar galeria"
            className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center"
          >
            {property.gallery.length > 1 && (
              <button
                type="button"
                aria-label="Imagem anterior"
                onClick={() =>
                  setActiveImageIndex(
                    (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
                  )
                }
                className="absolute left-2 sm:static z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#071529]/75 sm:bg-white/10 hover:bg-white/20 text-white flex items-center justify-center sm:mr-3 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="max-h-[78vh] w-full flex flex-col items-center">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] max-w-full w-auto object-contain rounded-xl"
              />
              <p className="mt-3 text-xs sm:text-sm text-white/85 text-center px-2">
                {activePhoto.caption} · {activeImageIndex + 1} / {property.gallery.length}
              </p>
            </div>

            {property.gallery.length > 1 && (
              <button
                type="button"
                aria-label="Próxima imagem"
                onClick={() =>
                  setActiveImageIndex((prev) => (prev + 1) % property.gallery.length)
                }
                className="absolute right-2 sm:static z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#071529]/75 sm:bg-white/10 hover:bg-white/20 text-white flex items-center justify-center sm:ml-3 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
