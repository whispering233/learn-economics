/**
 * 把 ink 源码编译成播放器可用的 JS 模块。
 *
 * 输入：ink/main.ink（含 INCLUDE 的其他章节）
 * 输出：dist/story.js、dist/manifest.js 及各自的 .d.ts
 *
 * 章节清单不手写，全部从编译产物派生（见 docs/decisions/0011）。
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Compiler, CompilerOptions, Story } from 'inkjs/full'

const BANNER = '// 由 packages/story/src/build.ts 生成，请勿手改。\n\n'

const readTag = (tags: readonly string[], key: string): string | null => {
  const prefix = `${key}:`
  const hit = tags.find((tag) => tag.startsWith(prefix))
  return hit === undefined ? null : hit.slice(prefix.length).trim()
}

/** 编译产物里，根容器下的非 # 前缀键即为 knot（章节入口）。 */
const collectKnots = (root: unknown): string[] => {
  if (!Array.isArray(root)) {
    return []
  }
  const names: string[] = []
  for (const node of root) {
    if (node === null || typeof node !== 'object' || Array.isArray(node)) {
      continue
    }
    for (const key of Object.keys(node as Record<string, unknown>)) {
      if (!key.startsWith('#')) {
        names.push(key)
      }
    }
  }
  return names
}

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const inkDir = join(pkgRoot, 'ink')
const outDir = join(pkgRoot, 'dist')
const entry = join(inkDir, 'main.ink')

const fileHandler = {
  ResolveInkFilename: (filename: string) => resolve(inkDir, filename),
  LoadInkFileContents: (filename: string) => readFileSync(filename, 'utf8'),
}

const compiler = new Compiler(
  readFileSync(entry, 'utf8'),
  new CompilerOptions(entry, [], true, null, fileHandler),
)

let compiled: Story | null = null
try {
  compiled = compiler.Compile()
} catch (error) {
  if ((error as Error).message !== 'Compilation failed.') {
    throw error
  }
}

for (const warning of compiler.warnings) {
  console.warn(`[ink] ${warning}`)
}

if (compiled === null || compiler.errors.length > 0) {
  for (const error of compiler.errors) {
    console.error(`[ink] ${error}`)
  }
  process.exit(1)
}

const json = compiled.ToJson()
if (typeof json !== 'string') {
  console.error('[ink] ToJson() 没有返回字符串')
  process.exit(1)
}

const knots = collectKnots((JSON.parse(json) as { root: unknown }).root)
const probe = new Story(json)

// 只有带 `# chapter:` 标签的 knot 才是章节入口；
// 普通 knot、stitch 和编译期生成的 global decl 都不算。
const chapters: { id: string; ring: string; title: string }[] = []
for (const knot of knots) {
  const tags = probe.TagsForContentAtPath(knot) ?? []
  const ring = readTag(tags, 'chapter')
  if (ring === null) {
    continue
  }
  chapters.push({ id: knot, ring, title: readTag(tags, 'title') ?? knot })
}

mkdirSync(outDir, { recursive: true })

writeFileSync(
  join(outDir, 'story.js'),
  `${BANNER}export const STORY_JSON = ${json}\n\nexport default STORY_JSON\n`,
)
writeFileSync(
  join(outDir, 'story.d.ts'),
  'export declare const STORY_JSON: Record<string, unknown>\nexport default STORY_JSON\n',
)

writeFileSync(
  join(outDir, 'manifest.js'),
  `${BANNER}export const CHAPTERS = ${JSON.stringify(chapters, null, 2)}\n\nexport default CHAPTERS\n`,
)
writeFileSync(
  join(outDir, 'manifest.d.ts'),
  [
    'export interface Chapter {',
    '  readonly id: string',
    '  readonly ring: string',
    '  readonly title: string',
    '}',
    '',
    'export declare const CHAPTERS: readonly Chapter[]',
    'export default CHAPTERS',
    '',
  ].join('\n'),
)

// 调试用：ink 行为反常时直接看编译结果。
writeFileSync(join(outDir, 'story.json'), json)

const summary = chapters.map((chapter) => `${chapter.id} (${chapter.ring}/${chapter.title})`)
console.log(`[story] ${chapters.length} 章 → ${summary.join(', ') || '（无）'}`)
