import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_PHONE,
  BRAND_TEL_URL,
  BRAND_WHATSAPP_URL,
  HERO_IMAGES,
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
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <section className="relative overflow-hidden bg-[#232b16]">
        <img
          src={HERO_IMAGES.corporate}
          alt="مساعدة ودليل الطلبات — يونيفورم ستيب"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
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
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#efece4] leading-tight">
              المساعدة ودليل الطلبات
            </h1>
            <p className="text-sm sm:text-base text-[#dcd9ce] leading-relaxed">
              كل ما تحتاج معرفته عن خطوات طلب اليونيفورم، جدول المقاسات، وتنفيذ
              التطريز لشعار مؤسستك.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f7f5ef] rounded-2xl p-6 border border-[#2f3a1c]/12 shadow-sm space-y-2">
            <div className="text-sm font-extrabold text-[#4a5a2a] tabular-nums">
              01. اختيار الموديل واللون
            </div>
            <h2 className="text-lg font-bold text-[#1f231b]">
              تحديد الأصناف المطلوبة
            </h2>
            <p className="text-sm text-[#565b50] leading-relaxed">
              تصفح الأقسام الثمانية واختر الموديلات والألوان المناسبة لهوية شركتك
              أو مطعمك مع تحديد القصة الرجالي أو النسائي.
            </p>
          </div>

          <div className="bg-[#f7f5ef] rounded-2xl p-6 border border-[#2f3a1c]/12 shadow-sm space-y-2">
            <div className="text-sm font-extrabold text-[#4a5a2a] tabular-nums">
              02. المقاسات والتطريز
            </div>
            <h2 className="text-lg font-bold text-[#1f231b]">
              إرسال الشعار والكميات
            </h2>
            <p className="text-sm text-[#565b50] leading-relaxed">
              أرسل ملف الشعار ومقاسات الفريق عبر واتساب لنجهز لك عينة تأكيدية
              موضحة مكان التطريز أو الطباعة قبل الإنتاج.
            </p>
          </div>

          <div className="bg-[#f7f5ef] rounded-2xl p-6 border border-[#2f3a1c]/12 shadow-sm space-y-2">
            <div className="text-sm font-extrabold text-[#4a5a2a] tabular-nums">
              03. التوريد والتسليم
            </div>
            <h2 className="text-lg font-bold text-[#1f231b]">
              شحن سريع ومنضبط
            </h2>
            <p className="text-sm text-[#565b50] leading-relaxed">
              بعد اعتماد العينة يتم التجهيز والتغليف حسب المقاسات وتسليم الطلبية
              في القاهرة وجميع المحافظات.
            </p>
          </div>
        </div>

        {/* Size Chart */}
        <div className="bg-[#f7f5ef] rounded-2xl p-6 sm:p-8 border border-[#2f3a1c]/12 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#1f231b] mb-4">
            جدول المقاسات الاسترشادي (تيشيرتات · قمصان · جواكيت · فيستات)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right border-collapse">
              <thead>
                <tr className="border-b border-[#2f3a1c]/15 text-[#2f3a1c]">
                  <th className="py-3 px-4 font-bold">المقاس</th>
                  <th className="py-3 px-4 font-bold">عرض الصدر (سم)</th>
                  <th className="py-3 px-4 font-bold">الطول الكلي (سم)</th>
                  <th className="py-3 px-4 font-bold">الوزن التقريبي (كجم)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2f3a1c]/10 tabular-nums text-[#3c4234]">
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">S</td>
                  <td className="py-3 px-4">٥٠</td>
                  <td className="py-3 px-4">٦٨</td>
                  <td className="py-3 px-4">٥٥ – ٦٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">M</td>
                  <td className="py-3 px-4">٥٣</td>
                  <td className="py-3 px-4">٧١</td>
                  <td className="py-3 px-4">٦٥ – ٧٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">L</td>
                  <td className="py-3 px-4">٥٦</td>
                  <td className="py-3 px-4">٧٤</td>
                  <td className="py-3 px-4">٧٥ – ٨٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">XL</td>
                  <td className="py-3 px-4">٥٩</td>
                  <td className="py-3 px-4">٧٧</td>
                  <td className="py-3 px-4">٨٥ – ٩٥</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">2XL</td>
                  <td className="py-3 px-4">٦٢</td>
                  <td className="py-3 px-4">٨٠</td>
                  <td className="py-3 px-4">٩٥ – ١٠٨</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#1f231b]">3XL</td>
                  <td className="py-3 px-4">٦٥</td>
                  <td className="py-3 px-4">٨٢</td>
                  <td className="py-3 px-4">١٠٨ – ١٢٠</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Direct Contact Box */}
        <div className="bg-[#2f3a1c] text-[#efece4] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold">
              هل لديك طلبية خاصة أو استفسار عن الأسعار؟
            </h2>
            <p className="text-sm text-[#d4d0c5]">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#efece4] text-[#2f3a1c] hover:bg-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>واتساب مباشر</span>
            </a>
            <a
              href={BRAND_TEL_URL}
              onClick={() => onContactClick('صفحة المساعدة - اتصال')}
              data-contact-btn="true"
              dir="ltr"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#efece4]/30 hover:bg-[#efece4]/10 text-[#efece4] font-bold text-sm tabular-nums transition-colors whitespace-nowrap"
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
