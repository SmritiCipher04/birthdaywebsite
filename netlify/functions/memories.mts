import { getStore } from '@netlify/blobs'
import type { Config, Context } from '@netlify/functions'

interface MemoryMetadata {
  kind: 'photo' | 'video'
  caption?: string
  title?: string
  contentType?: string
  createdAt: number
}

const STORE_NAME = 'jay-memories'

function getMemoryStore() {
  return getStore({ name: STORE_NAME, consistency: 'strong' })
}

export default async (req: Request, context: Context) => {
  const store = getMemoryStore()
  const { id } = context.params
  const method = req.method.toUpperCase()

  try {
    // 1. GET /api/memories/:id -> serve the raw photo/video blob
    if (method === 'GET' && id) {
      const entry = await store.getWithMetadata(id, { type: 'stream', consistency: 'strong' })
      if (!entry) {
        return new Response('Memory not found', { status: 404 })
      }
      const meta = (entry.metadata ?? {}) as Partial<MemoryMetadata>
      return new Response(entry.data as ReadableStream, {
        status: 200,
        headers: {
          'content-type': meta.contentType || 'application/octet-stream',
          'cache-control': 'public, max-age=31536000, immutable',
        },
      })
    }

    // 2. GET /api/memories -> list all saved photos & videos
    if (method === 'GET' && !id) {
      const { blobs } = await store.list()
      const items = await Promise.all(
        blobs.map(async (b) => {
          const res = await store.getMetadata(b.key, { consistency: 'strong' })
          if (!res) return null
          const meta = (res.metadata ?? {}) as Partial<MemoryMetadata>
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
        {
          headers: {
            'cache-control': 'no-store',
          },
        }
      )
    }

    // 3. POST /api/memories -> upload & permanently store a photo or video
    if (method === 'POST' && !id) {
      const form = await req.formData()
      const file = form.get('file')
      if (!(file instanceof File)) {
        return Response.json({ error: 'Missing file' }, { status: 400 })
      }

      const kind = form.get('kind') === 'video' ? 'video' : 'photo'
      const caption = String(form.get('caption') ?? '')
      const title = String(form.get('title') ?? file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '))
      const createdAt = Date.now()
      const key = `${kind}-${createdAt}-${Math.random().toString(36).slice(2, 8)}`

      const buffer = await file.arrayBuffer()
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
          kind: prevMeta.kind === 'video' ? 'video' : 'photo',
          title: prevMeta.title ?? '',
          contentType: prevMeta.contentType ?? 'image/jpeg',
          createdAt: prevMeta.createdAt ?? Date.now(),
          caption: String(body.caption ?? ''),
        } satisfies MemoryMetadata,
      })
      return Response.json({ ok: true })
    }

    // 5. DELETE /api/memories/:id -> remove only when explicitly deleted
    if (method === 'DELETE' && id) {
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
