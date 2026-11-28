import React from 'react';
import { Link } from '../lib/router';
import { siteConfig, hasWhatsAppConfigured } from '../config/siteConfig';

interface FooterProps {
  onOpenCookieSettings: () => void;
}

export function Footer({ onOpenCookieSettings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white/90 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna Institucional */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-xl font-bold tracking-[0.16em] text-white"
            >
              BELETTATI
            </Link>
            <p className="text-sm font-medium text-[#5EEAD4]">
              {siteConfig.brand.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Comercialização consultiva de empreendimentos em Jundiaí, Franco da Rocha e São Paulo, unindo curadoria técnica, transparência e segurança para decisões imobiliárias.
            </p>
            <div className="pt-2 text-xs text-white/60 space-y-1">
              <p>{siteConfig.brand.region}</p>
              {siteConfig.brand.creci && <p>CRECI: {siteConfig.brand.creci}</p>}
            </div>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Navegação</h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/empreendimentos" className="hover:text-white transition-colors">
                  Empreendimentos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-white transition-colors">
                  Sobre a BELETTATI
                </Link>
              </li>
              <li>
                <Link to="/seja-um-corretor" className="hover:text-white transition-colors">
                  Seja um corretor parceiro
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-white transition-colors">
                  Contato e atendimento
                </Link>
              </li>
            </ul>
          </div>

          {/* Empreendimentos em destaque no rodapé */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">Empreendimentos</h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  to="/empreendimentos/conceito-viver-jundiai"
                  className="hover:text-white transition-colors"
                >
                  Conceito Viver Jundiaí
                </Link>
              </li>
              <li>
                <Link
                  to="/empreendimentos/eco-vic-horizonte"
                  className="hover:text-white transition-colors"
                >
                  Eco Vic Horizonte
                </Link>
              </li>
              <li>
                <Link
                  to="/empreendimentos?regiao=Jundia%C3%AD%20%E2%80%94%20SP"
                  className="hover:text-white transition-colors"
                >
                  Imóveis em Jundiaí
                </Link>
              </li>
              <li>
                <Link
                  to="/empreendimentos?regiao=Franco%20da%20Rocha%20%E2%80%94%20SP"
                  className="hover:text-white transition-colors"
                >
                  Imóveis em Franco da Rocha
                </Link>
              </li>
            </ul>
          </div>

          {/* Atendimento e LGPD */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Atendimento e Privacidade</h2>
            <div className="space-y-2 text-sm text-white/75">
              <p>
                <a
                  href={`mailto:${siteConfig.channels.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.channels.contactEmail}
                </a>
              </p>
              <p className="text-xs text-white/65 leading-relaxed">
                {siteConfig.channels.businessHours}
              </p>
              <p className="text-xs text-white/75 tabular-nums">
                {hasWhatsAppConfigured() ? (
                  <a
                    href={`https://wa.me/${siteConfig.channels.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp: {siteConfig.channels.whatsappDisplay}
                  </a>
                ) : (
                  <Link to="/contato" className="hover:text-white underline underline-offset-4">
                    Solicitar atendimento comercial
                  </Link>
                )}
              </p>
            </div>
            <div className="pt-3 flex flex-col items-start gap-2 text-xs text-white/70">
              <Link to="/privacidade" className="hover:text-white underline underline-offset-4">
                Política de Privacidade (LGPD)
              </Link>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Preferências de cookies e rastreamento
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>© {year} BELETTATI — Inteligência em Negócios Imobiliários. Todos os direitos reservados.</p>
          <p className="max-w-lg sm:text-right">
            Atuação em Jundiaí, Franco da Rocha e São Paulo. Valores, tabelas e disponibilidade sujeitos à confirmação junto às construtoras.
          </p>
        </div>
      </div>
    </footer>
  );
}
