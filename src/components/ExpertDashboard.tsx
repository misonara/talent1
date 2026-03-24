import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Calendar, Users, Star, TrendingUp, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Talent, Booking, UserProfile } from '../types';
import { firebaseService } from '../services/firebaseService';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface ExpertDashboardProps {
  user: any;
  profile: UserProfile | null;
  setIsTalentCreationOpen: (open: boolean) => void;
}

export const ExpertDashboard: React.FC<ExpertDashboardProps> = ({ user, profile, setIsTalentCreationOpen }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (user) {
      const unsubscribe = firebaseService.subscribeToExpertBookings(user.uid, setBookings);
      return () => unsubscribe();
    }
  }, [user]);

  const stats = [
    { icon: <Calendar className="w-6 h-6" />, label: "총 예약", value: bookings.length, color: "bg-blue-50 text-blue-600" },
    { icon: <Users className="w-6 h-6" />, label: "고객 수", value: new Set(bookings.map(b => b.userId)).size, color: "bg-indigo-50 text-indigo-600" },
    { icon: <Star className="w-6 h-6" />, label: "평점", value: "5.0", color: "bg-amber-50 text-amber-600" },
    { icon: <TrendingUp className="w-6 h-6" />, label: "총 수익", value: `₩${bookings.reduce((acc, b) => acc + b.totalPrice, 0).toLocaleString()}`, color: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Expert Dashboard</span>
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">전문가 대시보드</h2>
          <p className="text-slate-500 font-medium">나의 재능과 예약 현황을 관리하세요.</p>
        </div>
        <button 
          onClick={() => setIsTalentCreationOpen(true)}
          className="px-10 py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-3"
        >
          <Plus className="w-5 h-5" />
          새 재능 등록하기
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white rounded-[40px] border border-slate-100 shadow-sm"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${stat.color}`}>
              {stat.icon}
            </div>
            <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{stat.label}</span>
            <span className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</span>
          </motion.div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-[48px] border border-slate-100 overflow-hidden shadow-sm">
        <div className="px-12 py-10 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">최근 예약 현황</h3>
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">{bookings.length}개의 예약</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-12 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">고객 정보</th>
                <th className="px-12 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">재능 항목</th>
                <th className="px-12 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">예약 시간</th>
                <th className="px-12 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">금액</th>
                <th className="px-12 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bookings.length > 0 ? bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-12 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.clientName}`} alt="" />
                      </div>
                      <span className="text-sm font-bold text-slate-900">{booking.clientName}</span>
                    </div>
                  </td>
                  <td className="px-12 py-8">
                    <span className="text-sm font-bold text-slate-700">{booking.talentTitle}</span>
                  </td>
                  <td className="px-12 py-8">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900">{booking.duration}분</span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {booking.createdAt?.toDate ? format(booking.createdAt.toDate(), 'yyyy.MM.dd HH:mm', { locale: ko }) : '방금 전'}
                      </span>
                    </div>
                  </td>
                  <td className="px-12 py-8">
                    <span className="text-sm font-black text-indigo-600">₩{booking.totalPrice.toLocaleString()}</span>
                  </td>
                  <td className="px-12 py-8">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      booking.status === 'completed' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                      booking.status === 'pending' ? "bg-amber-50 text-amber-600 border-amber-100" :
                      "bg-slate-50 text-slate-400 border-slate-100"
                    }`}>
                      {booking.status === 'completed' ? <CheckCircle2 className="w-3 h-3" /> : 
                       booking.status === 'pending' ? <Clock className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {booking.status === 'completed' ? "완료" : 
                       booking.status === 'pending' ? "대기중" : "취소됨"}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-12 py-24 text-center">
                    <p className="text-slate-400 font-bold">아직 예약 내역이 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
