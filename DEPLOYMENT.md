# 部署指南

## 🚀 部署到 Vercel

### 方法 1：通过 GitHub 自动部署（推荐）

1. 访问 https://vercel.com/new
2. 导入你的 GitHub 仓库：`ByteWizard-ai/my-user-manager`
3. Vercel 会自动检测 Next.js 项目
4. 点击 "Deploy"
5. 等待部署完成（约 1-2 分钟）
6. 获得 `.vercel.app` 域名

### 方法 2：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

### 方法 3：一键部署按钮

点击下方按钮直接部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ByteWizard-ai/my-user-manager)

---

## 📝 部署后的访问链接

部署完成后，你会得到一个类似这样的链接：
```
https://my-user-manager-xxx.vercel.app
```

---

## ✨ 功能说明

- ✅ 首页：展示系统介绍
- ✅ 注册：`/register` - 用户注册
- ✅ 登录：`/login` - 用户登录
- ✅ 仪表板：`/dashboard` - 用户中心
- ✅ 注销：在仪表板中点击注销按钮

---

## 🔧 本地运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

访问 http://localhost:3000

---

**立即部署，体验完整的用户管理系统！**
