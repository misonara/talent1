import React, { useState, useMemo } from 'react';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

// Components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { TalentList } from './components/TalentList';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TalentDetailModal } from './components/TalentDetailModal';
import { BookingModal } from './components/BookingModal';
import { ExpertRegistrationModal } from './components/ExpertRegistrationModal';
import { TalentCreationModal } from './components/TalentCreationModal';
import { ExpertDashboard } from './components/ExpertDashboard';
import { BookingList } from './components/BookingList';

// Hooks & Services
import { useAuth } from './hooks/useAuth';
import { useTalents } from './hooks/useTalents';
import { firebaseService } from './services/firebaseService';

// Types
import { Talent } from './types';

const App: React.FC = () => {
  const { user, profile, login, logout, setProfile } = useAuth();
  const { talents } = useTalents(user);

  // State
  const [activeTab, setActiveTab] = useState<'home' | 'bookings' | 'expert-dashboard'>('home');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Modal State
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isExpertRegistrationOpen, setIsExpertRegistrationOpen] = useState(false);
  const [isTalentCreationOpen, setIsTalentCreationOpen] = useState(false);

  // Filtered Talents
  const filteredTalents = useMemo(() => {
    return talents.filter(talent => {
      const matchesCategory = !activeCategory || talent.category === activeCategory;
      const matchesSearch = !searchQuery || 
        talent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        talent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        talent.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [talents, activeCategory, searchQuery]);

  // Handlers
  const handleBookingConfirm = async (duration: number) => {
    if (!user || !selectedTalent) {
      toast.error('로그인이 필요한 서비스입니다.');
      login();
      return;
    }

    try {
      const bookingId = await firebaseService.createBooking({
        talentId: selectedTalent.id,
        userId: user.uid,
        expertUid: selectedTalent.authorUid,
        duration,
        totalPrice: duration * selectedTalent.pricePerMinute,
        status: 'pending',
        createdAt: null,
        talentTitle: selectedTalent.title,
        expertName: selectedTalent.name,
        clientName: user.displayName || '사용자'
      });
      
      toast.success('예약이 성공적으로 완료되었습니다!');
      setIsBookingOpen(false);
      setSelectedTalent(null);
      setActiveTab('bookings');
    } catch (error) {
      console.error("Booking Error:", error);
      toast.error('예약 중 오류가 발생했습니다.');
    }
  };

  const handleExpertRegister = async (data: { expertise: string[], bio: string }) => {
    if (!user) return;
    try {
      await firebaseService.updateProfile(user.uid, {
        role: 'expert',
        expertise: data.expertise,
        bio: data.bio
      });
      setProfile(prev => prev ? { ...prev, role: 'expert', expertise: data.expertise, bio: data.bio } : null);
      toast.success('전문가 등록이 완료되었습니다!');
      setIsExpertRegistrationOpen(false);
      setActiveTab('expert-dashboard');
    } catch (error) {
      toast.error('등록 중 오류가 발생했습니다.');
    }
  };

  const handleTalentCreate = async (data: any) => {
    if (!user) return;
    try {
      await firebaseService.createTalent({
        ...data,
        authorUid: user.uid,
        name: user.displayName || '전문가',
        rating: 5.0,
        reviewCount: 0,
        isVerified: true,
        onlineStatus: 'online'
      });
      toast.success('새로운 재능이 등록되었습니다!');
      setIsTalentCreationOpen(false);
    } catch (error) {
      toast.error('등록 중 오류가 발생했습니다.');
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Toaster position="top-center" richColors />
        
        <Header 
          user={user}
          profile={profile}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          handleLogin={login}
          handleLogout={logout}
          setIsExpertRegistrationOpen={setIsExpertRegistrationOpen}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <CategoryGrid activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
                <TalentList 
                  talents={filteredTalents}
                  activeCategory={activeCategory}
                  setActiveCategory={setActiveCategory}
                  setSearchQuery={setSearchQuery}
                  setSelectedTalent={setSelectedTalent}
                />
              </motion.div>
            )}

            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <BookingList user={user} setActiveTab={setActiveTab} />
              </motion.div>
            )}

            {activeTab === 'expert-dashboard' && (
              <motion.div
                key="expert-dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ExpertDashboard 
                  user={user} 
                  profile={profile} 
                  setIsTalentCreationOpen={setIsTalentCreationOpen} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />

        {/* Modals */}
        <TalentDetailModal 
          talent={selectedTalent}
          onClose={() => setSelectedTalent(null)}
          onBook={() => setIsBookingOpen(true)}
        />

        <BookingModal 
          talent={selectedTalent}
          onClose={() => setIsBookingOpen(false)}
          onConfirm={handleBookingConfirm}
        />

        <ExpertRegistrationModal 
          isOpen={isExpertRegistrationOpen}
          onClose={() => setIsExpertRegistrationOpen(false)}
          onRegister={handleExpertRegister}
        />

        <TalentCreationModal 
          isOpen={isTalentCreationOpen}
          onClose={() => setIsTalentCreationOpen(false)}
          onCreate={handleTalentCreate}
        />
      </div>
    </ErrorBoundary>
  );
};

export default App;
