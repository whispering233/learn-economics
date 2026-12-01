# 经济学思辨

一个把经济学思考过程做成文字游戏的静态网页。

不读书、不听讲。你做决定，世界给你看后果——没有人告诉你答案。

**在线玩**：https://whispering233.github.io/learn-economics/

## 它是什么样的

每章从一个"显然正确"的判断开始。你选一条路，走下去，然后看见自己放弃了什么。

游戏不判对错，也不解释。它只把账摆出来：你得到了什么、失去了什么，以及那些代价什么时候回来找你。

那堵墙不会由角色说出口。你得自己撞上去。

## 现在有什么

第一章目前是占位场景，只用于验证技术链路，正式内容尚未开始。

已经可用的：

- 文字阅读与选择
- 自动存档：每次选择后保存，刷新或重开浏览器都能恢复
- 静态站点部署，以及可双击运行的单文件离线版

## 目录

```text
packages/story/   ink 剧情源文件与编译脚本（唯一的剧情事实源）
packages/app/     播放器：引擎、界面、打包
docs/             项目文档：设计、决策、构建、发布
learn/            我的学习记录（尚未开始）
```

## 开发

需要 Node 24——构建脚本直接运行 TypeScript，依赖原生类型剥离。

```bash
pnpm install
pnpm dev           # 编译剧情并启动开发服务器
pnpm build         # 静态站点 → packages/app/dist
pnpm build:offline # 单文件离线版 → packages/app/dist-offline/index.html
```

改完剧情必须重新编译。ink 是编译型语言，产物不会自动更新。

## 文档

| 想知道 | 看 |
| :--- | :--- |
| 项目分几环，每章怎么组织 | `docs/design/00-master-design.md` |
| 玩家怎么玩，账本怎么记 | `docs/design/10-narrative.md` |
| 代码怎么分层，存档怎么存 | `docs/design/20-tech.md` |
| 怎么跑，怎么发 | `docs/build.md` |
| 怎么切版本，怎么发版 | `docs/release.md` |
| 当初为什么这么定 | `docs/decisions/` |
| 接下来可能做什么 | `docs/design/backlog.md` |

## 理念

**游戏是唯一成品，文档记录过程。**

剧情不是编出来的故事，而是思辨收敛后的模型穿上了场景。如果一堵墙我自己没撞过，它就不该出现在游戏里。
