import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BarChart3, Download, Package, RotateCcw, X } from 'lucide-react';
import { CategoryItem } from '../data/catalog';
import { AnalyticsState } from '../utils/analytics';
import { ProductsManager } from './ProductsManager';

interface HiddenDashboardProps {
  analytics: AnalyticsState;
  categories: CategoryItem[];
  onUpdateCategories: (next: CategoryItem[]) => void;
  onReset: () => void;
  onExportJson: () => void;
  onClose: () => void;
}

function formatArabicTimestamp(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat('ar-EG', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(d);
  } catch {
    return iso;
  }
}

const EVENT_TYPE_LABEL: Record<string, string> = {
  visit: 'زيارة',
  category_view: 'مشاهدة قسم',
  contact_click: 'نقر تواصل',
};

export const HiddenDashboard: React.FC<HiddenDashboardProps> = ({
  analytics,
  categories,
  onUpdateCategories,
  onReset,
  onExportJson,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'products'>('stats');
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [onClose]);

  const totalCategoryViews = Object.values(analytics.categoryViews).reduce(
    (sum, v) => sum + v,
    0
  );

  const maxCategoryCount = Math.max(
    1,
    ...categories.map((c) => analytics.categoryViews[c.slug] || 0)
  );

  return createPortal(
    <div
      data-modal="true"
      style={{ position: 'fixed', inset: 0, zIndex: 9999 }}
      className="fixed inset-0 z-[9999] bg-[#e9e7e2] concrete-surface overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="لوحة إدارة وإحصائيات يونيفورم ستيب"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 bg-[#3f4a22] text-[#efece4] border-b border-black/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div>
              <h1 className="text-base sm:text-xl font-extrabold text-white">
                لوحة الإدارة والإحصائيات — يونيفورم ستيب
              </h1>
            </div>

            {/* Dashboard Tab Switcher */}
            <div className="inline-flex items-center gap-1 p-1 bg-black/25 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('stats')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'stats'
                    ? 'bg-[#e9e7e2] text-[#222222]'
                    : 'text-[#e2e0d6] hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>الإحصائيات</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'products'
                    ? 'bg-[#e9e7e2] text-[#222222]'
                    : 'text-[#e2e0d6] hover:text-white'
                }`}
              >
                <Package className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>المنتجات</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab === 'stats' && (
              <>
                <button
                  type="button"
                  onClick={onExportJson}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#4a5a2a] hover:bg-[#596b33] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>تصدير JSON</span>
                </button>

                {confirmingReset ? (
                  <div className="inline-flex items-center gap-1.5 bg-[#3c1b1b] px-2.5 py-1.5 rounded-lg border border-red-400/30">
                    <span className="text-xs font-semibold text-red-100">
                      تأكيد المسح؟
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onReset();
                        setConfirmingReset(false);
                      }}
                      className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
                    >
                      نعم، مسح
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(false)}
                      className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[#efece4] text-xs font-semibold cursor-pointer"
                    >
                      إلغاء
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(true)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>إعادة تعيين</span>
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e9e7e2] hover:bg-white text-[#222222] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>إغلاق</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {activeTab === 'products' ? (
          <ProductsManager
            categories={categories}
            onUpdateCategories={onUpdateCategories}
          />
        ) : (
          <div className="space-y-8">
            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#f7f5ef] rounded-xl p-5 border border-[#3f4a22]/15 shadow-sm">
                <div className="text-xs font-bold text-[#5a5a55]">
                  إجمالي الزيارات
                </div>
                <div className="text-3xl font-extrabold text-[#222222] mt-2 tabular-nums">
                  {analytics.totalVisits}
                </div>
              </div>

              <div className="bg-[#f7f5ef] rounded-xl p-5 border border-[#3f4a22]/15 shadow-sm">
                <div className="text-xs font-bold text-[#5a5a55]">
                  مشاهدات الأقسام
                </div>
                <div className="text-3xl font-extrabold text-[#4a5a2a] mt-2 tabular-nums">
                  {totalCategoryViews}
                </div>
              </div>

              <div className="bg-[#f7f5ef] rounded-xl p-5 border border-[#3f4a22]/15 shadow-sm">
                <div className="text-xs font-bold text-[#5a5a55]">
                  نقرات أزرار التواصل
                </div>
                <div className="text-3xl font-extrabold text-[#3f4a22] mt-2 tabular-nums">
                  {analytics.contactClicks}
                </div>
              </div>

              <div className="bg-[#f7f5ef] rounded-xl p-5 border border-[#3f4a22]/15 shadow-sm">
                <div className="text-xs font-bold text-[#5a5a55]">
                  الأحداث المسجلة
                </div>
                <div className="text-3xl font-extrabold text-[#222222] mt-2 tabular-nums">
                  {analytics.events.length}
                </div>
              </div>
            </div>

            {/* Category Bar Chart & Recent Events Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-[#f7f5ef] rounded-xl p-6 border border-[#3f4a22]/15 shadow-sm">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <h2 className="text-lg font-extrabold text-[#222222]">
                    مشاهدات الأقسام
                  </h2>
                  <span className="text-xs font-semibold text-[#5a5a55] tabular-nums">
                    الإجمالي: {totalCategoryViews} مشاهدة
                  </span>
                </div>

                <div className="space-y-4">
                  {categories.map((cat) => {
                    const count = analytics.categoryViews[cat.slug] || 0;
                    const widthPct =
                      count === 0
                        ? 0
                        : Math.max(4, Math.round((count / maxCategoryCount) * 100));
                    const sharePct =
                      totalCategoryViews > 0
                        ? Math.round((count / totalCategoryViews) * 100)
                        : 0;

                    return (
                      <div key={cat.slug} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-[#222222]">
                            {cat.nameAr}
                          </span>
                          <span className="text-xs font-bold text-[#4a5a2a] tabular-nums">
                            {count} مشاهدة ({sharePct}%)
                          </span>
                        </div>
                        <div className="w-full h-3.5 rounded-full bg-[#e6e4df] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#4a5a2a] transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#f7f5ef] rounded-xl p-6 border border-[#3f4a22]/15 shadow-sm flex flex-col">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2 className="text-lg font-extrabold text-[#222222]">
                    سجل الأحداث الأخيرة
                  </h2>
                  <span className="text-xs font-semibold text-[#5a5a55] tabular-nums">
                    أحدث {Math.min(analytics.events.length, 100)} حدث
                  </span>
                </div>

                {analytics.events.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[#5a5a55]">
                    لا توجد أحداث مسجلة حتى الآن.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[430px] overflow-y-auto pl-1">
                    {analytics.events.map((ev) => (
                      <div
                        key={ev.id}
                        className="pb-3 border-b border-[#222222]/10 last:border-b-0 last:pb-0 flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-[#5a5a55]">
                          <span className="font-bold text-[#4a5a2a]">
                            {EVENT_TYPE_LABEL[ev.type] || ev.type}
                          </span>
                          <span dir="ltr" className="tabular-nums">
                            {formatArabicTimestamp(ev.timestamp)}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-[#222222]">
                          {ev.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
