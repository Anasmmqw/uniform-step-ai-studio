import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_PHONE, BRAND_WHATSAPP_URL } from '../data/catalog';

interface FloatingContactButtonProps {
  onContactClick: (source: string) => void;
}

export const FloatingContactButton: React.FC<FloatingContactButtonProps> = ({
  onContactClick,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <a
        href={BRAND_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onContactClick('الزر العائم السفلي - واتساب')}
        data-contact-btn="true"
        className="inline-flex items-center gap-2.5 h-10 sm:h-11 px-6 rounded-full bg-[#3f4a22] hover:bg-[#4a5a2a] text-white font-bold text-sm shadow-lg shadow-black/25 border border-white/15 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>للتواصل</span>
        <span dir="ltr" className="tabular-nums">
          {BRAND_PHONE}
        </span>
      </a>
    </div>
  );
};
