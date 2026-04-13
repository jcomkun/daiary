import { Mood, MOOD_EMOJI, MOOD_LABELS } from '@/lib/types'

interface MoodPickerProps {
  value: Mood
  onChange: (mood: Mood) => void
}

const MOODS: Mood[] = ['great', 'good', 'neutral', 'bad', 'terrible']

export default function MoodPicker({ value, onChange }: MoodPickerProps) {
  return (
    <div className="flex gap-2">
      {MOODS.map((mood) => (
        <button
          key={mood}
          type="button"
          onClick={() => onChange(mood)}
          title={MOOD_LABELS[mood]}
          className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg border-2 text-sm transition-all ${
            value === mood
              ? 'border-amber-600 bg-amber-50'
              : 'border-transparent hover:border-amber-200 hover:bg-amber-50/50'
          }`}
        >
          <span className="text-xl">{MOOD_EMOJI[mood]}</span>
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {MOOD_LABELS[mood]}
          </span>
        </button>
      ))}
    </div>
  )
}
