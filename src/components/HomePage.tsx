import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Layers, ShieldCheck, Shirt } from 'lucide-react';
import { CATEGORIES, HERO_IMAGES } from '../data/catalog';
import { GarmentIllustration } from './GarmentIllustration';

interface HomePageProps {
  onSelectCategory: (slug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectCategory }) => {
  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 1. Storefront Hero Banner */}
      <section className="relative overflow-hidden bg-[#232b16]">
        <img
          src={HERO_IMAGES.atelier}
          alt="عرض تشكيلة يونيفورم ستيب للملابس الموحدة"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#181f0e]/92 via-[#232c15]/78 to-[#181f0e]/45"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-5 text-right">
            <p className="text-xs sm:text-sm font-bold tracking-wide text-[#c5d49f]">
              يونيفورم ستيب · تجهيز الشركات والمصانع والمطاعم
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#efece4] leading-tight [text-wrap:balance]">
              الزي الموحد الاحترافي بمعايير جودة وثبات عالية
            </h1>
            <p className="text-base sm:text-lg text-[#dcd9ce] leading-relaxed max-w-xl">
              تشكيلة متكاملة من اليونيفورم الميداني والإداري والضيافة بخامات قطنية
              مختبرة وقصات رجالي ونسائي جاهزة للتوريد والتطريز.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCollections}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#4a5a2a] hover:bg-[#5c6f35] text-[#efece4] font-bold text-sm sm:text-base shadow-lg shadow-black/20 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>تصفح المجموعات الثمانية</span>
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Grid (8 Categories) */}
      <section
        id="collections"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10 pb-4 border-b border-[#2f3a1c]/12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f231b]">
              أقسام الكتالوج
            </h2>
            <p className="text-sm sm:text-base text-[#565b50] mt-1">
              اختر القسم لاستعراض الألوان المتوفرة والموديلات الرجالية والنسائية
            </p>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-[#4a5a2a] tabular-nums">
            ٨ أقسام رئيسية · ٦٤ موديل ولون
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => {
            // Showcase an olive or signature color variant on the category card
            const featuredProduct =
              category.products.find((p) => p.nameAr.includes('زيتي')) ||
              category.products[0];

            return (
              <motion.a
                key={category.slug}
                href={`/category/${category.slug}`}
                data-category-card="true"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(category.slug);
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: Math.min(index * 0.035, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group block bg-[#f7f5ef] rounded-2xl p-4 shadow-sm hover:shadow-md border border-[#2f3a1c]/10 transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a]"
              >
                <div className="aspect-square w-full rounded-xl bg-[#e8e7e2] p-6 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full transition-transform duration-200 group-hover:scale-105">
                    <GarmentIllustration
                      type={category.garmentType}
                      hex={featuredProduct.hex}
                      shadeHex={featuredProduct.shadeHex}
                      stitchHex={featuredProduct.stitchHex}
                      buttonHex={featuredProduct.buttonHex}
                      pipingHex={featuredProduct.pipingHex}
                      isDark={featuredProduct.isDark}
                      gender="men"
                    />
                  </div>
                </div>

                <div className="pt-4 px-1 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#1f231b] group-hover:text-[#4a5a2a] transition-colors">
                      {category.nameAr}
                    </h3>
                    <p className="text-xs text-[#565b50] mt-0.5 tabular-nums">
                      ٨ ألوان · رجالي ونسائي
                    </p>
                  </div>
                  <span
                    className="w-9 h-9 rounded-lg bg-[#efece4] group-hover:bg-[#2f3a1c] text-[#2f3a1c] group-hover:text-[#efece4] flex items-center justify-center transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* 3. Craftsmanship & Supply Guarantee Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="bg-[#f7f5ef] rounded-2xl border border-[#2f3a1c]/12 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#4a5a2a]/12 text-[#2f3a1c] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1f231b]">
                خامات ثابتة الألوان
              </h3>
              <p className="text-sm text-[#565b50] leading-relaxed">
                أقمشة بيكيه، جيرسي، وتويل مخلوط معالجة ضد الانكماش والبهتان لتتحمل
                الاستخدام الصناعي والغسيل المتكرر.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#4a5a2a]/12 text-[#2f3a1c] flex items-center justify-center">
                <Shirt className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1f231b]">
                قصات رجالي ونسائي متكاملة
              </h3>
              <p className="text-sm text-[#565b50] leading-relaxed">
                نوفر كل قطعة بتفصيل مخصص للرجال والنساء بمقاسات كاملة تبدأ من
                S حتى 3XL مع توحيد تام في درجة اللون.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#4a5a2a]/12 text-[#2f3a1c] flex items-center justify-center">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1f231b]">
                تطريز وطباعة الشعارات
              </h3>
              <p className="text-sm text-[#565b50] leading-relaxed">
                تنفيذ دقيق لشعار شركتك بالتطريز الإلكتروني أو الطباعة الحرارية
                لتجهيز الطاقم بالكامل في مواعيد تسليم منضبطة.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#2f3a1c]/10 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm font-semibold text-[#2f3a1c]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#4a5a2a]" aria-hidden="true" />
              توريد للكميات والشركات
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#4a5a2a]" aria-hidden="true" />
              معاينة عينات قبل التشغيل
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#4a5a2a]" aria-hidden="true" />
              شحن لجميع محافظات مصر
            </span>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
