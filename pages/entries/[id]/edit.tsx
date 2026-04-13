import { GetServerSideProps } from 'next'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import Layout from '@/components/Layout'
import MoodPicker from '@/components/MoodPicker'
import { getEntryById } from '@/lib/storage'
import { DiaryEntry, Mood } from '@/lib/types'

interface EditEntryProps {
  entry: DiaryEntry
}

export default function EditEntry({ entry }: EditEntryProps) {
  const router = useRouter()
  const [title, setTitle] = useState(entry.title)
  const [content, setContent] = useState(entry.content)
  const [mood, setMood] = useState<Mood>(entry.mood)
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>(entry.tags)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function addTag(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const tag = tagInput.trim().replace(/^#/, '')
      if (tag && !tags.includes(tag)) {
        setTags([...tags, tag])
      }
      setTagInput('')
    }
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!content.trim()) {
      setError('本文を入力してください')
      return
    }
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/entries/${entry.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, mood, tags }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || '保存に失敗しました')
        return
      }
      router.push(`/entries/${entry.id}`)
    } catch {
      setError('通信エラーが発生しました')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Head>
        <title>日記を編集 - daiary</title>
      </Head>
      <Layout>
        <div className="mb-6">
          <Link href={`/entries/${entry.id}`} className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>
            ← 詳細に戻る
          </Link>
        </div>

        <h2 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
          日記を編集
        </h2>
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          {entry.date}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 気分 */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
              今日の気分
            </label>
            <MoodPicker value={mood} onChange={setMood} />
          </div>

          {/* タイトル */}
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
              タイトル <span className="font-normal text-xs">（任意）</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="今日のひとこと"
              className="w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
            />
          </div>

          {/* 本文 */}
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
              今日の振り返り
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              className="w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none leading-relaxed"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
              required
            />
          </div>

          {/* タグ */}
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
              タグ <span className="font-normal text-xs">（Enterで追加）</span>
            </label>
            <div
              className="flex flex-wrap gap-2 px-3 py-2 rounded-lg border min-h-[42px]"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded-full"
                  style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:opacity-60 leading-none"
                    aria-label={`${tag}を削除`}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={addTag}
                placeholder={tags.length === 0 ? 'タグを追加…' : ''}
                className="flex-1 min-w-[120px] text-sm focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-lg text-white font-medium hover:opacity-80 transition-opacity disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {saving ? '保存中…' : '変更を保存する'}
            </button>
            <Link
              href={`/entries/${entry.id}`}
              className="px-5 py-3 rounded-lg border text-sm font-medium hover:bg-gray-50 transition-colors text-center"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              キャンセル
            </Link>
          </div>
        </form>
      </Layout>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const id = params?.id as string
  const entry = getEntryById(id)
  if (!entry) {
    return { notFound: true }
  }
  return { props: { entry } }
}
