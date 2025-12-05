import React from 'react';
import { Instagram, Facebook, Linkedin, Mail } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1C1917] text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-white">HSK Smart Skin</h3>
            <p className="text-sm leading-relaxed text-stone-400 max-w-xs">
              L'alliance de l'expertise scientifique de l'ENSC et de la pureté de la nature. Une peau authentique, une formule unique.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-sans font-medium text-white uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavigate(Page.SHOP)} className="hover:text-white transition-colors">Boutique</button></li>
              <li><button onClick={() => onNavigate(Page.HISTORY)} className="hover:text-white transition-colors">Notre Histoire</button></li>
              <li><button onClick={() => onNavigate(Page.CONTACT)} className="hover:text-white transition-colors">FAQ</button></li>
              <li><button className="hover:text-white transition-colors">Mentions Légales</button></li>
            </ul>
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <h4 className="font-sans font-medium text-white uppercase tracking-wider text-sm">Restons Connectés</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-stone-700 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-stone-700 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-stone-800 p-2 rounded-full hover:bg-stone-700 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:contact@hksmartskin.com" className="bg-stone-800 p-2 rounded-full hover:bg-stone-700 transition-colors">
                <Mail size={18} />
              </a>
            </div>
            <p className="text-xs text-stone-500 pt-2">Kénitra, Maroc</p>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-16 pt-8 text-center text-xs text-stone-600">
          <p>© 2025 HSK Smart Skin. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;