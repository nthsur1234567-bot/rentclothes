
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-indigo-600 tracking-tight">ClosetShare</span>
            <span className="mr-2 text-sm text-gray-400 hidden sm:block">| ארון משותף</span>
          </div>
          <div className="hidden md:flex space-x-8 space-x-reverse items-center">
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">חיפוש</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">קטגוריות</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 font-medium">אודות</a>
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-indigo-700 transition">
              התחברות
            </button>
          </div>
          <div className="md:hidden">
            <i className="fas fa-bars text-2xl text-gray-600"></i>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
