export interface Equipment {
  id: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
}

export interface Labor {
  id: number;
  title: string;
  image: string;
}

export interface CompanyInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface SocialLink {
  platform: 'whatsapp' | 'facebook' | 'twitter' | 'instagram' | 'linkedin';
  url: string;
}