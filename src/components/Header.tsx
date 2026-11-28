import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { trackConversionEvent } from '../lib/tracking';

const NAV_ITEMS = [
  { label: 'Início', to: '/' },
  { label: 'Empreendimentos', to: '/empreendimentos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Parceiros', to: '/seja-um-corretor' },
  { label: 'Contato', to: '/contato' },
];

export function Header() {
  const { pathname, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const handlePrimaryCta = () => {
    setMobileMenuOpen(false);
    trackConversionEvent('request_consultation', { placement: 'header_cta' });
    navigate('/contato#formulario-atendimento');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zona 1: Wordmark em elemento único */}
        <Link
          to="/"
          className="font-display text-lg lg:text-xl font-bold tracking-[0.14em] text-[#0B1F3A] whitespace-nowrap shrink-0"
          aria-label="BELETTATI — Página inicial"
        >
          BELETTATI
        </Link>

        {/* Zona 2: 5 links limpos em linha única (exibidos a partir de lg para evitar aperto em tablet 768px) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#0B1F3A] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#0D7A6F]'
                    : 'hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zona 3: 1 ação primária + botão de menu para mobile/tablet */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryCta}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
          >
            Falar com consultor
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0B1F3A] hover:bg-[#F6F8FA] transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile e Tablet Responsivo */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 sm:px-6 pt-3 pb-6 shadow-xl"
        >
          <nav aria-label="Navegação mobile e tablet" className="flex flex-col gap-1 max-w-md">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-3 rounded-xl text-base font-medium transition-colors min-h-[46px] flex items-center ${
                    active
                      ? 'bg-[#F6F8FA] text-[#0B1F3A] font-semibold'
                      : 'text-[#334155] hover:bg-[#F6F8FA] hover:text-[#0B1F3A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] sm:hidden">
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="w-full px-5 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-xl transition-colors min-h-[48px] cursor-pointer"
            >
              Falar com consultor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
