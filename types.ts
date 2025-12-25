export type WeightOption = '250g' | '500g' | '1kg';

export interface Product {
  id: string;
  name: string;
  category: 'Non-Veg Pickles' | 'Veg Pickles' | 'Sweets' | 'NV Dry Items' | 'Hot Items';
  pricePerKg: number;
  image: string;
}

export interface CartItem extends Product {
  uniqueId: string; // id + weight
  selectedWeight: WeightOption;
  calculatedPrice: number;
}
