import React, { useEffect, useMemo, useState } from 'react';
import { RouterProvider, useRouter, Link } from './lib/router';
import { applyPageSeo } from './lib/seo';
import { getPropertyBySlug } from './data/properties';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PartnerBrokerPage } from './pages/PartnerBrokerPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

function NotFoundPage({ pathname }: { pathname: string }) {
  useEffect(() => {
    applyPageSeo({
      title: 'Página não encontrada | BELETTATI',
      description: 'Retorne à página inicial ou explore os empreendimentos disponíveis na BELETTATI.',
      path: pathname || '/',
    });
  }, [pathname]);

  return (
    <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
      <p className="text-xs font-semibold text-[#0D7A6F]">BELETTATI · Página não localizada</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] text-balance">
        O endereço solicitado não foi encontrado
      </h1>
      <p className="mt-3 text-base text-[#475569] max-w-lg mx-auto">
        Retorne à página inicial ou navegue pela vitrine de empreendimentos para continuar sua busca.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132D52] text-white text-sm font-semibold min-h-[44px] inline-flex items-center"
        >
          Ir para o início
        </Link>
        <Link
          to="/empreendimentos"
          className="px-6 py-3 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0B1F3A] text-[#0B1F3A] text-sm font-semibold min-h-[44px] inline-flex items-center"
        >
          Ver empreendimentos
        </Link>
      </div>
    </section>
  );
}

function AppShell() {
  const { pathname } = useRouter();
  const [cookieModalRequested, setCookieModalRequested] = useState(false);

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  const activeProperty = useMemo(() => {
    const match = normalizedPath.match(/^\/empreendimentos\/([^/]+)$/);
    if (!match) return undefined;
    return getPropertyBySlug(decodeURIComponent(match[1]));
  }, [normalizedPath]);

  const renderPage = () => {
    if (normalizedPath === '/') {
      return <HomePage />;
    }
    if (normalizedPath === '/empreendimentos') {
      return <PropertiesPage />;
    }
    const detailMatch = normalizedPath.match(/^\/empreendimentos\/([^/]+)$/);
    if (detailMatch) {
      return <PropertyDetailPage slug={decodeURIComponent(detailMatch[1])} />;
    }
    if (normalizedPath === '/sobre') {
      return <AboutPage />;
    }
    if (normalizedPath === '/contato') {
      return <ContactPage />;
    }
    if (normalizedPath === '/seja-um-corretor') {
      return <PartnerBrokerPage />;
    }
    if (normalizedPath === '/privacidade') {
      return (
        <PrivacyPolicyPage
          onOpenCookieSettings={() => setCookieModalRequested(true)}
        />
      );
    }
    return <NotFoundPage pathname={normalizedPath} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B1F3A] focus:text-white focus:text-sm focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="flex-1">
        {renderPage()}
      </main>

      <Footer onOpenCookieSettings={() => setCookieModalRequested(true)} />

      <FloatingWhatsApp
        currentPropertyId={activeProperty?.id}
        currentPropertyName={activeProperty?.name}
      />

      <CookieConsent
        forceOpenModal={cookieModalRequested}
        onCloseModal={() => setCookieModalRequested(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
