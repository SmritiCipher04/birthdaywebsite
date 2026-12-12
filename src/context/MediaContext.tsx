import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
  PhotoItem,
  VideoItem,
  AudioItem,
  getBundledPhotos,
  getBundledVideos,
  getBundledAudios,
  getBundledSurpriseVideos,
} from '@/data/media'
import {
  loadUploadedPhotos,
  loadUploadedVideos,
  loadUploadedAudios,
  loadUploadedSurpriseVideos,
  saveUploadedPhoto,
  saveUploadedVideo,
  saveUploadedAudio,
  saveUploadedSurpriseVideo,
  deleteUploadedMedia,
  updateMediaCaption,
} from '@/utils/mediaStorage'

interface MediaContextValue {
  photos: PhotoItem[]
  videos: VideoItem[]
  audios: AudioItem[]
  surpriseVideos: VideoItem[]
  isLoading: boolean
  isStudioOpen: boolean
  setStudioOpen: (open: boolean) => void
  addPhotos: (files: FileList | File[]) => Promise<void>
  addVideos: (files: FileList | File[]) => Promise<void>
  addAudios: (files: FileList | File[]) => Promise<void>
  saveVoiceRecording: (blob: Blob, title?: string) => Promise<void>
  addSurpriseVideos: (files: FileList | File[]) => Promise<void>
  removeMedia: (kind: 'photo' | 'video' | 'audio' | 'surprise', id: string) => Promise<void>
  editCaption: (kind: 'photo' | 'video', id: string, caption: string) => Promise<void>
}

const MediaContext = createContext<MediaContextValue | null>(null)

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [bundledPhotos] = useState<PhotoItem[]>(() => getBundledPhotos())
  const [bundledVideos] = useState<VideoItem[]>(() => getBundledVideos())
  const [bundledAudios] = useState<AudioItem[]>(() => getBundledAudios())
  const [bundledSurprise] = useState<VideoItem[]>(() => getBundledSurpriseVideos())

  const [uploadedPhotos, setUploadedPhotos] = useState<PhotoItem[]>([])
  const [uploadedVideos, setUploadedVideos] = useState<VideoItem[]>([])
  const [uploadedAudios, setUploadedAudios] = useState<AudioItem[]>([])
  const [uploadedSurprise, setUploadedSurprise] = useState<VideoItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isStudioOpen, setStudioOpen] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([
      loadUploadedPhotos(),
      loadUploadedVideos(),
      loadUploadedAudios(),
      loadUploadedSurpriseVideos(),
    ])
      .then(([p, v, a, sv]) => {
        if (!active) return
        setUploadedPhotos(p)
        setUploadedVideos(v)
        setUploadedAudios(a)
        setUploadedSurprise(sv)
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

  const addAudios = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('audio/'))
    if (list.length === 0) return
    const saved = await Promise.all(list.map((f) => saveUploadedAudio(f)))
    setUploadedAudios((prev) => [...prev, ...saved])
  }, [])

  const saveVoiceRecording = useCallback(async (blob: Blob, title?: string) => {
    const saved = await saveUploadedAudio(blob, title)
    setUploadedAudios((prev) => [...prev, saved])
  }, [])

  const addSurpriseVideos = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('video/'))
    if (list.length === 0) return
    const saved = await Promise.all(list.map((f) => saveUploadedSurpriseVideo(f)))
    setUploadedSurprise((prev) => [...prev, ...saved])
  }, [])

  const removeMedia = useCallback(
    async (kind: 'photo' | 'video' | 'audio' | 'surprise', id: string) => {
      await deleteUploadedMedia(kind, id)
      if (kind === 'photo') setUploadedPhotos((prev) => prev.filter((item) => item.id !== id))
      else if (kind === 'video') setUploadedVideos((prev) => prev.filter((item) => item.id !== id))
      else if (kind === 'audio') setUploadedAudios((prev) => prev.filter((item) => item.id !== id))
      else setUploadedSurprise((prev) => prev.filter((item) => item.id !== id))
    },
    []
  )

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
  const audios = bundledAudios.length > 0 ? bundledAudios : uploadedAudios
  const surpriseVideos = bundledSurprise.length > 0 ? bundledSurprise : uploadedSurprise

  return (
    <MediaContext.Provider
      value={{
        photos,
        videos,
        audios,
        surpriseVideos,
        isLoading,
        isStudioOpen,
        setStudioOpen,
        addPhotos,
        addVideos,
        addAudios,
        saveVoiceRecording,
        addSurpriseVideos,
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
