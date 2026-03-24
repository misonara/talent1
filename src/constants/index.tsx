import React from 'react';
import { 
  LayoutGrid, 
  Code, 
  Video, 
  Megaphone, 
  Languages, 
  Briefcase, 
  Sparkles, 
  BookOpen 
} from 'lucide-react';
import { Category } from '../types';

export const CATEGORIES: Category[] = [
  { 
    id: 'design', 
    name: '디자인', 
    icon: <LayoutGrid className="w-5 h-5" />, 
    color: 'bg-blue-50 text-blue-600',
    description: '로고, 브랜딩, UI/UX 디자인'
  },
  { 
    id: 'it', 
    name: 'IT/개발', 
    icon: <Code className="w-5 h-5" />, 
    color: 'bg-indigo-50 text-indigo-600',
    description: '웹/앱 개발, 데이터 분석'
  },
  { 
    id: 'video', 
    name: '영상/사진', 
    icon: <Video className="w-5 h-5" />, 
    color: 'bg-purple-50 text-purple-600',
    description: '유튜브 편집, 촬영, 모션그래픽'
  },
  { 
    id: 'marketing', 
    name: '마케팅', 
    icon: <Megaphone className="w-5 h-5" />, 
    color: 'bg-pink-50 text-pink-600',
    description: 'SNS 광고, 퍼포먼스 마케팅'
  },
  { 
    id: 'translation', 
    name: '번역/통역', 
    icon: <Languages className="w-5 h-5" />, 
    color: 'bg-orange-50 text-orange-600',
    description: '비즈니스 번역, 영상 자막'
  },
  { 
    id: 'business', 
    name: '비즈니스', 
    icon: <Briefcase className="w-5 h-5" />, 
    color: 'bg-emerald-50 text-emerald-600',
    description: '사업계획서, 컨설팅, 엑셀'
  },
  { 
    id: 'fortune', 
    name: '운세/상담', 
    icon: <Sparkles className="w-5 h-5" />, 
    color: 'bg-amber-50 text-amber-600',
    description: '타로, 사주, 심리 상담'
  },
  { 
    id: 'lesson', 
    name: '레슨', 
    icon: <BookOpen className="w-5 h-5" />, 
    color: 'bg-cyan-50 text-cyan-600',
    description: '외국어, 악기, 취미 클래스'
  },
];

export const INITIAL_TALENTS = [
  {
    authorUid: 'system',
    name: '김디자인',
    category: '디자인',
    title: '1시간 만에 완성하는 고퀄리티 로고 디자인',
    description: '브랜드의 가치를 담은 로고를 빠르게 제작해드립니다. 실시간 소통으로 만족도를 높여드립니다.',
    pricePerMinute: 1500,
    rating: 4.9,
    reviewCount: 128,
    imageUrl: 'https://picsum.photos/seed/design/800/600',
    isVerified: true,
    onlineStatus: 'online' as const
  },
  {
    authorUid: 'system',
    name: '이코딩',
    category: 'IT/개발',
    title: '파이썬/리액트 실시간 코드 리뷰 및 디버깅',
    description: '막히는 코드, 혼자 고민하지 마세요. 1:1로 실시간으로 해결해드립니다.',
    pricePerMinute: 2000,
    rating: 5.0,
    reviewCount: 85,
    imageUrl: 'https://picsum.photos/seed/coding/800/600',
    isVerified: true,
    onlineStatus: 'online' as const
  },
  {
    authorUid: 'system',
    name: '박영상',
    category: '영상/사진',
    title: '유튜브 쇼츠/틱톡 감각적인 영상 편집',
    description: '조회수를 부르는 편집 기술! 실시간으로 피드백을 반영하며 편집해드립니다.',
    pricePerMinute: 1800,
    rating: 4.8,
    reviewCount: 210,
    imageUrl: 'https://picsum.photos/seed/video/800/600',
    isVerified: true,
    onlineStatus: 'busy' as const
  }
];
