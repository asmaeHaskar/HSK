import React from 'react';
import { Product } from '../types';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
      className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-100 flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">
          {product.category}
        </div>
        <h3 className="font-serif text-xl text-stone-900 mb-1 group-hover:text-stone-700 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-stone-500 mb-4 line-clamp-2">
          {product.tagline}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100">
          <span className="font-bold text-stone-900 text-lg">
            {product.price} €
          </span>
          <button className="text-xs font-bold uppercase tracking-wider text-stone-900 hover:text-stone-600 border-b border-stone-900 hover:border-stone-600 transition-all pb-0.5">
            Voir détails
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;