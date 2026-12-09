import { useRef, useState, type DragEvent } from 'react'
import { compressImage } from '../utils/image'

const MAX_IMAGES = 6

interface Props {
  images: string[]
  onChange: (images: string[]) => void
  onError: (message: string) => void
}

/** Fotoğraf yükleme: sürükle-bırak ya da seç. İlk fotoğraf kapak olur, sıralama değiştirilebilir. */
export function ImageUploader({ images, onChange, onError }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)

  const addFiles = async (files: FileList | File[]) => {
    const list = [...files].slice(0, MAX_IMAGES - images.length)
    if (!list.length) {
      onError(`En fazla ${MAX_IMAGES} fotoğraf ekleyebilirsin`)
      return
    }
    setBusy(true)
    const added: string[] = []
    for (const file of list) {
      try {
        added.push(await compressImage(file))
      } catch (err) {
        onError((err as Error).message)
      }
    }
    setBusy(false)
    if (added.length) onChange([...images, ...added])
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files.length) void addFiles(e.dataTransfer.files)
  }

  const move = (from: number, to: number) => {
    const next = [...images]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    onChange(next)
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-[14px] border-[1.5px] border-dashed px-6 py-10 text-center transition-colors duration-200 ${
          dragging ? 'border-ink bg-aqua-soft' : 'border-[#b9b3a8] bg-paper'
        }`}
      >
        <p className="font-semibold">Fotoğrafları buraya sürükle</p>
        <p className="t-meta text-muted">
          ya da seç. En fazla {MAX_IMAGES} fotoğraf, ilk fotoğraf kapak olur.
        </p>
        <button
          type="button"
          className="btn btn-ink btn-sm mt-1"
          onClick={() => input.current?.click()}
          disabled={busy || images.length >= MAX_IMAGES}
        >
          {busy ? 'Hazırlanıyor…' : 'Fotoğraf seç'}
        </button>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            if (e.target.files) void addFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {images.length > 0 && (
        <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4" aria-label="Eklenen fotoğraflar">
          {images.map((src, i) => (
            <li key={src.slice(-40) + i} className="relative">
              <div className="aspect-square overflow-hidden rounded-[10px] bg-[#ebe6dd]">
                <img src={src} alt={`${i + 1}. fotoğraf`} className="size-full object-cover" />
              </div>
              {i === 0 && (
                <span className="t-meta absolute top-1.5 left-1.5 rounded-[6px] bg-aqua px-1.5 py-0.5 font-semibold">
                  Kapak
                </span>
              )}
              <div className="mt-1.5 flex gap-1">
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => move(i, 0)}
                    className="t-meta min-h-[32px] flex-1 rounded-[8px] bg-[#ebe6dd] font-semibold hover:bg-ink hover:text-ground"
                    aria-label={`${i + 1}. fotoğrafı kapak yap`}
                  >
                    Kapak yap
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onChange(images.filter((_, j) => j !== i))}
                  className="t-meta min-h-[32px] flex-1 rounded-[8px] bg-[#ebe6dd] font-semibold text-danger hover:bg-danger hover:text-white"
                  aria-label={`${i + 1}. fotoğrafı kaldır`}
                >
                  Kaldır
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
