/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CATEGORIES, GenderTab, getCategoryBySlug } from './data/catalog';
import { ActiveRoute, Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { CategoryPage } from './components/CategoryPage';
import { HelpPage } from './components/HelpPage';
import { Footer } from './components/Footer';
import { FloatingContactButton } from './components/FloatingContactButton';
import { HiddenDashboard } from './components/HiddenDashboard';
import {
  AnalyticsState,
  exportAnalyticsJson,
  loadAnalytics,
  recordCategoryView,
  recordContactClick,
  recordVisitOncePerSession,
  resetAnalytics,
} from './utils/analytics';

const HOME_TITLE = 'يونيفورم ستيب | Uniform Step — كتالوج اليونيفورم والملابس الموحدة';
const HOME_DESC =
  'يونيفورم ستيب (Uniform Step) — كتالوج متكامل للملابس الموحدة واليونيفورم المهني للشركات والمصانع والمطاعم والفنادق.';

function parseRouteFromLocation(): ActiveRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/help') {
    return { view: 'help' };
  }
  if (path.startsWith('/category/')) {
    const slug = path.slice('/category/'.length);
    if (getCategoryBySlug(slug)) {
      return { view: 'category', slug };
    }
  }
  return { view: 'home' };
}

function updateSeoMeta(title: string, description: string) {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => parseRouteFromLocation());
  const [activeGender, setActiveGender] = useState<GenderTab>('men');
  const [analytics, setAnalytics] = useState<AnalyticsState>(() => loadAnalytics());
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const emptyClickCountRef = useRef<number>(0);

  // Record visit once per browser session
  useEffect(() => {
    const updated = recordVisitOncePerSession();
    setAnalytics(updated);
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextRoute = parseRouteFromLocation();
      setRoute(nextRoute);
      if (nextRoute.view === 'category') {
        const cat = getCategoryBySlug(nextRoute.slug);
        if (cat) {
          setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // If user lands directly on a category URL, record initial category view once
  const initialCategoryLoggedRef = useRef(false);
  useEffect(() => {
    if (!initialCategoryLoggedRef.current && route.view === 'category') {
      initialCategoryLoggedRef.current = true;
      const cat = getCategoryBySlug(route.slug);
      if (cat) {
        setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
      }
    }
  }, [route]);

  // Update SEO document title & meta description per route
  useEffect(() => {
    if (route.view === 'category') {
      const cat = getCategoryBySlug(route.slug);
      if (cat) {
        updateSeoMeta(cat.seoTitleAr, cat.seoDescAr);
        return;
      }
    }
    if (route.view === 'help') {
      updateSeoMeta(
        'المساعدة ودليل الطلبات | يونيفورم ستيب — Uniform Step',
        'دليل المقاسات وخطوات طلب اليونيفورم وتطريز الشعارات للشركات والمصانع من يونيفورم ستيب.'
      );
      return;
    }
    updateSeoMeta(HOME_TITLE, HOME_DESC);
  }, [route]);

  // Hidden Dashboard trigger: 10 consecutive clicks on empty page areas
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (dashboardOpen) return;
      if (!(e.target instanceof Element)) return;

      const excluded = e.target.closest(
        'a, button, input, select, textarea, label, [role="button"], [role="tab"], [data-nav="true"], [data-product-tile="true"], [data-category-card="true"], [data-modal="true"], [data-contact-btn="true"]'
      );

      if (excluded) {
        emptyClickCountRef.current = 0;
        return;
      }

      emptyClickCountRef.current += 1;
      if (emptyClickCountRef.current >= 10) {
        emptyClickCountRef.current = 0;
        setAnalytics(loadAnalytics());
        setDashboardOpen(true);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [dashboardOpen]);

  const navigateToHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCollections = useCallback(() => {
    if (route.view !== 'home') {
      window.history.pushState({}, '', '/');
      setRoute({ view: 'home' });
      window.setTimeout(() => {
        document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [route.view]);

  const navigateToCategory = useCallback((slug: string) => {
    const cat = getCategoryBySlug(slug);
    if (!cat) return;
    const targetPath = `/category/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute({ view: 'category', slug });
    setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHelp = useCallback(() => {
    if (window.location.pathname !== '/help') {
      window.history.pushState({}, '', '/help');
    }
    setRoute({ view: 'help' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectGenderNav = useCallback(
    (gender: GenderTab) => {
      setActiveGender(gender);
      if (route.view === 'home' || route.view === 'help') {
        const firstSlug = CATEGORIES[0].slug;
        navigateToCategory(firstSlug);
      }
    },
    [route.view, navigateToCategory]
  );

  const handleContactClick = useCallback((source: string) => {
    setAnalytics(recordContactClick(source));
  }, []);

  const handleResetAnalytics = useCallback(() => {
    setAnalytics(resetAnalytics());
  }, []);

  const activeCategory =
    route.view === 'category' ? getCategoryBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col concrete-surface text-[#1f231b]">
      <Navbar
        route={route}
        activeGender={activeGender}
        onNavigateHome={navigateToHome}
        onNavigateCollections={navigateToCollections}
        onSelectGenderNav={handleSelectGenderNav}
        onNavigateHelp={navigateToHelp}
        onContactClick={handleContactClick}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {route.view === 'category' && activeCategory ? (
            <CategoryPage
              key={activeCategory.slug}
              category={activeCategory}
              activeGender={activeGender}
              onChangeGender={setActiveGender}
              onBackHome={navigateToHome}
              onSelectCategory={navigateToCategory}
              onContactClick={handleContactClick}
            />
          ) : route.view === 'help' ? (
            <HelpPage
              key="help"
              onBackHome={navigateToHome}
              onContactClick={handleContactClick}
            />
          ) : (
            <HomePage
              key="home"
              onSelectCategory={navigateToCategory}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer
        onSelectCategory={navigateToCategory}
        onNavigateHelp={navigateToHelp}
        onContactClick={handleContactClick}
      />

      <FloatingContactButton onContactClick={handleContactClick} />

      {dashboardOpen && (
        <HiddenDashboard
          analytics={analytics}
          onReset={handleResetAnalytics}
          onExportJson={exportAnalyticsJson}
          onClose={() => setDashboardOpen(false)}
        />
      )}
    </div>
  );
}

