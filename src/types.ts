export type Category = 
  | 'Saç Bakımı'
  | 'Cilt Bakımı'
  | 'Güneş Kremleri'
  | 'Makyaj'
  | 'Ağız Bakımı'
  | 'Deodorant ve Vücut Bakımı'
  | 'Kadın Hijyeni'
  | 'Bebek Bakımı'
  | 'Vitamin ve Takviyeler'
  | 'Parfüm'
  | 'Erkek Bakımı'
  | 'Kore Kozmetiği'
  | 'Kişisel Bakım';

export interface Brand {
  id: string;
  name: string;
  category: Category;
  crueltyFree: boolean;
  vegan: boolean;
  boycott: boolean;
  parentCompany?: string;
  ethicalScore: number;
  sustainable: boolean; // added based on requirements for badges
  alternatives: string[]; // names of alternative brands
  description?: string;
  logoUrl?: string;
}
