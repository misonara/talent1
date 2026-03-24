import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';
import { TalentCard } from './TalentCard';
import { Talent } from '../types';

interface TalentListProps {
  talents: Talent[];
  activeCategory: string | null;
  setActiveCategory: (cat: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedTalent: (talent: Talent) => void;
}

export const TalentList: React.FC<TalentListProps> = ({
  talents,
  activeCategory,
  setActiveCategory,
  setSearchQuery,
  setSelectedTalent
}) => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-20">
          <div>
            <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Marketplace</span>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">
              {activeCategory ? `${activeCategory} 분야 전문가` : "지금 바로 구매 가능한 재능"}
            </h2>
            <p className="text-slate-500 font-medium">
              {activeCategory 
                ? `${activeCategory} 분야에서 활동 중인 검증된 전문가들입니다.` 
                : "실시간으로 활동 중인 인기 전문가들입니다."}
            </p>
          </div>
          {activeCategory && (
            <button 
              onClick={() => setActiveCategory(null)}
              className="px-6 py-3 bg-slate-50 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all border border-slate-100"
            >
              필터 초기화
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {talents.length > 0 ? (
              talents.map((talent, idx) => (
                <TalentCard 
                  key={talent.id} 
                  talent={talent} 
                  index={idx} 
                  onClick={() => setSelectedTalent(talent)} 
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="col-span-full py-32 text-center bg-slate-50 rounded-[48px] border-2 border-dashed border-slate-100"
              >
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-slate-200 mx-auto mb-8 shadow-xl">
                  <Search className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">검색 결과가 없습니다</h3>
                <p className="text-slate-500 font-medium mb-10">다른 키워드나 카테고리로 검색해보세요.</p>
                <button 
                  onClick={() => {
                    setActiveCategory(null);
                    setSearchQuery('');
                  }}
                  className="px-10 py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                >
                  전체 보기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
