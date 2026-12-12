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
import {
  fetchCloudMemories,
  uploadCloudPhoto,
  uploadCloudVideo,
  updateCloudCaption,
  deleteCloudMemory,
} from '@/utils/cloudMemories'

interface MediaContextValue {
  photos: PhotoItem[]
  videos: VideoItem[]
  audios: AudioItem[]
  surpriseVideos: VideoItem[]
  isLoading: boolean
  isSyncing: boolean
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

  const [cloudPhotos, setCloudPhotos] = useState<PhotoItem[]>([])
  const [cloudVideos, setCloudVideos] = useState<VideoItem[]>([])
  const [uploadedPhotos, setUploadedPhotos] = useState<PhotoItem[]>([])
  const [uploadedVideos, setUploadedVideos] = useState<VideoItem[]>([])
  const [uploadedAudios, setUploadedAudios] = useState<AudioItem[]>([])
  const [uploadedSurprise, setUploadedSurprise] = useState<VideoItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)
  const [isStudioOpen, setStudioOpen] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([
      fetchCloudMemories(),
      loadUploadedPhotos(),
      loadUploadedVideos(),
      loadUploadedAudios(),
      loadUploadedSurpriseVideos(),
    ])
      .then(async ([cloud, localP, localV, a, sv]) => {
        if (!active) return
        setCloudPhotos(cloud.photos)
        setCloudVideos(cloud.videos)
        setUploadedPhotos(localP)
        setUploadedVideos(localV)
        setUploadedAudios(a)
        setUploadedSurprise(sv)

        // Automatically migrate any earlier IndexedDB photos/videos to Netlify Blobs so Jay sees them everywhere
        if (cloud.available && (localP.length > 0 || localV.length > 0)) {
          setIsSyncing(true)
          for (const item of localP) {
            try {
              const blob = await fetch(item.src).then((r) => r.blob())
              const saved = await uploadCloudPhoto(blob, item.caption ?? '')
              if (saved && active) {
                await deleteUploadedMedia('photo', item.id)
                setCloudPhotos((prev) => [...prev, saved])
                setUploadedPhotos((prev) => prev.filter((x) => x.id !== item.id))
              }
            } catch {
              // keep local item if upload failed
            }
          }
          for (const item of localV) {
            try {
              const blob = await fetch(item.src).then((r) => r.blob())
              const saved = await uploadCloudVideo(blob, item.caption ?? '', item.title)
              if (saved && active) {
                await deleteUploadedMedia('video', item.id)
                setCloudVideos((prev) => [...prev, saved])
                setUploadedVideos((prev) => prev.filter((x) => x.id !== item.id))
              }
            } catch {
              // keep local item if upload failed
            }
          }
          if (active) setIsSyncing(false)
        }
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

    setIsSyncing(true)
    try {
      for (const file of list) {
        const cloudSaved = await uploadCloudPhoto(file)
        if (cloudSaved) {
          setCloudPhotos((prev) => [...prev, cloudSaved])
        } else {
          const localSaved = await saveUploadedPhoto(file)
          setUploadedPhotos((prev) => [...prev, localSaved])
        }
      }
    } finally {
      setIsSyncing(false)
    }
  }, [])

  const addVideos = useCallback(async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('video/'))
    if (list.length === 0) return

    setIsSyncing(true)
    try {
      for (const file of list) {
        const cloudSaved = await uploadCloudVideo(file)
        if (cloudSaved) {
          setCloudVideos((prev) => [...prev, cloudSaved])
        } else {
          const localSaved = await saveUploadedVideo(file)
          setUploadedVideos((prev) => [...prev, localSaved])
        }
      }
    } finally {
      setIsSyncing(false)
    }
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
      const isCloudPhoto = kind === 'photo' && cloudPhotos.some((p) => p.id === id)
      const isCloudVideo = kind === 'video' && cloudVideos.some((v) => v.id === id)

      if (isCloudPhoto || isCloudVideo) {
        await deleteCloudMemory(id)
        if (isCloudPhoto) setCloudPhotos((prev) => prev.filter((item) => item.id !== id))
        if (isCloudVideo) setCloudVideos((prev) => prev.filter((item) => item.id !== id))
        return
      }

      await deleteUploadedMedia(kind, id)
      if (kind === 'photo') setUploadedPhotos((prev) => prev.filter((item) => item.id !== id))
      else if (kind === 'video') setUploadedVideos((prev) => prev.filter((item) => item.id !== id))
      else if (kind === 'audio') setUploadedAudios((prev) => prev.filter((item) => item.id !== id))
      else setUploadedSurprise((prev) => prev.filter((item) => item.id !== id))
    },
    [cloudPhotos, cloudVideos]
  )

  const editCaption = useCallback(
    async (kind: 'photo' | 'video', id: string, caption: string) => {
      const isCloudPhoto = kind === 'photo' && cloudPhotos.some((p) => p.id === id)
      const isCloudVideo = kind === 'video' && cloudVideos.some((v) => v.id === id)

      if (isCloudPhoto || isCloudVideo) {
        await updateCloudCaption(id, caption)
        if (isCloudPhoto) {
          setCloudPhotos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
        } else {
          setCloudVideos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
        }
        return
      }

      await updateMediaCaption(kind, id, caption)
      if (kind === 'photo') {
        setUploadedPhotos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
      } else {
        setUploadedVideos((prev) => prev.map((item) => (item.id === id ? { ...item, caption } : item)))
      }
    },
    [cloudPhotos, cloudVideos]
  )

  const photos = [...bundledPhotos, ...cloudPhotos, ...uploadedPhotos]
  const videos = [...bundledVideos, ...cloudVideos, ...uploadedVideos]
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
        isSyncing,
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
