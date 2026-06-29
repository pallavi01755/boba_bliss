import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Coffee } from 'lucide-react';
import { useCart } from '../lib/cart';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: 'Home', page: 'home' },
    { label: 'Menu', page: 'menu' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-amber-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-sm">
              <Coffee size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">
              Boba<span className="text-amber-500">Bliss</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <button
                key={l.page}
                onClick={() => onNavigate(l.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === l.page
                    ? 'bg-amber-50 text-amber-600'
                    : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Cart + mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors"
            >
              <ShoppingCart size={20} className="text-amber-600" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-amber-50 bg-white px-4 py-3 space-y-1">
          {links.map(l => (
            <button
              key={l.page}
              onClick={() => { onNavigate(l.page); setMobileOpen(false); }}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === l.page
                  ? 'bg-amber-50 text-amber-600'
                  : 'text-gray-600 hover:bg-amber-50 hover:text-amber-600'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
