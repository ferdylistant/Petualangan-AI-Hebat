// import express from "express";
// import path from "path";
// import dotenv from "dotenv";
// import { createServer as createViteServer } from "vite";
// import { GoogleGenAI, Type } from "@google/genai";

// dotenv.config();

// async function startServer() {
//   const app = express();
//   const PORT = 3000;

//   app.use(express.json());

//   // Initialize Gemini AI client server-side
//   const getAiClient = () => {
//     const apiKey = process.env.GEMINI_API_KEY;
//     if (!apiKey) {
//       console.warn("GEMINI_API_KEY is missing. AI features will fallback to smart responses.");
//       return null;
//     }
//     return new GoogleGenAI({
//       apiKey,
//       httpOptions: {
//         headers: {
//           "User-Agent": "aistudio-build",
//         },
//       },
//     });
//   };

//   // Health check endpoint
//   app.get("/api/health", (_req, res) => {
//     res.json({ status: "ok", appName: "Petualangan AI Hebat" });
//   });

//   // Chat with Robi Mascot
//   app.post("/api/chat", async (req, res) => {
//     try {
//       const { message, history } = req.body;
//       const ai = getAiClient();

//       if (!ai) {
//         return res.json({
//           reply: `Bip bop! 🤖 Halo sahabat AI! Robi senang sekali bertualang bersamamu! Kamu bertanya tentang "${message?.slice(0, 30) || 'dunia AI'}". Di kota masa depan, robot dan manusia bekerja sama secara hebat!`,
//         });
//       }

//       const promptHistory = Array.isArray(history)
//         ? history.map((item: any) => `${item.role === 'user' ? 'Anak' : 'Robi'}: ${item.content}`).join("\n")
//         : "";

//       const response = await ai.models.generateContent({
//         model: "gemini-3.6-flash",
//         contents: `${promptHistory}\nAnak: ${message}\nRobi:`,
//         config: {
//           systemInstruction:
//             "Kamu adalah Robi 🤖, robot pendamping ceria dari aplikasi 'Petualangan AI Hebat' untuk anak-anak Indonesia (usia 6-12 tahun). Gunakan bahasa Indonesia yang ramah, seru, mudah dimengerti, bertema petualangan teknologi. Gunakan emotikon menarik seperti 🤖, 🚀, ⚡, 🌟. Jawab secara singkat (2-4 kalimat) dan selalu berikan dorongan semangat!",
//           temperature: 0.8,
//         },
//       });

//       const reply = response.text || "Bip bop! Signal Robi sedikit terganggu, tapi Robi tetap siap bertualang denganku! 🚀";
//       res.json({ reply });
//     } catch (error: any) {
//       console.error("Chat error:", error);
//       res.json({
//         reply: "Bip bop! Ada gangguan sinyal satelit kecil 🛰️ Tapi Robi selalu di sini untuk menemanimu belajar AI!",
//       });
//     }
//   });

//   // Generate Interactive AI Adventure Story
//   app.post("/api/story/generate", async (req, res) => {
//     try {
//       const { heroName, gadget, location, missionGoal } = req.body;
//       const ai = getAiClient();

//       if (!ai) {
//         return res.json({
//           title: `Petualangan ${heroName || 'Anak Hebat'} di ${location || 'Kota AI'}`,
//           story: [
//             `Suatu hari di ${location || 'Kota Masa Depan'}, ${heroName || 'Budi'} menemukan ${gadget || 'Kacamata AI'} ajaib yang berkedip terang!`,
//             `Dengan peralatan canggih ini, ${heroName || 'Budi'} bersama Robi si robot menolong warga untuk ${missionGoal || 'membersihkan taman kota secara otomatis'}.`,
//             `Semua warga bertepuk tangan! AI membantu manusia menyelesaikan tugas berat dengan cepat dan menyenangkan! 🌟`
//           ],
//           aiLesson: "AI (Kecerdasan Buatan) dibuat untuk membantu manusia bekerja lebih mudah dan aman!",
//           badgeEarned: "Pahlawan AI Muda 🏆",
//         });
//       }

//       const response = await ai.models.generateContent({
//         model: "gemini-3.6-flash",
//         contents: `Buatkan cerita petualangan anak edukatif interaktif singkat dalam Bahasa Indonesia.
// Nama Pahlawan: ${heroName || 'Siti'}
// Alat AI / Gadget: ${gadget || 'Drone Terbang Cerdas'}
// Lokasi: ${location || 'Kota Masa Depan Roboland'}
// Tujuan Misi: ${missionGoal || 'Mencari kucing hilang menggunakan sensor AI'}

// Cerita harus sangat seru, mendidik tentang manfaat Artificial Intelligence (Kecerdasan Buatan), mudah dibaca anak-anak, dengan 3 paragraf singkat.`,
//         config: {
//           responseMimeType: "application/json",
//           responseSchema: {
//             type: Type.OBJECT,
//             properties: {
//               title: { type: Type.STRING, description: "Judul cerita yang menarik" },
//               paragraphs: {
//                 type: Type.ARRAY,
//                 items: { type: Type.STRING },
//                 description: "3 paragraf cerita petualangan",
//               },
//               aiLesson: {
//                 type: Type.STRING,
//                 description: "Pelajaran moral / pengetahuan sains AI dari cerita ini",
//               },
//               badgeEarned: {
//                 type: Type.STRING,
//                 description: "Nama lencana penghargaan untuk anak (misal: 'Ahli Sensor AI 🏅')",
//               },
//             },
//             required: ["title", "paragraphs", "aiLesson", "badgeEarned"],
//           },
//         },
//       });

