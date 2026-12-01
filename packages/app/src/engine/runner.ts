import { Story } from 'inkjs'
import { STORY_JSON } from '@learn-economics/story'

export interface ChoiceView {
  readonly index: number
  readonly text: string
}

export const createStory = (): Story => new Story(STORY_JSON)

/** 抽干当前可以连续输出的段落。空行会被丢掉，避免版面出现大段空白。 */
export const drainParagraphs = (story: Story): string[] => {
  const paragraphs: string[] = []
  while (story.canContinue) {
    const text = story.Continue()?.trim() ?? ''
    if (text !== '') {
      paragraphs.push(text)
    }
  }
  return paragraphs
}

export const readChoices = (story: Story): ChoiceView[] =>
  story.currentChoices.map((choice) => ({ index: choice.index, text: choice.text }))
