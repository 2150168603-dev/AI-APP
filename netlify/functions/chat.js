const OpenAI = require("openai");

exports.handler = async (event) => {
  // 只允许 POST 请求
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { message, systemPrompt } = JSON.parse(event.body);
    
    const apiKey = process.env.OPENAI_API_KEY;
    const baseURL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ reply: "后端未配置 OPENAI_API_KEY" }),
      };
    }

    if (!message || typeof message !== "string") {
      return {
        statusCode: 400,
        body: JSON.stringify({ reply: "缺少 message" }),
      };
    }

    const client = new OpenAI({ apiKey, baseURL });

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt || "你是一个友好的聊天AI" },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0].message.content;

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ reply }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ reply: "出错了 😢" }),
    };
  }
};
