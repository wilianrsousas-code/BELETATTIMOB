import React, { useEffect, useState } from 'react';
import { Check, Expand, Maximize2, X } from 'lucide-react';
import type { FloorPlan, FloorPlanLayoutKind } from '../types/realEstate';
import { ResilientImage } from './ResilientImage';

function FloorPlanSchematic({ kind, areaLabel }: { kind: FloorPlanLayoutKind; areaLabel: string }) {
  return (
    <div className="relative bg-[#F6F8FA] border border-[#E2E8F0] rounded-xl p-5 sm:p-6 flex flex-col items-center justify-center min-h-[260px]">
      <svg
        viewBox="0 0 420 240"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label={`Esquema ilustrativo de planta — ${areaLabel}`}
      >
        <defs>
          <pattern id="belettati-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.6" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="240" fill="url(#belettati-grid)" rx="8" />

        {kind === 'apartment-large' && (
          <g stroke="#0B1F3A" strokeWidth="2.2" fill="#FFFFFF">
            <rect x="30" y="24" width="360" height="192" />
            <rect x="30" y="24" width="360" height="44" fill="#EEF8F6" stroke="#0D7A6F" strokeWidth="1.8" />
            <rect x="30" y="68" width="180" height="86" />
            <rect x="30" y="154" width="120" height="62" fill="#F8FAFC" />
            <rect x="150" y="154" width="60" height="62" fill="#F8FAFC" />
            <rect x="210" y="68" width="180" height="72" />
            <rect x="210" y="140" width="90" height="76" />
            <rect x="300" y="140" width="90" height="76" />

            <g fill="#0B1F3A" stroke="none" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" textAnchor="middle">
              <text x="210" y="50" fill="#0B635B">VARANDA INTEGRADA</text>
              <text x="120" y="114">LIVING AMPLIADO</text>
              <text x="90" y="188" fontSize="9">COZINHA</text>
              <text x="180" y="188" fontSize="9">SERVIÇO</text>
              <text x="300" y="108">SUÍTE / DORM. 01</text>
              <text x="255" y="182" fontSize="9">DORM. 02</text>
              <text x="345" y="182" fontSize="9">DORM. 03 / OFFICE</text>
            </g>
          </g>
        )}

        {kind === 'apartment-compact' && (
          <g stroke="#0B1F3A" strokeWidth="2.2" fill="#FFFFFF">
            <rect x="50" y="28" width="320" height="184" />
            <rect x="50" y="28" width="200" height="40" fill="#EEF8F6" stroke="#0D7A6F" strokeWidth="1.8" />
            <rect x="50" y="68" width="200" height="82" />
            <rect x="50" y="150" width="200" height="62" fill="#F8FAFC" />
            <rect x="250" y="28" width="120" height="92" />
            <rect x="250" y="120" width="120" height="92" />
            <g fill="#0B1F3A" stroke="none" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" textAnchor="middle">
              <text x="150" y="52" fill="#0B635B">VARANDA</text>
              <text x="150" y="113">ESTAR / JANTAR</text>
              <text x="150" y="185" fontSize="9">COZINHA INTEGRADA + SERVIÇO</text>
              <text x="310" y="78">DORMITÓRIO 01</text>
              <text x="310" y="170">DORMITÓRIO 02</text>
            </g>
          </g>
        )}

        {kind === 'house-contemporary' && (
          <g stroke="#0B1F3A" strokeWidth="2.2" fill="#FFFFFF">
            <rect x="26" y="20" width="368" height="200" strokeDasharray="5 4" stroke="#64748B" fill="#F8FAFC" />
            <rect x="44" y="42" width="224" height="156" fill="#FFFFFF" />
            <rect x="44" y="42" width="124" height="88" />
            <rect x="168" y="42" width="100" height="88" fill="#EEF8F6" stroke="#0D7A6F" strokeWidth="1.8" />
            <rect x="44" y="130" width="112" height="68" fill="#F8FAFC" />
            <rect x="156" y="130" width="112" height="68" />
            <rect x="284" y="50" width="90" height="140" fill="#EEF8F6" stroke="#0D7A6F" strokeWidth="1.8" />
            <rect x="304" y="72" width="50" height="96" fill="#0D7A6F" fillOpacity="0.18" stroke="#0D7A6F" strokeWidth="1.5" />
            <g fill="#0B1F3A" stroke="none" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="600" textAnchor="middle">
              <text x="106" y="90">LIVING</text>
              <text x="218" y="90" fill="#0B635B">GOURMET</text>
              <text x="100" y="168">COZINHA</text>
              <text x="212" y="168">SUÍTES / PAV. SUP.</text>
              <text x="329" y="124" fill="#0B635B" fontSize="9">QUINTAL</text>
            </g>
          </g>
        )}

        {kind === 'land-lot' && (
          <g stroke="#0B1F3A" strokeWidth="2" fill="#FFFFFF">
            <rect x="44" y="28" width="332" height="184" fill="#EEF8F6" stroke="#0D7A6F" />
            <rect x="86" y="54" width="248" height="132" fill="#FFFFFF" stroke="#0B1F3A" strokeDasharray="6 4" />
            <line x1="44" y1="212" x2="376" y2="212" stroke="#0B1F3A" strokeWidth="3.5" />
            <g fill="#0B1F3A" stroke="none" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" textAnchor="middle">
              <text x="210" y="116">ÁREA EDIFICÁVEL (REFERÊNCIA)</text>
              <text x="210" y="134" fontSize="9" fill="#475569">Recuos frontais, laterais e fundos conforme diretrizes</text>
              <text x="210" y="204" fontSize="9" fill="#0B635B">TESTADA / VIA ARBORIZADA DO CONDOMÍNIO</text>
            </g>
          </g>
        )}

        {kind === 'studio-urban' && (
          <g stroke="#0B1F3A" strokeWidth="2.2" fill="#FFFFFF">
            <rect x="84" y="26" width="252" height="188" />
            <rect x="84" y="26" width="252" height="38" fill="#EEF8F6" stroke="#0D7A6F" strokeWidth="1.8" />
            <rect x="84" y="64" width="160" height="150" />
            <rect x="244" y="64" width="92" height="76" fill="#F8FAFC" />
            <rect x="244" y="140" width="92" height="74" fill="#F8FAFC" />
            <g fill="#0B1F3A" stroke="none" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" textAnchor="middle">
              <text x="210" y="49" fill="#0B635B">VARANDA</text>
              <text x="164" y="136">DORM. + ESTAR</text>
              <text x="164" y="152" fontSize="9" fill="#475569">AMBIENTE INTEGRADO</text>
              <text x="290" y="106" fontSize="9">COZINHA</text>
              <text x="290" y="180" fontSize="9">BANHO</text>
            </g>
          </g>
        )}
      </svg>

      <div className="mt-4 w-full flex items-center justify-between text-xs text-[#64748B]">
        <span>Esquema arquitetônico ilustrativo</span>
        <span className="font-mono tabular-nums font-medium text-[#0B1F3A]">{areaLabel}</span>
      </div>
    </div>
  );
}

