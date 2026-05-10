// Vercel Serverless Function for AI Chat
export default async function handler(req, res) {
  // 设置 CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 处理 OPTIONS 请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ reply: 'Method Not Allowed' });
  }

  try {
    const { message, systemPrompt } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ reply: '缺少 message' });
    }

    // 直接使用 API 配置（已内置）
    const apiKey = 'sk-6fe008d46a3e4ad4a33f0d4c8a5c616c';
    const baseURL = 'https://api.deepseek.com/v1';
    const model = 'deepseek-chat';

    // 调用 DeepSeek API
    const response = await fetch(`${baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt || '你是一个友好的聊天AI' },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error:', errorText);
      return res.status(500).json({ reply: '出错了 😢' });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || '抱歉，我没有理解你的意思';

    return res.status(200).json({ reply });

  } catch (error) {
    console.error('Chat Error:', error);
    return res.status(500).json({ reply: '出错了 😢' });
  }
}
