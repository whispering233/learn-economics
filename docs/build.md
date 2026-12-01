# 构建与运行

## 前置

- Node（需支持直接运行 TypeScript 文件）
- pnpm

## 命令

| 命令 | 作用 |
| :--- | :--- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 编译剧情 + 启动开发服务器 |
| `pnpm build` | 依次构建两个包 → `packages/app/dist/` |
| `pnpm build:offline` | 单文件产物 → `packages/app/dist-offline/index.html` |
| `pnpm typecheck` | 两个包类型检查 |
| `pnpm --filter @learn-economics/story build` | 只重新编译剧情 |

## 改了剧情之后

必须重新编译。ink 是编译型语言，`dist/story.js` 是产物，手改无效且会被覆盖。

`pnpm dev` 每次启动都会先编译剧情，所以日常开发不需要单独跑编译。

## 常见问题

**页面还是旧内容** — 没重新编译剧情，或者浏览器缓存了。先跑 `pnpm --filter @learn-economics/story build`，再硬刷新。

**ink 报错但看不出位置** — 编译输出会打印带 `[ink]` 前缀的错误行。也可以直接看 `packages/story/dist/story.json`。

**读档后屏幕是空的** — 说明只存了 ink state 没存段落。见 `design/20-tech.md` 的存档一节。

**离线单文件打不开或存不了档** — 见 `design/20-tech.md` 的已知约束。
