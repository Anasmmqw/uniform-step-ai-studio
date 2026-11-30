import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CategoryItem,
  GenderTab,
  ProductItem,
} from '../data/catalog';
import { CategoryRackHero } from './CategoryRackHero';
import { ProductVisual } from './ProductVisual';
import { ProductModal } from './ProductModal';

interface CategoryPageProps {
  category: CategoryItem;
  allCategories: CategoryItem[];
  activeGender: GenderTab;
  onChangeGender: (gender: GenderTab) => void;
  onBackHome: () => void;
  onSelectCategory: (slug: string) => void;
  onContactClick: (source: string) => void;
}

type FilterTabKey = 'all' | 'men' | 'women' | 'specific';

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
  allCategories,
  activeGender,
  onChangeGender,
  onSelectCategory,
  onContactClick,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTabKey>('all');

  useEffect(() => {
    setActiveTab('all');
  }, [category.slug]);

  const handleTabSelect = (tab: FilterTabKey) => {
    setActiveTab(tab);
    if (tab === 'men' || tab === 'women') {
      onChangeGender(tab);
    }
  };

  const visibleProducts = useMemo(() => {
    return [...category.products]
      .filter((p) => {
        if (p.visible === false) return false;
        const scope = p.genderScope ?? 'both';
        if (activeTab === 'men' && scope === 'women') return false;
        if (activeTab === 'women' && scope === 'men') return false;
        return true;
      })
      .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  }, [category.products, activeTab]);

  const tabClass = (key: FilterTabKey) =>
    `pb-2 px-2 text-sm sm:text-[15px] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 border-b-2 ${
      activeTab === key
        ? 'border-[#3f4a22] text-[#222222] font-bold'
        : 'border-transparent text-[#5a5a55] hover:text-[#222222] font-normal'
    }`;

  return (
    <motion.div
      key={category.slug}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 1. Wide Category Hero Banner (~220px tall) with Hanging Garments on Rail */}
      <CategoryRackHero category={category} size="hero" />

      {/* 2. Centered Tab Row with Thin Underline on Active Tab */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div
          role="tablist"
          aria-label="تصفية منتجات القسم"
          className="flex items-center justify-center gap-6 sm:gap-9 border-b border-[#222222]/12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => handleTabSelect('all')}
            className={tabClass('all')}
          >
            منتجات
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'men'}
            onClick={() => handleTabSelect('men')}
            className={tabClass('men')}
          >
            رجالي
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'women'}
            onClick={() => handleTabSelect('women')}
            className={tabClass('women')}
          >
            نسائي
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'specific'}
            onClick={() => handleTabSelect('specific')}
            className={tabClass('specific')}
          >
            {category.specificFilterLabel}
          </button>
        </div>
      </div>

      {/* 3. Product Grid: 4 Columns x 2 Rows on Desktop */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {visibleProducts.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#5a5a55]">
            لا توجد منتجات ظاهرة في هذا القسم حالياً.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {visibleProducts.map((product, index) => (
              <motion.button
                key={`${product.id}-${activeGender}-${activeTab}`}
                type="button"
                data-product-tile="true"
                onClick={() => setSelectedProduct(product)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.18,
                  delay: Math.min(index * 0.025, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] rounded-lg"
              >
                {/* Square Light-Grey Tile (#e6e4df), No Border */}
                <div className="aspect-square w-full bg-[#e6e4df] p-5 sm:p-6 flex items-center justify-center shadow-[0_8px_18px_-12px_rgba(0,0,0,0.28)] group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.34)] transition-all duration-200 group-hover:-translate-y-0.5 overflow-hidden">
                  <div className="w-full h-full transition-transform duration-200 group-hover:scale-105 flex items-center justify-center">
                    <ProductVisual
                      garmentType={category.garmentType}
                      product={product}
                      gender={activeGender}
                    />
                  </div>
                </div>

                {/* Bold Dark Arabic Product Name Centered Under Tile, Tight Spacing */}
                <h2 className="mt-2.5 text-sm sm:text-[15px] font-bold text-[#222222] leading-tight tracking-tight group-hover:text-[#3f4a22] transition-colors">
                  {product.nameAr}
                </h2>
                {product.price && (
                  <p className="mt-0.5 text-xs font-semibold text-[#4a5a2a] tabular-nums">
                    {product.price}
                  </p>
                )}
              </motion.button>
            ))}
          </div>
        )}

        {/* Quiet Other Categories Strip */}
        <div className="mt-12 pt-6 border-t border-[#222222]/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm">
          {allCategories
            .filter((c) => c.slug !== category.slug)
            .map((other) => (
              <a
                key={other.slug}
                href={`#/category/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(other.slug);
                }}
                className="text-[#5a5a55] hover:text-[#3f4a22] font-semibold transition-colors whitespace-nowrap"
              >
                {other.nameAr}
              </a>
            ))}
        </div>
      </section>

      {selectedProduct && (
        <ProductModal
          category={category}
          product={selectedProduct}
          gender={activeGender}
          onChangeGender={onChangeGender}
          onClose={() => setSelectedProduct(null)}
          onContactClick={onContactClick}
        />
      )}
    </motion.div>
  );
};
