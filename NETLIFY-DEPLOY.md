# Netlify 部署指南

## 📦 新的压缩包已创建

文件位置：`C:\Users\ASUS\Documents\AI-APP-netlify.zip`

## 🚀 Netlify 部署步骤

### 方法一：通过 GitHub（推荐）

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 创建一个新仓库

2. **推送代码到 GitHub**
   ```bash
   cd C:\Users\ASUS\.ai_completion\AI-APP
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

3. **连接 Netlify**
   - 访问 https://app.netlify.com
   - 点击 "Add new site" → "Import an existing project"
   - 选择 "GitHub"
   - 选择你的仓库
   - 构建设置会自动从 `netlify.toml` 读取

4. **配置环境变量**
   - 在 Netlify 项目设置中，找到 "Environment variables"
   - 添加（使用 DeepSeek API，推荐）：
     - `DEEPSEEK_API_KEY`: 你的 DeepSeek API 密钥（例如：sk-6fe008d46a3e4ad4a33f0d4c8a5c616c）
     - `DEEPSEEK_BASE_URL`: (可选) 默认 https://api.deepseek.com/v1
     - `DEEPSEEK_MODEL`: (可选) 默认 deepseek-chat
   - 或者使用 OpenAI API：
     - `OPENAI_API_KEY`: 你的 OpenAI API 密钥
     - `OPENAI_BASE_URL`: (可选) 默认 https://api.openai.com/v1
     - `OPENAI_MODEL`: (可选) 默认 gpt-4o-mini

5. **部署**
   - 点击 "Deploy site"
   - 等待构建完成

### 方法二：直接拖拽部署（快速测试）

1. **访问 Netlify**
   - 打开 https://app.netlify.com/drop

2. **拖拽 dist 文件夹**
   - 先在本地运行 `npm run build`
   - 把 `dist` 文件夹拖到网页上

   ⚠️ **注意**：这种方式只能部署前端，后端 API 不会工作！

### 方法三：使用 Netlify CLI

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录**
   ```bash
   netlify login
   ```

3. **初始化项目**
   ```bash
   cd C:\Users\ASUS\.ai_completion\AI-APP
   netlify init
   ```

4. **部署**
   ```bash
   netlify deploy --prod
   ```

## ⚙️ 已配置的文件

✅ `netlify.toml` - Netlify 配置文件
✅ `netlify/functions/chat.js` - Serverless 函数（处理 AI 聊天）

## 🔧 环境变量

在 Netlify 项目设置中配置：

### 使用 DeepSeek API（推荐，性价比高）

| 变量名 | 必需 | 说明 | 示例 |
|--------|------|------|------|
| `DEEPSEEK_API_KEY` | ✅ | DeepSeek API 密钥 | sk-6fe008d46a3e4ad4a33f0d4c8a5c616c |
| `DEEPSEEK_BASE_URL` | ❌ | API 基础地址 | https://api.deepseek.com/v1 |
| `DEEPSEEK_MODEL` | ❌ | 使用的模型 | deepseek-chat |

### 或使用 OpenAI API

| 变量名 | 必需 | 说明 |
|--------|------|------|
| `OPENAI_API_KEY` | ✅ | OpenAI API 密钥 |
| `OPENAI_BASE_URL` | ❌ | API 基础地址 |
| `OPENAI_MODEL` | ❌ | 使用的模型 |

## 📝 部署后检查

- [ ] 网站可以访问
- [ ] 可以登录
- [ ] 可以选择 AI 角色
- [ ] 可以发送消息并收到回复
- [ ] 输入法正常工作

## 🐛 常见问题

**Q: 部署成功但无法聊天？**
A: 检查环境变量 `DEEPSEEK_API_KEY` 或 `OPENAI_API_KEY` 是否正确设置

**Q: 显示 "出错了 😢"？**
A: 打开浏览器控制台（F12）查看错误信息，可能是 API 密钥问题或 API 配额用完

**Q: 构建失败？**
A: 确保 `package.json` 和 `netlify.toml` 都已上传

**Q: Functions 不工作？**
A: 确保 `netlify/functions/chat.js` 文件存在

## 💡 提示

- Netlify 免费版有每月 100GB 带宽限制
- Serverless Functions 每月有 125,000 次调用限制
- 建议使用自定义域名
- 启用 HTTPS（Netlify 自动提供）

---

需要帮助？查看 Netlify 文档：https://docs.netlify.com
