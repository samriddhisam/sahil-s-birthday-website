export const runtime = 'nodejs'
import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import { existsSync, mkdirSync, readdirSync, statSync, renameSync, copyFileSync } from 'fs'

function moveDir(src: string, dest: string) {
  if (!existsSync(src)) return { moved: 0 }
  if (!existsSync(dest)) mkdirSync(dest, { recursive: true })
  let moved = 0
  const entries = readdirSync(src)
  for (const name of entries) {
    const s = path.join(src, name)
    const d = path.join(dest, name)
    const stats = statSync(s)
    if (stats.isDirectory()) {
      const res = moveDir(s, d)
      moved += res.moved
    } else if (stats.isFile()) {
      try {
        // Prefer move; if cross-device, fallback to copy
        try { renameSync(s, d) } catch { copyFileSync(s, d) }
        moved += 1
      } catch (e) {
        // continue
      }
    }
  }
  return { moved }
}

export async function GET(_req: NextRequest) {
  try {
    const uploadsRoot = path.join(process.cwd(), 'public', 'uploads')
    const staticRoot = path.join(process.cwd(), 'public', 'static', 'images')
    if (!existsSync(uploadsRoot)) {
      return NextResponse.json({ ok: true, moved: 0, message: 'No uploads folder found' })
    }
    const res = moveDir(uploadsRoot, staticRoot)
    return NextResponse.json({ ok: true, ...res })
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || 'Migration failed' }, { status: 500 })
  }
}
