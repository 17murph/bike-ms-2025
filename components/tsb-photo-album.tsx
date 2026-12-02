"use client"

import { Images } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export type AlbumPhoto = {
  src: string
  alt: string
  caption: string
  positionClassName?: string
  showFullPhoto?: boolean
}

type TsbPhotoAlbumProps = {
  title: string
  cover: AlbumPhoto
  photos: AlbumPhoto[]
}

export function TsbPhotoAlbum({ title, cover, photos }: TsbPhotoAlbumProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group flex w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-md ring-1 ring-gray-200/80 transition-shadow duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
            <img
              src={cover.src || "/placeholder.svg"}
              alt={cover.alt}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${cover.positionClassName ?? "object-center"}`}
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              {photos.length} photos
            </span>
          </div>
          <div className="flex flex-col gap-1 border-t border-gray-100 px-5 py-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-600">Photo Album</span>
            <span className="text-base font-semibold text-gray-900">{title}</span>
            <span className="text-sm text-blue-600 group-hover:underline">View album</span>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto bg-white">
        <DialogTitle className="pr-8 text-xl font-bold text-gray-900">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          {photos.length} photos from {title}
        </DialogDescription>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200/80"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <img
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full ${
                    photo.showFullPhoto ? "object-contain" : `object-cover ${photo.positionClassName ?? "object-center"}`
                  }`}
                />
              </div>
              <figcaption className="flex-1 border-t border-gray-100 px-4 py-3 text-sm leading-relaxed text-gray-800">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
