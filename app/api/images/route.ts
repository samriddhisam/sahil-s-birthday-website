export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { prisma, isPrismaAvailable } from '@/lib/prisma'
import { readdir, stat } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

async function listFsSegment(uploadsRoot: string, segment: string) {
  try {
    const dir = join(uploadsRoot, segment)
    if (!existsSync(dir)) return []
    const names = await readdir(dir)
    const items = await Promise.all(
      names.map(async (name) => {
        const p = join(dir, name)
        const s = await stat(p)
        if (!s.isFile()) return null
        return {
          id: name,
          url: `/static/images/${segment}/${encodeURIComponent(name)}`,
          alt: '',
          filename: name,
          isActive: true,
        }
      })
    )
    return items.filter(Boolean) as any[]
  } catch (e) {
    console.error('listFsSegment error:', e)
    return []
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const rawSegment = searchParams.get('segment')
    const segment = rawSegment
      ? rawSegment.toString().trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-')
      : null

    const uploadsRoot = join(process.cwd(), 'public', 'static', 'images')
    const prismaOk = isPrismaAvailable()

    // Validate segment parameter
    if (segment && (typeof segment !== 'string' || segment.length === 0)) {
      return NextResponse.json({ images: [] })
    }

    if (segment) {
      try {
        // Try DB first if available
        const segmentData = prismaOk ? await prisma.imageSegment.findUnique({
          where: { name: segment },
          include: {
            images: {
              where: { isActive: true },
              orderBy: { uploadedAt: 'desc' }
            }
          }
        }) : null

        if (segmentData) {
          // Validate and sanitize image data
          const images = (segmentData.images as any[])
            .filter((img: any) => img && img.url && img.filename)
            .map((img: any) => {
              try {
                return {
                  id: img.id || '',
                  url: img.url || '',
                  alt: img.alt || '',
                  filename: img.filename || '',
                  isActive: Boolean(img.isActive)
                }
              } catch (mapError) {
                console.error('Error mapping image:', mapError)
                return null
              }
            })
            .filter(Boolean)
          return NextResponse.json({ images })
        }

        // Fallback to filesystem
        const fsImages = await listFsSegment(uploadsRoot, segment)
        return NextResponse.json({ images: fsImages })
      } catch (segmentError) {
        console.error(`Error fetching segment ${segment}:`, segmentError)
        const fsImages = await listFsSegment(uploadsRoot, segment)
        return NextResponse.json({ images: fsImages })
      }
    } else {
      try {
        // All segments: try DB, else filesystem map
        const segments = prismaOk ? await prisma.imageSegment.findMany({
          include: {
            images: {
              where: { isActive: true },
              orderBy: { uploadedAt: 'desc' }
            }
          },
          orderBy: { name: 'asc' }
        }) : []

        const segmentMap = (segments as any[]).reduce((acc, segment: any) => {
          try {
            if (segment && segment.name) {
              acc[segment.name] = (segment.images as any[])
                .filter((img: any) => img && img.url && img.filename)
                .map((img: any) => {
                  try {
                    return {
                      id: img.id || '',
                      url: img.url || '',
                      alt: img.alt || '',
                      filename: img.filename || '',
                      isActive: Boolean(img.isActive)
                    }
                  } catch (mapError) {
                    console.error('Error mapping image in segment:', mapError)
                    return null
                  }
                })
                .filter(Boolean)
            }
          } catch (segmentMapError) {
            console.error('Error processing segment:', segmentMapError)
          }
          return acc
        }, {} as Record<string, any[]>)

        // If DB not available or empty, build from filesystem
        if (!prismaOk || Object.keys(segmentMap).length === 0) {
          const map: Record<string, any[]> = {}
          if (existsSync(uploadsRoot)) {
            const dirs = await readdir(uploadsRoot)
            for (const d of dirs) {
              const items = await listFsSegment(uploadsRoot, d)
              if (items.length) map[d] = items
            }
          }
          return NextResponse.json({ segments: map })
        }

        return NextResponse.json({ segments: segmentMap })
      } catch (allSegmentsError) {
        console.error('Error fetching all segments:', allSegmentsError)
        // Fallback to filesystem on error
        const uploadsRoot = join(process.cwd(), 'public', 'static', 'images')
        const map: Record<string, any[]> = {}
        if (existsSync(uploadsRoot)) {
          const dirs = await readdir(uploadsRoot)
          for (const d of dirs) {
            const items = await listFsSegment(uploadsRoot, d)
            if (items.length) map[d] = items
          }
        }
        return NextResponse.json({ segments: map })
      }
    }

  } catch (error) {
    console.error('Critical API error:', error)
    // Fallback to filesystem listing
    const { searchParams } = new URL(request.url)
    const uploadsRoot = join(process.cwd(), 'public', 'static')
    if (searchParams && searchParams.get('segment')) {
      const seg = searchParams.get('segment') as string
      const items = await listFsSegment(uploadsRoot, seg)
      return NextResponse.json({ images: items })
    } else {
      const map: Record<string, any[]> = {}
      if (existsSync(uploadsRoot)) {
        const dirs = await readdir(uploadsRoot)
        for (const d of dirs) {
          const items = await listFsSegment(uploadsRoot, d)
          if (items.length) map[d] = items
        }
      }
      return NextResponse.json({ segments: map })
    }
  }
}
