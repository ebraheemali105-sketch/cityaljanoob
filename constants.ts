import { Equipment, Labor, CompanyInfo, SocialLink } from './types';

export const COMPANY_INFO: CompanyInfo = {
  name: "شركة الأساسات المتينة",
  phone: "966500000000", // Replace with real number
  email: "info@alasasat.com",
  address: "الرياض، المملكة العربية السعودية"
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'whatsapp', url: `https://wa.me/${COMPANY_INFO.phone}` },
  { platform: 'facebook', url: '#' },
  { platform: 'twitter', url: '#' },
  { platform: 'instagram', url: '#' },
  { platform: 'linkedin', url: '#' },
];

export const HERO_IMAGES = [
  "https://picsum.photos/seed/excavator/1920/1080",
  "https://picsum.photos/seed/construction/1920/1080",
  "https://picsum.photos/seed/crane/1920/1080",
  "https://picsum.photos/seed/bulldozer/1920/1080",
];

export const EQUIPMENT_LIST: Equipment[] = [
  {
    id: 1,
    titleAr: "حفار هيدروليكي",
    titleEn: "Hydraulic Excavator",
    descriptionAr: "حفار عالي الكفاءة للأعمال الشاقة والحفر العميق.",
    descriptionEn: "High efficiency excavator for heavy duty and deep digging.",
    image: "https://picsum.photos/seed/equip1/600/400"
  },
  {
    id: 2,
    titleAr: "رافعة شوكية",
    titleEn: "Forklift",
    descriptionAr: "رافعة شوكية متعددة الاستخدامات للمستودعات والمواقع.",
    descriptionEn: "Versatile forklift for warehouses and construction sites.",
    image: "https://picsum.photos/seed/equip2/600/400"
  },
  {
    id: 3,
    titleAr: "جرافة (بلدوزر)",
    titleEn: "Bulldozer",
    descriptionAr: "جرافة قوية لتسوية الأرض ونقل التربة.",
    descriptionEn: "Powerful bulldozer for land leveling and soil moving.",
    image: "https://picsum.photos/seed/equip3/600/400"
  },
  {
    id: 4,
    titleAr: "شاحنة قلابة",
    titleEn: "Dump Truck",
    descriptionAr: "شاحنة نقل ثقيل لنقل المواد والردميات.",
    descriptionEn: "Heavy transport truck for materials and debris.",
    image: "https://picsum.photos/seed/equip4/600/400"
  },
  {
    id: 5,
    titleAr: "كرين (رافعة)",
    titleEn: "Mobile Crane",
    descriptionAr: "رافعة متنقلة لرفع الأحمال الثقيلة لارتفاعات عالية.",
    descriptionEn: "Mobile crane for lifting heavy loads to high altitudes.",
    image: "https://picsum.photos/seed/equip5/600/400"
  },
  {
    id: 6,
    titleAr: "مدحلة طرق",
    titleEn: "Road Roller",
    descriptionAr: "معدة لرص التربة والاسفلت بدقة عالية.",
    descriptionEn: "Equipment for compacting soil and asphalt with high precision.",
    image: "https://picsum.photos/seed/equip6/600/400"
  }
];

export const LABOR_LIST: Labor[] = [
  { id: 1, title: "مهندس مدني", image: "https://picsum.photos/seed/engineer/400/500" },
  { id: 2, title: "عامل بناء", image: "https://picsum.photos/seed/builder/400/500" },
  { id: 3, title: "كهربائي", image: "https://picsum.photos/seed/electrician/400/500" },
  { id: 4, title: "سباك", image: "https://picsum.photos/seed/plumber/400/500" },
  { id: 5, title: "لحام", image: "https://picsum.photos/seed/welder/400/500" },
  { id: 6, title: "نجار مسلح", image: "https://picsum.photos/seed/carpenter/400/500" },
];