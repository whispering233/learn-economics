# 版本发布

## 版本号

语义化版本，从 `v0.0.1` 开始。`0.x` 阶段不承诺兼容性。

**`package.json` 的 `version` 必须与 tag 一致**。工作流不校验这一点，靠人工保证——所以发布前先改版本号，再打 tag。

## 发布步骤

```text
1. 改 CHANGELOG.md      → 把 [Unreleased] 下的内容归到新的 `## [vX.Y.Z] - <日期>`
2. 改 package.json      → version 改成同一个版本号
3. commit               → 提交上述改动
4. git tag vX.Y.Z       → 打 tag
5. git push && git push --tags
```

第 5 步之后会自动发生两件事：

| 工作流 | 触发条件 | 做什么 |
| :--- | :--- | :--- |
| `pages.yml` | push 到 `main` | 构建并部署静态站点 |
| `release.yml` | push `v*` tag | 从 CHANGELOG 对应段落创建 GitHub Release |

## CHANGELOG 写法

标题固定为 `## [vX.Y.Z] - <日期>`，不加主题后缀。

正文按标准节组织：`### Highlights`、`### Added`、`### Changed`、`### Fixed`、`### Removed`，需要时加说明节 `### Note`。

**`### Highlights` 面向用户**：写"能感知到什么"，不写实现手段，不重复下面的条目文字。

不写摘要段——它只会重述条目。

## 常见问题

**Release 没生成** — tag 是 `vX.Y.Z` 格式吗？CHANGELOG 里有对应段落吗？缺段落时工作流会失败，这是有意的，防止发出空 Release。

**Pages 没更新** — 检查仓库 Settings → Pages → Source 是否为 `GitHub Actions`。站点地址是 `https://<owner>.github.io/<repo>/`。

**CI 构建失败在 `node src/build.ts`** — CI 的 Node 版本低于 24。类型剥离从 Node 23.6 起默认开启，`pages.yml` 里固定用 24。

**CI 报 pnpm 版本不对** — pnpm 版本从根 `package.json` 的 `packageManager` 字段读，不要在工作流里写 `version`，否则本地和 CI 会静默漂移。
