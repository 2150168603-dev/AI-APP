========================================
AI 聊天应用 - Netlify 部署包
========================================

📦 这个文件夹包含了完整的部署文件

📋 部署步骤：

1. 访问 Netlify Drop 页面
   https://app.netlify.com/drop

2. 将整个 netlify-deploy 文件夹拖拽到网页上
   （注意：是拖拽整个文件夹，不是里面的文件）

3. 等待上传和部署完成（约 30 秒）

4. 配置环境变量（重要！）
   - 点击部署后的站点
   - 进入 Site configuration → Environment variables
   - 添加变量：
     Key: DEEPSEEK_API_KEY
     Value: sk-6fe008d46a3e4ad4a33f0d4c8a5c616c

5. 重新部署
   - 进入 Deploys 页面
   - 点击 Trigger deploy → Deploy site

6. 测试
   - 访问你的网站
   - 测试登录和聊天功能

========================================

⚠️ 重要提示：

1. 必须配置 DEEPSEEK_API_KEY 环境变量，否则聊天功能不工作
2. 拖拽部署后，每次更新都需要重新拖拽整个文件夹
3. 建议后续改用 GitHub 连接方式，可以自动部署

========================================

📁 文件夹结构：

netlify-deploy/
├── index.html              # 主页面
├── assets/                 # 静态资源
├── _redirects              # 路由配置
├── netlify.toml            # Netlify 配置
└── .netlify/
    └── functions/
        ├── chat.cjs        # 聊天 API 函数
        └── package.json    # 函数依赖

========================================

需要帮助？查看主项目文件夹中的：
- DEPLOY-QUICK.md
- NETLIFY-DEPLOY.md
- READY-TO-DEPLOY.md

========================================
