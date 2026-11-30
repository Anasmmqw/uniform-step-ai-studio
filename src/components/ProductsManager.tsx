import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  KeyRound,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  CategoryItem,
  deriveColorVariants,
  ProductGenderScope,
  ProductItem,
} from '../data/catalog';
import {
  compressImageFileToDataUrl,
  exportProductsJsonFile,
  getCatalogJsonByteSize,
  getSavedGitHubToken,
  GITHUB_BRANCH,
  GITHUB_FILE_PATH,
  GITHUB_REPO_NAME,
  GITHUB_REPO_OWNER,
  parseImportedProductsJson,
  publishProductsJsonToGitHub,
  SAFE_JSON_WARN_BYTES,
  saveGitHubToken,
} from '../utils/catalogStorage';
import { ProductVisual } from './ProductVisual';

interface ProductsManagerProps {
  categories: CategoryItem[];
  onUpdateCategories: (next: CategoryItem[]) => void;
}

const GENDER_LABELS: Record<ProductGenderScope, string> = {
  both: 'رجالي ونسائي',
  men: 'رجالي',
  women: 'نسائي',
};

export const ProductsManager: React.FC<ProductsManagerProps> = ({
  categories,
  onUpdateCategories,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'men' | 'women'>('all');

  const [editingState, setEditingState] = useState<{
    mode: 'edit' | 'add';
    categorySlug: string;
    product: ProductItem;
  } | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<{
    categorySlug: string;
    productId: string;
  } | null>(null);

  const [statusNotice, setStatusNotice] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const [publishOpen, setPublishOpen] = useState(false);
  const [ghToken, setGhToken] = useState<string>(() => getSavedGitHubToken());
  const [isPublishing, setIsPublishing] = useState(false);
  const [isCompressingImage, setIsCompressingImage] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);
  const imageUploadInputRef = useRef<HTMLInputElement>(null);

  const jsonBytes = useMemo(
    () => getCatalogJsonByteSize(categories),
    [categories]
  );
  const jsonMb = (jsonBytes / (1024 * 1024)).toFixed(2);
  const isOverWarnLimit = jsonBytes >= SAFE_JSON_WARN_BYTES;

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.products.length, 0),
    [categories]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories
      .filter((c) => categoryFilter === 'all' || c.slug === categoryFilter)
      .map((cat) => {
        const sortedProducts = [...cat.products].sort(
          (a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999)
        );
        const matches = sortedProducts.filter((p) => {
          const scope = p.genderScope ?? 'both';
          if (genderFilter === 'men' && scope === 'women') return false;
          if (genderFilter === 'women' && scope === 'men') return false;

          if (!q) return true;
          const haystack = `${p.nameAr} ${p.descriptionAr || ''} ${
            p.colorsText || ''
          } ${p.price || ''}`.toLowerCase();
          return haystack.includes(q);
        });
        return { ...cat, products: matches };
      })
      .filter((cat) => cat.products.length > 0 || (categoryFilter === cat.slug && !q));
  }, [categories, categoryFilter, genderFilter, searchQuery]);

  const openAddModal = (defaultSlug?: string) => {
    const targetSlug =
      defaultSlug ||
      (categoryFilter !== 'all' ? categoryFilter : categories[0]?.slug || 'polo-shirts');
    const targetCat = categories.find((c) => c.slug === targetSlug) || categories[0];
    const maxOrder = targetCat
      ? targetCat.products.reduce((m, p) => Math.max(m, p.sortOrder ?? 0), 0)
      : 0;
    const derived = deriveColorVariants('#4a5a2a');
    setEditingState({
      mode: 'add',
      categorySlug: targetCat.slug,
      product: {
        id: `prod-${Date.now().toString(36)}`,
        nameAr: '',
        descriptionAr: '',
        price: '',
        colorsText: 'زيتي',
        imageUrl: '',
        visible: true,
        sortOrder: maxOrder + 1,
        genderScope: 'both',
        ...derived,
      },
    });
  };

  const openEditModal = (categorySlug: string, product: ProductItem) => {
    setEditingState({
      mode: 'edit',
      categorySlug,
      product: { ...product },
    });
  };

  const handleSaveProductForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingState) return;
    const { mode, categorySlug, product } = editingState;
    if (!product.nameAr.trim()) {
      setStatusNotice({ kind: 'error', text: 'يرجى إدخال اسم المنتج بالعربية.' });
      return;
    }

    const cleanProduct: ProductItem = {
      ...product,
      nameAr: product.nameAr.trim(),
      descriptionAr: product.descriptionAr?.trim() || '',
      price: product.price?.trim() || '',
      colorsText: product.colorsText?.trim() || product.nameAr.trim(),
      imageUrl: product.imageUrl?.trim() || '',
      sortOrder: Number.isFinite(Number(product.sortOrder))
        ? Number(product.sortOrder)
        : 1,
      visible: product.visible !== false,
      genderScope: product.genderScope ?? 'both',
    };

    const next = categories.map((cat) => {
      if (cat.slug !== categorySlug) return cat;
      if (mode === 'add') {
        return { ...cat, products: [...cat.products, cleanProduct] };
      }
      return {
        ...cat,
        products: cat.products.map((p) =>
          p.id === cleanProduct.id ? cleanProduct : p
        ),
      };
    });

    onUpdateCategories(next);
    setEditingState(null);
    setStatusNotice({
      kind: 'success',
      text:
        mode === 'add'
          ? `تمت إضافة "${cleanProduct.nameAr}" وحفظ التغييرات محلياً.`
          : `تم تحديث "${cleanProduct.nameAr}" وحفظ التغييرات محلياً.`,
    });
  };

  const handleToggleVisibility = (categorySlug: string, productId: string) => {
    const next = categories.map((cat) => {
      if (cat.slug !== categorySlug) return cat;
      return {
        ...cat,
        products: cat.products.map((p) =>
          p.id === productId ? { ...p, visible: p.visible === false } : p
        ),
      };
    });
    onUpdateCategories(next);
  };

  const handleConfirmDelete = (categorySlug: string, productId: string) => {
    const next = categories.map((cat) => {
      if (cat.slug !== categorySlug) return cat;
      return {
        ...cat,
        products: cat.products.filter((p) => p.id !== productId),
      };
    });
    onUpdateCategories(next);
    setDeleteTarget(null);
    setStatusNotice({ kind: 'success', text: 'تم حذف المنتج وحفظ التعديل محلياً.' });
  };

  const handleImageFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editingState) return;
    setIsCompressingImage(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 900, 0.82);
      setEditingState((prev) =>
        prev
          ? {
              ...prev,
              product: { ...prev.product, imageUrl: dataUrl },
            }
          : null
      );
    } catch (err) {
      setStatusNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : 'تعذر معالجة الصورة.',
      });
    } finally {
      setIsCompressingImage(false);
    }
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportedProductsJson(text);
      onUpdateCategories(imported);
      setStatusNotice({
        kind: 'success',
        text: 'تم استيراد ملف products.json وتطبيق التعديلات محلياً بنجاح.',
      });
    } catch (err) {
      setStatusNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : 'فشل استيراد الملف.',
      });
    }
  };

  const handlePublishClick = async () => {
    if (!ghToken.trim()) {
      setPublishOpen(true);
      return;
    }
    setIsPublishing(true);
    setStatusNotice(null);
    try {
      saveGitHubToken(ghToken);
      await publishProductsJsonToGitHub(categories, ghToken);
      setPublishOpen(false);
      setStatusNotice({
        kind: 'success',
        text: `تم نشر public/products.json على المستودع (${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME} · ${GITHUB_BRANCH}) بنجاح. سيظهر التحديث للجميع خلال دقيقة تقريباً بعد إعادة بناء GitHub Pages.`,
      });
    } catch (err) {
      setStatusNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : 'حدث خطأ أثناء النشر على GitHub.',
      });
      setPublishOpen(true);
    } finally {
      setIsPublishing(false);
    }
  };

  const editingCategory = editingState
    ? categories.find((c) => c.slug === editingState.categorySlug)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Persistence & GitHub Publish Toolbar */}
      <div className="bg-[#f7f5ef] rounded-xl p-4 sm:p-5 border border-[#3f4a22]/15 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-extrabold text-[#222222]">
                إدارة المنتجات ({totalProducts} منتج)
              </h2>
              <span className="text-xs font-bold text-[#4a5a2a] tabular-nums">
                حجم ملف البيانات: {jsonMb} MB
              </span>
            </div>
            <p className="text-xs text-[#5a5a55]">
              يتم الحفظ تلقائياً في المتصفح عند أي تعديل. لنشر التعديلات لجميع
              الزوار استخدم زر &laquo;نشر التعديلات على الموقع&raquo;.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onUpdateCategories(categories);
                setStatusNotice({
                  kind: 'success',
                  text: 'تم تأكيد الحفظ المحلي بنجاح.',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e6e4df] hover:bg-[#d8d6d0] text-[#222222] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>حفظ محلياً</span>
            </button>

            <button
              type="button"
              onClick={() => exportProductsJsonFile(categories)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e6e4df] hover:bg-[#d8d6d0] text-[#222222] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>تصدير products.json</span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e6e4df] hover:bg-[#d8d6d0] text-[#222222] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>استيراد products.json</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={handlePublishClick}
              disabled={isPublishing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3f4a22] hover:bg-[#4a5a2a] disabled:opacity-60 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <UploadCloud className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isPublishing ? 'جاري النشر...' : 'نشر التعديلات على الموقع'}
              </span>
            </button>

            {ghToken && (
              <button
                type="button"
                onClick={() => setPublishOpen((v) => !v)}
                title="إعدادات رمز GitHub"
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-[#3f4a22]/20 hover:bg-black/5 text-[#3f4a22] text-xs font-bold cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Size > 20MB Warning */}
        {isOverWarnLimit && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-100 border border-amber-400 text-amber-950 text-xs leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              تحذير: حجم ملف المنتجات ({jsonMb} ميجابايت) تجاوز 20 ميجابايت وقد
              يقترب من حد الرفع الآمن عبر GitHub API (40 ميجابايت). يُنصح بتقليل
              عدد الصور المرفوعة من الجهاز أو استخدام روابط صور خارجية.
            </span>
          </div>
        )}

        {/* GitHub Token Prompt / Publish Panel */}
        {publishOpen && (
          <div className="p-4 rounded-xl bg-[#e9e7e2] border border-[#3f4a22]/25 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-[#222222]">
                  إعداد النشر المباشر إلى GitHub Pages
                </h3>
                <p className="text-xs text-[#5a5a55] mt-0.5 leading-relaxed">
                  أدخل رمز الوصول الشخصي (GitHub Fine-grained Personal Access
                  Token) بصلاحية <strong>Contents: Read and write</strong> على
                  المستودع <code>{GITHUB_REPO_OWNER}/{GITHUB_REPO_NAME}</code>{' '}
                  فقط. يُحفظ الرمز في هذا المتصفح فقط ولا يُدرج في الكود.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPublishOpen(false)}
                className="p-1 text-[#5a5a55] hover:text-[#222222] cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="password"
                dir="ltr"
                value={ghToken}
                onChange={(e) => setGhToken(e.target.value)}
                placeholder="github_pat_..."
                className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#4a5a2a]"
              />
              <button
                type="button"
                onClick={handlePublishClick}
                disabled={isPublishing || !ghToken.trim()}
                className="px-4 py-2 rounded-lg bg-[#3f4a22] hover:bg-[#4a5a2a] disabled:opacity-50 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                {isPublishing ? 'جاري النشر...' : `تأكيد ونشر إلى ${GITHUB_FILE_PATH}`}
              </button>
              {getSavedGitHubToken() && (
                <button
                  type="button"
                  onClick={() => {
                    saveGitHubToken('');
                    setGhToken('');
                    setStatusNotice({
                      kind: 'success',
                      text: 'تم مسح رمز GitHub المحفوظ من المتصفح.',
                    });
                  }}
                  className="px-3 py-2 rounded-lg border border-red-300 bg-red-50 hover:bg-red-100 text-red-800 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  مسح الرمز
                </button>
              )}
            </div>
          </div>
        )}

        {/* Operation Feedback */}
        {statusNotice && (
          <div
            className={`flex items-start justify-between gap-3 p-3 rounded-lg text-xs font-semibold ${
              statusNotice.kind === 'success'
                ? 'bg-[#e1e8d0] text-[#283114] border border-[#4a5a2a]/30'
                : 'bg-red-100 text-red-900 border border-red-300'
            }`}
          >
            <div className="flex items-start gap-2">
              {statusNotice.kind === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#3f4a22]" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
              )}
              <span>{statusNotice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              className="opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="إغلاق التنبيه"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#f7f5ef] rounded-xl p-4 border border-[#3f4a22]/15 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row flex-1 gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#5a5a55] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المنتج أو اللون أو الوصف..."
              className="w-full pr-9 pl-3 py-2 rounded-lg bg-[#e9e7e2] border border-[#222222]/15 text-sm text-[#222222] placeholder:text-[#6d6d66] focus:outline-none focus:ring-2 focus:ring-[#4a5a2a]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="تصفية حسب القسم"
            className="px-3 py-2 rounded-lg bg-[#e9e7e2] border border-[#222222]/15 text-sm font-semibold text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#4a5a2a]"
          >
            <option value="all">كل الأقسام (8)</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.nameAr} ({cat.products.length})
              </option>
            ))}
          </select>

          <div className="inline-flex items-center gap-1 p-1 bg-[#e6e4df] rounded-lg self-start">
            {(
              [
                ['all', 'الكل'],
                ['men', 'رجالي'],
                ['women', 'نسائي'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setGenderFilter(val)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  genderFilter === val
                    ? 'bg-[#3f4a22] text-white'
                    : 'text-[#44463f] hover:text-[#222222]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => openAddModal()}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#4a5a2a] hover:bg-[#3f4a22] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>إضافة منتج جديد</span>
        </button>
      </div>

      {/* Grouped Searchable Product Tables */}
      {filteredCategories.length === 0 ? (
        <div className="bg-[#f7f5ef] rounded-xl p-10 text-center text-sm text-[#5a5a55] border border-[#3f4a22]/15">
          لا توجد منتجات مطابقة لخيارات البحث والتصفية الحالية.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.slug}
              className="bg-[#f7f5ef] rounded-xl border border-[#3f4a22]/15 shadow-sm overflow-hidden"
            >
              {/* Category Group Header */}
              <div className="px-4 sm:px-5 py-3 bg-[#e6e4df] border-b border-[#222222]/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-extrabold text-[#222222]">
                    {cat.nameAr}
                  </h3>
                  <span className="text-xs font-bold text-[#3f4a22] tabular-nums">
                    ({cat.products.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openAddModal(cat.slug)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#3f4a22] hover:bg-[#4a5a2a] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>إضافة للقسم</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#222222]/10 text-xs text-[#5a5a55] bg-[#efece4]/60">
                      <th className="py-2.5 px-4 font-bold w-14">الترتيب</th>
                      <th className="py-2.5 px-3 font-bold w-16">الشكل</th>
                      <th className="py-2.5 px-4 font-bold">اسم المنتج والوصف</th>
                      <th className="py-2.5 px-3 font-bold">الألوان</th>
                      <th className="py-2.5 px-3 font-bold">السعر</th>
                      <th className="py-2.5 px-3 font-bold">الفئة</th>
                      <th className="py-2.5 px-3 font-bold">الحالة</th>
                      <th className="py-2.5 px-4 font-bold text-left">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222222]/8">
                    {cat.products.map((product) => {
                      const isHidden = product.visible === false;
                      const isDeleting =
                        deleteTarget?.categorySlug === cat.slug &&
                        deleteTarget?.productId === product.id;

                      return (
                        <tr
                          key={product.id}
                          className={`hover:bg-[#efece4]/50 transition-colors ${
                            isHidden ? 'opacity-60' : ''
                          }`}
                        >
                          <td className="py-3 px-4 font-bold text-[#3f4a22] tabular-nums">
                            {product.sortOrder ?? 1}
                          </td>
                          <td className="py-2 px-3">
                            <div className="w-12 h-12 rounded-lg bg-[#e6e4df] p-1.5 flex items-center justify-center overflow-hidden">
                              <ProductVisual
                                garmentType={cat.garmentType}
                                product={product}
                              />
                            </div>
                          </td>
                          <td className="py-3 px-4 max-w-xs">
                            <div className="font-bold text-[#222222]">
                              {product.nameAr}
                            </div>
                            {product.descriptionAr && (
                              <div className="text-xs text-[#5a5a55] line-clamp-1 mt-0.5">
                                {product.descriptionAr}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-3 text-xs text-[#3a3c35]">
                            <div className="inline-flex items-center gap-1.5">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                                style={{ backgroundColor: product.hex }}
                              />
                              <span className="truncate max-w-[120px]">
                                {product.colorsText || product.nameAr}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-xs font-semibold text-[#222222] tabular-nums whitespace-nowrap">
                            {product.price || '—'}
                          </td>
                          <td className="py-3 px-3 text-xs text-[#3a3c35] whitespace-nowrap">
                            {GENDER_LABELS[product.genderScope ?? 'both']}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleVisibility(cat.slug, product.id)
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer whitespace-nowrap ${
                                isHidden
                                  ? 'bg-[#d8d6d0] text-[#5a5a55]'
                                  : 'bg-[#e1e8d0] text-[#283114]'
                              }`}
                            >
                              {isHidden ? (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>مخفي</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>ظاهر</span>
                                </>
                              )}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-left whitespace-nowrap">
                            {isDeleting ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleConfirmDelete(cat.slug, product.id)
                                  }
                                  className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                                >
                                  تأكيد الحذف
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget(null)}
                                  className="px-2 py-1 rounded bg-[#d8d6d0] text-[#222222] text-xs font-semibold cursor-pointer"
                                >
                                  إلغاء
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(cat.slug, product)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#e6e4df] hover:bg-[#3f4a22] text-[#222222] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>تعديل</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDeleteTarget({
                                      categorySlug: cat.slug,
                                      productId: product.id,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold transition-colors cursor-pointer"
                                  aria-label={`حذف ${product.nameAr}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Add Product Modal */}
      {editingState && editingCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setEditingState(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#e9e7e2] rounded-xl shadow-2xl border border-[#3f4a22]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 px-6 py-4 bg-[#3f4a22] text-white flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-extrabold">
                {editingState.mode === 'add'
                  ? 'إضافة منتج جديد'
                  : `تعديل المنتج: ${editingState.product.nameAr}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingState(null)}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductForm} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                {/* Live Visual Preview */}
                <div className="sm:col-span-4 space-y-2.5">
                  <div className="aspect-square bg-[#e6e4df] rounded-xl p-4 flex items-center justify-center shadow-inner">
                    <ProductVisual
                      garmentType={editingCategory.garmentType}
                      product={editingState.product}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => imageUploadInputRef.current?.click()}
                      disabled={isCompressingImage}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#3f4a22] hover:bg-[#4a5a2a] text-white text-xs font-bold cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isCompressingImage
                          ? 'جاري ضغط الصورة...'
                          : 'رفع صورة من الجهاز'}
                      </span>
                    </button>
                    <input
                      ref={imageUploadInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileSelect}
                      className="hidden"
                    />
                    {editingState.product.imageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditingState((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  product: { ...prev.product, imageUrl: '' },
                                }
                              : null
                          )
                        }
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d8d6d0] hover:bg-[#c9c6be] text-[#222222] text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>الرجوع إلى الرسم التوضيحي (SVG)</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="sm:col-span-8 space-y-4">
                  {editingState.mode === 'add' && (
                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        القسم
                      </label>
                      <select
                        value={editingState.categorySlug}
                        onChange={(e) =>
                          setEditingState((prev) =>
                            prev ? { ...prev, categorySlug: e.target.value } : null
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm font-semibold text-[#222222]"
                      >
                        {categories.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.nameAr}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                      الاسم بالعربية *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingState.product.nameAr}
                      onChange={(e) =>
                        setEditingState((prev) =>
                          prev
                            ? {
                                ...prev,
                                product: { ...prev.product, nameAr: e.target.value },
                              }
                            : null
                        )
                      }
                      placeholder="مثال: بولو أخضر غامق"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                      الوصف
                    </label>
                    <textarea
                      rows={3}
                      value={editingState.product.descriptionAr || ''}
                      onChange={(e) =>
                        setEditingState((prev) =>
                          prev
                            ? {
                                ...prev,
                                product: {
                                  ...prev.product,
                                  descriptionAr: e.target.value,
                                },
                              }
                            : null
                        )
                      }
                      placeholder="تفاصيل الخامة أو الموديل أو التطريز..."
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        السعر (اختياري)
                      </label>
                      <input
                        type="text"
                        value={editingState.product.price || ''}
                        onChange={(e) =>
                          setEditingState((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  product: { ...prev.product, price: e.target.value },
                                }
                              : null
                          )
                        }
                        placeholder="مثال: ٣٥٠ ج.م"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        الفئة (رجالي / نسائي)
                      </label>
                      <select
                        value={editingState.product.genderScope ?? 'both'}
                        onChange={(e) =>
                          setEditingState((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  product: {
                                    ...prev.product,
                                    genderScope: e.target.value as ProductGenderScope,
                                  },
                                }
                              : null
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222]"
                      >
                        <option value="both">رجالي ونسائي</option>
                        <option value="men">رجالي فقط</option>
                        <option value="women">نسائي فقط</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        الألوان المتوفرة (نص)
                      </label>
                      <input
                        type="text"
                        value={editingState.product.colorsText || ''}
                        onChange={(e) =>
                          setEditingState((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  product: {
                                    ...prev.product,
                                    colorsText: e.target.value,
                                  },
                                }
                              : null
                          )
                        }
                        placeholder="مثال: زيتي، كحلي، أسود"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm text-[#222222]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        لون الرسم التوضيحي
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={editingState.product.hex}
                          onChange={(e) => {
                            const derived = deriveColorVariants(e.target.value);
                            setEditingState((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    product: { ...prev.product, ...derived },
                                  }
                                : null
                            );
                          }}
                          className="w-10 h-9 rounded border border-[#222222]/20 cursor-pointer bg-white"
                        />
                        <input
                          type="text"
                          dir="ltr"
                          value={editingState.product.hex}
                          onChange={(e) => {
                            const val = e.target.value;
                            const derived = /^#[0-9a-fA-F]{6}$/.test(val)
                              ? deriveColorVariants(val)
                              : { hex: val };
                            setEditingState((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    product: { ...prev.product, ...derived },
                                  }
                                : null
                            );
                          }}
                          className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-xs font-mono text-[#222222]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                      رابط الصورة (URL أو Data URL)
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={
                        editingState.product.imageUrl?.startsWith('data:')
                          ? ''
                          : editingState.product.imageUrl || ''
                      }
                      onChange={(e) =>
                        setEditingState((prev) =>
                          prev
                            ? {
                                ...prev,
                                product: {
                                  ...prev.product,
                                  imageUrl: e.target.value,
                                },
                              }
                            : null
                        )
                      }
                      placeholder={
                        editingState.product.imageUrl?.startsWith('data:')
                          ? 'تم رفع صورة مضغوطة من الجهاز (JPEG)'
                          : 'https://example.com/image.jpg'
                      }
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-xs text-[#222222]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 items-center pt-1">
                    <div>
                      <label className="block text-xs font-bold text-[#3f4a22] mb-1">
                        ترتيب العرض
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={editingState.product.sortOrder ?? 1}
                        onChange={(e) =>
                          setEditingState((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  product: {
                                    ...prev.product,
                                    sortOrder: parseInt(e.target.value, 10) || 1,
                                  },
                                }
                              : null
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#222222]/20 text-sm tabular-nums text-[#222222]"
                      />
                    </div>

                    <div className="pt-5">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold text-[#222222]">
                        <input
                          type="checkbox"
                          checked={editingState.product.visible !== false}
                          onChange={(e) =>
                            setEditingState((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    product: {
                                      ...prev.product,
                                      visible: e.target.checked,
                                    },
                                  }
                                : null
                            )
                          }
                          className="w-4 h-4 accent-[#3f4a22]"
                        />
                        <span>ظاهر في الكتالوج</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#222222]/12 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingState(null)}
                  className="px-4 py-2 rounded-lg bg-[#d8d6d0] hover:bg-[#c8c5bd] text-[#222222] text-sm font-bold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#3f4a22] hover:bg-[#4a5a2a] text-white text-sm font-bold cursor-pointer"
                >
                  حفظ التعديلات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
