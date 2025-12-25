import React, { useState } from 'react';
import { Product, WeightOption } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, weight: WeightOption) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [weight, setWeight] = useState<WeightOption>('500g');

  const getPrice = (w: WeightOption) => {
    switch (w) {
      case '250g': return product.pricePerKg * 0.25;
      case '500g': return product.pricePerKg * 0.5;
      case '1kg': return product.pricePerKg;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-0 right-0 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
          ₹{product.pricePerKg}/kg
        </div>
      </div>
      
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-serif font-bold text-lg text-gray-800 mb-1">{product.name}</h3>
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">{product.category}</p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3 bg-brand-cream/50 p-2 rounded-lg">
            <span className="text-gray-700 text-sm font-medium">Quantity:</span>
            <select 
              value={weight} 
              onChange={(e) => setWeight(e.target.value as WeightOption)}
              className="bg-white border border-brand-yellow text-gray-700 text-sm rounded px-2 py-1 outline-none focus:ring-2 focus:ring-brand-yellow"
            >
              <option value="250g">250g</option>
              <option value="500g">500g</option>
              <option value="1kg">1 Kg</option>
            </select>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-brand-maroon">₹{getPrice(weight)}</span>
            <button 
              onClick={() => onAddToCart(product, weight)}
              className="bg-brand-red hover:bg-brand-maroon text-white text-sm font-bold px-4 py-2 rounded-full transition-colors flex items-center gap-2"
            >
              <span>Add</span>
              <i className="fa-solid fa-plus text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
