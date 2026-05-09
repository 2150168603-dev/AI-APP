const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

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

const getCandidatesForPinyin = (pinyinKey, limit = 12) => {
  const p = (pinyinKey || "").toString().toLowerCase().trim();
  if (!p) return [];
  const base = Array.isArray(basePinyinLexicon[p]) ? basePinyinLexicon[p] : [];
  return base.slice(0, limit);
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

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ code: 405, data: { words: [], sentences: [] } }) };
  }

  const q = (event.queryStringParameters?.q || event.queryStringParameters?.query || "").toString().trim();
  const isPinyin = /^[a-z]+$/i.test(q);
  const words = isPinyin ? getCandidatesForPinyin(q, 12) : [];
  const seed = words[0] || q;
  const sentences = buildSentences(seed);

  return {
    statusCode: 200,
    headers: { ...corsHeaders, "Cache-Control": "public, max-age=10" },
    body: JSON.stringify({ code: 200, data: { words, sentences } }),
  };
};

