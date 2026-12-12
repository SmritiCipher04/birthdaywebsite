import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { PhotoItem, VideoItem, getBundledPhotos, getBundledVideos } from '@/data/media'
import {
  loadUploadedPhotos,
  loadUploadedVideos,
  saveUploadedPhoto,
  saveUploadedVideo,
  deleteUploadedMedia,
  updateMediaCaption,
} from '@/utils/mediaStorage'

interface MediaContextValue {
  photos: PhotoItem[]
  videos: VideoItem[]
  isLoading: boolean
  isStudioOpen: boolean
  setStudioOpen: (open: boolean) => void
  addPhotos: (files: FileList | File[]) => Promise<void>
  addVideos: (files: FileList | File[]) => Promise<void>
  removeMedia: (kind: 'photo' | 'video', id: string) => Promise<void>
  editCaption: (kind: 'photo' | 'video', id: string, caption: string) => Promise<void>
}

const MediaContext = createContext<MediaContextValue | null>(null)

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [bundledPhotos] = useState<PhotoItem[]>(() => getBundledPhotos())
  const [bundledVideos] = useState<VideoItem[]>(() => getBundledVideos())
  const [uploadedPhotos, setUploadedPhotos] = useState<PhotoItem[]>([])
  const [uploadedVideos, setUploadedVideos] = useState<VideoItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isStudioOpen, setStudioOpen] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([loadUploadedPhotos(), loadUploadedVideos()])
      .then(([p, v]) => {
        if (!active) return
        setUploadedPhotos(p)
        setUploadedVideos(v)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const addPhotos = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (list.length === 0) return
    const saved = await Promise.all(list.map((f) => saveUploadedPhoto(f)))
    setUploadedPhotos((prev) => [...prev, ...saved])
  }, [])

  const addVideos = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('video/'))
    if (list.length === 0) return
    const saved = await Promise.all(list.map((f) => saveUploadedVideo(f)))
    setUploadedVideos((prev) => [...prev, ...saved])
  }, [])

  const removeMedia = useCallback(async (kind: 'photo' | 'video', id: string) => {
    await deleteUploadedMedia(kind, id)
    if (kind === 'photo') {
      setUploadedPhotos((prev) => prev.filter((item) => item.id !== id))
    } else {
      setUploadedVideos((prev) => prev.filter((item) => item.id !== id))
    }
  }, [])

  const editCaption = useCallback(async (kind: 'photo' | 'video', id: string, caption: string) => {
    await updateMediaCaption(kind, id, caption)
    if (kind === 'photo') {
      setUploadedPhotos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
    } else {
      setUploadedVideos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
    }
  }, [])

  const photos = [...bundledPhotos, ...uploadedPhotos]
  const videos = [...bundledVideos, ...uploadedVideos]

  return (
    <MediaContext.Provider
      value={{
        photos,
        videos,
        isLoading,
        isStudioOpen,
        setStudioOpen,
        addPhotos,
        addVideos,
        removeMedia,
        editCaption,
      }}
    >
      {children}
    </MediaContext.Provider>
  )
}

export function useMedia() {
  const ctx = useContext(MediaContext)
  if (!ctx) throw new Error('useMedia must be used within MediaProvider')
  return ctx
}
