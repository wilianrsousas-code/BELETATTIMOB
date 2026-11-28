import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Property } from '../types/realEstate';
import { Link, useRouter } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { trackConversionEvent } from '../lib/tracking';

interface PropertyCardProps {
  property: Property;
  featuredLayout?: boolean;
}

export function PropertyCard({ property, featuredLayout = false }: PropertyCardProps) {
  const { navigate } = useRouter();

  const handleQuickConsult = (event: React.MouseEvent) => {
    event.stopPropagation();
    trackConversionEvent('request_consultation', {
      property_id: property.id,
      property_name: property.name,
      placement: 'property_card',
    });
    navigate(`/empreendimentos/${property.slug}#interesse`);
  };

  return (
    <article
      className={`h-full group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden transition-all duration-200 hover:border-[#0B1F3A]/35 hover:shadow-md flex flex-col ${
        featuredLayout ? 'lg:flex-row' : ''
      }`}
    >
      {/* Imagem */}
      <Link
        to={`/empreendimentos/${property.slug}`}
        className={`relative block overflow-hidden bg-[#EEF2F6] shrink-0 ${
          featuredLayout ? 'lg:w-[54%] aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3] w-full'
        }`}
      >
        <ResilientImage
          src={property.coverImage}
          alt={property.coverAlt}
          fallbackTitle={property.name}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            property.coverPosition || 'object-center'
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/25 to-transparent pointer-events-none" />
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/95 font-medium">
          <span>{property.stage}</span>
          <span className="font-mono tabular-nums text-white/85">{property.referenceCode}</span>
        </div>
      </Link>

      {/* Conteúdo */}
      <div
        className={`flex flex-col flex-1 p-5 sm:p-6 ${
          featuredLayout ? 'lg:p-8' : ''
        }`}
      >
        <div>
          {/* Metadados sem pílulas (disciplina editorial) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] font-medium">
            <span className="text-[#0D7A6F] font-semibold">{property.propertyType}</span>
            <span aria-hidden="true">·</span>
            <span>{property.developer}</span>
            <span aria-hidden="true">·</span>
            <span>{property.isDemonstrative ? 'Modelo demonstrativo' : 'Em comercialização'}</span>
          </div>

          <h3
            className={`mt-2.5 font-display font-semibold text-[#0B1F3A] text-balance group-hover:text-[#0D7A6F] transition-colors ${
              featuredLayout ? 'text-xl sm:text-2xl leading-snug' : 'text-lg leading-snug'
            }`}
          >
            <Link to={`/empreendimentos/${property.slug}`} className="focus:outline-none">
              {property.name}
            </Link>
          </h3>

          <p className="mt-2 flex items-start gap-1.5 text-sm text-[#475569]">
            <MapPin className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{property.location.addressLine || property.location.region}</span>
          </p>

          <p className="mt-3 text-sm text-[#475569] leading-relaxed line-clamp-2">
            {property.shortDescription}
          </p>
        </div>

        {/* Especificações e Ações alinhadas na base para uniformidade entre cards */}
        <div className="mt-auto pt-5">
          <dl className="pt-4 border-t border-[#EEF2F6] grid grid-cols-2 gap-4 text-xs">
            <div>
              <dt className="text-[#64748B]">Metragem</dt>
              <dd className="mt-0.5 font-semibold text-[#0B1F3A] tabular-nums">
                {property.areaRangeLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[#64748B]">Tipologias</dt>
              <dd className="mt-0.5 font-semibold text-[#0B1F3A]">
                {property.typologySummary}
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-xs text-[#64748B]">
            {property.availabilityLabel} · Condições sob consulta
          </p>

          <div className="mt-5 pt-4 border-t border-[#EEF2F6] flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/empreendimentos/${property.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0D7A6F] transition-colors whitespace-nowrap min-h-[40px]"
            >
              <span>Ver detalhes</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleQuickConsult}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#0D7A6F] rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[40px] cursor-pointer"
            >
              Solicitar atendimento
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
