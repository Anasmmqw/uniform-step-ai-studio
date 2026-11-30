import { CATEGORIES } from '../data/catalog';

const STORAGE_KEY = 'uniform_step_analytics_v1';
const SESSION_VISIT_KEY = 'uniform_step_session_visited';

export type AnalyticsEventType = 'visit' | 'category_view' | 'contact_click';

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;
  label: string;
  categorySlug?: string;
  timestamp: string;
}

export interface AnalyticsState {
  totalVisits: number;
  categoryViews: Record<string, number>;
  contactClicks: number;
  events: AnalyticsEvent[];
}

function createInitialState(): AnalyticsState {
  const categoryViews: Record<string, number> = {};
  for (const cat of CATEGORIES) {
    categoryViews[cat.slug] = 0;
  }
  return {
    totalVisits: 0,
    categoryViews,
    contactClicks: 0,
    events: [],
  };
}

export function loadAnalytics(): AnalyticsState {
  const base = createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<AnalyticsState>;
    const mergedViews = { ...base.categoryViews, ...(parsed.categoryViews || {}) };
    return {
      totalVisits: typeof parsed.totalVisits === 'number' ? parsed.totalVisits : 0,
      categoryViews: mergedViews,
      contactClicks: typeof parsed.contactClicks === 'number' ? parsed.contactClicks : 0,
      events: Array.isArray(parsed.events) ? parsed.events : [],
    };
  } catch {
    return base;
  }
}

function saveAnalytics(state: AnalyticsState): AnalyticsState {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors silently
  }
  return state;
}

function createEvent(
  type: AnalyticsEventType,
  label: string,
  categorySlug?: string
): AnalyticsEvent {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    label,
    categorySlug,
    timestamp: new Date().toISOString(),
  };
}

export function recordVisitOncePerSession(): AnalyticsState {
  const state = loadAnalytics();
  try {
    const alreadyCounted = window.sessionStorage.getItem(SESSION_VISIT_KEY);
    if (alreadyCounted) {
      return state;
    }
    window.sessionStorage.setItem(SESSION_VISIT_KEY, '1');
  } catch {
    // Proceed cleanly if sessionStorage is unavailable
  }

  const next: AnalyticsState = {
    ...state,
    totalVisits: state.totalVisits + 1,
    events: [createEvent('visit', 'زيارة جديدة للموقع'), ...state.events].slice(0, 100),
  };
  return saveAnalytics(next);
}

export function recordCategoryView(slug: string, nameAr: string): AnalyticsState {
  const state = loadAnalytics();
  const next: AnalyticsState = {
    ...state,
    categoryViews: {
      ...state.categoryViews,
      [slug]: (state.categoryViews[slug] || 0) + 1,
    },
    events: [
      createEvent('category_view', `عرض قسم: ${nameAr}`, slug),
      ...state.events,
    ].slice(0, 100),
  };
  return saveAnalytics(next);
}

export function recordContactClick(sourceLabel: string): AnalyticsState {
  const state = loadAnalytics();
  const next: AnalyticsState = {
    ...state,
    contactClicks: state.contactClicks + 1,
    events: [
      createEvent('contact_click', `نقر على زر التواصل (${sourceLabel})`),
      ...state.events,
    ].slice(0, 100),
  };
  return saveAnalytics(next);
}

export function resetAnalytics(): AnalyticsState {
  const fresh = createInitialState();
  return saveAnalytics(fresh);
}

export function exportAnalyticsJson(): void {
  const state = loadAnalytics();
  const payload = {
    brand: 'Uniform Step (يونيفورم ستيب)',
    exportedAt: new Date().toISOString(),
    summary: {
      totalVisits: state.totalVisits,
      totalCategoryViews: Object.values(state.categoryViews).reduce((a, b) => a + b, 0),
      contactClicks: state.contactClicks,
    },
    categoryViews: CATEGORIES.map((c) => ({
      slug: c.slug,
      nameAr: c.nameAr,
      views: state.categoryViews[c.slug] || 0,
    })),
    recentEvents: state.events,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `uniform-step-analytics-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
