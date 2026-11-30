export type GarmentType =
  | 'polo'
  | 'round'
  | 'shirt'
  | 'cap'
  | 'chef'
  | 'coverall'
  | 'vest'
  | 'trouser';

export type GenderTab = 'men' | 'women';
export type ProductGenderScope = 'both' | 'men' | 'women';

export interface ProductItem {
  id: string;
  nameAr: string;
  descriptionAr?: string;
  price?: string;
  colorsText?: string;
  imageUrl?: string;
  visible?: boolean;
  sortOrder?: number;
  genderScope?: ProductGenderScope;
  hex: string;
  shadeHex: string;
  stitchHex: string;
  buttonHex: string;
  pipingHex?: string;
  isDark: boolean;
}

export function deriveColorVariants(hex: string): {
  hex: string;
  shadeHex: string;
  stitchHex: string;
  buttonHex: string;
  isDark: boolean;
} {
  const clean = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : '#4a5a2a';
  const r = parseInt(clean.slice(1, 3), 16);
  const g = parseInt(clean.slice(3, 5), 16);
  const b = parseInt(clean.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const isDark = luminance < 0.52;

  const shift = (c: number, delta: number) =>
    Math.max(0, Math.min(255, Math.round(c + delta)))
      .toString(16)
      .padStart(2, '0');

  const shadeHex = `#${shift(r, -24)}${shift(g, -24)}${shift(b, -24)}`;
  const stitchHex = isDark
    ? `#${shift(r, 34)}${shift(g, 34)}${shift(b, 34)}`
    : `#${shift(r, -42)}${shift(g, -42)}${shift(b, -42)}`;
  const buttonHex = isDark
    ? `#${shift(r, -16)}${shift(g, -16)}${shift(b, -16)}`
    : `#${shift(r, -65)}${shift(g, -65)}${shift(b, -65)}`;

  return { hex: clean, shadeHex, stitchHex, buttonHex, isDark };
}

export type WallVariant = 'concrete-grey' | 'olive-green' | 'dark-green-grey';
export type RailType = 'wood' | 'metal';

export interface CategoryItem {
  slug: string;
  nameAr: string;
  subtitleAr: string;
  shortSubtitleAr: string;
  seoTitleAr: string;
  seoDescAr: string;
  fabricSpecAr: string;
  sizesAr: string;
  specificFilterLabel: string;
  garmentType: GarmentType;
  wallVariant: WallVariant;
  railType: RailType;
  heroImage: string;
  products: ProductItem[];
}

export const BRAND_PHONE = '01094277093';
export const BRAND_WHATSAPP_URL = 'https://wa.me/201094277093';

export const HERO_IMAGES = {
  atelier: '/src/assets/images/hero_uniform_atelier_1796043845851.jpg',
  corporate: '/src/assets/images/hero_corporate_workwear_1796043845485.jpg',
  industrial: '/src/assets/images/hero_chef_industrial_1796043846918.jpg',
};

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'polo-shirts',
    nameAr: 'تيشيرتات بولو',
    subtitleAr: 'تصميم عملي بياقة متماسكة وخامة بيكيه مريحة للاستخدام اليومي للشركات والفرق الميدانية.',
    shortSubtitleAr: 'تشكيلة بولو بيكيه قطن ثابت الألوان · ٨ درجات للشركات والمصانع',
    seoTitleAr: 'تيشيرتات بولو موحدة | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'تشكيلة تيشيرتات بولو لليونيفورم بألوان عنابي، أخضر غامق، بيج، رمادي، أزرق، أسود، رصاصي وخاكي زيتي بخامات قطن بيكيه عالية الجودة.',
    fabricSpecAr: 'قطن بيكيه ٢٢٠ جم/م² معالج ضد الانكماش وثبات ألوان عالي',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'بولو',
    garmentType: 'polo',
    wallVariant: 'concrete-grey',
    railType: 'wood',
    heroImage: HERO_IMAGES.atelier,
    products: [
      {
        id: 'polo-burgundy',
        nameAr: 'بولو عنابي',
        hex: '#6b1f2b',
        shadeHex: '#52151f',
        stitchHex: '#8d3a47',
        buttonHex: '#2f1418',
        isDark: true,
      },
      {
        id: 'polo-dark-green',
        nameAr: 'بولو أخضر غامق',
        hex: '#1e3a26',
        shadeHex: '#132819',
        stitchHex: '#3b5c44',
        buttonHex: '#102015',
        isDark: true,
      },
      {
        id: 'polo-beige',
        nameAr: 'بولو بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#7d6e54',
        isDark: false,
      },
      {
        id: 'polo-grey',
        nameAr: 'بولو رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#464946',
        isDark: false,
      },
      {
        id: 'polo-blue',
        nameAr: 'بولو أزرق',
        hex: '#265388',
        shadeHex: '#1a3c65',
        stitchHex: '#4b78ad',
        buttonHex: '#122945',
        isDark: true,
      },
      {
        id: 'polo-black',
        nameAr: 'بولو أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#353836',
        isDark: true,
      },
      {
        id: 'polo-slate',
        nameAr: 'بولو رصاصي',
        hex: '#5c6063',
        shadeHex: '#46494c',
        stitchHex: '#7b8084',
        buttonHex: '#323537',
        isDark: true,
      },
      {
        id: 'polo-olive-khaki',
        nameAr: 'بولو خاكي زيتي',
        hex: '#575f39',
        shadeHex: '#414828',
        stitchHex: '#788156',
        buttonHex: '#2c311a',
        isDark: true,
      },
    ],
  },
  {
    slug: 'round-neck-tshirts',
    nameAr: 'تيشيرتات راوند',
    subtitleAr: 'تيشيرتات قطنية مرنة برقبة دائرية مريحة مثالية للمصانع والفعاليات وفرق التشغيل.',
    shortSubtitleAr: 'قطن جيرسي ممشط ١٠٠٪ مريح ومرن للاستخدام اليومي والتشغيل',
    seoTitleAr: 'تيشيرتات راوند موحدة | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'تيشيرتات راوند قطنية عالية التحمل لليونيفورم بألوان متعددة: عنابي، أخضر غامق، أوف وايت، رمادي غامق، أزرق نيلي، أسود، رمادي وأخضر زيتي.',
    fabricSpecAr: 'جيرسي قطن ١٠٠٪ ممشط ١٩٠ جم/م² ناعم التهوية',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'راوند',
    garmentType: 'round',
    wallVariant: 'olive-green',
    railType: 'metal',
    heroImage: HERO_IMAGES.atelier,
    products: [
      {
        id: 'round-burgundy',
        nameAr: 'راوند عنابي',
        hex: '#6b1f2b',
        shadeHex: '#52151f',
        stitchHex: '#8d3a47',
        buttonHex: '#52151f',
        isDark: true,
      },
      {
        id: 'round-dark-green',
        nameAr: 'أخضر غامق',
        hex: '#1e3a26',
        shadeHex: '#132819',
        stitchHex: '#3b5c44',
        buttonHex: '#132819',
        isDark: true,
      },
      {
        id: 'round-offwhite',
        nameAr: 'أوف وايت',
        hex: '#f2eee3',
        shadeHex: '#dcd6c6',
        stitchHex: '#b9b19f',
        buttonHex: '#b9b19f',
        isDark: false,
      },
      {
        id: 'round-dark-grey',
        nameAr: 'رمادي غامق',
        hex: '#3b3e40',
        shadeHex: '#282a2c',
        stitchHex: '#5f6366',
        buttonHex: '#282a2c',
        isDark: true,
      },
      {
        id: 'round-indigo',
        nameAr: 'أزرق نيلي',
        hex: '#203663',
        shadeHex: '#152547',
        stitchHex: '#455f94',
        buttonHex: '#152547',
        isDark: true,
      },
      {
        id: 'round-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#121413',
        isDark: true,
      },
      {
        id: 'round-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#5b5e5b',
        isDark: false,
      },
      {
        id: 'round-olive',
        nameAr: 'أخضر زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#34411c',
        isDark: true,
      },
    ],
  },
  {
    slug: 'shirts',
    nameAr: 'قمصان',
    subtitleAr: 'قمصان عمل رسمية وتنفيذية بقصات متقنة تناسب الإدارات والاستقبال والضيافة.',
    shortSubtitleAr: 'قمصان أوكسفورد رسمية وتنفيذية للإدارات والاستقبال والضيافة',
    seoTitleAr: 'قمصان يونيفورم رسمية وميدانية | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'قمصان يونيفورم بألوان زيتي، أزرق سماوي، رمادي غامق، أبيض، كحلي، أسود، بيج ورمادي فاتح بقصات رجالي ونسائي.',
    fabricSpecAr: 'بويل أوكسفورد مخلوط (٦٥٪ قطن / ٣٥٪ بوليستر) سهل الكي',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'قميص',
    garmentType: 'shirt',
    wallVariant: 'dark-green-grey',
    railType: 'wood',
    heroImage: HERO_IMAGES.corporate,
    products: [
      {
        id: 'shirt-olive',
        nameAr: 'قميص زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#252e14',
        isDark: true,
      },
      {
        id: 'shirt-sky-blue',
        nameAr: 'أزرق سماوي',
        hex: '#7fa8cc',
        shadeHex: '#628db4',
        stitchHex: '#4e7599',
        buttonHex: '#dce6ef',
        isDark: false,
      },
      {
        id: 'shirt-dark-grey',
        nameAr: 'رمادي غامق',
        hex: '#3b3e40',
        shadeHex: '#282a2c',
        stitchHex: '#5f6366',
        buttonHex: '#212325',
        isDark: true,
      },
      {
        id: 'shirt-white',
        nameAr: 'أبيض',
        hex: '#f8f8f6',
        shadeHex: '#e2e1dc',
        stitchHex: '#c2c0b9',
        buttonHex: '#dcdbd5',
        isDark: false,
      },
      {
        id: 'shirt-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#0f1624',
        isDark: true,
      },
      {
        id: 'shirt-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#2c2f2d',
        isDark: true,
      },
      {
        id: 'shirt-beige',
        nameAr: 'بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#7d6e54',
        isDark: false,
      },
      {
        id: 'shirt-light-grey',
        nameAr: 'رمادي فاتح',
        hex: '#c7c9c5',
        shadeHex: '#adafae',
        stitchHex: '#8d8f8b',
        buttonHex: '#7a7c78',
        isDark: false,
      },
    ],
  },
  {
    slug: 'caps',
    nameAr: 'كابات',
    subtitleAr: 'كابات تويل متماسكة من ٦ ألواح مثالية لتطريز شعارات الشركات وفرق التوزيع.',
    shortSubtitleAr: 'كابات تويل ٦ ألواح مجهزة للتطريز الاحترافي لشعارات الشركات',
    seoTitleAr: 'كابات يونيفورم قابلة للتطريز | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'كابات موحدة للعمل والترويج بألوان بيج، أسود، كحلي، زيتي، رمادي غامق، عنابي، أبيض ورمادي من خامة تويل قطنية.',
    fabricSpecAr: 'تويل قطن ١٠٠٪ ثقيل الوزن ٢٨٠ جم/م² مع إبزيم ضبط معدني',
    sizesAr: 'مقاس موحد قابل للتعديل',
    specificFilterLabel: 'كاب',
    garmentType: 'cap',
    wallVariant: 'concrete-grey',
    railType: 'metal',
    heroImage: HERO_IMAGES.corporate,
    products: [
      {
        id: 'cap-beige',
        nameAr: 'كاب بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#beae91',
        isDark: false,
      },
      {
        id: 'cap-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#2e312f',
        isDark: true,
      },
      {
        id: 'cap-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#121b2b',
        isDark: true,
      },
      {
        id: 'cap-olive',
        nameAr: 'زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#34411c',
        isDark: true,
      },
      {
        id: 'cap-dark-grey',
        nameAr: 'رمادي غامق',
        hex: '#3b3e40',
        shadeHex: '#282a2c',
        stitchHex: '#5f6366',
        buttonHex: '#282a2c',
        isDark: true,
      },
      {
        id: 'cap-burgundy',
        nameAr: 'عنابي',
        hex: '#6b1f2b',
        shadeHex: '#52151f',
        stitchHex: '#8d3a47',
        buttonHex: '#52151f',
        isDark: true,
      },
      {
        id: 'cap-white',
        nameAr: 'أبيض',
        hex: '#f8f8f6',
        shadeHex: '#e2e1dc',
        stitchHex: '#c2c0b9',
        buttonHex: '#e2e1dc',
        isDark: false,
      },
      {
        id: 'cap-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#737673',
        isDark: false,
      },
    ],
  },
  {
    slug: 'chef-jackets',
    nameAr: 'جواكيت الشيف',
    subtitleAr: 'جواكيت مطابخ احترافية مزدوجة الصدر مقاومة للحرارة والبقع لمطاعم وفنادق الدرجة الأولى.',
    shortSubtitleAr: 'جواكيت مطابخ وفنادق مزدوجة الصدر مقاومة للحرارة والغسيل',
    seoTitleAr: 'جواكيت الشيف والضيافة | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'جواكيت شيف احترافية بألوان أبيض، زيتي، أسود، رمادي، رمادي غامق، بيج، أبيض بيبايب وكحلي بخامات جابردين عالية التحمل.',
    fabricSpecAr: 'جابردين مخلوط ٢٣٥ جم/م² مقاوم للحرارة والغسيل المتكرر',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'جاكيت',
    garmentType: 'chef',
    wallVariant: 'dark-green-grey',
    railType: 'metal',
    heroImage: HERO_IMAGES.industrial,
    products: [
      {
        id: 'chef-white',
        nameAr: 'أبيض',
        hex: '#f8f8f6',
        shadeHex: '#e2e1dc',
        stitchHex: '#c2c0b9',
        buttonHex: '#2d302e',
        isDark: false,
      },
      {
        id: 'chef-olive',
        nameAr: 'زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#1f2612',
        isDark: true,
      },
      {
        id: 'chef-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#3e4240',
        isDark: true,
      },
      {
        id: 'chef-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#2b2d2b',
        isDark: false,
      },
      {
        id: 'chef-dark-grey',
        nameAr: 'رمادي غامق',
        hex: '#3b3e40',
        shadeHex: '#282a2c',
        stitchHex: '#5f6366',
        buttonHex: '#1c1e20',
        isDark: true,
      },
      {
        id: 'chef-beige',
        nameAr: 'بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#4b4030',
        isDark: false,
      },
      {
        id: 'chef-white-piping',
        nameAr: 'أبيض بيبايب',
        hex: '#f8f8f6',
        shadeHex: '#e2e1dc',
        stitchHex: '#c2c0b9',
        buttonHex: '#1f2120',
        pipingHex: '#1f2120',
        isDark: false,
      },
      {
        id: 'chef-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#0f1624',
        isDark: true,
      },
    ],
  },
  {
    slug: 'coveralls',
    nameAr: 'الأفرول',
    subtitleAr: 'أفرولات حماية وتشغيل صناعي بخياطة ثلاثية معززة وجيوب متعددة للمصانع والورش.',
    shortSubtitleAr: 'أفرولات حماية وتشغيل صناعي بخياطة معززة لمواقع العمل',
    seoTitleAr: 'الأفرول الصناعي والمهني | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'أفرول عمل صناعي متين بألوان بيج، كحلي، رمادي، زيتي، أسود، أزرق، عنابي ورمادي غامق لمواقع العمل والمصانع.',
    fabricSpecAr: 'تويل ثقيل ٢٦٠ جم/م² بخياطة مزدوجة وسوستة معدنية مخفية',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'أفرول',
    garmentType: 'coverall',
    wallVariant: 'olive-green',
    railType: 'metal',
    heroImage: HERO_IMAGES.industrial,
    products: [
      {
        id: 'coverall-beige',
        nameAr: 'أفرول بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#6e5f46',
        isDark: false,
      },
      {
        id: 'coverall-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#0f1624',
        isDark: true,
      },
      {
        id: 'coverall-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#464946',
        isDark: false,
      },
      {
        id: 'coverall-olive',
        nameAr: 'زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#252e14',
        isDark: true,
      },
      {
        id: 'coverall-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#353836',
        isDark: true,
      },
      {
        id: 'coverall-blue',
        nameAr: 'أزرق',
        hex: '#265388',
        shadeHex: '#1a3c65',
        stitchHex: '#4b78ad',
        buttonHex: '#122945',
        isDark: true,
      },
      {
        id: 'coverall-burgundy',
        nameAr: 'عنابي',
        hex: '#6b1f2b',
        shadeHex: '#52151f',
        stitchHex: '#8d3a47',
        buttonHex: '#3a0d14',
        isDark: true,
      },
      {
        id: 'coverall-dark-grey',
        nameAr: 'رمادي غامق',
        hex: '#3b3e40',
        shadeHex: '#282a2c',
        stitchHex: '#5f6366',
        buttonHex: '#212325',
        isDark: true,
      },
    ],
  },
  {
    slug: 'vests',
    nameAr: 'الفيستات',
    subtitleAr: 'فيستات عملية متعددة الجيوب لفرق الإشراف واللوجستيات والأمن والعمل الميداني.',
    shortSubtitleAr: 'فيستات إشراف ولوجستيات متعددة الجيوب بخامات مقاومة للتمزق',
    seoTitleAr: 'الفيستات العملية والميدانية | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'فيستات يونيفورم متعددة الجيوب بألوان خاكي، أسود، رمادي، كحلي، بيج، رمادي فاتح، عنابي وأخضر.',
    fabricSpecAr: 'ريستوب/تويل متين ٢٤٥ جم/م² مقاوم للتمزق مع سحاب أمامي كامل',
    sizesAr: 'S · M · L · XL · 2XL · 3XL',
    specificFilterLabel: 'فيست',
    garmentType: 'vest',
    wallVariant: 'concrete-grey',
    railType: 'wood',
    heroImage: HERO_IMAGES.corporate,
    products: [
      {
        id: 'vest-khaki',
        nameAr: 'فيست خاكي',
        hex: '#9a8d69',
        shadeHex: '#7d714f',
        stitchHex: '#63593d',
        buttonHex: '#524931',
        isDark: false,
      },
      {
        id: 'vest-black',
        nameAr: 'أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#353836',
        isDark: true,
      },
      {
        id: 'vest-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#464946',
        isDark: false,
      },
      {
        id: 'vest-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#0f1624',
        isDark: true,
      },
      {
        id: 'vest-beige',
        nameAr: 'بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#7d6e54',
        isDark: false,
      },
      {
        id: 'vest-light-grey',
        nameAr: 'رمادي فاتح',
        hex: '#c7c9c5',
        shadeHex: '#adafae',
        stitchHex: '#8d8f8b',
        buttonHex: '#7a7c78',
        isDark: false,
      },
      {
        id: 'vest-burgundy',
        nameAr: 'عنابي',
        hex: '#6b1f2b',
        shadeHex: '#52151f',
        stitchHex: '#8d3a47',
        buttonHex: '#3a0d14',
        isDark: true,
      },
      {
        id: 'vest-green',
        nameAr: 'أخضر',
        hex: '#2e5d38',
        shadeHex: '#1f4427',
        stitchHex: '#4d7f58',
        buttonHex: '#18331e',
        isDark: true,
      },
    ],
  },
  {
    slug: 'trousers',
    nameAr: 'البناطيل',
    subtitleAr: 'بناطيل عمل وتوينو مريحة بقصات عملية وخياطة معززة تتحمل الحركة طوال اليوم.',
    shortSubtitleAr: 'بناطيل عمل وجابردين مريحة بخياطة معززة تتحمل التشغيل اليومي',
    seoTitleAr: 'بناطيل اليونيفورم والعمل | يونيفورم ستيب — Uniform Step',
    seoDescAr: 'بناطيل يونيفورم عملية للعمل والضيافة بألوان أسود، كحلي، رمادي، زيتي، بيج، رمادي فاتح، رصاصي وبني غامق.',
    fabricSpecAr: 'جابردين وتويل مخلوط ٢٥٠ جم/م² بمرونة مريحة وحلقات حزام مقواة',
    sizesAr: '30 · 32 · 34 · 36 · 38 · 40 · 42 · 44',
    specificFilterLabel: 'بنطلون',
    garmentType: 'trouser',
    wallVariant: 'dark-green-grey',
    railType: 'wood',
    heroImage: HERO_IMAGES.atelier,
    products: [
      {
        id: 'trouser-black',
        nameAr: 'بنطلون أسود',
        hex: '#1f2120',
        shadeHex: '#121413',
        stitchHex: '#4a4d4b',
        buttonHex: '#353836',
        isDark: true,
      },
      {
        id: 'trouser-navy',
        nameAr: 'كحلي',
        hex: '#1c283e',
        shadeHex: '#121b2b',
        stitchHex: '#3f5172',
        buttonHex: '#0f1624',
        isDark: true,
      },
      {
        id: 'trouser-grey',
        nameAr: 'رمادي',
        hex: '#8e918e',
        shadeHex: '#737673',
        stitchHex: '#5b5e5b',
        buttonHex: '#464946',
        isDark: false,
      },
      {
        id: 'trouser-olive',
        nameAr: 'زيتي',
        hex: '#4a5a2a',
        shadeHex: '#34411c',
        stitchHex: '#6c7e47',
        buttonHex: '#252e14',
        isDark: true,
      },
      {
        id: 'trouser-beige',
        nameAr: 'بيج',
        hex: '#d5c6ac',
        shadeHex: '#beae91',
        stitchHex: '#9e8e72',
        buttonHex: '#7d6e54',
        isDark: false,
      },
      {
        id: 'trouser-light-grey',
        nameAr: 'رمادي فاتح',
        hex: '#c7c9c5',
        shadeHex: '#adafae',
        stitchHex: '#8d8f8b',
        buttonHex: '#7a7c78',
        isDark: false,
      },
      {
        id: 'trouser-slate',
        nameAr: 'رصاصي',
        hex: '#5c6063',
        shadeHex: '#46494c',
        stitchHex: '#7b8084',
        buttonHex: '#323537',
        isDark: true,
      },
      {
        id: 'trouser-dark-brown',
        nameAr: 'بني غامق',
        hex: '#422e24',
        shadeHex: '#2e1f18',
        stitchHex: '#664c3f',
        buttonHex: '#241812',
        isDark: true,
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
