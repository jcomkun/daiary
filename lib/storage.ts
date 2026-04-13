import fs from 'fs'
import path from 'path'
import { DiaryEntry } from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'diary.json')

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function readAllEntries(): DiaryEntry[] {
  ensureDataDir()
  if (!fs.existsSync(DATA_FILE)) {
    return []
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf-8')
  return JSON.parse(raw) as DiaryEntry[]
}

function writeAllEntries(entries: DiaryEntry[]): void {
  ensureDataDir()
  fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2), 'utf-8')
}

export function getAllEntries(): DiaryEntry[] {
  return readAllEntries().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getEntryById(id: string): DiaryEntry | undefined {
  return readAllEntries().find((e) => e.id === id)
}

export function getEntryByDate(date: string): DiaryEntry | undefined {
  return readAllEntries().find((e) => e.date === date)
}

export function createEntry(entry: DiaryEntry): DiaryEntry {
  const entries = readAllEntries()
  entries.push(entry)
  writeAllEntries(entries)
  return entry
}

export function updateEntry(id: string, updates: Partial<DiaryEntry>): DiaryEntry | null {
  const entries = readAllEntries()
  const idx = entries.findIndex((e) => e.id === id)
  if (idx === -1) return null
  entries[idx] = { ...entries[idx], ...updates, updatedAt: new Date().toISOString() }
  writeAllEntries(entries)
  return entries[idx]
}

export function deleteEntry(id: string): boolean {
  const entries = readAllEntries()
  const idx = entries.findIndex((e) => e.id === id)
  if (idx === -1) return false
  entries.splice(idx, 1)
  writeAllEntries(entries)
  return true
}
