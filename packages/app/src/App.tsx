import type { Story } from 'inkjs'
import { useRef, useState } from 'react'
import { createStory, drainParagraphs, readChoices } from './engine/runner'
import type { ChoiceView } from './engine/runner'
import { clearSave, loadSave, writeSave } from './engine/save'
import { ChoiceList } from './ui/ChoiceList'
import { StoryView } from './ui/StoryView'

interface Boot {
  readonly story: Story
  readonly paragraphs: readonly string[]
  readonly choices: readonly ChoiceView[]
}

/**
 * 有存档就恢复，没有就从开头读。
 * 存档恢复失败（例如剧情改过、状态不兼容）时丢弃存档，避免卡在坏状态上。
 */
const bootstrap = (): Boot => {
  const story = createStory()
  const save = loadSave()

  if (save !== null) {
    try {
      story.state.LoadJson(save.storyState)
      return { story, paragraphs: save.paragraphs, choices: readChoices(story) }
    } catch {
      clearSave()
    }
  }

  return { story, paragraphs: drainParagraphs(story), choices: readChoices(story) }
}

export const App = () => {
  const [boot] = useState(bootstrap)
  const storyRef = useRef(boot.story)
  const [paragraphs, setParagraphs] = useState<readonly string[]>(boot.paragraphs)
  const [choices, setChoices] = useState<readonly ChoiceView[]>(boot.choices)

  const choose = (index: number) => {
    const story = storyRef.current
    const picked = story.currentChoices.find((choice) => choice.index === index)

    story.ChooseChoiceIndex(index)

    const next = [
      ...paragraphs,
      ...(picked === undefined ? [] : [`→ ${picked.text}`]),
      ...drainParagraphs(story),
    ]

    setParagraphs(next)
    setChoices(readChoices(story))
    writeSave({ version: 1, storyState: story.state.ToJson(), paragraphs: next })
  }

  const restart = () => {
    clearSave()
    window.location.reload()
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-6 py-16">
      <header className="mb-12 flex items-baseline justify-between border-b border-stone-200 pb-4">
        <h1 className="font-serif text-base tracking-widest text-stone-500">经济学思辨</h1>
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer text-xs text-stone-400 transition hover:text-stone-700"
        >
          重新开始
        </button>
      </header>

      <StoryView paragraphs={paragraphs} />

      <div className="mt-12">
        <ChoiceList choices={choices} onChoose={choose} />
      </div>
    </main>
  )
}
