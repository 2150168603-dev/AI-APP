const OpenAI = require("openai");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ text: "" }) };
  }

  let payload;
  try {
    payload = event.body ? JSON.parse(event.body) : {};
  } catch {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ text: "" }) };
  }

  const { imageDataUrl, lang } = payload;
  if (!imageDataUrl || typeof imageDataUrl !== "string") {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ text: "" }) };
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    return { statusCode: 500, headers: corsHeaders, body: JSON.stringify({ text: "" }) };
  }

  const instruction =
    lang === "en"
      ? "Read the handwritten text in the image. Return only the recognized text. Do not add any explanation."
      : "识别图片里的手写文字，只返回识别到的文字本身，不要解释。";

  const client = new OpenAI({ apiKey, baseURL });

  try {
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
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ text }) };
  } catch {
    return { statusCode: 500, headers: corsHeaders, body: JSON.stringify({ text: "" }) };
  }
};
