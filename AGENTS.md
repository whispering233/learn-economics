# 项目规则

## 这是什么

把经济学思辨过程做成 ink 文字游戏的静态网页。设计现状见 `docs/design/`，历史决策见 `docs/decisions/`，索引见 `docs/docs-map.md`。

## 事实源

| 内容 | 位置 | 规则 |
| :--- | :--- | :--- |
| 剧情 | `packages/story/ink/` | 唯一来源；文档不抄剧情原文 |
| 设计现状 | `docs/design/` | 随实现更新 |
| 设计决策 | `docs/decisions/` | 冻结，只增不改 |
| 学习记录 | `learn/` | 与产物无关，不进 `docs/` |
| 用户可见变更 | `CHANGELOG.md` | 只写用户能感知到的 |

## 硬规则

1. **不改生成物。** `packages/story/dist/`、`packages/app/dist/`、`dist-offline/` 都是构建产物。改 ink 后必须重新编译，手改无效且会被覆盖。
2. **所有章节编译进同一个 story。** 拆成多个 `Story` 实例会断掉跨章变量，直接摧毁 `decisions/0005` 的第三层代价。
3. **`packages/app/src/engine/` 不 import react。** 引擎必须保持无 DOM，可脱离浏览器测试。
4. **游戏里不出现解释。** 不写 NPC 复盘，不写"这叫机会成本"。模型由结构承载，见 `decisions/0004`。
5. **清算不用人格化载体。** 账单、报告、新闻、墓碑，不是角色说教，见 `decisions/0006`。
6. **没有撤销。** 不实现 undo、不回退选择，见 `decisions/0008`。
7. **不擅自改版本号。** 只在明确要求时变更，且同步 `CHANGELOG.md` 与三处 `package.json`。
8. **决策标题写"做成了什么"。** 反例：《为什么不做复盘》。见 `decisions/0013`。

## 环境

- **Node 24**：构建脚本直接运行 TypeScript，依赖原生类型剥离（Node 23.6 起默认开启，22 会失败）。
- **pnpm**：版本由根 `package.json` 的 `packageManager` 决定。CI 里不要另写 `version`，否则本地与 CI 会静默漂移。

## 常用命令

见 `docs/build.md`。发布流程见 `docs/release.md`。

## 改动流程

1. 改剧情 → `pnpm --filter @learn-economics/story build` → 本地验一遍。
2. `pnpm -r build && pnpm typecheck`。
3. 同步 `docs/design/`（现状）与 `CHANGELOG.md`（用户可见变更）。
4. 若产生新决策，新建 `docs/decisions/NNNN-<标题>.md`，六段：问题 / 选项 / 决定 / 理由 / 代价 / 推翻条件。
5. commit。

## 任务卡片

`docs/design/tasks.md` **按需创建，不做即不存在**——空文件比没有更糟。

启用时：卡片完成并验证后立即删除，同时修复其他卡片里指向它的依赖；未完成的卡片移入 `docs/design/backlog.md` 作为候选，删掉卡片正文，只保留"价值 + 来源"。

## 禁止

- 未经确认就落设计（拿不准的先在对话里定）。
- 把剧情原文复制到文档里（违反 `decisions/0003`）。
- 为一个人的项目引入没有第二使用者的抽象层。
- 在 `learn/` 里写项目文档，或在 `docs/` 里写个人笔记（违反 `decisions/0012`）。
