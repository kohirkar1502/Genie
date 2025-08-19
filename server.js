const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let chats = [];

app.post("/ask", async (req, res) => {
  const { thread } = req.body;
  const userPrompt = thread?.[thread.length - 1]?.content || "Hello";

  const fullPrompt = thread.map(msg => `${msg.role}: ${msg.content}`).join("\n");

  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemma:2b",
        prompt: fullPrompt,
        stream: true,
      }),
    });

    let resultText = "";
    for await (const chunk of response.body) {
      const data = chunk.toString().trim();
      try {
        const parsed = JSON.parse(data);
        if (parsed.response) {
          resultText += parsed.response;
        }
      } catch (err) {
        console.error("❌ Streaming parse failed:", err);
      }
    }

    if (!resultText) resultText = "⚠️ Genie couldn't respond.";

    chats.push({ id: Date.now().toString(), prompt: userPrompt, response: resultText });
    res.json({ response: resultText });
  } catch (err) {
    console.error("❌ Error in /ask:", err);
    res.status(500).json({ error: "Genie failed to respond." });
  }
});

app.post("/search", (req, res) => {
  const { keyword } = req.body;
  const results = chats.filter(
    c =>
      c.prompt.toLowerCase().includes(keyword.toLowerCase()) ||
      c.response.toLowerCase().includes(keyword.toLowerCase())
  );
  res.json({ results });
});

app.get("/chats", (req, res) => {
  res.json({ chats });
});

app.delete("/chats", (req, res) => {
  chats = [];
  res.json({ message: "Chat history cleared." });
});

app.listen(PORT, () => {
  console.log(`✅ Genie Server running on http://localhost:${PORT}`);
});
