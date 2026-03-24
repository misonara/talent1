import React from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, UserCheck, Clock, ShieldCheck } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ searchQuery, setSearchQuery }) => {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden bg-white">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-purple-100 rounded-full blur-[140px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-10 border border-indigo-100/50">
            <Sparkles className="w-4 h-4" />
            대한민국 No.1 실시간 재능 마켓
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-10 leading-[0.9] uppercase">
            당신의 재능을 <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500">분 단위</span>로 거래하세요
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-16 leading-relaxed font-medium">
            필요한 만큼만, 원하는 시간에 바로. <br className="hidden sm:block" />
            검증된 전문가들과 실시간으로 소통하고 문제를 해결하세요.
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute inset-0 bg-indigo-600/10 rounded-[32px] blur-2xl group-hover:bg-indigo-600/20 transition-all duration-500" />
            <div className="relative flex items-center bg-white p-3 rounded-[32px] shadow-2xl border border-slate-100 ring-1 ring-slate-900/5">
              <div className="pl-6 pr-4 text-slate-400">
                <Search className="w-7 h-7" />
              </div>
              <input 
                type="text" 
                placeholder="어떤 재능을 찾고 계신가요? (예: 로고 디자인, 파이썬 코딩)"
                className="flex-1 py-4 bg-transparent outline-none text-slate-900 placeholder:text-slate-400 text-lg font-bold tracking-tight"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="hidden sm:block px-10 py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-100">
                검색하기
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-20 flex flex-wrap justify-center gap-12">
            {[
              { icon: <UserCheck className="w-5 h-5" />, text: "12,400+ 검증된 전문가" },
              { icon: <Clock className="w-5 h-5" />, text: "평균 응답 시간 5분" },
              { icon: <ShieldCheck className="w-5 h-5" />, text: "100% 안전 결제 보장" }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-400 group">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-all">
                  {stat.icon}
                </div>
                <span className="text-xs font-black uppercase tracking-widest">{stat.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
