import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, CreditCard, ShieldCheck, Zap } from 'lucide-react';
import { Talent } from '../types';

interface BookingModalProps {
  talent: Talent | null;
  onClose: () => void;
  onConfirm: (duration: number) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ talent, onClose, onConfirm }) => {
  const [duration, setDuration] = useState(30);

  if (!talent) return null;

  const totalPrice = duration * talent.pricePerMinute;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/90 backdrop-blur-2xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-[48px] shadow-2xl overflow-hidden p-10 md:p-16"
        >
          <div className="flex justify-between items-start mb-12">
            <div>
              <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Booking Details</span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                예약 설정
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-4 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-3xl transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-12">
            <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-[24px] bg-white overflow-hidden shadow-xl ring-4 ring-white">
                  <img src={talent.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">{talent.title}</h3>
                  <p className="text-sm font-bold text-slate-400">{talent.name} 전문가</p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-6">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">상담 시간 설정</label>
                    <span className="text-2xl font-black text-indigo-600 tracking-tight">{duration}분</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="120" 
                    step="10"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <span>10분</span>
                    <span>60분</span>
                    <span>120분</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 bg-indigo-50 rounded-[40px] border border-indigo-100">
                <span className="block text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">총 결제 금액</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-indigo-600">{totalPrice.toLocaleString()}</span>
                  <span className="text-sm font-black text-indigo-400 uppercase tracking-widest">원</span>
                </div>
              </div>
              <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-slate-400 mb-2">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">안전 결제 시스템</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <Clock className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">실시간 매칭 보장</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onConfirm(duration)}
              className="w-full py-6 bg-indigo-600 text-white text-sm font-black uppercase tracking-widest rounded-[32px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <Zap className="w-6 h-6 fill-current" />
              결제 및 예약 확정하기
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
