import type { ChoiceView } from '../engine/runner'

interface ChoiceListProps {
  readonly choices: readonly ChoiceView[]
  readonly onChoose: (index: number) => void
}

export const ChoiceList = ({ choices, onChoose }: ChoiceListProps) => {
  if (choices.length === 0) {
    return <p className="font-serif text-sm text-stone-400">（这一章到此为止）</p>
  }

  return (
    <ul className="space-y-3">
      {choices.map((choice) => (
        <li key={choice.index}>
          <button
            type="button"
            onClick={() => onChoose(choice.index)}
            className="w-full cursor-pointer rounded-lg border border-stone-300 px-4 py-3 text-left font-serif text-stone-800 transition hover:border-stone-500 hover:bg-stone-100"
          >
            {choice.text}
          </button>
        </li>
      ))}
    </ul>
  )
}
