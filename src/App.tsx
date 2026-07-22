import React, { useState, useEffect } from 'react';
import { ActiveTab, Badge } from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CityExplorer } from './components/CityExplorer';
import { RobiChat } from './components/RobiChat';
import { StoryLab } from './components/StoryLab';
import { RobotStudio } from './components/RobotStudio';
import { QuizDetective } from './components/QuizDetective';
import { BadgeGallery } from './components/BadgeGallery';
import { sound } from './utils/sound';
import { Sparkles, Bot, Compass, BookOpen, Wrench, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [stars, setStars] = useState<number>(() => {
    const saved = localStorage.getItem('petualangan_ai_stars');
    return saved ? parseInt(saved, 10) : 5;
  });

  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);

  const initialBadges: Badge[] = [
    {
      id: '1',
      title: 'Petualang Pemula 🚀',
      icon: '🌟',
      description: 'Memulai perjalanan di Petualangan AI Hebat!',
      unlocked: true,
    },
    {
      id: '2',
      title: 'Penjelajah Kota AI 🏙️',
      icon: '🛸',
      description: 'Menjelajahi ikon-ikon canggih di Kota Masa Depan.',
      unlocked: false,
    },
    {
      id: '3',
      title: 'Sahabat Robot Robi 🤖',
      icon: '🤖',
      description: 'Bertanya dan berbincang dengan Robi si Robot.',
      unlocked: false,
    },
    {
      id: '4',
      title: 'Penulis Cerita AI 📖',
      icon: '📚',
      description: 'Menciptakan cerita petualangan seru dengan Lab Cerita AI.',
      unlocked: false,
    },
    {
      id: '5',
      title: 'Perancang Robot 🛠️',
      icon: '⚙️',
      description: 'Merapikan dan merancang robot kustom sendiri.',
      unlocked: false,
    },
    {
      id: '6',
      title: 'Detektif AI Hebat 🕵️‍♂️',
      icon: '🏆',
      description: 'Menyelesaikan kuis sains AI dengan nilai sempurna!',
      unlocked: false,
    },
  ];

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('petualangan_ai_badges');
    return saved ? JSON.parse(saved) : initialBadges;
  });

  useEffect(() => {
    localStorage.setItem('petualangan_ai_stars', stars.toString());
  }, [stars]);

  useEffect(() => {
    localStorage.setItem('petualangan_ai_badges', JSON.stringify(badges));
  }, [badges]);

  const handleEarnStar = () => {
    setStars((prev) => prev + 1);
  };

  const handleEarnBadge = (badgeTitleOrKeyword: string) => {
    setBadges((prev) =>
      prev.map((b) => {
        if (
          b.title.toLowerCase().includes(badgeTitleOrKeyword.toLowerCase()) ||
          badgeTitleOrKeyword.toLowerCase().includes(b.title.toLowerCase())
        ) {
          return { ...b, unlocked: true, unlockedAt: new Date().toLocaleDateString() };
        }
        return b;
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col selection:bg-amber-300 selection:text-amber-950">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stars={stars}
        unlockedBadgesCount={badges.filter((b) => b.unlocked).length}
        totalBadgesCount={badges.length}
        onOpenBadges={() => setIsBadgesOpen(true)}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* Main Hero Visual Card */}
            <HeroBanner onNavigate={(tab) => setActiveTab(tab)} />

            {/* Quick Explore Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-800">
                  Pilih Modus Petualanganmu:
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div
                  onClick={() => {
                    sound.playPop();
                    setActiveTab('city');
                  }}
                  className="bg-white p-5 rounded-3xl border-3 border-sky-200 hover:border-blue-500 shadow-md hover:shadow-xl transition-all cursor-pointer group space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-300 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🏙️
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-800 group-hover:text-blue-600 transition-colors">
                      Jelajah Kota Masa Depan
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      Peta interaktif dengan Robi, UFO, Drone, dan Pohon Digital.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => {
                    sound.playPop();
                    setActiveTab('chat');
                  }}
                  className="bg-white p-5 rounded-3xl border-3 border-amber-200 hover:border-amber-400 shadow-md hover:shadow-xl transition-all cursor-pointer group space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🤖
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-800 group-hover:text-amber-600 transition-colors">
                      Tanya Jawab Robi
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      Bicara langsung dengan Robi si Robot AI ceria & pintar!
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => {
                    sound.playPop();
                    setActiveTab('story');
                  }}
                  className="bg-white p-5 rounded-3xl border-3 border-indigo-200 hover:border-indigo-400 shadow-md hover:shadow-xl transition-all cursor-pointer group space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 border border-indigo-300 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    📖
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-800 group-hover:text-indigo-600 transition-colors">
                      Lab Cerita AI
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      Buat cerita petualangan anak kustom dengan AI secara mudah!
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => {
                    sound.playPop();
                    setActiveTab('studio');
                  }}
                  className="bg-white p-5 rounded-3xl border-3 border-emerald-200 hover:border-emerald-400 shadow-md hover:shadow-xl transition-all cursor-pointer group space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    🛠️
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-slate-800 group-hover:text-emerald-600 transition-colors">
                      Studio Robot AI
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      Rakit robot sendiri & dapatkan sertifikat perancang resmi!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CITY EXPLORER */}
        {activeTab === 'city' && (
          <CityExplorer
            onEarnStar={handleEarnStar}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {/* TAB 3: ROBI CHAT */}
        {activeTab === 'chat' && <RobiChat />}

        {/* TAB 4: STORY LAB */}
        {activeTab === 'story' && (
          <StoryLab onEarnBadge={handleEarnBadge} onEarnStar={handleEarnStar} />
        )}

        {/* TAB 5: ROBOT STUDIO */}
        {activeTab === 'studio' && (
          <RobotStudio onEarnBadge={handleEarnBadge} onEarnStar={handleEarnStar} />
        )}

        {/* TAB 6: QUIZ */}
        {activeTab === 'quiz' && (
          <QuizDetective onEarnStar={handleEarnStar} onEarnBadge={handleEarnBadge} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-amber-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <div className="flex items-center justify-center gap-2 font-black text-lg text-slate-800">
            <span>🤖</span>
            <span className="text-blue-600">PETUALANGAN AI HEBAT</span>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Dibuat untuk anak-anak Indonesia agar belajar teknologi Kecerdasan Buatan (AI) dengan cara yang aman, seru, dan penuh kegembiraan!
          </p>
        </div>
      </footer>

      {/* Badge Modal */}
      <BadgeGallery
        badges={badges}
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
        stars={stars}
      />
    </div>
  );
}
