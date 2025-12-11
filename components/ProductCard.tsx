import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-lg transition-all border border-gray-100 group flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <button className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-md translate-y-10 group-hover:translate-y-0 transition-transform text-gray-800 hover:text-primary">
            <ShoppingCart size={18} />
        </button>
      </div>

      <div className="flex-1 flex flex-col">
          <div className="text-xs text-gray-400 mb-1">{product.category}</div>
          <h3 className="text-gray-900 font-semibold text-sm md:text-base leading-tight mb-2 line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400">
                <Star size={14} fill="currentColor" />
                <span className="text-xs text-gray-500 ml-1 font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-gray-400 ml-2">({product.reviews})</span>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <div>
                <span className="text-lg font-bold text-gray-900">${product.price}</span>
                {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through ml-2">${product.originalPrice}</span>
                )}
            </div>
            <button className="sm:hidden bg-gray-100 p-1.5 rounded-lg text-primary">
                <ShoppingCart size={16} />
            </button>
          </div>
      </div>
    </div>
  );
};

export default ProductCard;
