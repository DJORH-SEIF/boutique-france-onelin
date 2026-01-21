
import React from 'react';

interface HeaderProps {
  onHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHome }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={onHome}
        >
          <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-pink-200">
            <span className="text-white font-display text-2xl font-bold">R</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-gray-800 hidden sm:block">
            Rose <span className="text-pink-500 italic">Luxe</span>
          </h1>
        </div>

        <nav className="hidden md:flex space-x-8 text-sm font-semibold text-gray-600">
          <a href="#" className="hover:text-pink-500 transition-colors">Accueil</a>
          <a href="#" className="hover:text-pink-500 transition-colors">Bijoux</a>
          <a href="#" className="hover:text-pink-500 transition-colors">Stitch</a>
          <a href="#" className="hover:text-pink-500 transition-colors">iPhone</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative p-2 bg-pink-50 rounded-full text-pink-600 cursor-pointer hover:bg-pink-100 transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold">
              0
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
