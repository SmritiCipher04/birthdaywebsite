import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, Video, Trash2, FolderOpen, Sparkles, Check } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useMedia } from '@/context/MediaContext'
import { birthdayAudio } from '@/utils/sound'

export function MediaStudioModal() {
  const {
    photos,
    videos,
    isStudioOpen,
    setStudioOpen,
    addPhotos,
    addVideos,
    removeMedia,
    editCaption,
  } = useMedia()
  const photoInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    birthdayAudio.playSparkle()
    await addPhotos(files)
    await addVideos(files)
  }

  return (
    <Dialog open={isStudioOpen} onOpenChange={setStudioOpen}>
      <DialogContent className="max-h-[88vh] overflow-y-auto bg-gradient-to-br from-white via-sky-50 to-cyan-50 border-sky-200">
        <div className="space-y-5">
          <div>
            <DialogTitle className="font-script text-3xl sm:text-4xl text-sky-700 flex items-center gap-2">
              <span>Jay&apos;s Photo &amp; Video Studio</span>
              <Sparkles className="h-6 w-6 text-sky-400" />
            </DialogTitle>
            <DialogDescription className="text-sky-700/80 text-sm mt-1">
              Add Jay&apos;s photos and videos right here — they save automatically in your browser and appear across every scrapbook page!
            </DialogDescription>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
              void handleFiles(e.dataTransfer.files)
            }}
            className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
              isDragging
                ? 'border-sky-500 bg-sky-100/80 scale-[1.01]'
                : 'border-sky-300 bg-white/80 hover:border-sky-400'
            }`}
          >
            <p className="font-sticker text-lg text-sky-800 mb-1">
              Drag &amp; drop Jay&apos;s photos or videos here
            </p>
            <p className="text-xs text-sky-600 mb-4">
              Supports JPG, PNG, WebP, GIF photos and MP4, WebM, MOV videos
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  void handleFiles(e.target.files)
                  e.target.value = ''
                }}
              />
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  void handleFiles(e.target.files)
                  e.target.value = ''
                }}
              />
              <Button type="button" onClick={() => photoInputRef.current?.click()}>
                <ImagePlus className="h-4 w-4" />
                Add Photos
              </Button>
              <Button type="button" variant="outline" onClick={() => videoInputRef.current?.click()}>
                <Video className="h-4 w-4" />
                Add Videos
              </Button>
            </div>
          </div>

          {/* Folder Tip */}
          <div className="rounded-xl bg-sky-100/70 border border-sky-200 px-4 py-3 text-xs text-sky-800 flex items-start gap-2.5">
            <FolderOpen className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Permanent Project Folder Option:</span> You can also copy photo files into{' '}
              <code className="bg-white/80 px-1.5 py-0.5 rounded text-sky-900">src/assets/media/photos/</code> and videos into{' '}
              <code className="bg-white/80 px-1.5 py-0.5 rounded text-sky-900">src/assets/media/videos/</code> to bundle them directly into the project.
            </div>
          </div>

          {/* Uploaded Photos List */}
          <div className="space-y-2.5">
            <h3 className="font-sticker text-base text-sky-800 flex items-center justify-between">
              <span>Photos ({photos.length})</span>
            </h3>
            {photos.length === 0 ? (
              <p className="text-xs text-sky-600/80 italic">No photos added yet. Add your favorite photos of Jay above!</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {photos.map((photo) => (
                  <motion.div
                    layout
                    key={photo.id}
                    className="flex items-center gap-3 rounded-xl bg-white p-2.5 border border-sky-200 shadow-sm"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption || 'Photo of Jay'}
                      className="h-16 w-16 rounded-lg object-cover shrink-0 border border-sky-100"
                    />
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={photo.caption ?? ''}
                        disabled={photo.source === 'folder'}
                        placeholder={photo.source === 'folder' ? 'Edit in src/data/media.ts' : 'Add a sweet caption...'}
                        onChange={(e) => void editCaption('photo', photo.id, e.target.value)}
                        className="w-full rounded-lg border border-sky-200 bg-sky-50/50 px-2.5 py-1 text-xs text-sky-900 focus:outline-none focus:border-sky-400"
                      />
                      <span className="text-[11px] text-sky-500 mt-1 block">
                        {photo.source === 'folder'
                          ? 'Project folder asset'
                          : photo.source === 'cloud'
                            ? 'Saved permanently on Netlify 🌐'
                            : 'Saved in browser'}
                      </span>
                    </div>
                    {photo.source !== 'folder' && (
                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() => void removeMedia('photo', photo.id)}
                        className="p-2 rounded-full text-sky-500 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Uploaded Videos List */}
          <div className="space-y-2.5">
            <h3 className="font-sticker text-base text-sky-800">Videos ({videos.length})</h3>
            {videos.length === 0 ? (
              <p className="text-xs text-sky-600/80 italic">No videos added yet. Add video clips of Jay above!</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {videos.map((video) => (
                  <motion.div
                    layout
                    key={video.id}
                    className="flex items-center gap-3 rounded-xl bg-white p-2.5 border border-sky-200 shadow-sm"
                  >
                    {video.poster ? (
                      <img
                        src={video.poster}
                        alt={video.title || 'Video thumbnail'}
                        className="h-16 w-20 rounded-lg object-cover shrink-0 border border-sky-100"
                      />
                    ) : (
                      <div className="h-16 w-20 rounded-lg bg-sky-100 flex items-center justify-center shrink-0">
                        <Video className="h-6 w-6 text-sky-500" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-sky-900 truncate">{video.title || 'Special Video'}</p>
                      <input
                        type="text"
                        value={video.caption ?? ''}
                        disabled={video.source === 'folder'}
                        placeholder={video.source === 'folder' ? 'Edit in src/data/media.ts' : 'Add a caption...'}
                        onChange={(e) => void editCaption('video', video.id, e.target.value)}
                        className="w-full mt-1 rounded-lg border border-sky-200 bg-sky-50/50 px-2.5 py-1 text-xs text-sky-900 focus:outline-none focus:border-sky-400"
                      />
                    </div>
                    {video.source !== 'folder' && (
                      <button
                        type="button"
                        aria-label="Remove video"
                        onClick={() => void removeMedia('video', video.id)}
                        className="p-2 rounded-full text-sky-500 hover:text-rose-500 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <Button type="button" onClick={() => setStudioOpen(false)}>
              <Check className="h-4 w-4" />
              Done
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
