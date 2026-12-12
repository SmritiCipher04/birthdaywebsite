export interface PhotoItem {
  id: string
  src: string
  caption?: string
  source: 'folder' | 'uploaded'
  createdAt: number
}

export interface VideoItem {
  id: string
  src: string
  title?: string
  caption?: string
  poster?: string
  source: 'folder' | 'uploaded'
  createdAt: number
}

/**
 * AUTOMATIC FOLDER MEDIA DISCOVERY
 * --------------------------------
 * Drop any of Jay's photos into: src/assets/media/photos/
 * Drop any of Jay's videos into: src/assets/media/videos/
 *
 * Vite will automatically include them in the gallery and video sections!
 * You can also add custom captions below by matching the filename (without extension)
 * or simply add/edit captions directly inside the website's "Add Photos & Videos" Studio.
 */
export const CUSTOM_CAPTIONS: Record<string, string> = {
  // Example:
  // 'jay-smile': 'Favorite smile ✨',
}

const photoModules = import.meta.glob<string>(
  '/src/assets/media/photos/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG,WEBP,GIF}',
  { eager: true, import: 'default' }
)

const videoModules = import.meta.glob<string>(
  '/src/assets/media/videos/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV}',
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
