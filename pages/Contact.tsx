import React, { useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Contact Form */}
          <div className="space-y-12">
            <div>
              <h1 className="font-serif text-5xl text-stone-900 mb-6">Contactez-nous</h1>
              <p className="text-stone-600 leading-relaxed">
                Une question sur votre routine ? Besoin d'un conseil personnalisé ? Notre équipe d'experts est là pour vous répondre.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 text-stone-600">
                <div className="bg-white p-3 rounded-full shadow-sm"><Mail size={20} /></div>
                <span>contact@hksmartskin.com</span>
              </div>
              <div className="flex items-center space-x-4 text-stone-600">
                <div className="bg-white p-3 rounded-full shadow-sm"><Phone size={20} /></div>
                <span>+212 5 37 00 00 00</span>
              </div>
              <div className="flex items-center space-x-4 text-stone-600">
                <div className="bg-white p-3 rounded-full shadow-sm"><MapPin size={20} /></div>
                <span>ENSC, Kénitra, Maroc</span>
              </div>
            </div>

            <form className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Nom Complet</label>
                <input 
                  type="text" 
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-stone-500 focus:ring-0 transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-stone-500 focus:ring-0 transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Comment pouvons-nous vous aider ?"
                  className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-stone-500 focus:ring-0 transition-colors outline-none resize-none"
                />
              </div>
              <button className="w-full bg-stone-900 text-white font-bold py-4 rounded-lg hover:bg-stone-800 transition-colors">
                Envoyer le message
              </button>
            </form>
          </div>

          {/* Right Column: FAQ */}
          <div className="space-y-12">
            <h2 className="font-serif text-4xl text-stone-900">Questions Fréquentes</h2>
            
            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl border border-stone-100 overflow-hidden shadow-sm"
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center p-6 text-left"
                  >
                    <span className="font-medium text-stone-900">{item.question}</span>
                    <span className="text-stone-400">
                      {openFaqIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-sm text-stone-500 leading-relaxed border-t border-stone-50 pt-4">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Info Box */}
            <div className="bg-[#F5F5F4] p-8 rounded-2xl border border-[#E7E5E4]">
              <h3 className="font-serif text-xl text-stone-900 mb-2">Besoin de plus d'infos ?</h3>
              <p className="text-sm text-stone-600 mb-4">
                Consultez notre blog scientifique pour en savoir plus sur les ingrédients et la chimie derrière nos produits.
              </p>
              <a href="#" className="text-sm font-bold underline decoration-stone-900 underline-offset-4 hover:text-stone-600 transition-colors">
                Visiter le Blog Smart Skin
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;