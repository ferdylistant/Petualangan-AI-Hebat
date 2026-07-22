import React from 'react';
import { Award, Star, CheckCircle, Lock, X } from 'lucide-react';
import { Badge } from '../types';
import { sound } from '../utils/sound';

interface BadgeGalleryProps {
  badges: Badge[];
  isOpen: boolean;
  onClose: () => void;
  stars: number;
}

export const BadgeGallery: React.FC<BadgeGalleryProps> = ({
  badges,
  isOpen,
  onClose,
  stars,
}) => {
  if (!isOpen) return null;

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl border-4 border-amber-300 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            sound.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 w-9 h-9 rounded-full flex items-center justify-center font-bold cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full text-xs font-black uppercase">
            <Award className="w-4 h-4 text-amber-600 fill-amber-300" />
            <span>Koleksi Prestasi</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-800">
            Galeri Lencana Petualangan
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-slate-500">
            Kumpulkan Bintang ⭐ dan buka semua lencana penghargaan AI!
          </p>
        </div>

        {/* Score Summary */}
        <div className="grid grid-cols-2 gap-3 bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
            <div>
              <div className="text-xs font-extrabold text-amber-800">Total Bintang:</div>
              <div className="text-xl font-black text-amber-950">{stars} Bintang</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-indigo-600 fill-indigo-200" />
            <div>
              <div className="text-xs font-extrabold text-indigo-800">Lencana Terbuka:</div>
              <div className="text-xl font-black text-indigo-950">
                {unlockedCount} / {badges.length}
              </div>
            </div>
          </div>
        </div>

        {/* Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-2xl border-2 flex items-start gap-3 transition-all ${
                badge.unlocked
                  ? 'bg-amber-50/80 border-amber-300 shadow-sm'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className="text-3xl shrink-0 p-2 bg-white rounded-xl border shadow-sm">
                {badge.icon}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-800">
                  <span>{badge.title}</span>
                  {badge.unlocked ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-xs font-medium text-slate-600">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
