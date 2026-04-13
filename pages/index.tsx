import { GetServerSideProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import Layout from '@/components/Layout'
import EntryCard from '@/components/EntryCard'
import { getAllEntries } from '@/lib/storage'
import { DiaryEntry } from '@/lib/types'

interface HomeProps {
  entries: DiaryEntry[]
}

export default function Home({ entries }: HomeProps) {
  return (
    <>
      <Head>
        <title>daiary - 日々の振り返り</title>
        <meta name="description" content="一日の振り返りを記録する日記アプリ" />
      </Head>
      <Layout>
        {entries.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📔</p>
            <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              まだ日記がありません
            </h2>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              今日の出来事や気づきを書き留めましょう
            </p>
            <Link
              href="/new"
              className="inline-block px-6 py-3 rounded-lg text-white font-medium hover:opacity-80 transition-opacity"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              最初の日記を書く
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                {entries.length} 件の記録
              </h2>
            </div>
            <div className="space-y-3">
              {entries.map((entry) => (
                <EntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          </div>
        )}
      </Layout>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  const entries = getAllEntries()
  return { props: { entries } }
}
