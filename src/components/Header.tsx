import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Menu, X, LogOut, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';
import { FirebaseUser, UserProfile } from '../types';

interface HeaderProps {
  user: any;
  profile: UserProfile | null;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  handleLogin: () => void;
  handleLogout: () => void;
  setIsExpertRegistrationOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  profile,
  activeTab,
  setActiveTab,
  isMenuOpen,
  setIsMenuOpen,
  handleLogin,
  handleLogout,
  setIsExpertRegistrationOpen
}) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 transition-transform group-hover:scale-110">
              <Zap className="w-7 h-7 fill-current" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">TalentHour</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <button 
              onClick={() => setActiveTab('home')}
              className={cn("text-sm font-black uppercase tracking-widest transition-colors", activeTab === 'home' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}
            >
              재능 찾기
            </button>
            {user && (
              <button 
                onClick={() => setActiveTab('bookings')}
                className={cn("text-sm font-black uppercase tracking-widest transition-colors", activeTab === 'bookings' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}
              >
                나의 예약
              </button>
            )}
            {profile?.role === 'expert' ? (
              <button 
                onClick={() => setActiveTab('expert-dashboard')}
                className={cn("text-sm font-black uppercase tracking-widest transition-colors", activeTab === 'expert-dashboard' ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600")}
              >
                전문가 대시보드
              </button>
            ) : user && (
              <button 
                onClick={() => setIsExpertRegistrationOpen(true)}
                className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors"
              >
                전문가 등록
              </button>
            )}
            <div className="h-4 w-px bg-slate-200 mx-2" />
            
            {user ? (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
                  <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
                  <span className="text-sm font-black text-slate-900 tracking-tight">{user.displayName}</span>
                </div>
                <button onClick={handleLogout} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button onClick={handleLogin} className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors">로그인</button>
                <button onClick={handleLogin} className="px-7 py-3.5 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95">
                  시작하기
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 text-slate-600 hover:bg-slate-50 rounded-2xl transition-colors"
            >
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 space-y-6">
              <button onClick={() => { setActiveTab('home'); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-black uppercase tracking-widest text-slate-900">재능 찾기</button>
              <button onClick={() => { setIsExpertRegistrationOpen(true); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-black uppercase tracking-widest text-slate-900">전문가 등록</button>
              <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                {user ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={user.photoURL || ''} alt="" className="w-12 h-12 rounded-full ring-2 ring-slate-100" />
                      <span className="text-lg font-black text-slate-900">{user.displayName}</span>
                    </div>
                    <button onClick={handleLogout} className="p-3 text-red-500 bg-red-50 rounded-2xl">
                      <LogOut className="w-6 h-6" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={handleLogin} className="py-4 text-center font-black uppercase tracking-widest text-slate-600 bg-slate-50 rounded-2xl">로그인</button>
                    <button onClick={handleLogin} className="py-4 bg-indigo-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-100">시작하기</button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
