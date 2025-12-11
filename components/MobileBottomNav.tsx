import React from 'react';
import { Home, Grid, Heart, User, ShoppingBag } from 'lucide-react';

const MobileBottomNav: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 sm:hidden z-50 flex justify-between items-center text-xs font-medium text-gray-500 shadow-lg">
      <button className="flex flex-col items-center space-y-1 text-primary">
        <Home size={22} />
        <span>Home</span>
      </button>
      <button className="flex flex-col items-center space-y-1 hover:text-primary transition-colors">
        <Grid size={22} />
        <span>Category</span>
      </button>
      <button className="flex flex-col items-center space-y-1 hover:text-primary transition-colors relative">
        <ShoppingBag size={22} />
        <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-3 h-3 rounded-full flex items-center justify-center">2</span>
        <span>Cart</span>
      </button>
      <button className="flex flex-col items-center space-y-1 hover:text-primary transition-colors">
        <Heart size={22} />
        <span>Wishlist</span>
      </button>
      <button className="flex flex-col items-center space-y-1 hover:text-primary transition-colors">
        <User size={22} />
        <span>Account</span>
      </button>
    </div>
  );
};

export default MobileBottomNav;
