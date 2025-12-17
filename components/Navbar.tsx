import React from 'react';
import { ShoppingBag, Search, Sparkles, Menu } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onChatClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onChatClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex items-center">
            <button className="p-2 -ml-2 mr-2 md:hidden text-gray-600">
              <Menu className="h-6 w-6" />
            </button>
            <a href="#" className="text-2xl font-bold tracking-tighter text-gray-900 flex items-center gap-1">
              Sole<span className="text-indigo-600">Mates</span>
            </a>
            
            <div className="hidden md:flex ml-10 space-x-8">
              <a href="#new" className="text-gray-900 font-medium hover:text-indigo-600 transition-colors">New Arrivals</a>
              <a href="#men" className="text-gray-500 hover:text-gray-900 transition-colors">Men</a>
              <a href="#women" className="text-gray-500 hover:text-gray-900 transition-colors">Women</a>
              <a href="#sale" className="text-gray-500 hover:text-gray-900 transition-colors">Sale</a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors hidden sm:block">
              <Search className="h-5 w-5" />
            </button>

            <button 
              onClick={onChatClick}
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ask AI Stylist</span>
            </button>
            <button 
                onClick={onChatClick}
                className="sm:hidden p-2 text-indigo-600 hover:bg-indigo-50 rounded-full"
            >
                <Sparkles className="h-5 w-5" />
            </button>

            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-800 hover:text-indigo-600 transition-colors"
            >
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
