import { PhotoItem, VideoItem } from '@/data/media'

const MAX_SINGLE_BYTES = 2.5 * 1024 * 1024 // Keep every HTTP payload safely under Netlify's 4.5 MB binary cap
const CHUNK_BYTES = 2.4 * 1024 * 1024

/** Resize/compress oversized images proportionally (no cropping or distortion) so they upload reliably. */
async function prepareImageForUpload(file: Blob, fileName = 'photo.jpg'): Promise<File> {
  if (file.size <= MAX_SINGLE_BYTES || file.type === 'image/gif') {
    return file instanceof File ? file : new File([file], fileName, { type: file.type || 'image/jpeg' })
  }
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      try {
        const maxDim = 2000
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          URL.revokeObjectURL(url)
          resolve(file instanceof File ? file : new File([file], fileName, { type: 'image/jpeg' }))
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url)
            if (blob) {
              resolve(new File([blob], fileName.replace(/\.[^/.]+$/, '.jpg'), { type: 'image/jpeg' }))
            } else {
              resolve(file instanceof File ? file : new File([file], fileName, { type: 'image/jpeg' }))
            }
          },
          'image/jpeg',
          0.86
        )
      } catch {
        URL.revokeObjectURL(url)
        resolve(file instanceof File ? file : new File([file], fileName, { type: 'image/jpeg' }))
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(file instanceof File ? file : new File([file], fileName, { type: 'image/jpeg' }))
    }
    img.src = url
  })
}

export async function fetchCloudMemories(): Promise<{
  available: boolean
  photos: PhotoItem[]
  videos: VideoItem[]
}> {
  try {
    const res = await fetch('/api/memories', { cache: 'no-store' })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) {
      return { available: false, photos: [], videos: [] }
    }
    const data = (await res.json()) as {
      photos?: PhotoItem[]
      videos?: VideoItem[]
    }
    return {
      available: true,
      photos: Array.isArray(data.photos) ? data.photos : [],
      videos: Array.isArray(data.videos) ? data.videos : [],
    }
  } catch {
    return { available: false, photos: [], videos: [] }
  }
}

export async function uploadCloudPhoto(file: Blob, caption = '', title?: string): Promise<PhotoItem | null> {
  try {
    const name = file instanceof File ? file.name : `${title || 'photo'}.jpg`
    const prepared = await prepareImageForUpload(file, name)
    if (prepared.size > 4.2 * 1024 * 1024) return null

    const form = new FormData()
    form.append('file', prepared)
    form.append('kind', 'photo')
    form.append('caption', caption)
    if (title) form.append('title', title)

    const res = await fetch('/api/memories', { method: 'POST', body: form })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) return null
    return (await res.json()) as PhotoItem
  } catch {
    return null
  }
}

export async function uploadCloudVideo(file: Blob, caption = '', title?: string): Promise<VideoItem | null> {
  try {
    const cleanTitle =
      title ??
      (file instanceof File ? file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') : 'Special Video')

    // Small videos upload in a single request
    if (file.size <= MAX_SINGLE_BYTES) {
      const form = new FormData()
      form.append('file', file)
      form.append('kind', 'video')
      form.append('caption', caption)
      form.append('title', cleanTitle)

      const res = await fetch('/api/memories', { method: 'POST', body: form })
      const contentType = res.headers.get('content-type') || ''
      if (!res.ok || !contentType.includes('application/json')) return null
      return (await res.json()) as VideoItem
    }

    // Large videos upload in 2.4 MB chunks and finalize into one streamable Netlify Blob entry
    const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const totalChunks = Math.ceil(file.size / CHUNK_BYTES)
    const chunkIds: string[] = []
    const chunkSizes: number[] = []

    for (let i = 0; i < totalChunks; i++) {
      const slice = file.slice(i * CHUNK_BYTES, (i + 1) * CHUNK_BYTES)
      const form = new FormData()
      form.append('mode', 'chunk')
      form.append('uploadId', uploadId)
      form.append('index', String(i))
      form.append('file', slice)

      const res = await fetch('/api/memories', { method: 'POST', body: form })
      const contentType = res.headers.get('content-type') || ''
      if (!res.ok || !contentType.includes('application/json')) return null
      const partData = (await res.json()) as { partKey: string; size: number }
      chunkIds.push(partData.partKey)
      chunkSizes.push(partData.size)
    }

    const finRes = await fetch('/api/memories', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        action: 'finalize',
        kind: 'video',
        caption,
        title: cleanTitle,
        contentType: file.type || 'video/mp4',
        chunkIds,
        chunkSizes,
        totalSize: file.size,
      }),
    })
    const finType = finRes.headers.get('content-type') || ''
    if (!finRes.ok || !finType.includes('application/json')) return null
    return (await finRes.json()) as VideoItem
  } catch {
    return null
  }
}

export async function updateCloudCaption(id: string, caption: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/memories/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ caption }),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function deleteCloudMemory(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/memories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
    return res.ok
  } catch {
    return false
  }
}
