# 🤖 口袋智能体 AI APP

一个基于 React + Vite + Express 的智能聊天应用，支持多个 AI 角色对话。

## ✨ 特性

- 🎭 多个 AI 角色，每个都有独特的性格
- 💬 流畅的聊天体验，支持输入法
- 📱 响应式设计，支持移动端和桌面端
- 🎨 精美的 UI 设计
- 🔐 安全的 API 密钥管理

## 🚀 快速开始

### 本地开发

1. **安装依赖**
```bash
npm install
```

2. **配置环境变量**
```bash
# 复制环境变量模板
copy .env.example .env

# 编辑 .env 文件，填入你的 OPENAI_API_KEY
```

3. **启动开发服务器**
```bash
# 启动前端开发服务器（端口 5174）
npm run dev

# 在另一个终端启动后端服务器（端口 3000）
npm run server
```

4. **访问应用**
打开浏览器访问 http://localhost:5174

### 生产部署

1. **构建项目**
```bash
npm run build
```

2. **启动生产服务器**
```bash
# Windows
start.bat

# Linux/Mac
node server.cjs
```

详细部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📦 项目结构

```
AI-APP/
├── src/                # 前端源代码
│   ├── App.jsx        # 主应用组件
│   ├── main.jsx       # 入口文件
│   └── assets/        # 静态资源
├── dist/              # 构建产物
├── server.cjs         # 后端服务器
├── package.json       # 项目配置
└── vite.config.js     # Vite 配置
```

## 🎭 AI 角色

- **袋袋** - 系统小助手，活泼可爱
- **心心** - 治愈系少女，温柔体贴
- **陆沉** - 优雅执政官，成熟冷静
- **顾言** - 桀骜少年，外冷内热
- **沈泽** - 高冷学长，逻辑严密
- **许阳** - 阳光少年，充满活力

## 🛠️ 技术栈

- **前端**: React 19 + Vite 8 + Tailwind CSS 4
- **后端**: Express 5 + OpenAI API
- **图标**: Lucide React
- **测试**: Vitest + Playwright

## 📝 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `OPENAI_API_KEY` | OpenAI API 密钥 | - |
| `OPENAI_BASE_URL` | API 基础地址 | https://api.openai.com/v1 |
| `OPENAI_MODEL` | 使用的模型 | gpt-4o-mini |
| `PORT` | 服务器端口 | 3000 |

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

感谢所有贡献者和使用者！

---

Made with ❤️ by TREA & Kiro
