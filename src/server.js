const path = require("path");
const express = require("express");
const registerFonnteWebhook = require("./routes/fonnteWebhook");
const { port } = require("./config/env");
const { getEntries, deleteEntry, clearHistory } = require("./services/historyStore");

const app = express();

app.use(express.json());

const publicDirectory = path.join(__dirname, "..", "public");
app.use(express.static(publicDirectory));

app.get("/api/history", (req, res) => {
  res.json({ entries: getEntries() });
});

app.delete("/api/history/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "invalid_id" });
  }

  const deleted = deleteEntry(id);

  if (!deleted) {
    return res.status(404).json({ status: "not_found" });
  }

  res.json({ status: "deleted" });
});

app.delete("/api/history", (req, res) => {
  clearHistory();
  res.json({ status: "cleared" });
});

registerFonnteWebhook(app);

app.get("/", (req, res) => {
  res.sendFile(path.join(publicDirectory, "index.html"));
});

app.listen(port, () => {
  console.log(`WA Gemini bot listening on http://localhost:${port}`);
});
