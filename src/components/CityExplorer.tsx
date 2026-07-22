import React, { useState } from 'react';
import { Hotspot } from '../types';
import { sound } from '../utils/sound';
import { Sparkles, CheckCircle, HelpCircle, Star, Volume2, ArrowRight } from 'lucide-react';

interface CityExplorerProps {
  onEarnStar: () => void;
  onNavigateTab: (tab: any) => void;
}

export const CityExplorer: React.FC<CityExplorerProps> = ({ onEarnStar, onNavigateTab }) => {
  const cityBgUrl = "/src/assets/images/city_future_ai_1784691334423.jpg";
  const robiMascotUrl = "/src/assets/images/robi_robot_mascot_1784691322789.jpg";

  const hotspots: Hotspot[] = [
    {
      id: 'robi',
      name: 'Robi si Robot Cerdas',
      icon: '🤖',
      x: 50,
      y: 62,
      shortDesc: 'Pendamping AI Utama',
      fullTitle: 'Bagaimana Robi Berpikir?',
      aiExplanation: 'Robi menggunakan jaringan saraf tiruan (Artificial Neural Network) seperti otak manusia. Robi mendengarkan suara, memproses kata-kata, dan menjawab pertanyaan dengan cepat!',
      funFact: 'Robi bisa memproses jutaan kalimat hanya dalam waktu kurang dari satu detik!',
      quiz: {
        question: 'Bagaimana robot seperti Robi dapat mengenali suara kita?',
        options: [
          'Menggunakan sensor mikrofon dan pemrosesan bahasa AI',
          'Menggunakan cermin ajaib',
          'Dengan cara membaca pikiran secara ajaib'
        ],
        correctIndex: 0
      }
    },
    {
      id: 'ufo',
      name: 'Piring Terbang AI (UFO)',
      icon: '🛸',
      x: 32,
      y: 30,
      shortDesc: 'Kendaraan Otomatis AI',
      fullTitle: 'Navigasi Otomatis UFO AI',
      aiExplanation: 'Piring terbang menggunakan sensor LiDAR dan AI navigasi untuk terbang tanpa menabrak gedung atau drone lain di udara!',
      funFact: 'Sistem autopilot di pesawat terbang nyata juga mengandalkan AI canggih!',
      quiz: {
        question: 'Teknologi apa yang membantu piring terbang tidak menabrak objek?',
        options: [
          'Klakson yang membunyikan musik keras',
          'Sensor jarak dan kamera deteksi AI',
          'Tali elastis raksasa'
        ],
        correctIndex: 1
      }
    },
    {
      id: 'drone',
      name: 'Drone Kamera Penolong',
      icon: '🚁',
      x: 72,
      y: 28,
      shortDesc: 'Pengirim Paket Cerdas',
      fullTitle: 'Drone Penglihatan Komputer (Computer Vision)',
      aiExplanation: 'Drone ini dilengkapi kamera AI yang memindai jalanan, mengantar obat ke rumah sakit, dan menemukan anak kucing yang tersesat di atas pohon!',
      funFact: 'Kamera AI drone bisa mengenali jenis makanan, tanaman, dan ekspresi wajah tersenyum!',
      quiz: {
        question: 'Apa tugas kamera Computer Vision pada drone?',
        options: [
          'Membuat es krim di udara',
          'Melihat, memindai, dan mengenali objek di sekitar',
          'Mewarnai jalanan dengan cat'
        ],
        correctIndex: 1
      }
    },
    {
      id: 'trees',
      name: 'Pohon Digital Pixel',
      icon: '🌳',
      x: 18,
      y: 72,
      shortDesc: 'Sensor Lingkungan',
      fullTitle: 'Pohon Pintar Pengukur Udara',
      aiExplanation: 'Pohon digital ini memiliki sensor khusus untuk menyerap udara kotor dan mengirim data kualitas udara bersih ke komputer pusat kota!',
      funFact: 'Sensor AI bisa memberi tahu kapan tanaman di taman kota butuh disiram air!',
      quiz: {
        question: 'Mengapa kota masa depan menggunakan sensor lingkungan AI?',
        options: [
          'Untuk menjaga udara tetap bersih dan tanaman tumbuh subur',
          'Untuk mematikan semua lampu kota',
          'Untuk menyembunyikan pohon dari manusia'
        ],
        correctIndex: 0
      }
    },
    {
      id: 'tower',
      name: 'Menara Kota Pintar',
      icon: '🏢',
      x: 88,
      y: 45,
      shortDesc: 'Rumah Otomatis',
      fullTitle: 'Gedung Pintar Berenergi Surya',
      aiExplanation: 'Gedung-gedung ini mengatur suhu ruangan, mematikan lampu yang tidak dipakai secara otomatis, dan mengumpulkan energi dari sinar matahari!',
      funFact: 'AI bisa menghemat penggunaan listrik gedung hingga 40%!',
      quiz: {
        question: 'Bagaimana AI menghemat listrik di menara kota?',
        options: [
          'Mematikan lampu secara otomatis ketika ruangan kosong',
          'Membuang semua televisi',
          'Membuat gedung menjadi gelap selamanya'
        ],
        correctIndex: 0
      }
    }
  ];

  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<{ [key: string]: boolean }>({});
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean>(false);

  const handleSelectHotspot = (hs: Hotspot) => {
    sound.playPop();
    setSelectedHotspot(hs);
    setQuizSelectedOption(null);
    setShowFeedback(false);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (!selectedHotspot) return;
    setQuizSelectedOption(optionIdx);
    setShowFeedback(true);

    const correct = optionIdx === selectedHotspot.quiz.correctIndex;
    setIsCorrectAnswer(correct);

    if (correct) {
      sound.playSuccess();
      if (!quizAnswered[selectedHotspot.id]) {
        setQuizAnswered((prev) => ({ ...prev, [selectedHotspot.id]: true }));
        onEarnStar();
      }
    } else {
      sound.playRobotBeep();
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Heading */}
      <div className="bg-white p-6 rounded-3xl border-4 border-sky-200 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-extrabold text-sm uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Peta Interaktif Masa Depan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mt-1">
            Jelajah Kota Robot & AI 🏙️
          </h2>
          <p className="text-slate-600 text-sm font-medium mt-1">
            Klik ikon bersinar di peta untuk mempelajari teknologi ajaib di Kota Masa Depan!
          </p>
        </div>

        <button
          onClick={() => {
            sound.playPop();
            onNavigateTab('chat');
          }}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 px-4 py-2.5 rounded-2xl font-black text-sm shadow-md transition-all cursor-pointer"
        >
          <img src={robiMascotUrl} alt="Robi" referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-amber-600 object-cover" />
          <span>Tanya Robi Langsung</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Interactive Map Visual Stage */}
      <div className="relative rounded-3xl overflow-hidden border-4 border-amber-300 shadow-xl bg-slate-900 group aspect-[16/9] sm:aspect-[21/9]">
        {/* Background Image */}
        <img
          src={cityBgUrl}
          alt="Kota Masa Depan AI"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-102"
        />

        {/* Overlay Grid lines for sci-fi look */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-sky-900/20 pointer-events-none" />

        {/* Hotspot Pins */}
        {hotspots.map((hs) => {
          const isAnswered = quizAnswered[hs.id];
          const isSelected = selectedHotspot?.id === hs.id;

          return (
            <button
              key={hs.id}
              onClick={() => handleSelectHotspot(hs)}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group/pin cursor-pointer focus:outline-none transition-transform hover:scale-125 ${
                isSelected ? 'scale-125 z-30' : ''
              }`}
            >
              {/* Pulse effect rings */}
              <div className="absolute -inset-3 rounded-full bg-blue-400/40 animate-ping pointer-events-none" />
              <div className="absolute -inset-1 rounded-full bg-amber-400/60 animate-pulse pointer-events-none" />

              {/* Pin Button */}
              <div className={`relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 shadow-lg transition-all ${
                isSelected
                  ? 'bg-amber-400 border-white text-slate-900 shadow-amber-400/50 scale-110'
                  : isAnswered
                  ? 'bg-emerald-500 border-white text-white shadow-emerald-500/50'
                  : 'bg-white/95 border-sky-300 text-slate-800 hover:bg-amber-300'
              }`}>
                <span className="text-2xl sm:text-3xl">{hs.icon}</span>

                {isAnswered && (
                  <span className="absolute -top-1 -right-1 bg-amber-300 text-amber-900 rounded-full p-0.5 border border-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                  </span>
                )}
              </div>

              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/pin:flex flex-col items-center pointer-events-none z-30">
                <div className="bg-slate-900/90 text-white text-xs font-black px-3 py-1.5 rounded-xl whitespace-nowrap border border-sky-400 shadow-lg">
                  {hs.name}
                </div>
                <div className="w-2 h-2 bg-slate-900/90 rotate-45 -mt-1 border-r border-b border-sky-400" />
              </div>
            </button>
          );
        })}

        {/* Legend Overlay bottom */}
        <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-sky-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
          <div className="flex items-center gap-2">
            <span className="text-base">📍</span>
            <span>Klik ikon di peta untuk belajar!</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-700">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>Selesai: {Object.keys(quizAnswered).length}/{hotspots.length}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Selected Hotspot Detail Card */}
      {selectedHotspot && (
        <div className="bg-white rounded-3xl p-6 border-4 border-amber-300 shadow-xl space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-start justify-between gap-4 border-b pb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-3xl shadow-sm">
                {selectedHotspot.icon}
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {selectedHotspot.shortDesc}
                </span>
                <h3 className="text-2xl font-black text-slate-800 mt-1">
                  {selectedHotspot.fullTitle}
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playPop();
                sound.speak(`${selectedHotspot.fullTitle}. ${selectedHotspot.aiExplanation}`);
              }}
              className="flex items-center gap-1.5 bg-sky-100 hover:bg-sky-200 text-sky-800 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors"
            >
              <Volume2 className="w-4 h-4 text-sky-600" />
              <span>Baca Suara</span>
            </button>
          </div>

          {/* Explanation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl space-y-2">
              <h4 className="text-sm font-black text-sky-900 flex items-center gap-2">
                <span>🤖</span>
                <span>Bagaimana AI Bekerja?</span>
              </h4>
              <p className="text-slate-700 text-sm font-medium leading-relaxed">
                {selectedHotspot.aiExplanation}
              </p>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl space-y-2">
              <h4 className="text-sm font-black text-amber-900 flex items-center gap-2">
                <span>💡</span>
                <span>Fakta Super Unik!</span>
              </h4>
              <p className="text-amber-950 text-sm font-medium leading-relaxed">
                {selectedHotspot.funFact}
              </p>
            </div>
          </div>

          {/* Mini Quiz Section */}
          <div className="bg-indigo-50 border-2 border-indigo-200 p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black text-indigo-950 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-600" />
                <span>Kuis Detektif Kota AI</span>
              </h4>
              <span className="text-xs font-bold text-indigo-700 bg-white px-2.5 py-1 rounded-full border border-indigo-200">
                +1 Bintang ⭐
              </span>
            </div>

            <p className="text-slate-800 font-bold text-sm">
              {selectedHotspot.quiz.question}
            </p>

            <div className="grid grid-cols-1 gap-2">
              {selectedHotspot.quiz.options.map((opt, idx) => {
                const isSelected = quizSelectedOption === idx;
                const isCorrect = idx === selectedHotspot.quiz.correctIndex;

                let btnStyle = 'bg-white text-slate-800 border-indigo-200 hover:bg-indigo-100 hover:border-indigo-400';
                if (showFeedback) {
                  if (isSelected && isCorrect) {
                    btnStyle = 'bg-emerald-500 text-white border-emerald-600 font-black';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-500 text-white border-rose-600 font-black';
                  } else if (isCorrect) {
                    btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerQuiz(idx)}
                    disabled={showFeedback && quizSelectedOption !== null}
                    className={`w-full text-left p-3 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {showFeedback && isSelected && isCorrect && (
                      <CheckCircle className="w-5 h-5 text-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quiz Feedback Banner */}
            {showFeedback && (
              <div className={`p-3 rounded-xl text-xs font-black flex items-center justify-between ${
                isCorrectAnswer
                  ? 'bg-emerald-100 border border-emerald-300 text-emerald-800'
                  : 'bg-rose-100 border border-rose-300 text-rose-800'
              }`}>
                <span>
                  {isCorrectAnswer
                    ? '🎉 Jawabanmu Benar Sekali! Kamu mendapatkan 1 Bintang! ⭐'
                    : '🤖 Kurang tepat! Coba pelajari penjelasan di atas lagi ya!'}
                </span>
                {isCorrectAnswer && <Star className="w-4 h-4 fill-amber-400 text-amber-500" />}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
