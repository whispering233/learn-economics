interface StoryViewProps {
  readonly paragraphs: readonly string[]
}

export const StoryView = ({ paragraphs }: StoryViewProps) => (
  <div className="space-y-5 font-serif text-[1.0625rem] leading-[1.95] text-stone-800">
    {paragraphs.map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
)
