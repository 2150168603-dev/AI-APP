# 部署指南

## 📦 构建完成

项目已成功构建！构建产物在 `dist` 目录中。

## 🚀 部署步骤

### 方案一：使用 Vercel（推荐）

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Import Project"
3. 选择你的 GitHub 仓库（需要先把代码推送到 GitHub）
4. 配置环境变量：
   - `OPENAI_API_KEY`: 你的 OpenAI API 密钥
   - `OPENAI_BASE_URL`: (可选) 自定义 API 地址
   - `OPENAI_MODEL`: (可选) 默认 gpt-4o-mini
5. 点击 "Deploy"

### 方案二：使用 Netlify

1. 访问 [netlify.com](https://netlify.com)
2. 拖拽 `dist` 文件夹到网页上
3. 或者连接 GitHub 仓库自动部署

**注意：** Netlify 需要配置 serverless functions 来运行后端

### 方案三：使用云服务器（阿里云/腾讯云等）

1. 将整个项目上传到服务器
2. 安装 Node.js (建议 v18+)
3. 运行以下命令：

```bash
# 安装依赖
npm install

# 构建项目（如果还没构建）
npm run build

# 设置环境变量
export OPENAI_API_KEY="你的API密钥"
export PORT=3000

# 启动服务器
node server.cjs
```

4. 使用 PM2 保持进程运行：

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start server.cjs --name ai-app

# 设置开机自启
pm2 startup
pm2 save
```

### 方案四：使用 Docker

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "server.cjs"]
```

构建和运行：

```bash
docker build -t ai-app .
docker run -p 3000:3000 -e OPENAI_API_KEY="你的密钥" ai-app
```

## 🔧 环境变量配置

在部署平台或服务器上设置以下环境变量：

| 变量名 | 必需 | 默认值 | 说明 |
|--------|------|--------|------|
| `OPENAI_API_KEY` | ✅ | - | OpenAI API 密钥 |
| `OPENAI_BASE_URL` | ❌ | https://api.openai.com/v1 | API 基础地址 |
| `OPENAI_MODEL` | ❌ | gpt-4o-mini | 使用的模型 |
| `PORT` | ❌ | 3000 | 服务器端口 |
| `CORS_ORIGIN` | ❌ | * | 允许的跨域来源 |

## 📝 部署检查清单

- [ ] 代码已构建（`npm run build`）
- [ ] 环境变量已配置
- [ ] OPENAI_API_KEY 已设置
- [ ] 服务器端口已开放
- [ ] 域名已绑定（如果需要）
- [ ] HTTPS 已配置（推荐）

## 🌐 访问应用

部署成功后，访问你的域名或服务器 IP 即可使用应用！

## 💡 提示

- 建议使用 HTTPS 保护 API 密钥
- 可以使用 Nginx 作为反向代理
- 定期备份用户词库文件 `lexicon.user.json`
- 监控 API 使用量，避免超额

## 🆘 常见问题

**Q: 部署后无法连接 AI？**
A: 检查 OPENAI_API_KEY 是否正确设置

**Q: 跨域错误？**
A: 设置 CORS_ORIGIN 环境变量

**Q: 服务器重启后应用停止？**
A: 使用 PM2 或 systemd 管理进程

---

需要帮助？查看项目文档或提交 Issue。
