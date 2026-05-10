const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const path = require("path");
const compression = require("compression");
const fs = require("fs");

// 加载 .env 文件
require("dotenv").config();

const app = express();
app.use(compression());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",").map((s) => s.trim()) : "*",
  })
);
app.use(express.json());

// 强制使用 DeepSeek 配置
const apiKey = "sk-6fe008d46a3e4ad4a33f0d4c8a5c616c";
const baseURL = "https://api.deepseek.com/v1";
const model = "deepseek-chat";

if (!apiKey) {
  console.error("Missing OPENAI_API_KEY in environment variables.");
} else {
  console.log("API Key 已加载:", apiKey.substring(0, 10) + "...");
  console.log("Base URL:", baseURL);
  console.log("Model:", model);
}

const client = new OpenAI({
  apiKey,
  baseURL,
  timeout: 60000, // 60秒超时
  maxRetries: 2, // 最多重试2次
});

const lexiconPath = path.join(__dirname, "lexicon.user.json");
const basePinyinLexicon = {
  ni: ["你", "呢", "尼"],
  hao: ["好", "号", "浩"],
  wo: ["我", "窝", "握"],
  ai: ["爱", "矮", "挨"],
  shi: ["是", "时", "事", "十"],
  zai: ["在", "再", "载"],
  ma: ["吗", "妈", "马"],
  le: ["了", "乐", "勒"],
  bu: ["不", "部", "步"],
  hen: ["很", "狠", "痕"],
  xie: ["谢", "写", "些"],
  zaijian: ["再见"],
  jing: ["京", "景", "静"],
  tian: ["天", "田"],
  zen: ["怎"],
  me: ["么"],
  yang: ["样", "养", "杨"],
  gan: ["感", "敢", "干"],
  jue: ["觉", "决", "绝"],
  xin: ["心", "新", "信"],
  qing: ["情", "请", "轻"],
};

let userLexicon = {};
try {
  if (fs.existsSync(lexiconPath)) {
    const raw = fs.readFileSync(lexiconPath, "utf8");
    const parsed = raw ? JSON.parse(raw) : {};
    if (parsed && typeof parsed === "object") userLexicon = parsed;
  }
} catch {
  userLexicon = {};
}

let lexiconWriteTimer = null;
const scheduleLexiconWrite = () => {
  if (lexiconWriteTimer) return;
  lexiconWriteTimer = setTimeout(() => {
    lexiconWriteTimer = null;
    try {
      fs.writeFileSync(lexiconPath, JSON.stringify(userLexicon, null, 2), "utf8");
    } catch {
    }
  }, 50);
};

const rememberLexiconEntry = (pinyinKey, word) => {
  const p = (pinyinKey || "").toString().toLowerCase().trim();
  const w = (word || "").toString().trim();
  if (!p || !w) return;
  const bucket = userLexicon[p] && typeof userLexicon[p] === "object" ? userLexicon[p] : {};
  bucket[w] = typeof bucket[w] === "number" ? bucket[w] + 1 : 1;
  userLexicon[p] = bucket;
  scheduleLexiconWrite();
};

const getCandidatesForPinyin = (pinyinKey, limit = 12) => {
  const p = (pinyinKey || "").toString().toLowerCase().trim();
  if (!p) return [];
  const base = Array.isArray(basePinyinLexicon[p]) ? basePinyinLexicon[p] : [];
  const userBucket = userLexicon[p] && typeof userLexicon[p] === "object" ? userLexicon[p] : {};
  const userSorted = Object.entries(userBucket)
    .filter(([w, c]) => typeof w === "string" && w && typeof c === "number")
    .sort((a, b) => b[1] - a[1])
    .map(([w]) => w);
  const out = [];
  const seen = new Set();
  for (const w of userSorted) {
    if (seen.has(w)) continue;
    seen.add(w);
    out.push(w);
    if (out.length >= limit) return out;
  }
  for (const w of base) {
    if (seen.has(w)) continue;
    seen.add(w);
    out.push(w);
    if (out.length >= limit) return out;
  }
  return out;
};

const buildSentences = (seed) => {
  const s = (seed || "").toString().trim().slice(0, 12) || "这个";
  const list = [
    `我觉得${s}挺重要的。`,
    `关于${s}，我们可以慢慢聊。`,
    `现在提到${s}，你最在意哪点？`,
    `如果从${s}开始，你希望怎么做？`,
    `我会陪你把${s}说清楚。`,
  ];
  return list.map((t) => (t.length > 30 ? t.slice(0, 29) + "。" : t));
};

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

    console.log("收到聊天请求:", message.substring(0, 50));

    // 使用 fetch 直接调用 DeepSeek API
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: "system", content: systemPrompt || "你是一个友好的聊天AI" },
          { role: "user", content: message },
        ],
      }),
      signal: AbortSignal.timeout(30000), // 30秒超时
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("API错误:", errorData);
      throw new Error(`API返回错误: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;
    console.log("AI回复:", reply.substring(0, 50));

    res.json({ reply });

  } catch (err) {
    console.error("聊天错误:", err.message);
    res.status(500).json({ reply: "抱歉，我现在有点累了，请稍后再试～ 😢" });
  }
});

app.get("/v1/associate", (req, res) => {
  const q = (req.query.q || req.query.query || "").toString().trim();
  const isPinyin = /^[a-z]+$/i.test(q);
  const words = isPinyin ? getCandidatesForPinyin(q, 12) : [];
  const seed = words[0] || q;
  const sentences = buildSentences(seed);
  res.setHeader("Cache-Control", "public, max-age=10");
  res.json({ code: 200, data: { words, sentences } });
});

app.post("/v1/lexicon", (req, res) => {
  const { pinyin: py, word } = req.body || {};
  const p = (py || "").toString().toLowerCase().trim();
  const w = (word || "").toString().trim();
  if (!p || !w) {
    res.status(400).json({ code: 400, message: "缺少 pinyin 或 word" });
    return;
  }
  rememberLexiconEntry(p, w);
  res.json({ code: 200, data: { pinyin: p, word: w } });
});

app.post("/handwrite", async (req, res) => {
  try {
    const { imageDataUrl, lang } = req.body;
    if (!apiKey) {
      res.status(500).json({ text: "" });
      return;
    }
    if (!imageDataUrl || typeof imageDataUrl !== "string") {
      res.status(400).json({ text: "" });
      return;
    }

    const instruction =
      lang === "en"
        ? "Read the handwritten text in the image. Return only the recognized text. Do not add any explanation."
        : "识别图片里的手写文字，只返回识别到的文字本身，不要解释。";

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: instruction },
        {
          role: "user",
          content: [
            { type: "text", text: instruction },
            { type: "image_url", image_url: { url: imageDataUrl } },
          ],
        },
      ],
    });

    const text = completion.choices?.[0]?.message?.content ?? "";
    res.json({ text });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ text: "" });
  }
});

const distDir = path.join(__dirname, "dist");
app.use(express.static(distDir));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`后端运行在 http://localhost:${port}`);
  console.log(`局域网访问: http://192.168.214.98:${port}`);
});
