import React from 'react';
import { motion } from 'motion/react';
import { CategoryItem } from '../data/catalog';
import { CategoryRackHero } from './CategoryRackHero';

interface HomePageProps {
  categories: CategoryItem[];
  onSelectCategory: (slug: string) => void;
}

// Collage span rhythm across 12-column desktop grid (rows sum to 12)
const COLLAGE_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
  'lg:col-span-7',
  'lg:col-span-5',
];

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  onSelectCategory,
}) => {
  const totalVisible = categories.reduce(
    (sum, cat) => sum + cat.products.filter((p) => p.visible !== false).length,
    0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10"
    >
      {/* Catalog Spread Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-3 border-b border-[#222222]/12">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222222]">
            كتالوج الملابس الموحدة
          </h1>
          <p className="text-xs sm:text-sm text-[#5a5a55] mt-0.5">
            اختر القسم لعرض الألوان والموديلات الرجالية والنسائية
          </p>
        </div>
        <div className="text-xs font-bold text-[#3f4a22] tabular-nums">
          {categories.length} أقسام · {totalVisible} موديل
        </div>
      </div>

      {/* Collage-Style Grid of 8 Category Mini-Hero Banners */}
      <section
        id="collections"
        aria-label="أقسام الكتالوج الثمانية"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5"
      >
        {categories.map((category, index) => (
          <motion.a
            key={category.slug}
            href={`#/category/${category.slug}`}
            data-category-card="true"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory(category.slug);
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: Math.min(index * 0.03, 0.2),
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group block ${
              COLLAGE_SPANS[index] || 'lg:col-span-6'
            } rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a]`}
          >
            <CategoryRackHero
              category={category}
              size="mini"
              className="transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </motion.a>
        ))}
      </section>
    </motion.div>
  );
};
