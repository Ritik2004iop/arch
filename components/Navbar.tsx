import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X, Sparkles } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../constants';

interface NavbarProps {
  onOpenAI: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAI }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold tracking-tighter text-gray-900">
              ARCH<span className="text-primary">BYTES</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex sm:space-x-8">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-500 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
             <button 
              onClick={onOpenAI}
              className="hidden md:flex items-center space-x-1 text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-colors"
            >
              <Sparkles size={16} />
              <span className="text-xs font-semibold">Ask AI</span>
            </button>
            <button className="text-gray-400 hover:text-primary">
              <Search size={22} />
            </button>
            <button className="text-gray-400 hover:text-primary hidden sm:block">
              <User size={22} />
            </button>
            <button className="text-gray-400 hover:text-primary relative">
              <ShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-white border-t border-gray-100">
          <div className="pt-2 pb-4 space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:border-primary hover:text-primary"
              >
                {item.label}
              </a>
            ))}
             <button
                onClick={() => {
                    setIsOpen(false);
                    onOpenAI();
                }}
                className="w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-purple-600 hover:bg-purple-50"
              >
                Ask AI Assistant
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
