# knowlix-front

Knowlix 前端（React 18 + Vite + TypeScript），对接后端 [knowlix](../knowlix)。

## 环境

- Node **20+**
- pnpm **9+**

## 开发

```powershell
cd d:\ai\knowlix-front
pnpm install
copy .env.example .env
pnpm dev
```

浏览器打开 http://localhost:5173 。需后端：

```powershell
cd d:\ai\knowlix
knowlix serve
```

开发时 `/api` 代理到 `http://127.0.0.1:8000`（见 `vite.config.ts`）。

## 脚本

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 开发服务器 |
| `pnpm build` | 生产构建 |
| `pnpm test` | Vitest |
| `pnpm lint` | ESLint |

## 目录

见 [docs/前端技术选型.md](./docs/前端技术选型.md)。
