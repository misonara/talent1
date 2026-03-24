import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';

interface CategoryGridProps {
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ activeCategory, setActiveCategory }) => {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Categories</span>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">카테고리별 찾기</h2>
            <p className="text-slate-500 font-medium">원하는 분야의 전문가를 한눈에 확인하세요.</p>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-indigo-600 font-black uppercase tracking-widest text-xs hover:gap-3 transition-all group">
            전체 보기 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
              className={cn(
                "flex flex-col items-center p-8 bg-white rounded-[32px] border transition-all group",
                activeCategory === cat.name 
                  ? "border-indigo-600 shadow-2xl shadow-indigo-100 ring-2 ring-indigo-600/10" 
                  : "border-slate-100 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100/50"
              )}
            >
              <div className={cn(
                "w-16 h-16 rounded-[24px] flex items-center justify-center mb-6 transition-all group-hover:scale-110 group-hover:rotate-3 shadow-sm",
                activeCategory === cat.name ? "bg-indigo-600 text-white" : cat.color
              )}>
                {cat.icon}
              </div>
              <span className={cn(
                "text-sm font-black uppercase tracking-widest transition-colors",
                activeCategory === cat.name ? "text-indigo-600" : "text-slate-900"
              )}>{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
