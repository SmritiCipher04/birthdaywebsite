import { PhotoItem, VideoItem, AudioItem } from '@/data/media'

const DB_NAME = 'jay-birthday-scrapbook-db'
const DB_VERSION = 2
const PHOTO_STORE = 'photos'
const VIDEO_STORE = 'videos'
const AUDIO_STORE = 'audios'
const SURPRISE_VIDEO_STORE = 'surprise_videos'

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
      if (!db.objectStoreNames.contains(AUDIO_STORE)) {
        db.createObjectStore(AUDIO_STORE, { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains(SURPRISE_VIDEO_STORE)) {
        db.createObjectStore(SURPRISE_VIDEO_STORE, { keyPath: 'id' })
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

    const cleanup = () => URL.revokeObjectURL(url)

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

async function getAllFromStore(storeName: string): Promise<StoredMediaRecord[]> {
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly')
      const req = tx.objectStore(storeName).getAll()
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[]) ?? []
        records.sort((a, b) => a.createdAt - b.createdAt)
        resolve(records)
      }
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

async function putInStore(storeName: string, record: StoredMediaRecord): Promise<void> {
  const db = await openDB()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).put(record)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function loadUploadedPhotos(): Promise<PhotoItem[]> {
  const records = await getAllFromStore(PHOTO_STORE)
  return records.map((r) => ({
    id: r.id,
    src: URL.createObjectURL(r.blob),
    caption: r.caption ?? '',
    source: 'uploaded' as const,
    createdAt: r.createdAt,
  }))
}

export async function loadUploadedVideos(): Promise<VideoItem[]> {
  const records = await getAllFromStore(VIDEO_STORE)
  return records.map((r) => ({
    id: r.id,
    src: URL.createObjectURL(r.blob),
    title: r.title ?? '',
    caption: r.caption ?? '',
    poster: r.posterDataUrl,
    source: 'uploaded' as const,
    createdAt: r.createdAt,
  }))
}

export async function loadUploadedAudios(): Promise<AudioItem[]> {
  const records = await getAllFromStore(AUDIO_STORE)
  return records.map((r) => ({
    id: r.id,
    src: URL.createObjectURL(r.blob),
    title: r.title ?? 'Voice Recording',
    source: 'uploaded' as const,
    createdAt: r.createdAt,
  }))
}

export async function loadUploadedSurpriseVideos(): Promise<VideoItem[]> {
  const records = await getAllFromStore(SURPRISE_VIDEO_STORE)
  return records.map((r) => ({
    id: r.id,
    src: URL.createObjectURL(r.blob),
    title: r.title ?? 'Surprise Video',
    caption: r.caption ?? '',
    poster: r.posterDataUrl,
    source: 'uploaded' as const,
    createdAt: r.createdAt,
  }))
}

export async function saveUploadedPhoto(file: File, caption = ''): Promise<PhotoItem> {
  const record: StoredMediaRecord = {
    id: `uploaded-photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    blob: file,
    caption,
    createdAt: Date.now(),
  }
  await putInStore(PHOTO_STORE, record)
  return {
    id: record.id,
    src: URL.createObjectURL(file),
    caption,
    source: 'uploaded',
    createdAt: record.createdAt,
  }
}

export async function saveUploadedVideo(file: File, caption = ''): Promise<VideoItem> {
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
  await putInStore(VIDEO_STORE, record)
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

export async function saveUploadedAudio(blobOrFile: Blob, title?: string): Promise<AudioItem> {
  const cleanTitle =
    title ??
    (blobOrFile instanceof File
      ? blobOrFile.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      : `Voice Recording ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`)

  const record: StoredMediaRecord = {
    id: `uploaded-audio-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    blob: blobOrFile,
    title: cleanTitle,
    createdAt: Date.now(),
  }
  await putInStore(AUDIO_STORE, record)
  return {
    id: record.id,
    src: URL.createObjectURL(blobOrFile),
    title: cleanTitle,
    source: 'uploaded',
    createdAt: record.createdAt,
  }
}

export async function saveUploadedSurpriseVideo(file: File, caption = ''): Promise<VideoItem> {
  const posterDataUrl = await generateVideoPoster(file)
  const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
  const record: StoredMediaRecord = {
    id: `uploaded-surprise-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    blob: file,
    title: cleanTitle,
    caption,
    posterDataUrl,
    createdAt: Date.now(),
  }
  await putInStore(SURPRISE_VIDEO_STORE, record)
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

export async function deleteUploadedMedia(
  kind: 'photo' | 'video' | 'audio' | 'surprise',
  id: string
): Promise<void> {
  const db = await openDB()
  const storeName =
    kind === 'photo'
      ? PHOTO_STORE
      : kind === 'video'
        ? VIDEO_STORE
        : kind === 'audio'
          ? AUDIO_STORE
          : SURPRISE_VIDEO_STORE
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite')
    tx.objectStore(storeName).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
