import React, { useState } from 'react';
import { HelpCircle, Sparkles, CheckCircle, XCircle, Star, Award, RotateCcw, ArrowRight } from 'lucide-react';
import { QuizQuestion } from '../types';
import { sound } from '../utils/sound';

interface QuizDetectiveProps {
  onEarnStar: () => void;
  onEarnBadge: (title: string) => void;
}

export const QuizDetective: React.FC<QuizDetectiveProps> = ({ onEarnStar, onEarnBadge }) => {
  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: 'Apa kepanjangan dari singkatan AI?',
      options: [
        'Artificial Intelligence (Kecerdasan Buatan)',
        'Air Indonesia',
        'Automatic Internet',
        'Alat Indah'
      ],
      correctIndex: 0,
      explanation: 'Artificial Intelligence (AI) adalah teknologi kecerdasan buatan yang memungkinkan komputer belajar dan membantu manusia!'
    },
    {
      id: 2,
      question: 'Bagaimana cara AI mengenali wajah atau gambar benda?',
      options: [
        'Dengan memisahkan gambar menjadi piksel dan mempelajari pola bentuknya (Computer Vision)',
        'Dengan menyiram gambar dengan air',
        'Meminta bantuan penyihir',
        'Membaca buku di perpustakaan'
      ],
      correctIndex: 0,
      explanation: 'Computer Vision memungkinkan kamera AI mendeteksi piksel warna dan pola gambar secara cepat!'
    },
    {
      id: 3,
      question: 'Mengapa robot membutuhkan sensor?',
      options: [
        'Untuk dapat merasakan, mendengarkan, dan melihat lingkungan sekitarnya',
        'Untuk bernyanyi lagu tidur',
        'Untuk tidur sepanjang hari',
        'Untuk membuat es krim'
      ],
      correctIndex: 0,
      explanation: 'Sensor adalah organ indera bagi robot (seperti kamera untuk mata, mikrofon untuk telinga)!'
    },
    {
      id: 4,
      question: 'Sikap yang baik ketika kita menggunakan teknologi AI adalah...',
      options: [
        'Menggunakannya untuk kebaikan, belajar, dan menolong sesama manusia',
        'Merusak komputer dan robot',
        'Menggunakan AI untuk menyontek tanpa belajar',
        'Mematikan semua listrik di kota'
      ],
      correctIndex: 0,
      explanation: 'AI adalah mitra ajaib manusia yang harus kita gunakan secara bijak dan bermanfaat!'
    },
    {
      id: 5,
      question: 'Peralatan apa di kota masa depan yang menggunakan AI navigasi terbang?',
      options: [
        'Drone penolong dan Piring Terbang otomatis',
        'Sepeda ontel kayu',
        'Sapu ijuk biasa',
        'Ember air'
      ],
      correctIndex: 0,
      explanation: 'Drone AI menggunakan autopilot dan algoritma navigasi untuk terbang aman di udara!'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = questions[currentIndex];

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);

    if (idx === currentQ.correctIndex) {
      sound.playSuccess();
      setScore((s) => s + 1);
      onEarnStar();
    } else {
      sound.playRobotBeep();
    }
  };

  const handleNext = () => {
    sound.playPop();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setIsCompleted(true);
      sound.playFanfare();
      onEarnBadge('Detektif AI Hebat 🕵️‍♂️');
    }
  };

  const handleRestart = () => {
    sound.playPop();
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setIsCompleted(false);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-6 rounded-3xl border-4 border-amber-300 shadow-xl flex items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-amber-300 text-amber-950 px-3 py-0.5 rounded-full text-xs font-black uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-amber-700" />
            <span>Asah Otak & Pengetahuan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black mt-1 drop-shadow-sm">
            Kuis Detektif AI 🕵️‍♂️
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm font-medium">
            Jawab pertanyaan seputar AI & robot untuk mengumpulkan Bintang & Lencana Detektif!
          </p>
        </div>

        <div className="text-4xl">💡</div>
      </div>

      {!isCompleted ? (
        /* Quiz Card */
        <div className="bg-white rounded-3xl border-4 border-sky-200 p-6 sm:p-8 shadow-xl space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between border-b pb-4">
            <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Pertanyaan {currentIndex + 1} dari {questions.length}
            </span>

            <div className="flex items-center gap-1.5 text-xs font-black text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>Skor: {score}</span>
            </div>
          </div>

          {/* Question Text */}
          <h3 className="text-lg sm:text-xl font-black text-slate-800 leading-snug">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let style = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
              if (showExplanation) {
                if (isSelected && isCorrect) {
                  style = 'bg-emerald-500 text-white border-emerald-600 font-black';
                } else if (isSelected && !isCorrect) {
                  style = 'bg-rose-500 text-white border-rose-600 font-black';
                } else if (isCorrect) {
                  style = 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={showExplanation}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${style}`}
                >
                  <span>{option}</span>
                  {showExplanation && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {showExplanation && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-200 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Banner */}
          {showExplanation && (
            <div className="bg-sky-50 border-2 border-sky-200 p-4 rounded-2xl space-y-3 animate-in fade-in">
              <div className="text-xs font-black text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Penjelasan Detektif AI:</span>
              </div>
              <p className="text-slate-800 text-sm font-medium leading-relaxed">
                {currentQ.explanation}
              </p>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNext}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Lanjut</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Completion Card */
        <div className="bg-white rounded-3xl border-4 border-amber-300 p-8 shadow-2xl text-center space-y-6">
          <div className="text-5xl">🎉</div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800">
              Selamat! Kamu Menyelesaikan Kuis!
            </h3>
            <p className="text-slate-600 text-sm font-semibold">
              Kamu berhasil menjawab <strong className="text-blue-600">{score}</strong> dari {questions.length} pertanyaan dengan benar!
            </p>
          </div>

          <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-2xl inline-flex items-center gap-3">
            <Award className="w-8 h-8 text-amber-600 fill-amber-300" />
            <div className="text-left">
              <div className="text-xs font-black text-amber-800 uppercase">Lencana Diraih:</div>
              <div className="text-base font-black text-amber-950">Detektif AI Hebat 🕵️‍♂️</div>
            </div>
          </div>

          <div>
            <button
              onClick={handleRestart}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-2xl text-sm inline-flex items-center gap-2 cursor-pointer shadow-md"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Mainkan Kuis Lagi</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
