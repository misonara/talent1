import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Clock, ShieldCheck, CheckCircle2, MessageSquare, Zap } from 'lucide-react';
import { Talent } from '../types';
import { cn } from '../lib/utils';

interface TalentDetailModalProps {
  talent: Talent | null;
  onClose: () => void;
  onBook: () => void;
}

export const TalentDetailModal: React.FC<TalentDetailModalProps> = ({ talent, onClose, onBook }) => {
  if (!talent) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-5xl bg-white rounded-[48px] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left: Image & Quick Info */}
          <div className="md:w-1/2 relative h-64 md:h-auto">
            <img 
              src={talent.imageUrl} 
              alt={talent.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
                  {talent.category}
                </span>
                {talent.isVerified && (
                  <span className="px-4 py-1.5 bg-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-400">
                    Verified Expert
                  </span>
                )}
              </div>
              <h2 className="text-4xl font-black tracking-tighter leading-[0.9] uppercase mb-4">
                {talent.title}
              </h2>
            </div>
          </div>

          {/* Right: Details & Action */}
          <div className="md:w-1/2 p-10 md:p-16 overflow-y-auto flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-3xl bg-slate-100 overflow-hidden ring-4 ring-slate-50">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${talent.name}`} 
                    alt={talent.name} 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">{talent.name}</h3>
                  <div className="flex items-center gap-1.5 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-black">{talent.rating}</span>
                    <span className="text-xs font-bold text-slate-400">({talent.reviewCount} 리뷰)</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-4 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-3xl transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-10 flex-1">
              <section>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-4">About this talent</h4>
                <p className="text-lg text-slate-500 font-medium leading-relaxed">
                  {talent.description}
                </p>
              </section>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <Clock className="w-6 h-6 text-indigo-600 mb-4" />
                  <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">평균 응답</span>
                  <span className="text-lg font-black text-slate-900">5분 이내</span>
                </div>
                <div className="p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <ShieldCheck className="w-6 h-6 text-indigo-600 mb-4" />
                  <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">안전 보장</span>
                  <span className="text-lg font-black text-slate-900">100% 환불 보장</span>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">서비스 요금</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-indigo-600">{talent.pricePerMinute.toLocaleString()}</span>
                  <span className="text-sm font-black text-slate-400 uppercase tracking-widest">원 / 1분</span>
                </div>
              </div>
              <button 
                onClick={onBook}
                className="px-12 py-5 bg-indigo-600 text-white text-sm font-black uppercase tracking-widest rounded-[24px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-95 flex items-center gap-3"
              >
                <Zap className="w-5 h-5 fill-current" />
                지금 바로 예약하기
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
