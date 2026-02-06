
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems: { id: ViewState; label: string }[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'learn', label: 'Ilmu Seni' },
    { id: 'studio', label: 'Studio Gambar' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-serif text-xl">A</div>
            <span className="text-2xl font-serif font-bold text-stone-800 tracking-tight">Artesia</span>
          </div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentView === item.id ? 'text-amber-600' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button 
             onClick={() => setView('studio')}
             className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition-all transform hover:scale-105"
          >
            Mulai Melukis
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
