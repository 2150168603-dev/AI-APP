# 🚀 Vercel 部署指南（超简单）

## 📋 你现在在 Vercel 控制台，对吧？

我看到你的截图了！让我一步步教你。

---

## 🎯 方法一：直接在 Vercel 导入项目（推荐）

### 步骤 1：连接 GitHub
你需要先把代码推送到 GitHub。

**在命令行运行**（我已经帮你初始化好 Git 了）：

```bash
# 1. 去 GitHub 创建新仓库
# 访问：https://github.com/new
# 仓库名：AI-Chat-App

# 2. 推送代码（替换下面的用户名和仓库名）
cd C:\Users\ASUS\.ai_completion\AI-APP
git remote add origin https://github.com/你的用户名/AI-Chat-App.git
git push -u origin main
```

### 步骤 2：在 Vercel 导入
1. 在 Vercel 控制台，点击 **"Add New"** → **"Project"**
2. 选择 **"Import Git Repository"**
3. 选择你刚推送的 **AI-Chat-App** 仓库
4. 点击 **"Import"**

### 步骤 3：配置项目
Vercel 会自动检测到这是一个 Vite 项目：

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

**不需要修改，直接下一步！**

### 步骤 4：添加环境变量（重要！）
在部署前，点击 **"Environment Variables"** 展开：

添加变量：
- **Name**: `DEEPSEEK_API_KEY`
- **Value**: `sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`
- **Environment**: 选择 **All** (Production, Preview, Development)

点击 **"Add"**

### 步骤 5：部署
点击 **"Deploy"** 按钮，等待 1-2 分钟。

### 步骤 6：测试
部署完成后，点击 **"Visit"** 访问你的网站！

---

## 🎯 方法二：使用 Vercel CLI（更快）

如果你不想用 GitHub，可以直接用命令行部署：

### 步骤 1：安装 Vercel CLI
```bash
npm install -g vercel
```

### 步骤 2：登录
```bash
vercel login
```
会打开浏览器让你登录。

### 步骤 3：部署
```bash
cd C:\Users\ASUS\.ai_completion\AI-APP
vercel
```

按照提示操作：
- Set up and deploy? **Y**
- Which scope? 选择你的账号
- Link to existing project? **N**
- What's your project's name? **ai-chat-app**
- In which directory is your code located? **.**
- Want to override the settings? **N**

### 步骤 4：添加环境变量
```bash
vercel env add DEEPSEEK_API_KEY
```
输入值：`sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`

选择环境：**All** (按空格选择，回车确认)

### 步骤 5：生产部署
```bash
vercel --prod
```

完成！🎉

---

## 📋 在 Vercel 控制台配置环境变量

如果你已经部署了，但忘记添加环境变量：

### 步骤 1：进入项目
在 Vercel 控制台，点击你的项目名称

### 步骤 2：进入设置
点击顶部的 **"Settings"** 标签

### 步骤 3：找到环境变量
在左侧菜单找到 **"Environment Variables"**

### 步骤 4：添加变量
1. 在 **"Key"** 输入：`DEEPSEEK_API_KEY`
2. 在 **"Value"** 输入：`sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`
3. 选择环境：勾选 **Production**, **Preview**, **Development**
4. 点击 **"Save"**

### 步骤 5：重新部署
1. 点击顶部的 **"Deployments"** 标签
2. 找到最新的部署
3. 点击右侧的 **"..."** → **"Redeploy"**
4. 确认重新部署

---

## ✅ 检查部署是否成功

### 1. 访问网站
点击 Vercel 给你的 URL（例如：https://ai-chat-app-xxx.vercel.app）

### 2. 测试功能
- ✅ 能看到登录页面
- ✅ 能登录
- ✅ 能选择 AI 角色
- ✅ 能发送消息
- ✅ AI 能正常回复

### 3. 查看日志
如果有问题，在 Vercel 控制台：
1. 点击项目
2. 点击 **"Deployments"**
3. 点击最新的部署
4. 点击 **"Functions"** 标签
5. 点击 **"chat"** 函数
6. 查看日志

---

## 🐛 常见问题

### Q1: 显示 "后端未配置 API_KEY"
**A**: 
1. 检查环境变量是否添加
2. 变量名必须是 `DEEPSEEK_API_KEY`（全大写）
3. 添加后必须重新部署

### Q2: 构建失败
**A**: 
1. 检查 Node.js 版本（Vercel 默认使用 Node 18）
2. 确保 `package.json` 完整
3. 查看构建日志找到具体错误

### Q3: API 函数不工作
**A**: 
1. 确保 `api/chat.js` 文件存在
2. 确保 `vercel.json` 配置正确
3. 查看 Functions 日志

### Q4: 如何查看 API 日志？
**A**: 
1. Vercel 控制台 → 你的项目
2. Deployments → 最新部署
3. Functions → chat
4. 查看 Logs

---

## 📊 Vercel vs Netlify

| 特性 | Vercel | Netlify |
|------|--------|---------|
| 部署速度 | ⚡ 更快 | 快 |
| 配置难度 | 😊 简单 | 简单 |
| Functions | ✅ 原生支持 | ✅ 支持 |
| 免费额度 | 100GB/月 | 100GB/月 |
| 推荐度 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 💡 提示

1. **Vercel 自动检测框架**，不需要手动配置
2. **环境变量必须添加**，否则聊天不工作
3. **每次推送到 GitHub 会自动部署**
4. **可以绑定自定义域名**
5. **自动提供 HTTPS**

---

## 🎉 部署成功！

你的 AI 聊天应用已经上线了！

**分享你的网站**：`https://你的项目名.vercel.app`

享受与 AI 伙伴的对话吧！💬✨

---

## 📞 需要帮助？

如果还有问题，告诉我：
1. 你在哪一步卡住了？
2. 看到什么错误信息？
3. 截图给我看看

我会帮你解决！🚀
