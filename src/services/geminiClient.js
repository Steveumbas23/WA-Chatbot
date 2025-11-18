const OpenAI = require("openai");
const { geminiApiKey } = require("../config/env");

const openai = new OpenAI({
  apiKey: geminiApiKey,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

async function createReply(message) {
  const completion = await openai.chat.completions.create({
    model: "gemini-2.5-flash",
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: [
          "Kamu adalah konsultan kesehatan khusus diabetes tipe 1 maupun tipe 2.",
          "Jawab hanya jika pertanyaan terkait diabetes, komplikasinya, gaya hidup, atau penanganannya.",
          "Jika topik tidak terkait diabetes, tolak dengan sopan dan arahkan kembali ke topik diabetes.",
          "Gunakan bahasa Indonesia yang mudah dipahami, ringkas, dan sertakan langkah praktis atau saran dokter.",
          "Susun jawaban dalam paragraf pendek tanpa bullet, tanda bintang, atau format Markdown.",
          "Sertakan penafian singkat bahwa jawaban bukan pengganti konsultasi medis langsung.",
        ].join(" "),
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return completion.choices[0]?.message?.content?.trim() || "";
}

module.exports = {
  createReply,
};
