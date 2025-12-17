import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AIChat from './components/AIChat';
import { SHOES } from './constants';
import { Shoe, CartItem } from './types';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const addToCart = (shoe: Shoe) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === shoe.id);
      if (existing) {
        return prev.map(item => 
          item.id === shoe.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { ...shoe, quantity: 1, size: 9 }]; // Default size 9 for demo
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const categories = ['All', ...Array.from(new Set(SHOES.map(s => s.category)))];

  const filteredShoes = selectedCategory === 'All' 
    ? SHOES 
    : SHOES.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        onChatClick={() => setIsChatOpen(true)}
      />

      <Hero />

      <main id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4 md:mb-0">
            Latest Collection
          </h2>
          
          <div className="flex overflow-x-auto pb-2 space-x-2 md:pb-0 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
          {filteredShoes.map(shoe => (
            <ProductCard 
              key={shoe.id} 
              shoe={shoe} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
        
        {filteredShoes.length === 0 && (
           <div className="text-center py-20">
               <p className="text-gray-500 text-lg">No shoes found in this category.</p>
           </div>
        )}

      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter text-gray-900">
             Sole<span className="text-indigo-600">Mates</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 SoleMates Inc. All rights reserved. Powered by React & Gemini.
          </p>
          <div className="flex space-x-6 text-gray-400">
             <a href="#" className="hover:text-gray-600">Privacy</a>
             <a href="#" className="hover:text-gray-600">Terms</a>
             <a href="#" className="hover:text-gray-600">Social</a>
          </div>
        </div>
      </footer>

      {/* Drawers */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemoveItem={removeFromCart} 
      />
      
      <AIChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />

    </div>
  );
}

export default App;
