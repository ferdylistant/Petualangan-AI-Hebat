import React, { useState, useRef, useEffect } from 'react';
import { Send, Volume2, Sparkles, RefreshCw, Bot, User } from 'lucide-react';
import { ChatMessage } from '../types';
import { sound } from '../utils/sound';

export const RobiChat: React.FC = () => {
  const robiMascotUrl = "/src/assets/images/robi_robot_mascot_1784691322789.jpg";

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'robi',
      text: 'Bip bop! 🤖 Halo sahabat AI! Aku Robi, robot pendamping ceria dari Kota AI Masa Depan! Ada yang ingin kamu tanyakan tentang robot, AI, atau teknologi?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    'Robi, bagaimana robot bisa belajar?',
    'Apakah AI bisa membantu membuat lagu?',
    'Apa bedanya AI dan komputer biasa?',
    'Apa makanan favorit Robi? ⚡',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    sound.playPop();

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const history = messages.slice(-6).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history,
        }),
      });

      const data = await res.json();
      sound.playRobotBeep();

      const robiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'robi',
        text: data.reply || 'Bip bop! Robi siap membantu sahabat AI kapan saja! 🚀',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, robiMsg]);
    } catch (err) {
      sound.playRobotBeep();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'robi',
          text: 'Bip bop! Ada sedikit gangguan sinyal ruang angkasa 📡 Tapi Robi tetap teman baikmu!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6 rounded-3xl border-4 border-amber-300 shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={robiMascotUrl}
              alt="Robi Mascot"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-4 border-amber-300 shadow-md"
            />
            <div className="absolute -bottom-1 -right-1 bg-emerald-400 w-5 h-5 rounded-full border-2 border-white animate-pulse" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-300 text-amber-950 px-3 py-0.5 rounded-full text-xs font-black uppercase">
              <Sparkles className="w-3.5 h-3.5 fill-amber-700" />
              <span>Teman AI Cerdas</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mt-1 drop-shadow-sm">
              Tanya Jawab Robi 🤖
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm font-medium">
              Tanyakan apa saja tentang AI, Robot, Sains, dan Teknologi Masa Depan!
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sound.playPop();
            setMessages([
              {
                id: '1',
                sender: 'robi',
                text: 'Bip bop! Percakapan baru telah dimulai! Mau bertanya apa hari ini?',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
          }}
          className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-2xl transition-colors cursor-pointer"
          title="Mulai Ulang Percakapan"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="space-y-2">
        <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block">
          💡 Pertanyaan Populer:
        </span>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={isLoading}
              className="bg-white hover:bg-amber-100 border-2 border-amber-300 text-slate-800 hover:border-amber-400 px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-95 disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white rounded-3xl border-4 border-sky-200 p-4 sm:p-6 shadow-inner h-[400px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isRobi = msg.sender === 'robi';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isRobi ? 'justify-start' : 'justify-end'}`}
            >
              {isRobi && (
                <img
                  src={robiMascotUrl}
                  alt="Robi"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover border-2 border-amber-300 shadow-sm shrink-0"
                />
              )}

              <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm relative space-y-2 ${
                isRobi
                  ? 'bg-sky-50 border-2 border-sky-200 text-slate-800 rounded-tl-none'
                  : 'bg-blue-600 text-white font-medium rounded-tr-none'
              }`}>
                <div className="flex items-center justify-between gap-3 border-b border-black/5 pb-1">
                  <span className={`text-xs font-black uppercase ${isRobi ? 'text-blue-700' : 'text-blue-100'}`}>
                    {isRobi ? '🤖 Robi Si Robot' : '👤 Kamu'}
                  </span>
                  <span className={`text-[10px] ${isRobi ? 'text-slate-400' : 'text-blue-200'}`}>
                    {msg.timestamp}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-medium">
                  {msg.text}
                </p>

                {isRobi && (
                  <button
                    onClick={() => {
                      sound.playPop();
                      sound.speak(msg.text);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-sky-700 bg-sky-100 hover:bg-sky-200 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Dengar Suara</span>
                  </button>
                )}
              </div>

              {!isRobi && (
                <div className="w-10 h-10 rounded-xl bg-amber-400 border-2 border-amber-500 text-amber-950 font-black flex items-center justify-center shrink-0 text-sm shadow-sm">
                  👤
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 p-3 rounded-2xl w-fit animate-pulse">
            <Bot className="w-6 h-6 text-amber-600 animate-spin" />
            <span className="text-xs font-bold text-amber-900">
              Robi sedang berpikir & memproses jawaban... 🤖
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis pertanyaanmu untuk Robi di sini..."
          disabled={isLoading}
          className="flex-1 bg-white border-3 border-amber-300 focus:border-blue-500 rounded-2xl px-5 py-3.5 text-sm sm:text-base font-bold text-slate-800 focus:outline-none shadow-md transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-50 text-white font-black px-6 py-3.5 rounded-2xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>Kirim</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
