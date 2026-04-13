import type { NextApiRequest, NextApiResponse } from 'next'
import { getEntryById, updateEntry, deleteEntry } from '@/lib/storage'
import type { Mood } from '@/lib/types'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  if (typeof id !== 'string') {
    return res.status(400).json({ error: '不正なID' })
  }

  if (req.method === 'GET') {
    const entry = getEntryById(id)
    if (!entry) return res.status(404).json({ error: '日記が見つかりません' })
    return res.status(200).json(entry)
  }

  if (req.method === 'PUT') {
    const { title, content, mood, tags } = req.body as {
      title?: string
      content?: string
      mood?: Mood
      tags?: string[]
    }
    const updated = updateEntry(id, { title, content, mood, tags })
    if (!updated) return res.status(404).json({ error: '日記が見つかりません' })
    return res.status(200).json(updated)
  }

  if (req.method === 'DELETE') {
    const ok = deleteEntry(id)
    if (!ok) return res.status(404).json({ error: '日記が見つかりません' })
    return res.status(200).json({ success: true })
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
  return res.status(405).json({ error: 'Method Not Allowed' })
}
