
import { Product } from './types.ts';

const getImg = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=800`;

// مساعد لتوليد صور عشوائية فخمة لكل فئة
const stitchImages = [
  'photo-1594736797933-d0501ba2fe65', 'photo-1602734846297-9299fc2d4703', 
  'photo-1566576721346-d4a3b4eaad55', 'photo-1555685812-4b943f1cb0eb', 
  'photo-1591115765373-520b7a4279b3'
];
const jewelryImages = [
  'photo-1599643478518-a784e5dc4c8f', 'photo-1611085510594-7126868677f5', 
  'photo-1515562141207-7a88fb7ce338', 'photo-1635767798638-3e25273a8236',
  'photo-1605100804763-247f67b3557e', 'photo-1589128777073-263566ae5e4d', 
  'photo-1603561591411-071c4f71a21d', 'photo-1611591437281-460bfbe1220a',
  'photo-1573408302355-4e0b7cb9345c', 'photo-1535303311164-664fc9ec6532',
  'photo-1617038220319-276d3cfab638', 'photo-1598560912015-f50f95acc593'
];
const caseImages = [
  'photo-1603313011101-316f26a1937a', 'photo-1541807084-5c52b6b3adef', 
  'photo-1616348436168-de43ad0db179', 'photo-1523275335684-37898b6baf30'
];
const watchImages = [
  'photo-1524592094714-0f0654e20314', 'photo-1524805444758-089113d48a6d', 
  'photo-1542496658-e33a6d0d50f6', 'photo-1508057198894-247b23fe5adc'
];

export const PRODUCTS: Product[] = [
  // --- 1. Peluches Stitch (40 items) ---
  ...Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    name: `Stitch Peluche Douceur Rose Premium n°${i + 1}`,
    category: 'Stitch' as const,
    originalPrice: 29.00,
    salePrice: 8.90,
    image: getImg(stitchImages[i % stitchImages.length]),
    description: "La peluche préférée des filles, version ultra douce et luxe."
  })),

  // --- 2. Bijoux - Colliers, Bagues, Bracelets (100 items) ---
  ...Array.from({ length: 100 }, (_, i) => ({
    id: i + 41,
    name: i % 3 === 0 ? `Collier Chaîne Or 18K Luxury Edition ${i}` : i % 3 === 1 ? `Bague Diamant de Rosée Royale ${i}` : `Bracelet Maillons d'Or Fin ${i}`,
    category: 'Bijoux' as const,
    originalPrice: 95.00,
    salePrice: 9.50,
    image: getImg(jewelryImages[i % jewelryImages.length]),
    description: "Un éclat incomparable pour sublimer votre élégance quotidienne."
  })),

  // --- 3. Coques de Téléphones (30 items) ---
  ...Array.from({ length: 30 }, (_, i) => ({
    id: i + 141,
    name: `Coque iPhone Chic Rose Paillettes ${i + 1}`,
    category: 'Coques' as const,
    originalPrice: 22.00,
    salePrice: 4.90,
    image: getImg(caseImages[i % caseImages.length]),
    description: "Protection stylée et robuste pour votre smartphone."
  })),

  // --- 4. Montres (20 items) ---
  ...Array.from({ length: 20 }, (_, i) => ({
    id: i + 171,
    name: `Montre Quartz Rose Gold Prestige ${i + 1}`,
    category: 'Montres' as const,
    originalPrice: 149.00,
    salePrice: 9.95,
    image: getImg(watchImages[i % watchImages.length]),
    description: "L'accessoire indispensable pour une ponctualité raffinée."
  })),

  // --- 5. iPhones à moitié prix (10 items) ---
  {
    id: 191,
    name: "iPhone 17 Pro Max - Titanium Rose",
    category: 'iPhone' as const,
    originalPrice: 1699.00,
    salePrice: 849.50,
    image: getImg('photo-1616348436168-de43ad0db179'),
    description: "La nouvelle génération Apple à un prix imbattable."
  },
  {
    id: 192,
    name: "iPhone 13 Pro Max Or",
    category: 'iPhone' as const,
    originalPrice: 1199.00,
    salePrice: 599.50,
    image: getImg('photo-1632661674596-df8be070a5c5'),
    description: "Un appareil photo révolutionnaire à moitié prix."
  },
  {
    id: 193,
    name: "iPhone 13 Pro Alpine Blue",
    category: 'iPhone' as const,
    originalPrice: 1099.00,
    salePrice: 549.50,
    image: getImg('photo-1611186871348-b1ec696e52c9'),
    description: "Élégance et performance réunies."
  },
  {
    id: 194,
    name: "iPhone 11 Crystal Purple",
    category: 'iPhone' as const,
    originalPrice: 499.00,
    salePrice: 249.50,
    image: getImg('photo-1591337676887-a217a6970a8a'),
    description: "Le classique indémodable à prix réduit."
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 195,
    name: `iPhone Exclusive Edition Refurbished ${i + 1}`,
    category: 'iPhone' as const,
    originalPrice: 800.00,
    salePrice: 400.00,
    image: getImg('photo-1556656793-062ff9878273'),
    description: "Produit certifié Apple à -50%."
  }))
];
