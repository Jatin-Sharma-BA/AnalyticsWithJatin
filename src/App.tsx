import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WordPressNotesModal } from './components/WordPressNotesModal';
import {
  getPageSeoMeta,
  getRoutePath,
  normalizePathname,
  resolveRouteFromPath,
} from './data/seoMetadata';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ForStartupsPage } from './pages/ForStartupsPage';
import { ForGrowingBusinessesPage } from './pages/ForGrowingBusinessesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

interface AppProps {
  initialPath?: string;
}

function getInitialRoute(initialPath?: string) {
  if (initialPath) {
    return resolveRouteFromPath(initialPath);
  }
  if (typeof window !== 'undefined') {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#/')) {
      return resolveRouteFromPath(hash.slice(1));
    }
    return resolveRouteFromPath(window.location.pathname);
  }
  return resolveRouteFromPath('/');
}

function updateClientHeadMeta(pathname: string) {
  if (typeof document === 'undefined') return;
  const seo = getPageSeoMeta(pathname);
  document.title = seo.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  const setLinkHref = (selector: string, href: string) => {
    const el = document.querySelector(selector);
    if (href) {
      if (el) {
        el.setAttribute('href', href);
      } else if (selector === 'link[rel="canonical"]') {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', href);
        document.head.appendChild(link);
      }
    } else if (el) {
      el.remove();
    }
  };

  setMetaContent('meta[name="description"]', seo.description);
  setLinkHref('link[rel="canonical"]', seo.canonicalUrl);
  setMetaContent('meta[property="og:url"]', seo.canonicalUrl);
  setMetaContent('meta[property="og:type"]', seo.ogType);
  setMetaContent('meta[property="og:title"]', seo.title);
  setMetaContent('meta[property="og:description"]', seo.description);
  setMetaContent('meta[name="twitter:url"]', seo.canonicalUrl);
  setMetaContent('meta[name="twitter:title"]', seo.title);
  setMetaContent('meta[name="twitter:description"]', seo.description);
}

export default function App({ initialPath }: AppProps = {}) {
  const initialMatch = getInitialRoute(initialPath);
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialMatch.page);
  const [currentSlug, setCurrentSlug] = useState<string | undefined>(initialMatch.slug);
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);
  const [isWordPressModalOpen, setIsWordPressModalOpen] = useState(false);

  // Sync with browser History API and clean up any legacy hash routes
  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash;
      if (hash && hash.startsWith('#/')) {
        const match = resolveRouteFromPath(hash.slice(1));
        window.history.replaceState(null, '', match.canonicalPath);
        setCurrentPage(match.page);
        setCurrentSlug(match.slug);
        updateClientHeadMeta(match.canonicalPath);
        return;
      }

      const currentNormalized = normalizePathname(window.location.pathname);
      const match = resolveRouteFromPath(currentNormalized);
      if (match.page !== 'not-found' && currentNormalized !== match.canonicalPath) {
        window.history.replaceState(null, '', match.canonicalPath);
      }
      setCurrentPage(match.page);
      setCurrentSlug(match.slug);
      updateClientHeadMeta(match.page === 'not-found' ? currentNormalized : match.canonicalPath);

      const historyState = window.history.state as { contactSubject?: string } | null;
      if (match.page === 'contact' && historyState?.contactSubject) {
        setContactSubject(historyState.contactSubject);
      } else if (match.page !== 'contact') {
        setContactSubject(undefined);
      }
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    return () => window.removeEventListener('popstate', syncFromLocation);
  }, []);

  const navigateTo = (page: PageRoute, slug?: string) => {
    setCurrentPage(page);
    setCurrentSlug(slug);

    const nextSubject = page === 'contact' && slug ? slug : undefined;
    if (page === 'contact') {
      setContactSubject(nextSubject);
    } else {
      setContactSubject(undefined);
    }

    const nextPath = getRoutePath(page, slug);
    if (typeof window !== 'undefined') {
      const currentNormalized = normalizePathname(window.location.pathname);
      if (currentNormalized !== nextPath || window.location.hash) {
        window.history.pushState(
          nextSubject ? { contactSubject: nextSubject } : null,
          '',
          nextPath
        );
      }
      updateClientHeadMeta(nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#344054] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Global Sticky Navigation */}
      <Header
        currentPage={currentPage}
        currentSlug={currentSlug}
        onNavigate={navigateTo}
      />

      {/* Main Page Routing */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigateTo} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={navigateTo} />
        )}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={navigateTo} />
        )}
        {currentPage === 'service-detail' && currentSlug && (
          <ServiceDetailPage slug={currentSlug} onNavigate={navigateTo} />
        )}
        {currentPage === 'for-startups' && (
          <ForStartupsPage onNavigate={navigateTo} />
        )}
        {currentPage === 'for-growing-businesses' && (
          <ForGrowingBusinessesPage onNavigate={navigateTo} />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage onNavigate={navigateTo} />
        )}
        {currentPage === 'case-study-detail' && currentSlug && (
          <CaseStudyDetailPage slug={currentSlug} onNavigate={navigateTo} />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialSubject={contactSubject}
            onNavigate={navigateTo}
          />
        )}
        {currentPage === 'not-found' && (
          <NotFoundPage onNavigate={navigateTo} />
        )}
      </main>

      {/* Global Consulting Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenWordPressNotes={() => setIsWordPressModalOpen(true)}
      />

      {/* WordPress Architecture Specification Modal */}
      <WordPressNotesModal
        isOpen={isWordPressModalOpen}
        onClose={() => setIsWordPressModalOpen(false)}
      />
    </div>
  );
}
