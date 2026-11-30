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
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
      <a
        href={BRAND_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onContactClick('الزر العائم السفلي - واتساب')}
        data-contact-btn="true"
        className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full bg-[#4a5a2a] hover:bg-[#2f3a1c] text-[#efece4] font-bold text-sm shadow-lg shadow-[#1f231b]/25 border border-[#efece4]/15 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5a2a] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="tabular-nums">للتواصل {BRAND_PHONE}</span>
      </a>
    </div>
  );
};
