import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Briefcase, Award, ShieldCheck, Zap } from 'lucide-react';

interface ExpertRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (data: any) => void;
}

export const ExpertRegistrationModal: React.FC<ExpertRegistrationModalProps> = ({ isOpen, onClose, onRegister }) => {
  const [expertise, setExpertise] = useState<string[]>([]);
  const [bio, setBio] = useState('');

  if (!isOpen) return null;

  const handleExpertiseToggle = (item: string) => {
    setExpertise(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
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
          className="relative w-full max-w-3xl bg-white rounded-[48px] shadow-2xl overflow-hidden p-10 md:p-16"
        >
          <div className="flex justify-between items-start mb-12">
            <div>
              <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Expert Registration</span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                전문가로 등록하세요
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
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: <Briefcase className="w-6 h-6" />, title: "수익 창출", desc: "원하는 시간에 재능을 판매하세요." },
                { icon: <Award className="w-6 h-6" />, title: "커리어 성장", desc: "다양한 클라이언트를 만나보세요." },
                { icon: <ShieldCheck className="w-6 h-6" />, title: "안전 거래", desc: "시스템이 정산을 보장합니다." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 mb-6 shadow-sm">
                    {item.icon}
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">{item.title}</h4>
                  <p className="text-xs font-bold text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="space-y-10">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 block">전문 분야 선택</label>
                <div className="flex flex-wrap gap-3">
                  {['디자인', 'IT/개발', '영상/사진', '마케팅', '번역/통역', '비즈니스', '운세/상담', '레슨'].map(item => (
                    <button
                      key={item}
                      onClick={() => handleExpertiseToggle(item)}
                      className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all border ${
                        expertise.includes(item) 
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100" 
                          : "bg-white text-slate-500 border-slate-100 hover:border-indigo-200"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">전문가 소개</label>
                <textarea 
                  placeholder="당신의 경험과 전문성을 소개해주세요."
                  className="w-full p-8 bg-slate-50 rounded-[32px] border border-slate-100 text-slate-900 placeholder:text-slate-400 font-bold outline-none focus:ring-2 focus:ring-indigo-600/10 min-h-[160px] resize-none"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>

            <button 
              onClick={() => onRegister({ expertise, bio })}
              disabled={expertise.length === 0 || !bio}
              className="w-full py-6 bg-indigo-600 text-white text-sm font-black uppercase tracking-widest rounded-[32px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Zap className="w-6 h-6 fill-current" />
              전문가 등록 완료하기
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
