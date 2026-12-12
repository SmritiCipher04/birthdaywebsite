import { PhotoItem, VideoItem } from '@/data/media'

const MAX_CLOUD_BYTES = 3.6 * 1024 * 1024 // Stay safely under Netlify's ~4.5 MB binary payload limit

/** Resize/compress oversized images proportionally (no cropping or distortion) so they fit Netlify Function upload limits. */
async function prepareImageForUpload(file: File): Promise<File> {
  if (file.size <= MAX_CLOUD_BYTES || file.type === 'image/gif') {
    return file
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
          resolve(file)
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url)
            if (blob) {
              resolve(new File([blob], file.name.replace(/\.[^/.]+$/, '.jpg'), { type: 'image/jpeg' }))
            } else {
              resolve(file)
            }
          },
          'image/jpeg',
          0.86
        )
      } catch {
        URL.revokeObjectURL(url)
        resolve(file)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(file)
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

export async function uploadCloudPhoto(file: File, caption = ''): Promise<PhotoItem | null> {
  try {
    const prepared = await prepareImageForUpload(file)
    if (prepared.size > 4.2 * 1024 * 1024) return null

    const form = new FormData()
    form.append('file', prepared)
    form.append('kind', 'photo')
    form.append('caption', caption)

    const res = await fetch('/api/memories', { method: 'POST', body: form })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) return null
    return (await res.json()) as PhotoItem
  } catch {
    return null
  }
}

export async function uploadCloudVideo(file: File, caption = ''): Promise<VideoItem | null> {
  try {
    if (file.size > 4.2 * 1024 * 1024) return null
    const form = new FormData()
    form.append('file', file)
    form.append('kind', 'video')
    form.append('caption', caption)

    const res = await fetch('/api/memories', { method: 'POST', body: form })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) return null
    return (await res.json()) as VideoItem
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
