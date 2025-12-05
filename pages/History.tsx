import React from 'react';
import { motion } from 'framer-motion';
import { FOUNDERS } from '../constants';
import { GraduationCap, Leaf, Heart } from 'lucide-react';

const History: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAFAF9] pt-12 pb-24 space-y-32">
      
      {/* Intro */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">Notre Histoire</span>
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 leading-tight">
          Du laboratoire à votre peau
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          HSK Smart Skin est née dans les laboratoires de l'<strong>École Nationale Supérieure de Chimie de Kénitra (ENSC)</strong>. 
          Fruit de la collaboration entre trois ingénieures passionnées, notre marque incarne la synergie parfaite entre rigueur scientifique et amour de la nature.
        </p>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { icon: <GraduationCap size={32} />, title: "Expertise ENSC", text: "Un savoir-faire issu d'une formation d'excellence en chimie et formulation." },
            { icon: <Leaf size={32} />, title: "Naturalité", text: "Des ingrédients sourcés éthiquement, sans compromis sur l'efficacité." },
            { icon: <Heart size={32} />, title: "Authenticité", text: "Transparence totale sur nos compositions et nos procédés." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="text-stone-400 mb-2">{item.icon}</div>
              <h3 className="font-serif text-xl font-medium">{item.title}</h3>
              <p className="text-sm text-stone-500 max-w-xs">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Founders */}
      <section className="bg-[#1C1917] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="font-serif text-4xl">Les Fondatrices</h2>
            <div className="w-16 h-1 bg-stone-700 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {FOUNDERS.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg mb-6 grayscale hover:grayscale-0 transition-all duration-700">
                  <img 
                    src={founder.image} 
                    alt={founder.name}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-serif text-2xl mb-2">{founder.name}</h3>
                <p className="text-xs font-bold tracking-widest text-stone-400 uppercase">{founder.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default History;