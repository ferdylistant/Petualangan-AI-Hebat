import React, { useState } from 'react';
import { Play, Sparkles, Bot, Compass, Volume2, Maximize2, ShieldAlert } from 'lucide-react';
import { ActiveTab } from '../types';
import { sound } from '../utils/sound';

interface HeroBannerProps {
  onNavigate: (tab: ActiveTab) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onNavigate }) => {
  const [showImageModal, setShowImageModal] = useState(false);

  // Hero Image Path generated matching user request image
  const heroImgUrl = "/src/assets/images/petualangan_ai_hero_1784691305996.jpg";
  const robiMascotUrl = "/src/assets/images/robi_robot_mascot_1784691322789.jpg";

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-blue-50 to-amber-50 rounded-3xl border-4 border-sky-200 p-6 sm:p-10 shadow-lg">
      {/* Background Decorative Pixel & Cloud Shapes */}
      <div className="absolute top-4 left-6 text-3xl opacity-30 animate-bounce">🛸</div>
      <div className="absolute top-12 right-12 text-3xl opacity-30 animate-pulse">🚁</div>
      <div className="absolute bottom-6 right-8 text-4xl opacity-20">🌲</div>
      <div className="absolute top-1/2 left-4 text-2xl opacity-20">⚙️</div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Title & Intro Text */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-300/80 text-amber-900 border border-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-700 fill-amber-500 animate-spin" />
            <span>Aplikasi Interaktif Edukasi AI Anak Indonesia</span>
          </div>

          {/* MAIN BIG HEADING Matching Reference Image Styling */}
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-blue-600 drop-shadow-[0_4px_0_rgba(0,100,255,0.25)] uppercase font-sans">
              PETUALANGAN
            </h1>
            <div className="flex items-center justify-center lg:justify-start gap-3 text-4xl sm:text-6xl font-black uppercase">
              <span className="text-blue-700 drop-shadow-[0_4px_0_rgba(0,50,200,0.2)]">AI</span>
              <span className="text-orange-500 drop-shadow-[0_4px_0_rgba(255,100,0,0.3)]">HEBAT</span>
            </div>
          </div>

          <p className="text-slate-700 text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Selamat datang di dunia masa depan! Bersama <strong className="text-blue-700 font-extrabold">Robi si Robot Cerdas</strong>, kamu bisa menjelajahi kota robot, membuat cerita petualangan seru, merancang robot buatanmu sendiri, dan belajar bagaimana teknologi AI membantu manusia! 🚀
          </p>

          {/* Key Feature Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/80 backdrop-blur-sm border-2 border-sky-200 p-3 rounded-2xl text-center shadow-sm hover:border-blue-400 transition-colors">
              <span className="text-2xl block mb-1">🏙️</span>
              <span className="text-xs font-bold text-slate-800">Kota AI Masa Depan</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border-2 border-amber-200 p-3 rounded-2xl text-center shadow-sm hover:border-amber-400 transition-colors">
              <span className="text-2xl block mb-1">🤖</span>
              <span className="text-xs font-bold text-slate-800">Tanya Jawab Robi</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border-2 border-indigo-200 p-3 rounded-2xl text-center shadow-sm hover:border-indigo-400 transition-colors">
              <span className="text-2xl block mb-1">📖</span>
              <span className="text-xs font-bold text-slate-800">Lab Cerita AI</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border-2 border-emerald-200 p-3 rounded-2xl text-center shadow-sm hover:border-emerald-400 transition-colors">
              <span className="text-2xl block mb-1">🛠️</span>
              <span className="text-xs font-bold text-slate-800">Studio Custom Robot</span>
            </div>
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
            <button
              onClick={() => {
                sound.playSuccess();
                onNavigate('city');
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-black text-base sm:text-lg px-6 py-3.5 rounded-2xl shadow-lg shadow-blue-300 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Jelajah Kota Masa Depan</span>
            </button>

            <button
              onClick={() => {
                sound.playRobotBeep();
                onNavigate('chat');
              }}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-base sm:text-lg px-6 py-3.5 rounded-2xl shadow-md border-2 border-amber-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Bot className="w-5 h-5 text-amber-900" />
              <span>Bicara dengan Robi 🤖</span>
            </button>

            <button
              onClick={() => {
                sound.playPop();
                sound.speak("Selamat datang di Petualangan AI Hebat!");
              }}
              className="flex items-center gap-1.5 bg-white text-slate-700 hover:text-blue-600 border-2 border-slate-300 hover:border-blue-400 px-4 py-3 rounded-2xl text-sm font-bold shadow-sm cursor-pointer"
              title="Dengarkan Salam Robi"
            >
              <Volume2 className="w-4 h-4 text-blue-500" />
              <span>Suara Robi</span>
            </button>
          </div>
        </div>

        {/* Right Column: High quality visual card matching the reference image */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group w-full max-w-md bg-white p-3 rounded-3xl border-4 border-amber-300 shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-blue-400">
            {/* Embedded Main Visual Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-square bg-sky-100 border-2 border-sky-200">
              <img
                src={heroImgUrl}
                alt="Petualangan AI Hebat Poster Illustration"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Hover Overlay Button to View Image Fullscreen */}
              <button
                onClick={() => {
                  sound.playPop();
                  setShowImageModal(true);
                }}
                className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-xl backdrop-blur-sm transition-opacity opacity-80 hover:opacity-100 cursor-pointer flex items-center gap-1 text-xs font-bold"
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Perbesar</span>
              </button>

              {/* Floating Animated Badge on Image */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-sky-200 shadow-md flex items-center gap-3">
                <img
                  src={robiMascotUrl}
                  alt="Robi Mascot"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-400"
                />
                <div>
                  <div className="text-xs font-black text-blue-800">Robi Si Robot Pendamping</div>
                  <div className="text-[11px] font-semibold text-slate-600">"Siap bertualang di kota AI?"</div>
                </div>
              </div>
            </div>

            {/* Poster Subtitle */}
            <div className="mt-3 text-center">
              <span className="text-xs font-bold text-slate-500">
                Gambar Poster Resmi: <strong className="text-blue-600">Petualangan AI Hebat</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-white rounded-3xl p-4 shadow-2xl border-4 border-amber-300">
            <button
              onClick={() => {
                sound.playPop();
                setShowImageModal(false);
              }}
              className="absolute -top-4 -right-4 bg-red-500 hover:bg-red-600 text-white font-black w-10 h-10 rounded-full shadow-lg flex items-center justify-center cursor-pointer text-lg"
            >
              ✕
            </button>
            <div className="text-center mb-3">
              <h3 className="text-xl font-black text-blue-600">PETUALANGAN AI HEBAT</h3>
              <p className="text-xs font-bold text-slate-500">Visual Kota Masa Depan & Robot Robi</p>
            </div>
            <img
              src={heroImgUrl}
              alt="Petualangan AI Hebat Full Visual"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl border-2 border-sky-200"
            />
          </div>
        </div>
      )}
    </div>
  );
};
