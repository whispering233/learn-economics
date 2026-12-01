const STORAGE_KEY = 'learn-economics/save/v1'

/**
 * 存档必须同时保存 ink 状态和已显示的段落。
 * ink 的 state 只记录"当前停在哪"，不记录已经读过的内容，
 * 所以段落要自己存一份，否则读档后屏幕会变空。
 */
export interface SaveData {
  readonly version: 1
  readonly storyState: string
  readonly paragraphs: readonly string[]
}

/** localStorage 在隐私模式或配额已满时会抛异常，统一收敛成一个布尔结果。 */
const attempt = (action: () => void): boolean => {
  try {
    action()
    return true
  } catch {
    return false
  }
}

const isSaveData = (value: unknown): value is SaveData => {
  if (value === null || typeof value !== 'object') {
    return false
  }
  const record = value as Record<string, unknown>
  return (
    record.version === 1 &&
    typeof record.storyState === 'string' &&
    Array.isArray(record.paragraphs) &&
    record.paragraphs.every((item) => typeof item === 'string')
  )
}

export const loadSave = (): SaveData | null => {
  let raw: string | null = null
  const readable = attempt(() => {
    raw = window.localStorage.getItem(STORAGE_KEY)
  })

  if (!readable || raw === null) {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    return isSaveData(parsed) ? parsed : null
  } catch {
    // 存档被外部改坏：当作没有存档，而不是让页面白屏。
    return null
  }
}

export const writeSave = (data: SaveData): boolean =>
  attempt(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  })

export const clearSave = (): boolean =>
  attempt(() => {
    window.localStorage.removeItem(STORAGE_KEY)
  })
