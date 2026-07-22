import React, { useState } from 'react';
import { Wrench, Sparkles, Award, Download, CheckCircle, RotateCcw } from 'lucide-react';
import { CustomRobot } from '../types';
import { sound } from '../utils/sound';

interface RobotStudioProps {
  onEarnBadge: (title: string) => void;
  onEarnStar: () => void;
}

export const RobotStudio: React.FC<RobotStudioProps> = ({ onEarnBadge, onEarnStar }) => {
  const robiMascotUrl = "/src/assets/images/robi_robot_mascot_1784691322789.jpg";

  const [robot, setRobot] = useState<CustomRobot>({
    name: 'Kibo AI-3000',
    headStyle: 'round',
    eyeColor: '#00F0FF', // Cyan
    bodyColor: '#3B82F6', // Blue
    accessory: 'jetpack',
    ability: 'Bisa berbicara 100 bahasa & terbang cepat!',
  });

  const [certified, setCertified] = useState(false);

  const eyeColors = [
    { name: 'Cyan Neon', hex: '#00F0FF' },
    { name: 'Kuning Ceria', hex: '#EAB308' },
    { name: 'Laser Hijau', hex: '#22C55E' },
    { name: 'Pink Magis', hex: '#EC4899' },
  ];

  const bodyColors = [
    { name: 'Biru Masa Depan', hex: '#3B82F6' },
    { name: 'Orange Enerjik', hex: '#F97316' },
    { name: 'Ungu Cyber', hex: '#8B5CF6' },
    { name: 'Silver Metalik', hex: '#64748B' },
  ];

  const accessories = [
    { id: 'gears', label: 'Roda Gigi & Kompas ⚙️' },
    { id: 'jetpack', label: 'Jetpack Roket Terbang 🚀' },
    { id: 'wheels', label: 'Roda Kaki Kencang 🛞' },
    { id: 'wings', label: 'Sayap Energi Surya 🪽' },
  ] as const;

  const abilities = [
    'Bisa berbicara 100 bahasa & terbang cepat! 🚀',
    'Mendeteksi dan membersihkan sampah dalam sekejap! 🍃',
    'Membuat es krim lezat dengan resep AI! 🍦',
    'Menolong kucing & hewan yang membutuhkan! 🐱',
  ];

  const handleFinishRobot = () => {
    sound.playSuccess();
    sound.playFanfare();
    setCertified(true);
    onEarnBadge(`Perancang Robot (${robot.name}) 🤖`);
    onEarnStar();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white p-6 rounded-3xl border-4 border-amber-300 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-amber-300 text-amber-950 px-3 py-0.5 rounded-full text-xs font-black uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-amber-700" />
            <span>Kreativitas Robotik</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mt-1 drop-shadow-sm">
            Studio Perancang Robot AI 🛠️
          </h2>
          <p className="text-cyan-100 text-xs sm:text-sm font-medium">
            Rakit robot impianmu, pilih warna, perlengkapan roket, dan kemampuan khusus!
          </p>
        </div>

        <div className="text-4xl">🤖</div>
      </div>

      {!certified ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Robot Live Preview Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border-4 border-amber-300 p-6 shadow-xl flex flex-col items-center text-center space-y-4 sticky top-24">
            <span className="text-xs font-extrabold uppercase text-slate-400">
              Pratinjau Robot Buatanmu:
            </span>

            {/* Custom SVG Robot Render */}
            <div className="w-64 h-64 bg-slate-900 rounded-3xl border-4 border-sky-300 shadow-inner relative flex items-center justify-center overflow-hidden">
              {/* Background Sci-fi Grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

              {/* Robot Illustration SVG */}
              <svg className="w-48 h-48 relative z-10" viewBox="0 0 200 200">
                {/* Accessory Jetpack / Wings */}
                {robot.accessory === 'jetpack' && (
                  <g>
                    <rect x="50" y="80" width="20" height="50" rx="6" fill="#F97316" />
                    <rect x="130" y="80" width="20" height="50" rx="6" fill="#F97316" />
                    <circle cx="60" cy="135" r="8" fill="#EAB308" />
                    <circle cx="140" cy="135" r="8" fill="#EAB308" />
                  </g>
                )}
                {robot.accessory === 'wings' && (
                  <g>
                    <path d="M 20 90 Q 50 60 70 100 L 60 110 Z" fill="#38BDF8" />
                    <path d="M 180 90 Q 150 60 130 100 L 140 110 Z" fill="#38BDF8" />
                  </g>
                )}

                {/* Body Core */}
                <rect x="65" y="85" width="70" height="70" rx="16" fill={robot.bodyColor} stroke="#FFFFFF" strokeWidth="4" />
                <circle cx="100" cy="120" r="14" fill="#1E293B" stroke="#00F0FF" strokeWidth="3" />
                <circle cx="100" cy="120" r="6" fill={robot.eyeColor} className="animate-pulse" />

                {/* Head */}
                {robot.headStyle === 'round' && (
                  <circle cx="100" cy="55" r="30" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="4" />
                )}
                {robot.headStyle === 'square' && (
                  <rect x="72" y="28" width="56" height="52" rx="10" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="4" />
                )}
                {robot.headStyle === 'visor' && (
                  <rect x="70" y="28" width="60" height="50" rx="20" fill="#0F172A" stroke="#FFFFFF" strokeWidth="4" />
                )}

                {/* Antenna */}
                <line x1="100" y1="28" x2="100" y2="12" stroke="#CBD5E1" strokeWidth="4" />
                <circle cx="100" cy="10" r="6" fill={robot.eyeColor} />

                {/* Eyes / Visor */}
                <rect x="80" y="45" width="40" height="16" rx="8" fill="#0F172A" />
                <circle cx="92" cy="53" r="4" fill={robot.eyeColor} />
                <circle cx="108" cy="53" r="4" fill={robot.eyeColor} />

                {/* Arms */}
                <rect x="42" y="95" width="18" height="40" rx="8" fill="#94A3B8" />
                <rect x="140" y="95" width="18" height="40" rx="8" fill="#94A3B8" />

                {/* Legs / Wheels */}
                {robot.accessory === 'wheels' ? (
                  <g>
                    <circle cx="82" cy="165" r="12" fill="#334155" />
                    <circle cx="118" cy="165" r="12" fill="#334155" />
                  </g>
                ) : (
                  <g>
                    <rect x="75" y="155" width="18" height="25" rx="6" fill="#64748B" />
                    <rect x="107" y="155" width="18" height="25" rx="6" fill="#64748B" />
                  </g>
                )}
              </svg>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-blue-600">{robot.name}</h3>
              <p className="text-xs font-bold text-slate-600 px-4">
                "{robot.ability}"
              </p>
            </div>
          </div>

          {/* Right Column: Controls Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-4 border-sky-200 p-6 shadow-md space-y-6">
            {/* Robot Name */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800">
                1. Nama Robot AI:
              </label>
              <input
                type="text"
                value={robot.name}
                onChange={(e) => setRobot({ ...robot, name: e.target.value })}
                className="w-full bg-slate-50 border-3 border-amber-300 focus:border-blue-500 rounded-2xl px-4 py-3 font-black text-base text-slate-800 focus:outline-none"
              />
            </div>

            {/* Eye Color */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800">
                2. Warna Visor Mata AI:
              </label>
              <div className="flex flex-wrap gap-2">
                {eyeColors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRobot({ ...robot, eyeColor: c.hex });
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all ${
                      robot.eyeColor === c.hex ? 'border-black scale-105 shadow-sm' : 'border-slate-200'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Body Color */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800">
                3. Warna Armor Tubuh:
              </label>
              <div className="flex flex-wrap gap-2">
                {bodyColors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRobot({ ...robot, bodyColor: c.hex });
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all ${
                      robot.bodyColor === c.hex ? 'border-black scale-105 shadow-sm' : 'border-slate-200'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Accessories */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800">
                4. Perlengkapan Khusus:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {accessories.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRobot({ ...robot, accessory: acc.id as any });
                    }}
                    className={`p-3 rounded-xl border-2 text-xs font-bold text-left transition-all cursor-pointer ${
                      robot.accessory === acc.id
                        ? 'bg-amber-400 text-amber-950 border-amber-500 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Ability */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800">
                5. Kemampuan AI Spesial:
              </label>
              <div className="grid grid-cols-1 gap-2">
                {abilities.map((ab) => (
                  <button
                    key={ab}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setRobot({ ...robot, ability: ab });
                    }}
                    className={`p-3 rounded-xl border-2 text-xs font-bold text-left transition-all cursor-pointer ${
                      robot.ability === ab
                        ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {ab}
                  </button>
                ))}
              </div>
            </div>

            {/* Complete Certification Button */}
            <button
              onClick={handleFinishRobot}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-base py-4 rounded-2xl shadow-lg cursor-pointer transition-all flex items-center justify-center gap-2"
            >
              <Award className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span>Selesaikan & Terbitkan Sertifikat Robot! 🏆</span>
            </button>
          </div>
        </div>
      ) : (
        /* Certificate View */
        <div className="bg-gradient-to-b from-amber-50 via-amber-100 to-amber-200 rounded-3xl border-8 border-amber-400 p-8 sm:p-12 shadow-2xl text-center max-w-2xl mx-auto space-y-6 relative overflow-hidden">
          <div className="text-5xl">🏆</div>

          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-300/80 px-4 py-1 rounded-full border border-amber-400">
              Sertifikat Perancang Robot Resmi
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-amber-950 mt-2">
              PETUALANGAN AI HEBAT
            </h3>
            <p className="text-xs font-bold text-amber-900">
              Diberikan kepada Perancang Robot Muda atas pembuatan karya robotik canggih:
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-4 border-amber-300 shadow-inner space-y-3">
            <div className="text-3xl font-black text-blue-600">{robot.name}</div>
            <p className="text-slate-700 font-bold text-sm">
              "{robot.ability}"
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Tervalidasi oleh Robi Si Robot Cerdas 🤖</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                sound.playPop();
                window.print();
              }}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-2xl text-sm cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Cetak / Simpan Sertifikat</span>
            </button>

            <button
              onClick={() => {
                sound.playPop();
                setCertified(false);
              }}
              className="flex items-center gap-2 bg-amber-300 hover:bg-amber-400 text-amber-950 font-extrabold px-6 py-3 rounded-2xl text-sm cursor-pointer border border-amber-500"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Rancang Robot Baru</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
