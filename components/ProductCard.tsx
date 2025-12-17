import React from 'react';
import { Plus } from 'lucide-react';
import { Shoe } from '../types';

interface ProductCardProps {
  shoe: Shoe;
  onAddToCart: (shoe: Shoe) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ shoe, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-100 xl:aspect-w-7 xl:aspect-h-8 relative">
        <img
          src={shoe.image}
          alt={shoe.name}
          className="h-64 w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/90 text-gray-800 shadow-sm backdrop-blur-sm">
                {shoe.category}
            </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-sm font-medium text-gray-500">{shoe.brand}</h3>
        <h2 className="mt-1 text-lg font-bold text-gray-900 line-clamp-1">{shoe.name}</h2>
        <p className="mt-2 text-sm text-gray-500 line-clamp-2 flex-1">{shoe.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-gray-900">${shoe.price}</p>
          
          <button
            onClick={() => onAddToCart(shoe)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 text-white hover:bg-indigo-600 transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            aria-label="Add to cart"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
