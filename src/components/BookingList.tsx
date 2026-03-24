import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, CheckCircle2, XCircle, Search, Zap } from 'lucide-react';
import { Booking } from '../types';
import { firebaseService } from '../services/firebaseService';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface BookingListProps {
  user: any;
  setActiveTab: (tab: any) => void;
}

export const BookingList: React.FC<BookingListProps> = ({ user, setActiveTab }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (user) {
      const unsubscribe = firebaseService.subscribeToUserBookings(user.uid, setBookings);
      return () => unsubscribe();
    }
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">My Reservations</span>
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">나의 예약 내역</h2>
          <p className="text-slate-500 font-medium">구매하신 재능의 예약 현황을 확인하세요.</p>
        </div>
        <button 
          onClick={() => setActiveTab('home')}
          className="px-10 py-4 bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-widest rounded-2xl hover:text-indigo-600 hover:bg-indigo-50 transition-all border border-slate-100 flex items-center gap-3"
        >
          <Search className="w-5 h-5" />
          새로운 재능 찾기
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {bookings.length > 0 ? bookings.map((booking, idx) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white rounded-[40px] border border-slate-100 p-10 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all"
            >
              <div className="flex justify-between items-start mb-10">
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
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {booking.createdAt?.toDate ? format(booking.createdAt.toDate(), 'yyyy.MM.dd', { locale: ko }) : '방금 전'}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                {booking.talentTitle}
              </h3>
              <p className="text-sm font-bold text-slate-400 mb-10">{booking.expertName} 전문가</p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-4 text-slate-500">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">상담 시간</span>
                    <span className="text-sm font-black text-slate-900">{booking.duration}분</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-slate-500">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">결제 금액</span>
                    <span className="text-sm font-black text-indigo-600">₩{booking.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 hover:text-white transition-all border border-slate-100">
                상세 정보 보기
              </button>
            </motion.div>
          )) : (
            <div className="col-span-full py-32 text-center bg-slate-50 rounded-[48px] border-2 border-dashed border-slate-100">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-slate-200 mx-auto mb-8 shadow-xl">
                <Calendar className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight">예약 내역이 없습니다</h3>
              <p className="text-slate-500 font-medium mb-10">지금 바로 전문가의 재능을 예약해보세요.</p>
              <button 
                onClick={() => setActiveTab('home')}
                className="px-10 py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
              >
                재능 찾기
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
