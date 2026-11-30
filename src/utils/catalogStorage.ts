import { CATEGORIES, CategoryItem, ProductItem } from '../data/catalog';

const CATALOG_STORAGE_KEY = 'uniform_step_catalog_v1';

export const GITHUB_REPO_OWNER = 'Anasmmqw';
export const GITHUB_REPO_NAME = 'uniform-step-ai-studio';
export const GITHUB_FILE_PATH = 'public/products.json';
export const GITHUB_BRANCH = 'main';
export const SAFE_JSON_WARN_BYTES = 20 * 1024 * 1024; // 20 MB warning threshold

export interface ProductsJsonFile {
  version: number;
  updatedAt: string;
  categories: CategoryItem[];
}

function normalizeProduct(p: ProductItem, index: number): ProductItem {
  return {
    ...p,
    descriptionAr: p.descriptionAr ?? '',
    price: p.price ?? '',
    colorsText: p.colorsText ?? p.nameAr,
    imageUrl: p.imageUrl ?? '',
    visible: p.visible !== false,
    sortOrder: typeof p.sortOrder === 'number' ? p.sortOrder : index + 1,
    genderScope: p.genderScope ?? 'both',
  };
}

export function normalizeCategories(cats: CategoryItem[]): CategoryItem[] {
  return cats.map((cat) => ({
    ...cat,
    products: (cat.products || []).map((p, idx) => normalizeProduct(p, idx)),
  }));
}

export function getDefaultCategories(): CategoryItem[] {
  return normalizeCategories(CATEGORIES);
}

export function loadLocalCatalogOverride(): CategoryItem[] | null {
  try {
    const raw = window.localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ProductsJsonFile> | CategoryItem[];
    const list = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.categories)
      ? parsed.categories
      : null;
    if (!list || list.length === 0) return null;
    return normalizeCategories(list);
  } catch {
    return null;
  }
}

export function saveLocalCatalog(categories: CategoryItem[]): void {
  const payload: ProductsJsonFile = {
    version: 1,
    updatedAt: new Date().toISOString(),
    categories: normalizeCategories(categories),
  };
  window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(payload));
}

export function clearLocalCatalogOverride(): void {
  window.localStorage.removeItem(CATALOG_STORAGE_KEY);
}

export async function fetchPublicProductsJson(): Promise<CategoryItem[] | null> {
  try {
    const res = await fetch('./products.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<ProductsJsonFile> | CategoryItem[];
    const list = Array.isArray(data)
      ? data
      : Array.isArray(data?.categories)
      ? data.categories
      : null;
    if (!list || list.length === 0) return null;
    return normalizeCategories(list);
  } catch {
    return null;
  }
}

export function serializeProductsJson(categories: CategoryItem[]): string {
  const payload: ProductsJsonFile = {
    version: 1,
    updatedAt: new Date().toISOString(),
    categories: normalizeCategories(categories),
  };
  return JSON.stringify(payload, null, 2);
}

export function getCatalogJsonByteSize(categories: CategoryItem[]): number {
  const str = serializeProductsJson(categories);
  return new TextEncoder().encode(str).length;
}

export function exportProductsJsonFile(categories: CategoryItem[]): void {
  const json = serializeProductsJson(categories);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'products.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedProductsJson(text: string): CategoryItem[] {
  const parsed = JSON.parse(text) as Partial<ProductsJsonFile> | CategoryItem[];
  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.categories)
    ? parsed.categories
    : null;

  if (!list || list.length === 0) {
    throw new Error('صيغة الملف غير صالحة أو لا يحتوي على أقسام.');
  }

  for (const item of list) {
    if (!item || typeof item.slug !== 'string' || !Array.isArray(item.products)) {
      throw new Error('هيكل البيانات داخل الملف غير مكتمل.');
    }
  }

  return normalizeCategories(list);
}

export async function compressImageFileToDataUrl(
  file: File,
  maxDimension = 900,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ملف الصورة غير مدعوم أو تالف.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('تعذر تهيئة معالج الصور في المتصفح.'));
          return;
        }
        // Fill neutral light-grey background behind transparent PNGs before JPEG export
        ctx.fillStyle = '#e6e4df';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
