import React from 'react';
import { Zap, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-24 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8 group cursor-pointer">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 transition-transform group-hover:scale-110">
                <Zap className="w-7 h-7 fill-current" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">TalentHour</span>
            </div>
            <p className="text-slate-400 max-w-sm text-lg font-medium leading-relaxed mb-10">
              대한민국 No.1 실시간 재능 마켓. <br />
              당신의 재능을 가치 있게, <br />
              당신의 시간을 의미 있게 만듭니다.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'Instagram', 'LinkedIn', 'GitHub'].map(social => (
                <a key={social} href="#" className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-500 mb-8">Platform</h4>
            <ul className="space-y-4">
              {['재능 찾기', '전문가 등록', '이용 가이드', '안전 정책'].map(item => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors font-bold tracking-tight">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-500 mb-8">Company</h4>
            <ul className="space-y-4">
              {['회사 소개', '채용 정보', '블로그', '문의하기'].map(item => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors font-bold tracking-tight">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest">
            © 2026 TalentHour. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-black uppercase tracking-widest">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> by <span className="text-white">misonara</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
