import React from 'react';
import { ArrowRight, FlaskConical, Leaf, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Page } from '../types';
import { PRODUCTS as PRODUCTS_DATA } from '../constants';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const bestSellers = PRODUCTS_DATA.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop" 
            alt="Woman with face mask" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF9]/90 via-[#FAFAF9]/40 to-transparent sm:from-[#FAFAF9]/80 sm:via-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center space-x-2 text-stone-500 mb-4">
                <FlaskConical size={20} />
                <span className="uppercase tracking-widest text-sm font-bold">HSK Smart Skin</span>
              </div>
              <h1 className="font-serif text-5xl md:text-7xl text-stone-900 leading-[1.1]">
                Une peau <br />
                <span className="italic text-stone-600">authentique</span>, <br />
                HSK
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg text-stone-600 leading-relaxed"
            >
              L'excellence scientifique de l'ENSC rencontre la pureté des ingrédients naturels. Découvrez H&K Smart Skin, le soin intelligent pour votre peau.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button 
                onClick={() => onNavigate(Page.SHOP)}
                className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-all flex items-center group"
              >
                Découvrir la Gamme
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate(Page.HISTORY)}
                className="bg-white text-stone-900 px-8 py-4 rounded-full font-medium border border-stone-200 hover:bg-stone-50 transition-all shadow-sm"
              >
                Notre Philosophie
              </button>
            </motion.div>
          </div>

          {/* Floating Card - Only visible on large screens */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="hidden lg:block absolute right-8 bottom-32 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl max-w-xs border border-white/50"
          >
            <div className="flex items-start gap-4">
              <div className="bg-stone-100 p-3 rounded-full text-stone-900">
                <FlaskConical size={24} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-medium text-stone-900 mb-1">Smart Formula</h4>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Nos formules sont développées dans les laboratoires de l'École Nationale Supérieure de Chimie.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl text-stone-900">La Science au Service de la Nature</h2>
          <div className="w-24 h-1 bg-stone-300 mx-auto rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: <FlaskConical className="w-8 h-8" strokeWidth={1.5} />, 
              title: "Expertise Chimique", 
              desc: "Née à l'ENSC Kénitra, notre marque s'appuie sur une compréhension moléculaire approfondie pour maximiser l'efficacité." 
            },
            { 
              icon: <Leaf className="w-8 h-8" strokeWidth={1.5} />, 
              title: "Ingrédients Purs", 
              desc: "Nous sélectionnons des actifs naturels de haute qualité, sans compromis sur la sensorialité et la sécurité." 
            },
            { 
              icon: <Sparkles className="w-8 h-8" strokeWidth={1.5} />, 
              title: "Smart Skin", 
              desc: "Une approche intelligente qui adapte les routines de soins aux besoins réels et évolutifs de votre peau." 
            }
          ].map((item, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white p-10 rounded-2xl shadow-sm border border-stone-100 text-center hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-50 text-stone-800 mb-6">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-medium mb-4">{item.title}</h3>
              <p className="text-stone-500 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Nos Favoris</span>
            <h2 className="font-serif text-4xl text-stone-900 mt-2">Best Sellers</h2>
          </div>
          <button 
            onClick={() => onNavigate(Page.SHOP)}
            className="hidden sm:flex items-center text-sm font-bold uppercase tracking-wider text-stone-900 hover:text-stone-600 transition-colors"
          >
            Voir tout <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-8 flex justify-center sm:hidden">
          <button 
            onClick={() => onNavigate(Page.SHOP)}
            className="flex items-center text-sm font-bold uppercase tracking-wider text-stone-900 hover:text-stone-600 transition-colors"
          >
            Voir tout <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;