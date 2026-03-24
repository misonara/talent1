import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image as ImageIcon, Zap, Star, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface TalentCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: any) => void;
}

export const TalentCreationModal: React.FC<TalentCreationModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: CATEGORIES[0].name,
    pricePerMinute: 1000,
    imageUrl: 'https://picsum.photos/seed/talent/800/600'
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6">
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
          className="relative w-full max-w-4xl bg-white rounded-[48px] shadow-2xl overflow-hidden p-10 md:p-16 flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left: Preview */}
          <div className="md:w-2/5 p-10 bg-slate-50 rounded-[40px] border border-slate-100 flex flex-col">
            <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-8 block">Talent Preview</span>
            <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-100 flex-1 flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                <img src={formData.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[8px] font-black text-indigo-600 uppercase tracking-widest border border-white/20">
                    {formData.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[10px] font-black text-slate-900 tracking-tight">5.0</span>
                </div>
                <h3 className="text-sm font-black text-slate-900 mb-4 line-clamp-2 leading-snug">
                  {formData.title || "재능 제목을 입력하세요"}
                </h3>
                <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">1분당</span>
                  <span className="text-lg font-black text-indigo-600">{formData.pricePerMinute.toLocaleString()}원</span>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3 text-slate-400">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">실시간 검수 후 등록됩니다</span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="md:w-3/5 p-10 md:pl-16 overflow-y-auto">
            <div className="flex justify-between items-start mb-12">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                재능 등록하기
              </h2>
              <button 
                onClick={onClose}
                className="p-4 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-3xl transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-10">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">카테고리</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setFormData(prev => ({ ...prev, category: cat.name }))}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                        formData.category === cat.name 
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100" 
                          : "bg-white text-slate-500 border-slate-100 hover:border-indigo-200"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">재능 제목</label>
                <input 
                  type="text" 
                  placeholder="예: 1시간 만에 완성하는 고퀄리티 로고 디자인"
                  className="w-full p-6 bg-slate-50 rounded-[24px] border border-slate-100 text-slate-900 placeholder:text-slate-400 font-bold outline-none focus:ring-2 focus:ring-indigo-600/10"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">상세 설명</label>
                <textarea 
                  placeholder="당신의 재능에 대해 자세히 설명해주세요."
                  className="w-full p-6 bg-slate-50 rounded-[24px] border border-slate-100 text-slate-900 placeholder:text-slate-400 font-bold outline-none focus:ring-2 focus:ring-indigo-600/10 min-h-[120px] resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">1분당 가격 (원)</label>
                  <input 
                    type="number" 
                    className="w-full p-6 bg-slate-50 rounded-[24px] border border-slate-100 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-indigo-600/10"
                    value={formData.pricePerMinute}
                    onChange={(e) => setFormData(prev => ({ ...prev, pricePerMinute: parseInt(e.target.value) }))}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">대표 이미지 URL</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      className="w-full p-6 pl-14 bg-slate-50 rounded-[24px] border border-slate-100 text-slate-900 font-bold outline-none focus:ring-2 focus:ring-indigo-600/10"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                    />
                    <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onCreate(formData)}
                disabled={!formData.title || !formData.description}
                className="w-full py-6 bg-indigo-600 text-white text-sm font-black uppercase tracking-widest rounded-[32px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Zap className="w-6 h-6 fill-current" />
                재능 등록 완료하기
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
