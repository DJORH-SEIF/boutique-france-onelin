
import React from 'react';
import { Product } from '../types.ts';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const discount = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-pink-100 flex flex-col h-full"
      onClick={() => onSelect(product)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
          -{discount}%
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-pink-400 text-[10px] uppercase tracking-widest font-bold mb-1">
          {product.category}
        </span>
        <h3 className="text-gray-800 font-semibold text-sm mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-gray-400 line-through text-xs font-medium">
              {product.originalPrice.toFixed(2)}€
            </span>
            <span className="text-pink-600 text-lg font-bold">
              {product.salePrice.toFixed(2)}€
            </span>
          </div>
          <button className="bg-pink-100 hover:bg-pink-500 hover:text-white text-pink-600 p-2 rounded-xl transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
