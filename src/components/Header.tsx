import React from 'react';
import { Volume2, VolumeX, Award, Star, Compass, Bot, BookOpen, Wrench, HelpCircle } from 'lucide-react';
import { ActiveTab } from '../types';
import { sound } from '../utils/sound';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  stars: number;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  onOpenBadges: () => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  stars,
  unlockedBadgesCount,
  totalBadgesCount,
  onOpenBadges,
  isMuted,
  setIsMuted,
}) => {
  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sound.isMuted = nextMuted;
    if (!nextMuted) {
      sound.playPop();
    }
  };

  const navItems = [
    { id: 'home', label: 'Utama', icon: Compass },
    { id: 'city', label: 'Jelajah Kota AI', icon: Compass },
    { id: 'chat', label: 'Tanya Robi 🤖', icon: Bot },
    { id: 'story', label: 'Lab Cerita AI', icon: BookOpen },
    { id: 'studio', label: 'Studio Robot', icon: Wrench },
    { id: 'quiz', label: 'Kuis AI', icon: HelpCircle },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-amber-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Logo Title matching the PETUALANGAN AI HEBAT visual style */}
        <div 
          onClick={() => { sound.playPop(); setActiveTab('home'); }} 
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-2xl">
              🤖
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-black tracking-wider text-xl sm:text-2xl leading-none">
              <span className="text-blue-600 drop-shadow-[0_2px_0_rgba(0,80,255,0.2)]">
                PETUALANGAN
              </span>
            </div>
            <div className="flex items-center gap-1 text-base sm:text-lg font-extrabold tracking-wide leading-none mt-0.5">
              <span className="text-blue-700">AI</span>
              <span className="text-amber-500 ml-1 drop-shadow-[0_1px_0_rgba(255,140,0,0.3)]">
                HEBAT
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Buttons for Kids */}
        <nav className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.playPop();
                  setActiveTab(item.id as ActiveTab);
                }}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-blue-600'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-blue-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Widgets: Stars, Badges, Audio Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Star Score */}
          <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-300 px-3 py-1.5 rounded-2xl shadow-inner">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400 animate-pulse" />
            <span className="font-black text-amber-800 text-sm sm:text-base">{stars}</span>
          </div>

          {/* Badges Button */}
          <button
            onClick={() => {
              sound.playPop();
              onOpenBadges();
            }}
            className="flex items-center gap-1.5 bg-indigo-50 border-2 border-indigo-200 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-2xl text-xs sm:text-sm font-extrabold cursor-pointer transition-transform active:scale-95 shadow-sm"
          >
            <Award className="w-4 h-4 text-indigo-600" />
            <span className="hidden sm:inline">Lencana</span>
            <span className="bg-indigo-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">
              {unlockedBadgesCount}/{totalBadgesCount}
            </span>
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
            className={`p-2 rounded-xl border-2 transition-all cursor-pointer ${
              isMuted
                ? 'bg-slate-100 border-slate-300 text-slate-400'
                : 'bg-emerald-50 border-emerald-300 text-emerald-600 hover:bg-emerald-100'
            }`}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
