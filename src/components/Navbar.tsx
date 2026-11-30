import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_PHONE, BRAND_TEL_URL, GenderTab } from '../data/catalog';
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

  const linkBase =
    'relative py-1.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] rounded-sm';

  const handleNavClick = (fn: () => void) => {
    setMobileOpen(false);
    fn();
  };

  return (
    <header
      data-nav="true"
      className="sticky top-0 z-30 w-full bg-[#efece4]/95 backdrop-blur-md border-b border-[#2f3a1c]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single element) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(onNavigateHome);
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] rounded"
          aria-label="يونيفورم ستيب - الصفحة الرئيسية"
        >
          <CamoLogo />
        </a>

        {/* Zone 2: Navigation links (single-line) */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className={`${linkBase} ${
              route.view === 'home'
                ? 'text-[#2f3a1c] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-[#4a5a2a]'
                : 'text-[#3c4234] hover:text-[#2f3a1c]'
            }`}
          >
            الرئيسية
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('men'))}
            className={`${linkBase} ${
              route.view === 'category' && activeGender === 'men'
                ? 'text-[#2f3a1c] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-[#4a5a2a]'
                : 'text-[#3c4234] hover:text-[#2f3a1c]'
            }`}
          >
            رجالي
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('women'))}
            className={`${linkBase} ${
              route.view === 'category' && activeGender === 'women'
                ? 'text-[#2f3a1c] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-[#4a5a2a]'
                : 'text-[#3c4234] hover:text-[#2f3a1c]'
            }`}
          >
            نسائي
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(onNavigateCollections)}
            className={`${linkBase} text-[#3c4234] hover:text-[#2f3a1c]`}
          >
            المجموعات
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHelp)}
            className={`${linkBase} ${
              route.view === 'help'
                ? 'text-[#2f3a1c] after:absolute after:bottom-0 after:right-0 after:left-0 after:h-[2px] after:bg-[#4a5a2a]'
                : 'text-[#3c4234] hover:text-[#2f3a1c]'
            }`}
          >
            مساعدة
          </button>
        </nav>

        {/* Zone 3: Primary action (phone link) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND_TEL_URL}
            onClick={() => onContactClick('الشريط العلوي - اتصال')}
            data-contact-btn="true"
            dir="ltr"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2f3a1c] hover:bg-[#4a5a2a] text-[#efece4] text-sm font-bold tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{BRAND_PHONE}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#2f3a1c]/20 text-[#2f3a1c] hover:bg-[#2f3a1c]/5 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#2f3a1c]/12 bg-[#efece4] px-4 py-4 space-y-1.5 shadow-md">
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            className="w-full text-right px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#1f231b] hover:bg-[#2f3a1c]/8 transition-colors"
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('men'))}
            className="w-full text-right px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#1f231b] hover:bg-[#2f3a1c]/8 transition-colors"
          >
            رجالي
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onSelectGenderNav('women'))}
            className="w-full text-right px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#1f231b] hover:bg-[#2f3a1c]/8 transition-colors"
          >
            نسائي
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateCollections)}
            className="w-full text-right px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#1f231b] hover:bg-[#2f3a1c]/8 transition-colors"
          >
            المجموعات
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHelp)}
            className="w-full text-right px-3 py-2.5 rounded-lg text-[15px] font-semibold text-[#1f231b] hover:bg-[#2f3a1c]/8 transition-colors"
          >
            مساعدة
          </button>
        </div>
      )}
    </header>
  );
};
