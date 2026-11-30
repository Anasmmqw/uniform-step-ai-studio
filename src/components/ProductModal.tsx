import React, { useEffect } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import {
  BRAND_PHONE,
  BRAND_TEL_URL,
  BRAND_WHATSAPP_URL,
  CategoryItem,
  GenderTab,
  ProductItem,
} from '../data/catalog';
import { GarmentIllustration } from './GarmentIllustration';

interface ProductModalProps {
  category: CategoryItem;
  product: ProductItem;
  gender: GenderTab;
  onChangeGender: (g: GenderTab) => void;
  onClose: () => void;
  onContactClick: (source: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  category,
  product,
  gender,
  onChangeGender,
  onClose,
  onContactClick,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const genderLabel = gender === 'men' ? 'رجالي' : 'نسائي';
  const whatsappText = encodeURIComponent(
    `مرحباً يونيفورم ستيب، أرغب في الاستفسار عن: ${product.nameAr} (${category.nameAr} - ${genderLabel})`
  );
  const whatsappHref = `${BRAND_WHATSAPP_URL}?text=${whatsappText}`;

  return (
    <div
      data-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14180d]/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#f7f5ef] rounded-2xl shadow-2xl border border-[#2f3a1c]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق نافذة المنتج"
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-[#efece4] hover:bg-[#e2dfd4] text-[#1f231b] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Square Light Grey Product Showcase */}
          <div className="aspect-square bg-[#e8e7e2] p-8 flex items-center justify-center">
            <GarmentIllustration
              type={category.garmentType}
              hex={product.hex}
              shadeHex={product.shadeHex}
              stitchHex={product.stitchHex}
              buttonHex={product.buttonHex}
              pipingHex={product.pipingHex}
              isDark={product.isDark}
              gender={gender}
              className="w-full h-full max-w-[260px] max-h-[260px]"
            />
          </div>

          {/* Product Details */}
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#565b50]">
                <span>{category.nameAr}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>يونيفورم ستيب</span>
              </div>

              <h2
                id="product-modal-title"
                className="text-2xl font-extrabold text-[#1f231b]"
              >
                {product.nameAr}
              </h2>

              {/* Gender Fit Toggle */}
              <div className="inline-flex items-center gap-1 p-1 bg-[#e8e7e2] rounded-lg">
                <button
                  type="button"
                  onClick={() => onChangeGender('men')}
                  className={`px-4 py-1.5 text-sm font-bold rounded-md transition-colors cursor-pointer ${
                    gender === 'men'
                      ? 'bg-[#2f3a1c] text-[#efece4] shadow-xs'
                      : 'text-[#3c4234] hover:text-[#1f231b]'
                  }`}
                >
                  رجالي
                </button>
                <button
                  type="button"
                  onClick={() => onChangeGender('women')}
                  className={`px-4 py-1.5 text-sm font-bold rounded-md transition-colors cursor-pointer ${
                    gender === 'women'
                      ? 'bg-[#2f3a1c] text-[#efece4] shadow-xs'
                      : 'text-[#3c4234] hover:text-[#1f231b]'
                  }`}
                >
                  نسائي
                </button>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#2f3a1c]/10 text-sm">
                <div>
                  <span className="font-bold text-[#2f3a1c]">الخامة: </span>
                  <span className="text-[#4a4f44]">{category.fabricSpecAr}</span>
                </div>
                <div>
                  <span className="font-bold text-[#2f3a1c]">المقاسات المتاحة: </span>
                  <span dir="ltr" className="text-[#4a4f44] tabular-nums inline-block">
                    {category.sizesAr}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#2f3a1c]">درجة اللون:</span>
                  <span
                    className="inline-block w-4 h-4 rounded-full border border-black/20"
                    style={{ backgroundColor: product.hex }}
                  />
                  <span className="text-[#4a4f44]">{product.nameAr}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onContactClick(`استفسار منتج: ${product.nameAr} (${genderLabel})`)
                }
                data-contact-btn="true"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#4a5a2a] hover:bg-[#2f3a1c] text-[#efece4] font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>اطلب عرض سعر عبر واتساب</span>
              </a>
              <a
                href={BRAND_TEL_URL}
                onClick={() =>
                  onContactClick(`اتصال من نافذة المنتج: ${product.nameAr}`)
                }
                data-contact-btn="true"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#2f3a1c]/25 hover:bg-[#2f3a1c]/5 text-[#2f3a1c] font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  اتصال مباشر {BRAND_PHONE}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
