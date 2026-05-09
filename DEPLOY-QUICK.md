# 🚀 快速部署指南

## 方法一：Netlify 部署（推荐）

### 步骤 1：准备代码
```bash
cd C:\Users\ASUS\.ai_completion\AI-APP
```

### 步骤 2：推送到 GitHub
1. 访问 https://github.com/new 创建新仓库
2. 运行以下命令：
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 步骤 3：部署到 Netlify
1. 访问 https://app.netlify.com
2. 点击 "Add new site" → "Import an existing project"
3. 选择 "GitHub" 并授权
4. 选择你刚创建的仓库
5. 构建设置会自动从 `netlify.toml` 读取，直接点击 "Deploy"

### 步骤 4：配置环境变量
1. 在 Netlify 项目页面，点击 "Site configuration" → "Environment variables"
2. 点击 "Add a variable"
3. 添加以下变量：
   - **Key**: `DEEPSEEK_API_KEY`
   - **Value**: `sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`（你的 DeepSeek API 密钥）
4. 点击 "Save"

### 步骤 5：重新部署
1. 回到 "Deploys" 页面
2. 点击 "Trigger deploy" → "Deploy site"
3. 等待构建完成（约 1-2 分钟）

### 步骤 6：测试
1. 点击生成的网址（例如：https://your-site-name.netlify.app）
2. 测试登录、聊天功能

---

## 方法二：Vercel 部署

### 步骤 1：安装 Vercel CLI
```bash
npm install -g vercel
```

### 步骤 2：登录
```bash
vercel login
```

### 步骤 3：部署
```bash
cd C:\Users\ASUS\.ai_completion\AI-APP
vercel
```

### 步骤 4：配置环境变量
```bash
vercel env add DEEPSEEK_API_KEY
# 输入: sk-6fe008d46a3e4ad4a33f0d4c8a5c616c
```

### 步骤 5：重新部署
```bash
vercel --prod
```

---

## 方法三：使用 Netlify CLI（最快）

### 步骤 1：安装 Netlify CLI
```bash
npm install -g netlify-cli
```

### 步骤 2：登录
```bash
netlify login
```

### 步骤 3：部署
```bash
cd C:\Users\ASUS\.ai_completion\AI-APP
netlify deploy --prod
```

### 步骤 4：配置环境变量
1. 访问 Netlify 控制台
2. 找到你的站点
3. 添加环境变量 `DEEPSEEK_API_KEY`

---

## ✅ 部署检查清单

- [ ] 代码已推送到 GitHub
- [ ] Netlify/Vercel 已连接仓库
- [ ] 环境变量 `DEEPSEEK_API_KEY` 已设置
- [ ] 构建成功（绿色勾）
- [ ] 网站可以访问
- [ ] 可以登录
- [ ] 可以发送消息并收到 AI 回复

---

## 🔧 环境变量说明

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `DEEPSEEK_API_KEY` | sk-6fe008d46a3e4ad4a33f0d4c8a5c616c | 你的 DeepSeek API 密钥 |
| `DEEPSEEK_BASE_URL` | https://api.deepseek.com/v1 | （可选）API 地址 |
| `DEEPSEEK_MODEL` | deepseek-chat | （可选）模型名称 |

---

## 🐛 常见问题

**Q: 构建失败？**
- 检查 `package.json` 是否完整
- 确保 Node.js 版本 >= 18

**Q: 聊天不工作？**
- 检查环境变量是否正确设置
- 打开浏览器控制台（F12）查看错误

**Q: 显示 "后端未配置 API_KEY"？**
- 在 Netlify/Vercel 控制台添加环境变量
- 重新部署

---

## 💡 提示

- **Netlify 免费额度**：100GB 带宽/月，125,000 次函数调用/月
- **Vercel 免费额度**：100GB 带宽/月，100 小时函数执行时间/月
- **推荐使用自定义域名**
- **HTTPS 自动启用**

---

需要详细文档？查看 `NETLIFY-DEPLOY.md`
