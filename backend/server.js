import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    // 🔥 Call Ollama (stream = false gives clean JSON)
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "medllama2",
        prompt: userMessage,
        stream: false     // 👈 IMPORTANT FIX
      }),
    });

    const data = await response.json(); // clean JSON (works now)
    const aiReply = data.response;

    res.json({ reply: aiReply });

  } catch (error) {
    console.error("Backend error:", error);
    res.status(500).json({ reply: "Server error while generating response." });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
