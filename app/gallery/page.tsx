import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import GalleryGrid from '@/components/GalleryGrid'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photos from the Annual Salute to Soldiers Golf Tournament and events over the years.',
}

export default function GalleryPage() {
  return (
    <>
      <HeroSection title="Photo Gallery" eyebrow="Moments That Matter" />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gray-500">
              {/* TODO: Add real event photos to /public/gallery/ and update the gallery data below */}
              Memories from our annual tournaments and events. Real photos coming soon.
            </p>
          </div>
          <GalleryGrid />
        </div>
      </section>
    </>
  )
}
