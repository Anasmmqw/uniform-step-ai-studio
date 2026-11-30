/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CategoryItem, GenderTab, getCategoryBySlug } from './data/catalog';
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
import {
  fetchPublicProductsJson,
  getDefaultCategories,
  loadLocalCatalogOverride,
  saveLocalCatalog,
} from './utils/catalogStorage';

const HOME_TITLE = 'يونيفورم ستيب | Uniform Step — كتالوج اليونيفورم والملابس الموحدة';
const HOME_DESC =
  'يونيفورم ستيب (Uniform Step) — كتالوج متكامل للملابس الموحدة واليونيفورم المهني للشركات والمصانع والمطاعم والفنادق.';

function parseRouteFromHash(categoriesList?: CategoryItem[]): ActiveRoute {
  const rawHash = window.location.hash.replace(/^#/, '');
  const path = rawHash.replace(/\/+$/, '') || '/';
  if (path === '/help') {
    return { view: 'help' };
  }
  if (path.startsWith('/category/')) {
    const slug = path.slice('/category/'.length);
    const found = categoriesList
      ? categoriesList.find((c) => c.slug === slug)
      : getCategoryBySlug(slug);
    if (found) {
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
  const [categories, setCategories] = useState<CategoryItem[]>(
    () => loadLocalCatalogOverride() || getDefaultCategories()
  );
  const [route, setRoute] = useState<ActiveRoute>(() => parseRouteFromHash());
  const [activeGender, setActiveGender] = useState<GenderTab>('men');
  const [analytics, setAnalytics] = useState<AnalyticsState>(() => loadAnalytics());
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const emptyClickCountRef = useRef<number>(0);
  const currentRouteRef = useRef<ActiveRoute>(route);
  currentRouteRef.current = route;
  const categoriesRef = useRef<CategoryItem[]>(categories);
  categoriesRef.current = categories;

  // Load ./products.json and apply localStorage edits on top
  useEffect(() => {
    let cancelled = false;
    fetchPublicProductsJson().then((remoteCats) => {
      if (cancelled || !remoteCats) return;
      const localOverride = loadLocalCatalogOverride();
      if (!localOverride) {
        setCategories(remoteCats);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Record visit once per browser session
  useEffect(() => {
    const updated = recordVisitOncePerSession();
    setAnalytics(updated);
  }, []);

  // Sync browser hash navigation (deep links, refresh, back/forward)
  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = parseRouteFromHash(categoriesRef.current);
      const prev = currentRouteRef.current;
      const isSameRoute =
        prev.view === nextRoute.view &&
        (prev.view !== 'category' ||
          nextRoute.view !== 'category' ||
          prev.slug === nextRoute.slug);

      if (isSameRoute) return;

      setRoute(nextRoute);
      if (nextRoute.view === 'category') {
        const cat = categoriesRef.current.find((c) => c.slug === nextRoute.slug);
        if (cat) {
          setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // If user lands directly on a category hash URL, record initial category view once
  const initialCategoryLoggedRef = useRef(false);
  useEffect(() => {
    if (!initialCategoryLoggedRef.current && route.view === 'category') {
      initialCategoryLoggedRef.current = true;
      const cat = categoriesRef.current.find((c) => c.slug === route.slug);
      if (cat) {
        setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
      }
    }
  }, [route]);

  // Update SEO document title & meta description per route
  useEffect(() => {
    if (route.view === 'category') {
      const cat = categories.find((c) => c.slug === route.slug);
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
  }, [route, categories]);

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
    if (window.location.hash !== '#/' && window.location.hash !== '') {
      window.location.hash = '#/';
    }
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCollections = useCallback(() => {
    if (route.view !== 'home') {
      window.location.hash = '#/';
      setRoute({ view: 'home' });
      window.setTimeout(() => {
        document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [route.view]);

  const navigateToCategory = useCallback((slug: string) => {
    const cat = categoriesRef.current.find((c) => c.slug === slug);
    if (!cat) return;
    const targetHash = `#/category/${slug}`;
    const alreadyOnCategory =
      currentRouteRef.current.view === 'category' &&
      currentRouteRef.current.slug === slug;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute({ view: 'category', slug });
    if (!alreadyOnCategory) {
      setAnalytics(recordCategoryView(cat.slug, cat.nameAr));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHelp = useCallback(() => {
    if (window.location.hash !== '#/help') {
      window.location.hash = '#/help';
    }
    setRoute({ view: 'help' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectGenderNav = useCallback(
    (gender: GenderTab) => {
      setActiveGender(gender);
      if (route.view === 'home' || route.view === 'help') {
        const firstSlug = categoriesRef.current[0]?.slug;
        if (firstSlug) navigateToCategory(firstSlug);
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

  const handleUpdateCategories = useCallback((next: CategoryItem[]) => {
    setCategories(next);
    saveLocalCatalog(next);
  }, []);

  const activeCategory =
    route.view === 'category'
      ? categories.find((c) => c.slug === route.slug)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col concrete-surface text-[#222222]">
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
              allCategories={categories}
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
              categories={categories}
              onSelectCategory={navigateToCategory}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer
        categories={categories}
        onSelectCategory={navigateToCategory}
        onNavigateHelp={navigateToHelp}
        onContactClick={handleContactClick}
      />

      <FloatingContactButton onContactClick={handleContactClick} />

      {dashboardOpen && (
        <HiddenDashboard
          analytics={analytics}
          categories={categories}
          onUpdateCategories={handleUpdateCategories}
          onReset={handleResetAnalytics}
          onExportJson={exportAnalyticsJson}
          onClose={() => setDashboardOpen(false)}
        />
      )}
    </div>
  );
}

