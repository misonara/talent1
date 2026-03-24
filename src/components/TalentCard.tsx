import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle2 } from 'lucide-react';
import { Talent } from '../types';
import { cn } from '../lib/utils';

interface TalentCardProps {
  talent: Talent;
  onClick: () => void;
  index: number;
}

export const TalentCard: React.FC<TalentCardProps> = ({ talent, onClick, index }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ 
        delay: index * 0.05,
        layout: { duration: 0.3, ease: "easeInOut" }
      }}
      onClick={onClick}
      className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={talent.imageUrl} 
          alt={talent.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-5 left-5">
          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-indigo-600 uppercase tracking-widest shadow-sm border border-white/20">
            {talent.category}
          </span>
        </div>
        {talent.isVerified && (
          <div className="absolute top-5 right-5">
            <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        )}
        <div className="absolute bottom-5 left-5">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/20">
            <div className={cn(
              "w-2 h-2 rounded-full",
              talent.onlineStatus === 'online' ? "bg-emerald-400 animate-pulse" : 
              talent.onlineStatus === 'busy' ? "bg-amber-400" : "bg-slate-400"
            )} />
            <span className="text-[10px] font-black text-white uppercase tracking-wider">
              {talent.onlineStatus === 'online' ? "Online" : 
               talent.onlineStatus === 'busy' ? "Busy" : "Offline"}
            </span>
          </div>
        </div>
      </div>
      <div className="p-7">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={cn(
                  "w-3.5 h-3.5",
                  i < Math.floor(talent.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-100 text-slate-100"
                )} 
              />
            ))}
          </div>
          <span className="text-xs font-black text-slate-900">{talent.rating}</span>
          <span className="text-[10px] font-bold text-slate-400 tracking-tight">({talent.reviewCount})</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-5 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
          {talent.title}
        </h3>
        <div className="flex items-center justify-between pt-5 border-t border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden ring-2 ring-slate-50">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${talent.name}`} 
                alt={talent.name} 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-sm font-bold text-slate-700">{talent.name}</span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest mb-0.5">1분당</span>
            <span className="text-xl font-black text-indigo-600">{talent.pricePerMinute.toLocaleString()}원</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