export function FloorPlanViewer({
  plans,
  isDemonstrative = false,
}: {
  plans: FloorPlan[];
  isDemonstrative?: boolean;
}) {
  const [activeId, setActiveId] = useState(plans[0]?.id ?? '');
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveId(plans[0]?.id ?? '');
    setZoomOpen(false);
  }, [plans]);

  useEffect(() => {
    if (!zoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomOpen]);

  const activePlan = plans.find((p) => p.id === activeId) || plans[0];

  if (!activePlan) return null;

  return (
    <div className="space-y-6">
      {plans.length > 1 && (
        <div
          role="tablist"
          aria-label="Opções de plantas disponíveis"
          className="flex flex-wrap gap-1.5 p-1.5 bg-[#F6F8FA] border border-[#E2E8F0] rounded-xl w-full sm:inline-flex sm:w-auto"
        >
          {plans.map((plan) => {
            const selected = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveId(plan.id)}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors text-left sm:text-center min-h-[40px] cursor-pointer ${
                  selected
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#0B1F3A] hover:bg-white'
                }`}
              >
                {plan.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          {activePlan.imageSrc ? (
            <div className="relative bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 h-full flex flex-col justify-between">
              <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
                <ResilientImage
                  src={activePlan.imageSrc}
                  alt={activePlan.imageAlt || activePlan.label}
                  className="w-full max-h-[420px] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="absolute top-1 right-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B1F3A]/90 hover:bg-[#0B1F3A] text-white text-xs font-semibold cursor-pointer min-h-[36px]"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ampliar planta</span>
                </button>
              </div>
              <div className="mt-3 pt-3 border-t border-[#EEF2F6] flex items-center justify-between text-xs text-[#64748B]">
                <span>Planta oficial divulgada pela incorporadora</span>
                <span className="font-mono tabular-nums font-medium text-[#0B1F3A]">
                  {activePlan.privateAreaLabel}
                </span>
              </div>
            </div>
          ) : (
            <FloorPlanSchematic
              kind={activePlan.layoutKind}
              areaLabel={activePlan.privateAreaLabel}
            />
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7A6F]">
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Especificações da tipologia</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A]">
              {activePlan.label}
            </h3>

            <dl className="mt-5 grid grid-cols-2 gap-4 py-4 border-y border-[#EEF2F6] text-sm">
              <div>
                <dt className="text-xs text-[#64748B]">Área privativa</dt>
                <dd className="mt-0.5 font-semibold text-[#0B1F3A] tabular-nums">
                  {activePlan.privateAreaLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Tipologia</dt>
                <dd className="mt-0.5 font-semibold text-[#0B1F3A]">
                  {activePlan.typology}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Configuração</dt>
                <dd className="mt-0.5 font-medium text-[#334155]">
                  {activePlan.suitesLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Vagas / Implantação</dt>
                <dd className="mt-0.5 font-medium text-[#334155]">
                  {activePlan.parkingLabel}
                </dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2.5">
              {activePlan.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#475569]">
                  <Check className="w-4 h-4 text-[#0D7A6F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-xs text-[#64748B]">
            {activePlan.imageSrc
              ? 'Planta oficial da incorporadora (mobiliário meramente ilustrativo). Consulte disponibilidade por torre e andar com a BELETTATI.'
              : isDemonstrative
              ? 'Planta demonstrativa. Solicite ao consultor o caderno técnico oficial com cotas definitivas.'
              : 'Diagrama ilustrativo de referência. Solicite ao consultor BELETTATI o caderno oficial de plantas com cotas da construtora.'}
          </p>
        </div>
      </div>

      {/* Modal de ampliação da planta oficial */}
      {zoomOpen && activePlan.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Planta ampliada — ${activePlan.label}`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-[#071529]/95 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Fechar planta ampliada"
            className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-4 sm:p-6 max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
          >
            <ResilientImage
              src={activePlan.imageSrc}
              alt={activePlan.imageAlt || activePlan.label}
              className="max-h-[72vh] max-w-full w-auto object-contain"
            />
            <p className="mt-3 text-xs sm:text-sm font-medium text-[#0B1F3A] text-center">
              {activePlan.label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
