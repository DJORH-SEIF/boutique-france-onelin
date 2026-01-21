
export type Category = 'Stitch' | 'Bijoux' | 'Coques' | 'Montres' | 'iPhone';

export interface Product {
  id: number;
  name: string;
  category: Category;
  originalPrice: number;
  salePrice: number;
  image: string;
  description: string;
}

export interface CheckoutData {
  nom: string;
  prenom: string;
  wilaya: string;
  quartier: string;
  telephone: string;
  codePostal: string;
  numeroPorte: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  productName: string;
  price: string;
}