//       let data;
//       try {
//         data = JSON.parse(response.text || "{}");
//       } catch {
//         data = {
//           title: `Misi Cerita AI ${heroName}`,
//           paragraphs: [response.text],
//           aiLesson: "AI adalah asisten pintar untuk manusia!",
//           badgeEarned: "Lencana Petualang AI 🎖️",
//         };
//       }

//       res.json({
//         title: data.title || `Petualangan ${heroName}`,
//         story: data.paragraphs || [response.text],
//         aiLesson: data.aiLesson || "Kecerdasan buatan membantu memecahkan masalah sehari-hari.",
//         badgeEarned: data.badgeEarned || "Lencana Petualang AI 🌟",
//       });
//     } catch (error: any) {
//       console.error("Story generation error:", error);
//       res.json({
//         title: "Petualangan Rahasia Robot Robi",
//         story: [
//           `Robi meluncur ke langit malam dengan pendorong roket pastelnya!`,
//           `Menggunakan sensor detektor khusus, Robi membantu merapikan mainan yang berserakan dengan bantuan kecerdasan buatan.`,
//           `Belajar AI sangat menyenangkan karena kita bisa menciptakan penemuan bermanfaat! 🚀`
//         ],
//         aiLesson: "Sistem AI mengenali pola benda untuk membantu pekerjaan manusia.",
//         badgeEarned: "Lencana Perancang Robot 🤖",
//       });
//     }
//   });

//   // Generate Custom Robot Mission Challenge
//   app.post("/api/mission/generate", async (req, res) => {
//     try {
//       const { category } = req.body; // e.g., 'drone', 'cleaner', 'space', 'doctor'
//       const ai = getAiClient();

//       if (!ai) {
//         return res.json({
//           missionTitle: "Misi Pembersihan Taman Robotik 🌳",
//           description: "Rancang instruksi logika untuk robot pembersih agar bisa memilah sampah organik dan anorganik!",
//           steps: [
//             "Langkah 1: Aktifkan Kamera AI untuk memindai jenis benda.",
//             "Langkah 2: Kelompokkan sampah plastik ke dalam wadah biru.",
//             "Langkah 3: Beri sinyal 'Tugas Selesai!' dengan lampu hijau."
//           ],
//           quizQuestion: "Mengapa robot membutuhkan kamera AI?",
//           quizOptions: [
//             "Untuk melihat dan membedakan jenis benda",
//             "Untuk tidur nyenyak",
//             "Untuk mendengarkan musik"
//           ],
//           correctAnswerIndex: 0
//         });
//       }

//       const response = await ai.models.generateContent({
//         model: "gemini-3.6-flash",
//         contents: `Buatkan 1 Misi Petualangan AI Interaktif untuk anak-anak bertema '${category || 'robot penjelajah'}'. Format JSON:`,
//         config: {
//           responseMimeType: "application/json",
//           responseSchema: {
//             type: Type.OBJECT,
//             properties: {
//               missionTitle: { type: Type.STRING },
//               description: { type: Type.STRING },
//               steps: {
//                 type: Type.ARRAY,
//                 items: { type: Type.STRING },
//               },
//               quizQuestion: { type: Type.STRING },
//               quizOptions: {
//                 type: Type.ARRAY,
//                 items: { type: Type.STRING },
//               },
//               correctAnswerIndex: { type: Type.INTEGER },
//             },
//             required: ["missionTitle", "description", "steps", "quizQuestion", "quizOptions", "correctAnswerIndex"],
//           },
//         },
//       });

//       const data = JSON.parse(response.text || "{}");
//       res.json(data);
//     } catch (err) {
//       res.json({
//         missionTitle: "Misi Penjelajah Angkasa AI 🌌",
//         description: "Bantu Drone AI menemukan sinyal komunikasi di stasiun ruang angkasa!",
//         steps: [
//           "Pindai gelombang sinyal satelit.",
//           "Gunakan algoritma AI untuk menembus debu kosmik.",
//           "Kirimkan pesan gembira ke Bumi!"
//         ],
//         quizQuestion: "Apa yang membantu robot mendeteksi sinyal?",
//         quizOptions: [
//           "Sensor dan algoritma AI",
//           "Kapur tulis",
//           "Kipas angin"
//         ],
//         correctAnswerIndex: 0
//       });
//     }
//   });

//   // Serve Vite in development mode or Static in production
//   if (process.env.NODE_ENV !== "production") {
//     const vite = await createViteServer({
//       server: { middlewareMode: true },
//       appType: "spa",
//     });
//     app.use(vite.middlewares);
//   } else {
//     const distPath = path.join(process.cwd(), "dist");
//     app.use(express.static(distPath));
//     app.get("*", (_req, res) => {
//       res.sendFile(path.join(distPath, "index.html"));
//     });
//   }

//   app.listen(PORT, "0.0.0.0", () => {
//     console.log(`Server Petualangan AI Hebat running on http://0.0.0.0:${PORT}`);
//   });
// }

// startServer();


import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { app } from "./api/index";

async function startServer() {
  const PORT = 3000;

  // Serve Vite in development mode or Static in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Petualangan AI Hebat running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
