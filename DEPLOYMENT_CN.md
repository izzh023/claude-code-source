# Claude Code 2.1.88 部署指南

> 本指南详细说明如何从源码构建和部署 Claude Code 2.1.88

---

## 📋 目录

- [环境要求](#环境要求)
- [安装步骤](#安装步骤)
- [项目结构](#项目结构)
- [构建说明](#构建说明)
- [运行测试](#运行测试)
- [常见问题](#常见问题)

---

## 环境要求

### 必需环境

| 项目 | 版本要求 | 说明 |
|------|---------|------|
| **Node.js** | >= 18.0.0 | 推荐使用 LTS 版本 |
| **npm** | >= 9.0.0 | 或使用 yarn/pnpm |
| **Git** | >= 2.30 | 用于版本控制 |

### 推荐环境

| 项目 | 版本 | 说明 |
|------|------|------|
| **TypeScript** | ^5.0 | 类型检查 |
| **Bun** | ^1.0 | 更快的产品级 JS 运行时和打包工具 |

### 系统要求

- **操作系统**: macOS 10.15+ / Linux (Ubuntu 20.04+) / Windows 10+
- **内存**: 最少 4GB RAM（推荐 8GB+）
- **磁盘**: 至少 1GB 可用空间

---

## 安装步骤

### 方法一：从 npm 安装（已下架版本）

> ⚠️ 官方 npm 仓库已下架 2.1.88 版本，可使用腾讯镜像

```bash
# 使用腾讯云镜像安装
npm install -g https://mirrors.cloud.tencent.com/npm/@anthropic-ai/claude-code/-/claude-code-2.1.88.tgz

# 验证安装
claude-code --version
```

### 方法二：从源码构建

#### 1. 克隆仓库

```bash
git clone https://github.com/izzh023/claude-code-source.git
cd claude-code-source
```

#### 2. 安装依赖

```bash
# 使用 npm
npm install

# 或使用 pnpm（更快）
pnpm install

# 或使用 yarn
yarn install
```

#### 3. 类型检查

```bash
# 运行 TypeScript 类型检查
npx tsc --noEmit

# 或监听模式
npx tsc --watch
```

#### 4. 构建

```bash
# 全量构建
npm run build

# 开发模式（监视文件变化）
npm run dev

# 仅构建 CLI
npm run build:cli
```

---

## 项目结构

```
claude-code-source/
├── src/                          # 核心源码目录
│   ├── entrypoints/              # CLI 入口点
│   ├── commands/                 # 命令系统 (login, mcp, review, tasks 等)
│   ├── components/               # React + Ink 终端 UI 组件
│   ├── services/                 # 核心业务逻辑
│   ├── hooks/                    # 交互式终端状态管理
│   ├── utils/                   # 工具函数（认证、文件操作、进程管理）
│   ├── ink/                      # 终端渲染基础设施
│   ├── tools/                    # 工具系统
│   ├── hooks/                    # React Hooks
│   └── ...
├── vendor/                       # 第三方库
├── node_modules/                 # 依赖包
├── claude-code-2.1.88.tgz       # 原始 npm 包
└── DEPLOYMENT_CN.md             # 本部署指南
```

### 核心目录说明

| 目录 | 功能 |
|------|------|
| `src/entrypoints/` | CLI 程序入口与初始化逻辑 |
| `src/commands/` | 支持 login, mcp, review, tasks 等命令 |
| `src/components/` | 基于 React + Ink 的终端 UI 组件 |
| `src/services/` | 策略、同步、远程能力等核心服务 |
| `src/hooks/` | 交互式终端状态管理 |
| `src/utils/` | 认证、文件操作、进程管理等工具函数 |
| `src/ink/` | 定制的终端渲染基础设施 |

---

## 构建说明

### 构建配置要求

由于本项目是从 source map 还原的源码，需要以下配置：

#### 1. 创建 package.json

```json
{
  "name": "@anthropic-ai/claude-code",
  "version": "2.1.88",
  "description": "Claude Code - AI coding assistant",
  "main": "dist/index.js",
  "bin": {
    "claude-code": "./dist/cli.js"
  },
  "scripts": {
    "build": "tsc && bun run build:bundle",
    "dev": "tsc --watch",
    "lint": "eslint src/**/*.ts"
  },
  "dependencies": {
    "@anthropic-ai/sdk": "^0.20.0",
    "ink": "^4.4.0",
    "react": "^18.2.0",
    "zx": "^7.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0"
  }
}
```

#### 2. TypeScript 配置

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

#### 3. 处理 Bun 宏

源码中使用了 `bun:bundle` 宏，需要安装 Bun 并配置：

```bash
# 安装 Bun
curl -fsSL https://bun.sh/install | bash

# 使用 Bun 构建
bun run build
```

---

## 运行测试

### 本地运行

```bash
# 开发模式
npm run dev

# 或直接运行
node dist/cli.js
```

### 测试命令

```bash
# 登录
claude-code login

# 启动交互模式
claude-code

# 运行任务
claude-code tasks

# MCP 命令
claude-code mcp
```

---

## 常见问题

### Q1: npm install 报错 "package not found"

**原因**: 2.1.88 版本已从官方 npm 下架

**解决方案**: 使用腾讯云镜像
```bash
npm install -g https://mirrors.cloud.tencent.com/npm/@anthropic-ai/claude-code/-/claude-code-2.1.88.tgz
```

### Q2: TypeScript 编译报错

**原因**: 缺少类型定义或配置

**解决方案**:
```bash
npm install -D @types/node @types/react
npx tsc --noEmit
```

### Q3: 缺少 bun:bundle 宏

**原因**: 需要 Bun 运行时

**解决方案**:
```bash
# 安装 Bun
curl -fsSL https://bun.sh/install | bash

# 重新构建
bun run build
```

### Q4: 权限错误

**解决方案**:
```bash
# Linux/macOS
sudo npm install -g @anthropic-ai/claude-code

# 或修复权限
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

---

## 部署验证

安装完成后，验证部署：

```bash
# 检查版本
claude-code --version

# 查看帮助
claude-code --help

# 测试登录
claude-code login
```

---

## 后续计划

1. ✅ 完善 package.json 配置
2. 🔄 补齐构建工具链
3. 🔄 处理 bun:bundle 宏与 feature flags
4. 🔄 验证核心命令运行
5. 🔄 编写完整测试用例

---

## 参考链接

- [Anthropic 官网](https://www.anthropic.com/)
- [Claude Code 官方文档](https://docs.anthropic.com/claude-code)
- [npm 镜像（腾讯云）](https://mirrors.cloud.tencent.com/npm/)
- [Bun 官网](https://bun.sh/)

---

## 免责声明

- **非官方项目**: 本项目非 Anthropic 官方项目
- **版权说明**: 原始代码版权归 Anthropic 所有
- **研究用途**: 仅供源码分析与学习

---

*最后更新: 2026-04-02*
