'use client'

import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

// TODO: Replace placeholder data with real photos in /public/gallery/
// Add entries as: { src: '/gallery/filename.jpg', alt: 'Description of photo', caption: 'Event name and year' }
const placeholderSlides = Array.from({ length: 9 }, (_, i) => ({
  src: `/gallery/photo-${i + 1}.jpg`, // TODO: Add real photos
  alt: `Tournament event photo ${i + 1}`,
  caption: `Event Photo ${i + 1} — Add real caption here`,
}))

export default function GalleryGrid() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const handleClick = (i: number) => {
    setIndex(i)
    setOpen(true)
  }

  return (
    <>
      {/* 3-column masonry grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {placeholderSlides.map((slide, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="break-inside-avoid block w-full group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-xl overflow-hidden"
            aria-label={slide.alt}
          >
            {/* TODO: Replace with <Image src={slide.src} alt={slide.alt} width={600} height={400} className="w-full object-cover group-hover:scale-105 transition-transform duration-300" /> */}
            <div
              className={`bg-navy flex items-center justify-center text-white/30 group-hover:bg-navy-light transition-colors duration-300 rounded-xl ${
                i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-48' : 'h-56'
              }`}
            >
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📷</div>
                <p className="text-xs uppercase tracking-widest">{slide.caption}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={placeholderSlides}
      />
    </>
  )
}
