import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_PHONE,
  BRAND_WHATSAPP_URL,
} from '../data/catalog';

interface HelpPageProps {
  onBackHome: () => void;
  onContactClick: (source: string) => void;
}

export const HelpPage: React.FC<HelpPageProps> = ({
  onBackHome,
  onContactClick,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Olive Concrete Banner (~220px) */}
      <section className="relative overflow-hidden h-[200px] sm:h-[220px] olive-grunge-footer">
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent"
          aria-hidden="true"
        />
        <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-8 pb-6 flex flex-col justify-end items-start text-right">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#d5dfba] hover:text-white transition-colors cursor-pointer mb-2"
          >
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>العودة إلى الرئيسية</span>
          </button>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            المساعدة ودليل الطلبات
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#d4d2cb] line-clamp-1">
            خطوات طلب اليونيفورم وجدول المقاسات وتطريز شعارات الشركات
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#e6e4df] rounded-xl p-6 shadow-sm space-y-2">
            <div className="text-xs font-extrabold text-[#3f4a22] tabular-nums">
              01. اختيار الموديل واللون
            </div>
            <h2 className="text-lg font-bold text-[#222222]">
              تحديد الأصناف المطلوبة
            </h2>
            <p className="text-sm text-[#5a5a55] leading-relaxed">
              تصفح الأقسام الثمانية واختر الموديلات والألوان المناسبة لهوية شركتك
              أو مطعمك مع تحديد القصة الرجالي أو النسائي.
            </p>
          </div>

          <div className="bg-[#e6e4df] rounded-xl p-6 shadow-sm space-y-2">
            <div className="text-xs font-extrabold text-[#3f4a22] tabular-nums">
              02. المقاسات والتطريز
            </div>
            <h2 className="text-lg font-bold text-[#222222]">
              إرسال الشعار والكميات
            </h2>
            <p className="text-sm text-[#5a5a55] leading-relaxed">
              أرسل ملف الشعار ومقاسات الفريق عبر واتساب لنجهز لك عينة تأكيدية
              موضحة مكان التطريز أو الطباعة قبل الإنتاج.
            </p>
          </div>

          <div className="bg-[#e6e4df] rounded-xl p-6 shadow-sm space-y-2">
            <div className="text-xs font-extrabold text-[#3f4a22] tabular-nums">
              03. التوريد والتسليم
            </div>
            <h2 className="text-lg font-bold text-[#222222]">
              شحن سريع ومنضبط
            </h2>
            <p className="text-sm text-[#5a5a55] leading-relaxed">
              بعد اعتماد العينة يتم التجهيز والتغليف حسب المقاسات وتسليم الطلبية
              في القاهرة وجميع المحافظات.
            </p>
          </div>
        </div>

        <div className="bg-[#e6e4df] rounded-xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#222222] mb-4">
            جدول المقاسات الاسترشادي
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right border-collapse">
              <thead>
                <tr className="border-b border-[#222222]/15 text-[#3f4a22]">
                  <th className="py-3 px-4 font-bold">المقاس</th>
                  <th className="py-3 px-4 font-bold">عرض الصدر (سم)</th>
                  <th className="py-3 px-4 font-bold">الطول الكلي (سم)</th>
                  <th className="py-3 px-4 font-bold">الوزن التقريبي (كجم)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]/10 tabular-nums text-[#3a3c35]">
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">S</td>
                  <td className="py-3 px-4">٥٠</td>
                  <td className="py-3 px-4">٦٨</td>
                  <td className="py-3 px-4">٥٥ – ٦٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">M</td>
                  <td className="py-3 px-4">٥٣</td>
                  <td className="py-3 px-4">٧١</td>
                  <td className="py-3 px-4">٦٥ – ٧٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">L</td>
                  <td className="py-3 px-4">٥٦</td>
                  <td className="py-3 px-4">٧٤</td>
                  <td className="py-3 px-4">٧٥ – ٨٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">XL</td>
                  <td className="py-3 px-4">٥٩</td>
                  <td className="py-3 px-4">٧٧</td>
                  <td className="py-3 px-4">٨٥ – ٩٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">2XL</td>
                  <td className="py-3 px-4">٦٢</td>
                  <td className="py-3 px-4">٨٠</td>
                  <td className="py-3 px-4">٩٥ – ١٠٨</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#222222]">3XL</td>
                  <td className="py-3 px-4">٦٥</td>
                  <td className="py-3 px-4">٨٢</td>
                  <td className="py-3 px-4">١٠٨ – ١٢٠</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#3f4a22] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold">
              هل لديك طلبية خاصة أو استفسار عن الأسعار؟
            </h2>
            <p className="text-sm text-[#d6d4c9]">
              تواصل مباشرة مع فريق المبيعات للحصول على عرض سعر فوري لاحتياجات
              فريقك.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onContactClick('صفحة المساعدة - واتساب')}
              data-contact-btn="true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#e9e7e2] text-[#222222] hover:bg-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>واتساب مباشر</span>
            </a>
            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onContactClick('صفحة المساعدة - واتساب (الرقم)')}
              data-contact-btn="true"
              dir="ltr"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/30 hover:bg-white/10 text-white font-bold text-sm tabular-nums transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{BRAND_PHONE}</span>
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
