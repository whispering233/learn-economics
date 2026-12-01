# 技术设计

## 技术栈

pnpm + TypeScript + Vite + React + Tailwind CSS 4。

**版本以各 `package.json` 为准**，本文不复制版本号——复制了就会过期。

## 数据流

单向，不可逆：

```text
ink 源码 → 编译 → dist/story.js + manifest.js → 打包 → 浏览器
```

文档永远不反向生成剧情。剧情只有一个来源：`packages/story/ink/`。

## 分包

切两个包。判据三条，至少满足两条才值得独立成包：

> ① 独立的变更原因 ② 独立的构建步骤 ③ 独立的使用者

| 候选 | ① | ② | ③ | 结论 |
| :--- | :--- | :--- | :--- | :--- |
| story | ✓ 剧情 vs 代码 | ✓ ink→js 编译 | ✗ | 够格 |
| engine | ✓ 但稳定后很少改 | ✗ | ✗ | 不够格 |
| ui | ✓ 同上 | ✗ | ✗ | 不够格 |

于是：

| 包 | 职责 | 构建 |
| :--- | :--- | :--- |
| `packages/story` | ink 源、编译脚本、产物 | `node src/build.ts` |
| `packages/app` | 引擎、UI、打包 | `vite build` |

`engine` 与 `ui` 留在 app 内，靠目录边界隔离，不付 monorepo 的税。

## 章节清单不手写

编译时扫出带 `# chapter:` 标签的 knot，产出 `manifest.js`。

普通 knot、stitch、编译期生成的 `global decl` 都被过滤掉。改剧情不需要动任何 TypeScript。

## 运行时分层

```text
app/src/
├── engine/   ink 封装、存档
├── ui/       纯展示组件
└── App.tsx   状态与编排
```

`engine` 不 import react，保证它可以脱离 DOM 测试。**这条目前靠人工约定，尚未接入 lint 强制。**

## 存档

一次存档同时保存两样东西：

| 字段 | 作用 |
| :--- | :--- |
| `storyState` | ink 的位置、变量、调用栈、随机种子 |
| `paragraphs` | 已经显示过的段落 |

**为什么两样都要**：ink 的 state 只记录"当前停在哪"，不记录已经读过的内容。只存 state，读档后屏幕会变空。

存储位置是 `localStorage`，键名 `learn-economics/save/v1`。

## 构建目标

| 命令 | 产物 | 用途 |
| :--- | :--- | :--- |
| `vite build` | `dist/` | 静态托管 |
| `vite build --mode offline` | `dist-offline/index.html` | 单文件，双击可玩 |

## 已知约束

- **`file://` 下所有文档共享同一个存储 origin。** 同一浏览器 profile 里任何其他本地 HTML 都能读写这份存档。键名前缀只做命名隔离，不是硬隔离。
- **离线单文件的可玩性依赖浏览器对 `file://` 的 localStorage 策略。** 已在 Chrome 与 Chromium 验证可用（含跨会话恢复），未验证 Firefox、Safari、Edge。存档失败会静默降级为不存档，不会白屏。
