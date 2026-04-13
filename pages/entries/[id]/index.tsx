import { GetServerSideProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import ReactMarkdown from 'react-markdown'
import Layout from '@/components/Layout'
import { getEntryById } from '@/lib/storage'
import { DiaryEntry, MOOD_EMOJI, MOOD_LABELS } from '@/lib/types'

interface EntryDetailProps {
  entry: DiaryEntry
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
}

export default function EntryDetail({ entry }: EntryDetailProps) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('この日記を削除しますか？')) return
    const res = await fetch(`/api/entries/${entry.id}`, { method: 'DELETE' })
    if (res.ok) {
      router.push('/')
    }
  }

  return (
    <>
      <Head>
        <title>{entry.title || formatDate(entry.date)} - daiary</title>
      </Head>
      <Layout>
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>
            ← 一覧に戻る
          </Link>
          <div className="flex gap-3">
            <Link
              href={`/entries/${entry.id}/edit`}
              className="text-sm hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              編集
            </Link>
            <button
              onClick={handleDelete}
              className="text-sm hover:underline text-red-400"
            >
              削除
            </button>
          </div>
        </div>

        <article
          className="rounded-xl border p-6"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          {/* ヘッダー */}
          <div className="mb-5">
            <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
              {formatDate(entry.date)}
            </p>
            {entry.title && (
              <h1 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                {entry.title}
              </h1>
            )}
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span className="text-xl">{MOOD_EMOJI[entry.mood]}</span>
                {MOOD_LABELS[entry.mood]}
              </span>
              {entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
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
          </div>

          <hr style={{ borderColor: 'var(--border)' }} className="mb-5" />

          {/* 本文 */}
          <div
            className="prose prose-sm max-w-none"
            style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}
          >
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-xl font-bold mt-4 mb-2" style={{ color: 'var(--text-primary)' }}>{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-lg font-semibold mt-3 mb-1" style={{ color: 'var(--text-primary)' }}>{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-base font-semibold mt-2 mb-1" style={{ color: 'var(--text-primary)' }}>{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="mb-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-3 space-y-1" style={{ color: 'var(--text-secondary)' }}>{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-3 space-y-1" style={{ color: 'var(--text-secondary)' }}>{children}</ol>
                ),
                blockquote: ({ children }) => (
                  <blockquote
                    className="border-l-4 pl-4 italic my-3"
                    style={{ borderColor: 'var(--accent-light)', color: 'var(--text-secondary)' }}
                  >
                    {children}
                  </blockquote>
                ),
                code: ({ children }) => (
                  <code
                    className="px-1.5 py-0.5 rounded text-xs font-mono"
                    style={{ backgroundColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    {children}
                  </code>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>{children}</strong>
                ),
              }}
            >
              {entry.content}
            </ReactMarkdown>
          </div>
        </article>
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
