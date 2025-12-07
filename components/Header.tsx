import React, { useState } from 'react';
import { Menu, X, HardHat } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'المعدات', href: '#equipment' },
    { name: 'العمالة', href: '#labor' },
    { name: 'من نحن', href: '#about' },
    { name: 'تواصل معنا', href: '#footer' },
  ];

  return (
    <header className="bg-secondary text-white sticky top-0 z-40 shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Right Side: Company Name */}
        <div className="flex items-center gap-3">
          <div className="text-xl md:text-2xl font-bold text-primary">
            {COMPANY_INFO.name}
          </div>
        </div>

        {/* Center: Navigation (Desktop) */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-200 hover:text-primary transition-colors font-semibold text-lg"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Left Side: Logo */}
        <div className="flex items-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary">
             <HardHat size={32} />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-secondary border-t border-gray-700">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-200 hover:text-primary transition-colors block text-center py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;