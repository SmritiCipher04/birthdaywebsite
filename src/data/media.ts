export interface PhotoItem {
  id: string
  src: string
  caption?: string
  source: 'folder' | 'uploaded' | 'cloud'
  createdAt: number
}

export interface VideoItem {
  id: string
  src: string
  title?: string
  caption?: string
  poster?: string
  source: 'folder' | 'uploaded' | 'cloud'
  createdAt: number
}

export interface AudioItem {
  id: string
  src: string
  title?: string
  source: 'folder' | 'uploaded'
  createdAt: number
}

/**
 * AUTOMATIC FOLDER MEDIA DISCOVERY
 * --------------------------------
 * Drop photos into:         src/assets/media/photos/
 * Drop videos into:         src/assets/media/videos/
 * Drop voice/audio into:    src/assets/media/audio/
 * Drop surprise video into: src/assets/media/surprise/
 */
export const CUSTOM_CAPTIONS: Record<string, string> = {}

const photoModules = import.meta.glob<string>(
  '/src/assets/media/photos/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG,WEBP,GIF,AVIF}',
  { eager: true, import: 'default' }
)

const videoModules = import.meta.glob<string>(
  '/src/assets/media/videos/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV,M4V}',
  { eager: true, import: 'default' }
)

const audioModules = import.meta.glob<string>(
  '/src/assets/media/audio/*.{mp3,wav,m4a,ogg,aac,webm,flac,MP3,WAV,M4A,OGG,AAC,WEBM}',
  { eager: true, import: 'default' }
)

const surpriseVideoModules = import.meta.glob<string>(
  '/src/assets/media/surprise/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV,M4V}',
  { eager: true, import: 'default' }
)

function filenameToKey(filePath: string): string {
  const parts = filePath.split('/')
  const file = parts[parts.length - 1] ?? ''
  return file.replace(/\.[^/.]+$/, '')
}

export function getBundledPhotos(): PhotoItem[] {
  return Object.entries(photoModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url], index) => {
      const key = filenameToKey(path)
      return {
        id: `bundled-photo-${key}-${index}`,
        src: url,
        caption: CUSTOM_CAPTIONS[key] ?? '',
        source: 'folder' as const,
        createdAt: index,
      }
    })
}

export function getBundledVideos(): VideoItem[] {
  return Object.entries(videoModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url], index) => {
      const key = filenameToKey(path)
      return {
        id: `bundled-video-${key}-${index}`,
        src: url,
        title: key.replace(/[-_]/g, ' '),
        caption: CUSTOM_CAPTIONS[key] ?? '',
        source: 'folder' as const,
        createdAt: index,
      }
    })
}

export function getBundledAudios(): AudioItem[] {
  return Object.entries(audioModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url], index) => {
      const key = filenameToKey(path)
      return {
        id: `bundled-audio-${key}-${index}`,
        src: url,
        title: key.replace(/[-_]/g, ' '),
        source: 'folder' as const,
        createdAt: index,
      }
    })
}

export function getBundledSurpriseVideos(): VideoItem[] {
  return Object.entries(surpriseVideoModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, url], index) => {
      const key = filenameToKey(path)
      return {
        id: `bundled-surprise-${key}-${index}`,
        src: url,
        title: key.replace(/[-_]/g, ' '),
        caption: CUSTOM_CAPTIONS[key] ?? '',
        source: 'folder' as const,
        createdAt: index,
      }
    })
}
