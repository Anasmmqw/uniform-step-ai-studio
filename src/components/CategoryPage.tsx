import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  CategoryItem,
  GenderTab,
  ProductItem,
} from '../data/catalog';
import { GarmentIllustration } from './GarmentIllustration';
import { ProductModal } from './ProductModal';

interface CategoryPageProps {
  category: CategoryItem;
  activeGender: GenderTab;
  onChangeGender: (gender: GenderTab) => void;
  onBackHome: () => void;
  onSelectCategory: (slug: string) => void;
  onContactClick: (source: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
  activeGender,
  onChangeGender,
  onBackHome,
  onSelectCategory,
  onContactClick,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <motion.div
      key={category.slug}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Category Hero Banner with Dark Overlay and Large Arabic Title on the Right */}
      <section className="relative overflow-hidden bg-[#232b16]">
        <img
          src={category.heroImage}
          alt={category.nameAr}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#171d0d]/92 via-[#232d14]/80 to-[#171d0d]/55"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl space-y-4 text-right">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#c5d49f] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>العودة إلى الرئيسية</span>
            </button>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#efece4] leading-tight [text-wrap:balance]">
              {category.nameAr}
            </h1>

            <p className="text-sm sm:text-base text-[#dcd9ce] leading-relaxed max-w-xl">
              {category.subtitleAr}
            </p>

            <div className="pt-1 text-xs sm:text-sm text-[#c5d49f] font-medium">
              <span>{category.fabricSpecAr}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span dir="ltr" className="tabular-nums inline-block">
                {category.sizesAr}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Gender Tabs (رجالي / نسائي) + Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#2f3a1c]/12">
          <div
            role="tablist"
            aria-label="اختيار القصة"
            className="inline-flex items-center gap-1 p-1 bg-[#e3dfd4] rounded-xl self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGender === 'men'}
              onClick={() => onChangeGender('men')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                activeGender === 'men'
                  ? 'bg-[#2f3a1c] text-[#efece4] shadow-sm'
                  : 'text-[#3c4234] hover:text-[#1f231b]'
              }`}
            >
              رجالي
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGender === 'women'}
              onClick={() => onChangeGender('women')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                activeGender === 'women'
                  ? 'bg-[#2f3a1c] text-[#efece4] shadow-sm'
                  : 'text-[#3c4234] hover:text-[#1f231b]'
              }`}
            >
              نسائي
            </button>
          </div>

          <div className="text-xs sm:text-sm text-[#565b50] font-semibold tabular-nums">
            <span>{category.products.length} ألوان متوفرة</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>القصة المختارة: {activeGender === 'men' ? 'رجالي' : 'نسائي'}</span>
          </div>
        </div>

        {/* 8 Product Tiles Grid — 4 per row on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {category.products.map((product, index) => (
            <motion.button
              key={`${product.id}-${activeGender}`}
              type="button"
              data-product-tile="true"
              onClick={() => setSelectedProduct(product)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.2,
                delay: Math.min(index * 0.03, 0.21),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group text-center bg-[#f7f5ef] rounded-2xl p-3.5 sm:p-4 shadow-sm hover:shadow-md border border-[#2f3a1c]/10 transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a]"
            >
              {/* Light Grey Square Background */}
              <div className="aspect-square w-full rounded-xl bg-[#e8e7e2] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full transition-transform duration-200 group-hover:scale-105">
                  <GarmentIllustration
                    type={category.garmentType}
                    hex={product.hex}
                    shadeHex={product.shadeHex}
                    stitchHex={product.stitchHex}
                    buttonHex={product.buttonHex}
                    pipingHex={product.pipingHex}
                    isDark={product.isDark}
                    gender={activeGender}
                  />
                </div>
              </div>

              {/* Arabic Product Name Below */}
              <div className="pt-3.5 pb-1 px-1">
                <h2 className="text-sm sm:text-base font-bold text-[#1f231b] group-hover:text-[#4a5a2a] transition-colors">
                  {product.nameAr}
                </h2>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Other Categories Quick Strip */}
        <div className="mt-14 pt-8 border-t border-[#2f3a1c]/12">
          <h3 className="text-base font-bold text-[#2f3a1c] mb-4">
            تصفح أقساماً أخرى
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
              <a
                key={other.slug}
                href={`/category/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(other.slug);
                }}
                className="px-4 py-2 rounded-lg bg-[#f7f5ef] hover:bg-[#2f3a1c] text-[#1f231b] hover:text-[#efece4] border border-[#2f3a1c]/15 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {other.nameAr}
              </a>
            ))}
          </div>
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
