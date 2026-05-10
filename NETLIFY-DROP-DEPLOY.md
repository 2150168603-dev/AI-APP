# 🚀 Netlify 拖拽部署指南

## 📦 部署文件已准备好

**文件位置：**
- 📁 文件夹：`C:\Users\ASUS\.ai_completion\AI-APP\netlify-deploy`
- 📦 压缩包：`C:\Users\ASUS\.ai_completion\AI-APP\AI-APP-Netlify-Deploy.zip`

---

## 🎯 方法一：直接拖拽文件夹（推荐）

### 步骤 1：访问 Netlify Drop
打开浏览器，访问：https://app.netlify.com/drop

### 步骤 2：拖拽部署
1. 打开文件资源管理器
2. 找到 `C:\Users\ASUS\.ai_completion\AI-APP\netlify-deploy` 文件夹
3. **将整个 netlify-deploy 文件夹拖拽到 Netlify Drop 页面**
4. 等待上传完成（约 30 秒）

### 步骤 3：配置环境变量（必须！）
1. 上传完成后，点击生成的站点链接
2. 点击 **"Site configuration"**
3. 点击左侧 **"Environment variables"**
4. 点击 **"Add a variable"**
5. 添加：
   - **Key**: `DEEPSEEK_API_KEY`
   - **Value**: `sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`
   - **Scopes**: 选择 **All scopes**
6. 点击 **"Save"**

### 步骤 4：重新部署
1. 点击左侧 **"Deploys"**
2. 点击 **"Trigger deploy"** → **"Deploy site"**
3. 等待部署完成（约 30 秒）

### 步骤 5：测试
1. 点击站点 URL（例如：`https://random-name-123.netlify.app`）
2. 测试功能：
   - ✅ 登录
   - ✅ 选择 AI 角色
   - ✅ 发送消息
   - ✅ 接收 AI 回复

---

## 🎯 方法二：使用压缩包

### 步骤 1：解压文件
1. 找到 `AI-APP-Netlify-Deploy.zip`
2. 右键 → 解压到当前文件夹
3. 会得到一个 `netlify-deploy` 文件夹

### 步骤 2：按照方法一的步骤部署

---

## 📋 部署检查清单

部署前：
- [x] `netlify-deploy` 文件夹已创建
- [x] 包含 `index.html` 和 `assets` 文件夹
- [x] 包含 `.netlify/functions/chat.cjs`
- [x] 包含 `_redirects` 文件
- [x] 包含 `netlify.toml` 文件

部署后：
- [ ] 网站可以访问
- [ ] 已添加环境变量 `DEEPSEEK_API_KEY`
- [ ] 已重新部署
- [ ] 登录功能正常
- [ ] 聊天功能正常
- [ ] AI 能正常回复

---

## ⚠️ 重要提示

### 1. 必须配置环境变量
如果不配置 `DEEPSEEK_API_KEY`，聊天功能会显示错误：
```
"后端未配置 API_KEY，请在 Netlify 环境变量中设置 DEEPSEEK_API_KEY"
```

### 2. 拖拽部署的限制
- ❌ 不支持自动部署（每次更新需要重新拖拽）
- ❌ 不支持版本控制
- ✅ 但是部署速度快，适合快速测试

### 3. 建议后续升级
部署成功后，建议改用 GitHub 连接方式：
1. 将代码推送到 GitHub
2. 在 Netlify 连接 GitHub 仓库
3. 享受自动部署功能

---

## 🐛 常见问题

### Q1: 拖拽后显示 404？
**A**: 确保拖拽的是整个 `netlify-deploy` 文件夹，不是里面的单个文件。

### Q2: 聊天不工作，显示 "后端未配置 API_KEY"？
**A**: 
1. 检查是否添加了环境变量 `DEEPSEEK_API_KEY`
2. 检查变量值是否正确：`sk-6fe008d46a3e4ad4a33f0d4c8a5c616c`
3. 添加后必须重新部署

### Q3: 显示 "出错了 😢"？
**A**: 
1. 打开浏览器控制台（F12）查看错误
2. 可能是 API 密钥无效或配额用完
3. 检查 Netlify Functions 日志

### Q4: Functions 不工作？
**A**: 
1. 确保 `.netlify/functions/chat.cjs` 文件存在
2. 确保 `netlify.toml` 文件存在
3. 查看 Netlify 控制台的 Functions 日志

### Q5: 如何查看 Functions 日志？
**A**: 
1. 进入 Netlify 项目
2. 点击 "Functions"
3. 点击 "chat"
4. 查看 "Function log"

---

## 📊 文件夹结构

```
netlify-deploy/
├── index.html                      # 主页面
├── favicon.svg                     # 网站图标
├── icons.svg                       # SVG 图标
├── _redirects                      # 路由重定向配置
├── netlify.toml                    # Netlify 配置文件
├── README.txt                      # 部署说明
├── assets/                         # 静态资源
│   ├── index-*.js                  # JavaScript 文件
│   ├── index-*.css                 # CSS 文件
│   ├── char-*.jpg                  # 角色头像
│   ├── login-bg-*.jpg              # 登录背景
│   └── logo-*.jpg                  # Logo
└── .netlify/
    └── functions/
        ├── chat.cjs                # 聊天 API 函数
        └── package.json            # 函数依赖
```

---

## 💡 提示

1. **自定义域名**：部署后可以在 Netlify 设置自定义域名
2. **HTTPS**：Netlify 自动提供 HTTPS
3. **免费额度**：
   - 100GB 带宽/月
   - 125,000 次函数调用/月
4. **性能优化**：Netlify 自动提供 CDN 加速

---

## 🎉 部署成功后

你的 AI 聊天应用就上线了！

**分享链接**：`https://你的站点名.netlify.app`

**功能特性**：
- ✅ 多角色 AI 对话
- ✅ 真人感强的回复
- ✅ 自动滚动
- ✅ 等级成长系统
- ✅ 动态广场
- ✅ 自定义智能体
- ✅ 多语言支持

---

需要帮助？查看其他文档：
- `DEPLOY-QUICK.md` - 快速部署指南
- `NETLIFY-DEPLOY.md` - 详细部署文档
- `READY-TO-DEPLOY.md` - 部署准备总结
