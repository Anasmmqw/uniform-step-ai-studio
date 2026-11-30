import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_PHONE, BRAND_WHATSAPP_URL, GenderTab } from '../data/catalog';
import { CamoLogo } from './CamoLogo';

export type ActiveRoute =
  | { view: 'home' }
  | { view: 'category'; slug: string }
  | { view: 'help' };

interface NavbarProps {
  route: ActiveRoute;
  activeGender: GenderTab;
  onNavigateHome: () => void;
  onNavigateCollections: () => void;
  onSelectGenderNav: (gender: GenderTab) => void;
  onNavigateHelp: () => void;
  onContactClick: (source: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  activeGender,
  onNavigateHome,
  onNavigateCollections,
  onSelectGenderNav,
  onNavigateHelp,
  onContactClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkBase =
    'relative py-1.5 text-sm font-normal transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a]';

  const handleNavClick = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  const scrollToFooterContact = () => {
    setMobileOpen(false);
    onContactClick('الشريط العلوي - اتصل بنا');
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      data-nav="true"
      className="sticky top-0 z-30 w-full concrete-strip border-b border-[#222222]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between gap-4 sm:gap-8">
        {/* Right (RTL Start): Rough Stencil Camouflage Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(onNavigateHome);
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] rounded"
          aria-label="يونيفورم ستيب - الصفحة الرئيسية"
        >
          <CamoLogo className="h-7 sm:h-8" />
        </a>

        {/* Center: Thin Arabic Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className={`${navLinkBase} ${
              route.view === 'home'
                ? 'text-[#222222] font-semibold after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[1.5px] after:bg-[#3f4a22]'
                : 'text-[#44463f] hover:text-[#222222]'
            }`}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('men'))}
            className={`${navLinkBase} ${
              route.view === 'category' && activeGender === 'men'
                ? 'text-[#222222] font-semibold after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[1.5px] after:bg-[#3f4a22]'
                : 'text-[#44463f] hover:text-[#222222]'
            }`}
          >
            رجالي
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('women'))}
            className={`${navLinkBase} ${
              route.view === 'category' && activeGender === 'women'
                ? 'text-[#222222] font-semibold after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[1.5px] after:bg-[#3f4a22]'
                : 'text-[#44463f] hover:text-[#222222]'
            }`}
          >
            نسائي
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(onNavigateCollections)}
            className={`${navLinkBase} text-[#44463f] hover:text-[#222222]`}
          >
            المجموعات
          </button>
        </nav>

        {/* Left (RTL End): Small Links (المساعدة، اتصل بنا) + Phone 01094277093 */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <div className="hidden sm:flex items-center gap-4 text-xs text-[#4a4c45]">
            <button
              type="button"
              onClick={() => handleNavClick(onNavigateHelp)}
              className={`hover:text-[#222222] transition-colors cursor-pointer whitespace-nowrap ${
                route.view === 'help' ? 'text-[#3f4a22] font-semibold underline underline-offset-4' : ''
              }`}
            >
              المساعدة
            </button>
            <button
              type="button"
              onClick={scrollToFooterContact}
              className="hover:text-[#222222] transition-colors cursor-pointer whitespace-nowrap"
            >
              اتصل بنا
            </button>
          </div>

          <a
            href={BRAND_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onContactClick('الشريط العلوي - واتساب')}
            data-contact-btn="true"
            dir="ltr"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3f4a22] hover:text-[#222222] tabular-nums transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{BRAND_PHONE}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#222222]/15 text-[#222222] hover:bg-black/5 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#222222]/12 bg-[#e9e7e2] px-4 py-3 space-y-1 shadow-md">
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className="w-full text-right px-3 py-2 rounded-md text-sm font-medium text-[#222222] hover:bg-black/5"
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('men'))}
            className="w-full text-right px-3 py-2 rounded-md text-sm font-medium text-[#222222] hover:bg-black/5"
          >
            رجالي
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('women'))}
            className="w-full text-right px-3 py-2 rounded-md text-sm font-medium text-[#222222] hover:bg-black/5"
          >
            نسائي
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateCollections)}
            className="w-full text-right px-3 py-2 rounded-md text-sm font-medium text-[#222222] hover:bg-black/5"
          >
            المجموعات
          </button>
          <div className="pt-1.5 mt-1.5 border-t border-[#222222]/10 flex items-center gap-4 px-3">
            <button
              type="button"
              onClick={() => handleNavClick(onNavigateHelp)}
              className="py-1.5 text-xs font-medium text-[#44463f] hover:text-[#222222]"
            >
              المساعدة
            </button>
            <button
              type="button"
              onClick={scrollToFooterContact}
              className="py-1.5 text-xs font-medium text-[#44463f] hover:text-[#222222]"
            >
              اتصل بنا
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
