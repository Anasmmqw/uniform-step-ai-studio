import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_PHONE,
  BRAND_TEL_URL,
  BRAND_WHATSAPP_URL,
  CATEGORIES,
} from '../data/catalog';
import { CamoLogo } from './CamoLogo';

interface FooterProps {
  onSelectCategory: (slug: string) => void;
  onNavigateHelp: () => void;
  onContactClick: (source: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigateHelp,
  onContactClick,
}) => {
  return (
    <footer className="bg-[#232b16] text-[#efece4] border-t border-[#4a5a2a]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand summary */}
          <div className="md:col-span-4 space-y-4">
            <CamoLogo variant="light" />
            <p className="text-sm text-[#d4d0c5] leading-relaxed max-w-sm">
              يونيفورم ستيب علامة متخصصة في تصنيع وتوريد الزي الموحد للشركات،
              المصانع، الفنادق، والمطاعم بخامات معتمدة وتطريز احترافي للشعارات.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onContactClick('الفوتر - واتساب')}
                data-contact-btn="true"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4a5a2a] hover:bg-[#5c6f35] text-[#efece4] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تواصل واتساب</span>
              </a>
              <a
                href={BRAND_TEL_URL}
                onClick={() => onContactClick('الفوتر - اتصال هاتفي')}
                data-contact-btn="true"
                dir="ltr"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#efece4]/25 hover:bg-[#efece4]/10 text-[#efece4] text-sm font-semibold tabular-nums transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BRAND_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Categories quick links */}
          <div className="md:col-span-5">
            <h3 className="text-base font-bold text-[#efece4] mb-4">
              أقسام الكتالوج
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(cat.slug);
                  }}
                  className="text-sm text-[#d4d0c5] hover:text-white transition-colors"
                >
                  {cat.nameAr}
                </a>
              ))}
            </div>
          </div>

          {/* Direct contact details */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-base font-bold text-[#efece4] mb-4">
              بيانات التواصل
            </h3>
            <div className="space-y-3 text-sm text-[#d4d0c5]">
              <a
                href={BRAND_TEL_URL}
                onClick={() => onContactClick('الفوتر - رقم الهاتف')}
                data-contact-btn="true"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#93a865] shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums font-semibold">
                  {BRAND_PHONE}
                </span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#93a865] shrink-0" aria-hidden="true" />
                <span>القاهرة — التوريد لجميع المحافظات</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#93a865] shrink-0" aria-hidden="true" />
                <span dir="ltr">orders@uniformstep.eg</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onNavigateHelp}
                  className="text-sm font-semibold text-[#c5d49f] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  دليل المقاسات والطلبات
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#efece4]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#b7b4a8]">
          <p>© {new Date().getFullYear()} يونيفورم ستيب (Uniform Step). جميع الحقوق محفوظة.</p>
          <p className="tabular-nums">هاتف المبيعات والتوريد: {BRAND_PHONE}</p>
        </div>
      </div>
    </footer>
  );
};
