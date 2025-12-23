export interface BorderItem {
  id: string;
  name: string;
  category: string;
  price: number;
  svgContent: string; // We will use SVG strings to simulate borders without external assets
  rarity?: 'common' | 'uncommon' | 'rare' | 'mythical';
}

export interface UserState {
  uploadedImage: string | null;
  selectedBorderId: string | null;
  points: number;
}

export type Language = 'en' | 'zh';