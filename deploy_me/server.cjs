const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.OPENAI_API_KEY;
const baseURL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

if (!apiKey) {
  console.error("Missing OPENAI_API_KEY in environment variables.");
}

const client = new OpenAI({ apiKey, baseURL });

app.post("/chat", async (req, res) => {
  try {
    const { message, systemPrompt } = req.body;
    if (!apiKey) {
      res.status(500).json({ reply: "后端未配置 OPENAI_API_KEY" });
      return;
    }
    if (!message || typeof message !== "string") {
      res.status(400).json({ reply: "缺少 message" });
      return;
    }

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt || "你是一个友好的聊天AI" },
        { role: "user", content: message }
      ]
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.json({ reply: "出错了 😢" });
  }
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`后端运行在 http://localhost:${port}`);
});
