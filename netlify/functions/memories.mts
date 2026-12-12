import { getStore } from '@netlify/blobs'
import type { Config, Context } from '@netlify/functions'

interface MemoryMetadata {
  kind: 'photo' | 'video' | 'chunk'
  caption?: string
  title?: string
  contentType?: string
  createdAt: number
  isChunked?: boolean
  chunkIds?: string[]
  chunkSizes?: number[]
  totalSize?: number
}

const STORE_NAME = 'jay-memories'

function getMemoryStore() {
  return getStore({ name: STORE_NAME, consistency: 'strong' })
}

function parseRange(rangeHeader: string | null, totalSize: number): { start: number; end: number } | null {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null
  const [startStr, endStr] = rangeHeader.replace('bytes=', '').split('-')
  const start = startStr ? parseInt(startStr, 10) : 0
  const end = endStr ? Math.min(parseInt(endStr, 10), totalSize - 1) : totalSize - 1
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start < 0 || end >= totalSize) {
    return null
  }
  return { start, end }
}

export default async (req: Request, context: Context) => {
  const store = getMemoryStore()
  const { id } = context.params
  const method = req.method.toUpperCase()

  try {
    // 1. GET /api/memories/:id -> serve photo or video (supports chunked videos & HTTP Range for iOS/Safari)
    if (method === 'GET' && id) {
      const metaEntry = await store.getMetadata(id, { consistency: 'strong' })
      if (!metaEntry) {
        return new Response('Memory not found', { status: 404 })
      }
      const meta = (metaEntry.metadata ?? {}) as Partial<MemoryMetadata>
      const contentType = meta.contentType || 'application/octet-stream'

      if (meta.isChunked && Array.isArray(meta.chunkIds) && Array.isArray(meta.chunkSizes)) {
        const totalSize = meta.totalSize ?? meta.chunkSizes.reduce((a, b) => a + b, 0)
        const range = parseRange(req.headers.get('range'), totalSize)
        const startByte = range ? range.start : 0
        const endByte = range ? range.end : Math.min(totalSize - 1, startByte + 4 * 1024 * 1024 - 1)
        const chunkIds = meta.chunkIds
        const chunkSizes = meta.chunkSizes

        const stream = new ReadableStream({
          async start(controller) {
            try {
              let offset = 0
              for (let i = 0; i < chunkIds.length; i++) {
                const cSize = chunkSizes[i]
                const cStart = offset
                const cEnd = offset + cSize - 1
                offset += cSize

                if (cEnd < startByte || cStart > endByte) continue

                const buf = await store.get(chunkIds[i], { type: 'arrayBuffer', consistency: 'strong' })
                if (!buf) continue
                const bytes = new Uint8Array(buf as ArrayBuffer)
                const sliceFrom = Math.max(0, startByte - cStart)
                const sliceTo = Math.min(cSize, endByte - cStart + 1)
                controller.enqueue(bytes.subarray(sliceFrom, sliceTo))
              }
              controller.close()
            } catch (e) {
              controller.error(e)
            }
          },
        })

        const status = range || endByte < totalSize - 1 ? 206 : 200
        const headers: Record<string, string> = {
          'content-type': contentType,
          'accept-ranges': 'bytes',
          'content-length': String(endByte - startByte + 1),
          'cache-control': 'public, max-age=31536000, immutable',
        }
        if (status === 206) {
          headers['content-range'] = `bytes ${startByte}-${endByte}/${totalSize}`
        }
        return new Response(stream, { status, headers })
      }

      // Single-blob photo or small video
      const entry = await store.getWithMetadata(id, { type: 'stream', consistency: 'strong' })
      if (!entry) {
        return new Response('Memory not found', { status: 404 })
      }
      return new Response(entry.data as ReadableStream, {
        status: 200,
        headers: {
          'content-type': contentType,
          'accept-ranges': 'bytes',
          'cache-control': 'public, max-age=31536000, immutable',
        },
      })
    }

    // 2. GET /api/memories -> list all saved photos & videos (skip internal chunk parts)
    if (method === 'GET' && !id) {
      const { blobs } = await store.list()
      const items = await Promise.all(
        blobs
          .filter((b) => !b.key.startsWith('part-'))
          .map(async (b) => {
            const res = await store.getMetadata(b.key, { consistency: 'strong' })
            if (!res) return null
            const meta = (res.metadata ?? {}) as Partial<MemoryMetadata>
            if (meta.kind === 'chunk') return null
            return {
              id: b.key,
              kind: meta.kind === 'video' ? 'video' : 'photo',
              src: `/api/memories/${encodeURIComponent(b.key)}`,
              caption: meta.caption ?? '',
              title: meta.title ?? '',
              createdAt: typeof meta.createdAt === 'number' ? meta.createdAt : 0,
              source: 'cloud' as const,
            }
          })
      )

      const valid = items.filter((item): item is NonNullable<typeof item> => item !== null)
      valid.sort((a, b) => a.createdAt - b.createdAt)

      return Response.json(
        {
          photos: valid.filter((i) => i.kind === 'photo'),
          videos: valid.filter((i) => i.kind === 'video'),
        },
        { headers: { 'cache-control': 'no-store' } }
      )
    }

    // 3. POST /api/memories -> upload photo/video, chunk part, or finalize chunked upload
    if (method === 'POST' && !id) {
      const contentType = req.headers.get('content-type') || ''

      // Finalize chunked video manifest
      if (contentType.includes('application/json')) {
        const body = (await req.json()) as {
          action?: string
          kind?: 'photo' | 'video'
          caption?: string
          title?: string
          contentType?: string
          chunkIds?: string[]
          chunkSizes?: number[]
          totalSize?: number
        }
        if (body.action !== 'finalize' || !Array.isArray(body.chunkIds)) {
          return Response.json({ error: 'Invalid finalize payload' }, { status: 400 })
        }
        const kind = body.kind === 'video' ? 'video' : 'photo'
        const createdAt = Date.now()
        const key = `${kind}-${createdAt}-${Math.random().toString(36).slice(2, 8)}`
        await store.set(key, new Uint8Array(0), {
          metadata: {
            kind,
            caption: body.caption ?? '',
            title: body.title ?? 'Special Video',
            contentType: body.contentType || 'video/mp4',
            createdAt,
            isChunked: true,
            chunkIds: body.chunkIds,
            chunkSizes: body.chunkSizes ?? [],
            totalSize: body.totalSize ?? 0,
          } satisfies MemoryMetadata,
        })

        return Response.json(
          {
            id: key,
            kind,
            src: `/api/memories/${encodeURIComponent(key)}`,
            caption: body.caption ?? '',
            title: body.title ?? 'Special Video',
            createdAt,
            source: 'cloud' as const,
          },
          { status: 201 }
        )
      }

      const form = await req.formData()
      const file = form.get('file')
      if (!(file instanceof Blob)) {
        return Response.json({ error: 'Missing file' }, { status: 400 })
      }

      const mode = String(form.get('mode') ?? 'single')
      const buffer = await file.arrayBuffer()

      if (mode === 'chunk') {
        const uploadId = String(form.get('uploadId') ?? Date.now())
        const index = String(form.get('index') ?? '0')
        const partKey = `part-${uploadId}-${index}`
        await store.set(partKey, buffer, {
          metadata: {
            kind: 'chunk',
            createdAt: Date.now(),
          } satisfies MemoryMetadata,
        })
        return Response.json({ partKey, size: buffer.byteLength }, { status: 201 })
      }

      const kind = form.get('kind') === 'video' ? 'video' : 'photo'
      const caption = String(form.get('caption') ?? '')
      const rawName = file instanceof File ? file.name : `${kind}`
      const title = String(form.get('title') ?? rawName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '))
      const createdAt = Date.now()
      const key = `${kind}-${createdAt}-${Math.random().toString(36).slice(2, 8)}`

      await store.set(key, buffer, {
        metadata: {
          kind,
          caption,
          title,
          contentType: file.type || (kind === 'video' ? 'video/mp4' : 'image/jpeg'),
          createdAt,
        } satisfies MemoryMetadata,
      })

      return Response.json(
        {
          id: key,
          kind,
          src: `/api/memories/${encodeURIComponent(key)}`,
          caption,
          title,
          createdAt,
          source: 'cloud' as const,
        },
        { status: 201 }
      )
    }

    // 4. PATCH /api/memories/:id -> update caption
    if (method === 'PATCH' && id) {
      const body = (await req.json()) as { caption?: string }
      const existing = await store.getWithMetadata(id, { type: 'arrayBuffer', consistency: 'strong' })
      if (!existing) {
        return Response.json({ error: 'Not found' }, { status: 404 })
      }
      const prevMeta = (existing.metadata ?? {}) as Partial<MemoryMetadata>
      await store.set(id, existing.data as ArrayBuffer, {
        metadata: {
          ...prevMeta,
          kind: prevMeta.kind === 'video' ? 'video' : 'photo',
          createdAt: prevMeta.createdAt ?? Date.now(),
          caption: String(body.caption ?? ''),
        } satisfies MemoryMetadata,
      })
      return Response.json({ ok: true })
    }

    // 5. DELETE /api/memories/:id -> delete blob and any associated chunks
    if (method === 'DELETE' && id) {
      const metaEntry = await store.getMetadata(id, { consistency: 'strong' })
      const meta = (metaEntry?.metadata ?? {}) as Partial<MemoryMetadata>
      if (meta.isChunked && Array.isArray(meta.chunkIds)) {
        await Promise.all(meta.chunkIds.map((partKey) => store.delete(partKey)))
      }
      await store.delete(id)
      return Response.json({ ok: true })
    }

    return Response.json({ error: 'Method not allowed' }, { status: 405 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error'
    return Response.json({ error: message }, { status: 500 })
  }
}

export const config: Config = {
  path: ['/api/memories', '/api/memories/:id'],
}
