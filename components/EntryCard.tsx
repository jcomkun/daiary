import Link from 'next/link'
import { DiaryEntry, MOOD_EMOJI } from '@/lib/types'

interface EntryCardProps {
  entry: DiaryEntry
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  })
}

function excerpt(text: string, maxLength = 80): string {
  const plain = text.replace(/[#*`>\-_[\]()]/g, '').replace(/\n+/g, ' ').trim()
  return plain.length > maxLength ? plain.slice(0, maxLength) + '…' : plain
}

export default function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link href={`/entries/${entry.id}`}>
      <div
        className="block rounded-xl border p-5 hover:shadow-md transition-shadow cursor-pointer"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
              {formatDate(entry.date)}
            </p>
            {entry.title && (
              <h2 className="font-semibold text-base mb-1 truncate" style={{ color: 'var(--text-primary)' }}>
                {entry.title}
              </h2>
            )}
            <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
              {excerpt(entry.content)}
            </p>
            {entry.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <span className="text-2xl flex-shrink-0">{MOOD_EMOJI[entry.mood]}</span>
        </div>
      </div>
    </Link>
  )
}
