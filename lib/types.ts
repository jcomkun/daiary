export interface DiaryEntry {
  id: string
  date: string        // YYYY-MM-DD
  title: string
  content: string
  mood: Mood
  tags: string[]
  createdAt: string   // ISO8601
  updatedAt: string   // ISO8601
}

export type Mood = 'great' | 'good' | 'neutral' | 'bad' | 'terrible'

export const MOOD_LABELS: Record<Mood, string> = {
  great: '最高',
  good: 'よい',
  neutral: '普通',
  bad: 'よくない',
  terrible: 'つらい',
}

export const MOOD_EMOJI: Record<Mood, string> = {
  great: '😄',
  good: '😊',
  neutral: '😐',
  bad: '😞',
  terrible: '😢',
}
