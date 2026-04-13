import type { NextApiRequest, NextApiResponse } from 'next'
import { v4 as uuidv4 } from 'uuid'
import { getAllEntries, createEntry, getEntryByDate } from '@/lib/storage'
import type { DiaryEntry, Mood } from '@/lib/types'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const entries = getAllEntries()
    return res.status(200).json(entries)
  }

  if (req.method === 'POST') {
    const { date, title, content, mood, tags } = req.body as {
      date: string
      title: string
      content: string
      mood: Mood
      tags: string[]
    }

    if (!date || !content) {
      return res.status(400).json({ error: '日付と本文は必須です' })
    }

    const existing = getEntryByDate(date)
    if (existing) {
      return res.status(409).json({ error: 'この日の日記はすでに存在します', id: existing.id })
    }

    const now = new Date().toISOString()
    const entry: DiaryEntry = {
      id: uuidv4(),
      date,
      title: title || '',
      content,
      mood: mood || 'neutral',
      tags: tags || [],
      createdAt: now,
      updatedAt: now,
    }
    const created = createEntry(entry)
    return res.status(201).json(created)
  }

  res.setHeader('Allow', ['GET', 'POST'])
  return res.status(405).json({ error: 'Method Not Allowed' })
}
