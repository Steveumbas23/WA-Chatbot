const axios = require("axios");
const { fonnteToken } = require("../config/env");
const { addEntry } = require("../services/historyStore");
const { createReply } = require("../services/geminiClient");
const { formatGeminiReply } = require("../services/responseFormatter");

function registerFonnteWebhook(app) {
  app.post("/fonnte-webhook", async (req, res) => {
    console.log("Incoming from Fonnte:", req.body);

    const {
      sender,
      message,
      name,
      pushname,
      contact_name: contactName,
    } = req.body || {};

    if (!sender || !message) {
      return res.status(200).json({ status: "ignored" });
    }

    try {
      const rawReply = await createReply(message);
      const reply = formatGeminiReply(rawReply);

      if (!reply) {
        throw new Error("Empty reply from Gemini");
      }

      const form = new URLSearchParams();
      form.append("target", sender);
      form.append("message", reply);

      await axios.post("https://api.fonnte.com/send", form, {
        headers: {
          Authorization: fonnteToken,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const resolvedName = name || pushname || contactName || null;
      addEntry({ sender, name: resolvedName, question: message, reply });

      res.json({ status: "ok" });
    } catch (err) {
      console.error("Fonnte webhook error:", err.message);
      res.status(500).json({ status: "error" });
    }
  });
}

module.exports = registerFonnteWebhook;
