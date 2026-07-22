import React, { useState } from 'react';
import { BookOpen, Sparkles, Award, Volume2, RotateCcw, CheckCircle, Play } from 'lucide-react';
import { GeneratedStory, StoryState } from '../types';
import { sound } from '../utils/sound';

interface StoryLabProps {
  onEarnBadge: (title: string) => void;
  onEarnStar: () => void;
}

export const StoryLab: React.FC<StoryLabProps> = ({ onEarnBadge, onEarnStar }) => {
  const [form, setForm] = useState<StoryState>({
    heroName: 'Siti',
    gadget: 'Drone Terbang Cerdas 🚁',
    location: 'Taman Roboland 🌳',
    missionGoal: 'Mencari kucing hilang dengan sensor AI 🐾',
  });

  const [storyResult, setStoryResult] = useState<GeneratedStory | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const heroOptions = ['Budi', 'Siti', 'Kimi', 'Rafa', 'Lani'];
  const gadgetOptions = [
    'Drone Terbang Cerdas 🚁',
    'Kacamata Vision AI 👓',
    'Sepatu Roket AI 👟',
    'Kucing Robot Penolong 🐱',
  ];
  const locationOptions = [
    'Taman Roboland 🌳',
    'Stasiun Angkasa AI 🚀',
    'Sekolah Masa Depan 🏫',
    'Kota Cyber Bawah Laut 🌊',
  ];
  const missionOptions = [
    'Mencari kucing hilang dengan sensor AI 🐾',
    'Membersihkan polusi udara kota 🍃',
    'Menyelamatkan cadangan listrik kota ⚡',
    'Mencari Kode Harta Karun AI 💎',
  ];

  const handleGenerateStory = async () => {
    sound.playPop();
    setIsGenerating(true);
    setStoryResult(null);

    try {
      const res = await fetch('/api/story/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      sound.playSuccess();
      setStoryResult(data);

      if (data.badgeEarned) {
        onEarnBadge(data.badgeEarned);
        onEarnStar();
      }
    } catch (err) {
      sound.playRobotBeep();
      setStoryResult({
        title: `Petualangan Hebat ${form.heroName}`,
        story: [
          `Suatu hari di ${form.location}, ${form.heroName} membawa ${form.gadget} kesayangannya.`,
          `Dengan bantuan sensor kecerdasan buatan, mereka berhasil memecahkan tantangan ${form.missionGoal}!`,
          `Semua warga tersenyum gembira karena teknologi AI membantu membuat hidup lebih nyaman.`
        ],
        aiLesson: 'AI adalah alat bantu cerdas untuk menyelesaikan masalah bersama manusia!',
        badgeEarned: 'Penulis Cerita AI 📖',
      });
      onEarnBadge('Penulis Cerita AI 📖');
      onEarnStar();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-6 rounded-3xl border-4 border-amber-300 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-amber-300 text-amber-950 px-3 py-0.5 rounded-full text-xs font-black uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-amber-700" />
            <span>Pemberdaya Imajinasi AI</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mt-1 drop-shadow-sm">
            Lab Cerita AI Interaktif 📖
          </h2>
          <p className="text-purple-100 text-xs sm:text-sm font-medium">
            Rancang pahlawan, peralatan AI, dan lokasimu sendiri — lalu biarkan AI mengarang ceritanya!
          </p>
        </div>

        <div className="text-4xl">📚</div>
      </div>

      {!storyResult ? (
        /* Form Section */
        <div className="bg-white rounded-3xl border-4 border-sky-200 p-6 shadow-md space-y-6">
          {/* 1. Hero Name */}
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span>👤</span>
              <span>1. Nama Pahlawan Petualang:</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {heroOptions.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setForm({ ...form, heroName: name });
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                    form.heroName === name
                      ? 'bg-blue-600 text-white border-blue-700 scale-105 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={form.heroName}
              onChange={(e) => setForm({ ...form, heroName: e.target.value })}
              placeholder="Atau ketik nama kustom di sini..."
              className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-2 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500 mt-2"
            />
          </div>

          {/* 2. AI Gadget */}
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span>⚡</span>
              <span>2. Alat AI / Gadget Cerdas:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {gadgetOptions.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setForm({ ...form, gadget: g });
                  }}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-bold border-2 text-left transition-all cursor-pointer ${
                    form.gadget === g
                      ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-sm scale-[1.02]'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Location */}
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span>🏙️</span>
              <span>3. Lokasi Petualangan Masa Depan:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {locationOptions.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setForm({ ...form, location: loc });
                  }}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-bold border-2 text-left transition-all cursor-pointer ${
                    form.location === loc
                      ? 'bg-purple-600 text-white border-purple-700 shadow-sm scale-[1.02]'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Mission */}
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-800 flex items-center gap-2">
              <span>🎯</span>
              <span>4. Tujuan Misi Petualangan:</span>
            </label>
            <div className="grid grid-cols-1 gap-2">
              {missionOptions.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    sound.playPop();
                    setForm({ ...form, missionGoal: m });
                  }}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-bold border-2 text-left transition-all cursor-pointer ${
                    form.missionGoal === m
                      ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm scale-[1.01]'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerateStory}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black text-base sm:text-lg py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>AI Sedang Mengarang Cerita Indah... 🎨</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>Mulai Buat Cerita Petualangan AI! 🚀</span>
              </>
            )}
          </button>
        </div>
      ) : (
        /* Story Result View */
        <div className="bg-amber-50 rounded-3xl border-4 border-amber-300 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-amber-200 pb-4">
            <div>
              <span className="text-xs font-black uppercase text-amber-800 bg-amber-200 px-3 py-1 rounded-full">
                Cerita AI Terbuat! 🎉
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                {storyResult.title}
              </h3>
            </div>

            <button
              onClick={() => {
                sound.playPop();
                const fullText = `${storyResult.title}. ${storyResult.story.join(' ')}`;
                sound.speak(fullText);
              }}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-colors shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Bacakan Cerita</span>
            </button>
          </div>

          {/* Paragraphs */}
          <div className="space-y-4 bg-white p-6 rounded-2xl border-2 border-amber-200 shadow-inner">
            {storyResult.story.map((para, idx) => (
              <p key={idx} className="text-slate-800 text-base sm:text-lg leading-relaxed font-medium">
                {para}
              </p>
            ))}
          </div>

          {/* AI Lesson Card */}
          <div className="bg-sky-100 border-2 border-sky-300 p-4 rounded-2xl flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h4 className="text-xs font-black uppercase text-sky-900">
                Pelajaran AI Hari Ini:
              </h4>
              <p className="text-slate-800 text-sm font-bold mt-0.5">
                {storyResult.aiLesson}
              </p>
            </div>
          </div>

          {/* Badge Reward */}
          {storyResult.badgeEarned && (
            <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 p-4 rounded-2xl flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-amber-900 fill-amber-300 animate-bounce" />
                <div>
                  <div className="text-xs font-black uppercase tracking-wider">Lencana Baru Diperoleh!</div>
                  <div className="text-lg font-black">{storyResult.badgeEarned}</div>
                </div>
              </div>
              <span className="text-2xl">🏆</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => {
                sound.playPop();
                setStoryResult(null);
              }}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-bold px-5 py-3 rounded-2xl text-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Buat Cerita Lain</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
