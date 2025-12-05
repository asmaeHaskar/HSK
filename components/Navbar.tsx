import React from 'react';
import { ShoppingBag, Menu, X, FlaskConical } from 'lucide-react';
import { Page } from '../types';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { label: 'Accueil', page: Page.HOME },
    { label: 'Boutique', page: Page.SHOP },
    { label: 'Notre Histoire', page: Page.HISTORY },
    { label: 'Contact', page: Page.CONTACT },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FAFAF9]/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer gap-2"
            onClick={() => onNavigate(Page.HOME)}
          >
            <FlaskConical className="h-6 w-6 text-stone-900" strokeWidth={1.5} />
            <span className="font-serif text-xl font-medium tracking-wide text-stone-900">
              HSK Smart Skin
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={clsx(
                  "text-sm font-medium transition-colors duration-300 font-sans tracking-wide uppercase",
                  currentPage === link.page
                    ? "text-stone-900 border-b border-stone-900"
                    : "text-stone-500 hover:text-stone-900"
                )}
              >
                {link.label}
              </button>
            ))}
            <button className="text-stone-900 hover:text-stone-600 transition-colors">
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-900 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FAFAF9] border-b border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => {
                    onNavigate(link.page);
                    setIsMobileMenuOpen(false);
                  }}
                  className={clsx(
                    "block w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors",
                    currentPage === link.page
                      ? "bg-stone-100 text-stone-900"
                      : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;