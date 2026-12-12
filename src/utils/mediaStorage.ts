import { PhotoItem, VideoItem } from '@/data/media'

const DB_NAME = 'jay-birthday-scrapbook-db'
const DB_VERSION = 1
const PHOTO_STORE = 'photos'
const VIDEO_STORE = 'videos'

interface StoredMediaRecord {
  id: string
  blob: Blob
  caption?: string
  title?: string
  posterDataUrl?: string
  createdAt: number
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(VIDEO_STORE)) {
        db.createObjectStore(VIDEO_STORE, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function generateVideoPoster(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const video = document.createElement('video')
    video.preload = 'metadata'
    video.muted = true
    video.playsInline = true
    video.src = url

    const cleanup = () => {
      URL.revokeObjectURL(url)
    }

    video.onloadeddata = () => {
      try {
        video.currentTime = Math.min(0.4, (video.duration || 1) * 0.1)
      } catch {
        cleanup()
        resolve(undefined)
      }
    }

    video.onseeked = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth || 640
        canvas.height = video.videoHeight || 360
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
          cleanup()
          resolve(dataUrl)
          return
        }
      } catch {
        // ignore poster errors
      }
      cleanup()
      resolve(undefined)
    }

    video.onerror = () => {
      cleanup()
      resolve(undefined)
    }
  })
}

export async function loadUploadedPhotos(): Promise<PhotoItem[]> {
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(PHOTO_STORE, 'readonly')
      const req = tx.objectStore(PHOTO_STORE).getAll()
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[]) ?? []
        records.sort((a, b) => a.createdAt - b.createdAt)
        resolve(
          records.map((r) => ({
            id: r.id,
            src: URL.createObjectURL(r.blob),
            caption: r.caption ?? '',
            source: 'uploaded' as const,
            createdAt: r.createdAt,
          }))
        )
      }
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

export async function loadUploadedVideos(): Promise<VideoItem[]> {
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(VIDEO_STORE, 'readonly')
      const req = tx.objectStore(VIDEO_STORE).getAll()
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[]) ?? []
        records.sort((a, b) => a.createdAt - b.createdAt)
        resolve(
          records.map((r) => ({
            id: r.id,
            src: URL.createObjectURL(r.blob),
            title: r.title ?? '',
            caption: r.caption ?? '',
            poster: r.posterDataUrl,
            source: 'uploaded' as const,
            createdAt: r.createdAt,
          }))
        )
      }
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

export async function saveUploadedPhoto(file: File, caption = ''): Promise<PhotoItem> {
  const db = await openDB()
  const record: StoredMediaRecord = {
    id: `uploaded-photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    blob: file,
    caption,
    createdAt: Date.now(),
  }
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, 'readwrite')
    tx.objectStore(PHOTO_STORE).put(record)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  return {
    id: record.id,
    src: URL.createObjectURL(file),
    caption,
    source: 'uploaded',
    createdAt: record.createdAt,
  }
}

export async function saveUploadedVideo(file: File, caption = ''): Promise<VideoItem> {
  const db = await openDB()
  const posterDataUrl = await generateVideoPoster(file)
  const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
  const record: StoredMediaRecord = {
    id: `uploaded-video-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    blob: file,
    title: cleanTitle,
    caption,
    posterDataUrl,
    createdAt: Date.now(),
  }
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE, 'readwrite')
    tx.objectStore(VIDEO_STORE).put(record)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  return {
    id: record.id,
    src: URL.createObjectURL(file),
    title: cleanTitle,
    caption,
    poster: posterDataUrl,
    source: 'uploaded',
    createdAt: record.createdAt,
  }
}

export async function updateMediaCaption(
  kind: 'photo' | 'video',
  id: string,
  caption: string
): Promise<void> {
  const db = await openDB()
  const storeName = kind === 'photo' ? PHOTO_STORE : VIDEO_STORE
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    const store = tx.objectStore(storeName)
    const getReq = store.get(id)
    getReq.onsuccess = () => {
      const existing = getReq.result as StoredMediaRecord | undefined
      if (existing) {
        existing.caption = caption
        store.put(existing)
      }
    }
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deleteUploadedMedia(kind: 'photo' | 'video', id: string): Promise<void> {
  const db = await openDB()
  const storeName = kind === 'photo' ? PHOTO_STORE : VIDEO_STORE
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
