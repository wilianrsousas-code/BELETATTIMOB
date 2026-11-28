import React, { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import {
  applyTrackingScripts,
  getStoredConsent,
  saveConsentPreferences,
} from '../lib/tracking';
import { Link } from '../lib/router';

interface CookieConsentProps {
  forceOpenModal: boolean;
  onCloseModal: () => void;
}

export function CookieConsent({ forceOpenModal, onCloseModal }: CookieConsentProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(true);

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing) {
      setAnalyticsEnabled(existing.analytics);
      setMarketingEnabled(existing.marketing);
      applyTrackingScripts(existing);
      setShowBanner(false);
    } else {
      // Pequeno atraso para não competir com o carregamento imediato da dobra principal
      const timer = window.setTimeout(() => setShowBanner(true), 1200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (forceOpenModal) {
      const existing = getStoredConsent();
      if (existing) {
        setAnalyticsEnabled(existing.analytics);
        setMarketingEnabled(existing.marketing);
      }
      setModalOpen(true);
    }
  }, [forceOpenModal]);

  const closeModal = () => {
    setModalOpen(false);
    onCloseModal();
  };

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
        onCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, onCloseModal]);

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setShowBanner(false);
    closeModal();
  };

  const handleEssentialOnly = () => {
    saveConsentPreferences({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setShowBanner(false);
    closeModal();
  };

  const handleSaveCustom = () => {
    saveConsentPreferences({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setShowBanner(false);
    closeModal();
  };

  return (
    <>
      {/* Barra compacta LGPD respeitando limite de altura mobile */}
      {showBanner && !modalOpen && (
        <div
          role="region"
          aria-label="Aviso de cookies e privacidade"
          className="fixed bottom-0 inset-x-0 z-50 bg-[#0B1F3A] text-white border-t border-white/15 shadow-2xl"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-white/85 leading-snug max-w-2xl">
              Utilizamos cookies essenciais e, mediante seu consentimento, ferramentas de desempenho e campanhas (GA4, GTM e Meta Pixel). Consulte a{' '}
              <Link to="/privacidade" className="underline text-[#5EEAD4] font-medium">
                Política de Privacidade
              </Link>
              .
            </p>
            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-3 py-2 text-xs font-medium text-white/85 hover:text-white underline underline-offset-2 whitespace-nowrap cursor-pointer min-h-[38px]"
              >
                Preferências
              </button>
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg whitespace-nowrap cursor-pointer min-h-[38px]"
              >
                Apenas essenciais
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#129487] rounded-lg whitespace-nowrap cursor-pointer min-h-[38px]"
              >
                Aceitar todos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Granular de Preferências LGPD */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071529]/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-[#E2E8F0] shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#0D7A6F]" aria-hidden="true" />
                <h2 id="cookie-modal-title" className="font-display text-lg font-semibold text-[#0B1F3A]">
                  Preferências de Privacidade e Cookies
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar preferências"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#64748B] hover:bg-[#F6F8FA] hover:text-[#0B1F3A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <p className="text-[#475569] leading-relaxed">
                Gerencie como a BELETTATI utiliza cookies e tags de mensuração. Suas escolhas podem ser alteradas a qualquer momento pelo rodapé do site.
              </p>

              <div className="divide-y divide-[#EEF2F6] border border-[#E2E8F0] rounded-xl">
                <div className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-[#0B1F3A]">Cookies essenciais</h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Necessários para navegação, segurança dos formulários e preservação de sessão.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0D7A6F] shrink-0">Sempre ativo</span>
                </div>

                <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
                  <div>
                    <h3 className="font-semibold text-[#0B1F3A]">Análise e desempenho (GA4 / GTM)</h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Ajuda a mensurar visualização de empreendimentos e melhorar a experiência de busca.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#0D7A6F] shrink-0"
                  />
                </label>

                <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
                  <div>
                    <h3 className="font-semibold text-[#0B1F3A]">Campanhas e atribuição (Meta Pixel / Google Ads)</h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Permite mensurar eficácia de anúncios e eventos de conversão em campanhas imobiliárias.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={marketingEnabled}
                    onChange={(e) => setMarketingEnabled(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#0D7A6F] shrink-0"
                  />
                </label>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F6F8FA] border-t border-[#E2E8F0] flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="px-4 py-2.5 text-xs font-semibold text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0B1F3A] rounded-xl cursor-pointer min-h-[42px]"
              >
                Somente essenciais
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-xl cursor-pointer min-h-[42px]"
              >
                Salvar preferências
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0D7A6F] hover:bg-[#0B635B] rounded-xl cursor-pointer min-h-[42px]"
              >
                Aceitar todos
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
