import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_PHONE,
  BRAND_WHATSAPP_URL,
  CategoryItem,
} from '../data/catalog';
import { CamoLogo } from './CamoLogo';

interface FooterProps {
  categories: CategoryItem[];
  onSelectCategory: (slug: string) => void;
  onNavigateHelp: () => void;
  onContactClick: (source: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  onSelectCategory,
  onNavigateHelp,
  onContactClick,
}) => {
  return (
    <footer
      id="site-footer"
      className="olive-grunge-footer text-[#efece4] border-t-4 border-[#2b3316]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 pb-20 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Camo Logo & Brief Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <CamoLogo variant="light" />
            <p className="text-sm text-[#dedcd2] leading-relaxed max-w-xs">
              كتالوج يونيفورم ستيب لتصنيع وتوريد الزي الموحد للشركات والمصانع
              والفنادق والمطاعم بخامات عالية الثبات.
            </p>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#dedcd2]">
              <Mail className="w-4 h-4 text-[#c7d3a6] shrink-0" aria-hidden="true" />
              <a
                href="mailto:orders@uniformstep.eg"
                dir="ltr"
                className="hover:text-white transition-colors"
              >
                orders@uniformstep.eg
              </a>
            </div>
          </div>

          {/* Small Link Columns */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-white mb-3">أقسام الكتالوج</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#d6d4c9]">
                {categories.slice(0, 4).map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`#/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectCategory(cat.slug);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {cat.nameAr}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-3">المزيد</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#d6d4c9]">
                {categories.slice(4).map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`#/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectCategory(cat.slug);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {cat.nameAr}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onNavigateHelp}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    المساعدة والمقاسات
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Large White Phone Number with "اتصل بنا" */}
          <div className="md:col-span-4 md:text-left space-y-3">
            <div className="text-xs font-bold tracking-wide text-[#c7d3a6]">
              اتصل بنا
            </div>
            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onContactClick('الفوتر - الرقم الكبير (واتساب)')}
              data-contact-btn="true"
              dir="ltr"
              className="inline-flex items-center gap-2.5 text-3xl sm:text-4xl font-extrabold text-white hover:text-[#e5e3d8] tabular-nums transition-colors"
            >
              <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{BRAND_PHONE}</span>
            </a>
            <div className="pt-1 flex md:justify-end">
              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onContactClick('الفوتر - واتساب')}
                data-contact-btn="true"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black/25 hover:bg-black/40 border border-white/15 text-xs sm:text-sm font-bold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>مراسلة واتساب</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#c7c5ba]">
          <p>© {new Date().getFullYear()} Uniform Step — يونيفورم ستيب. جميع الحقوق محفوظة.</p>
          <p>التوريد لجميع محافظات مصر</p>
        </div>
      </div>
    </footer>
  );
};
