const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: "sk-854ef00732b944aaaf0ae24b38358b0a",
  baseURL: "https://api.deepseek.com/v1",
});

async function test() {
  try {
    console.log("正在测试 DeepSeek API...");
    
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "你是一个友好的AI助手" },
        { role: "user", content: "你好" },
      ],
    });

    console.log("✅ API 测试成功！");
    console.log("回复:", completion.choices[0].message.content);
  } catch (err) {
    console.error("❌ API 测试失败:");
    console.error("错误信息:", err.message);
    if (err.response?.data) {
      console.error("详细错误:", JSON.stringify(err.response.data, null, 2));
    }
    if (err.code) {
      console.error("错误代码:", err.code);
    }
  }
}

test();
