import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import StatsBanner from '@/components/StatsBanner'
import DonationTiers from '@/components/DonationTiers'
import SponsorGrid from '@/components/SponsorGrid'
import MissionSection from '@/components/MissionSection'
import HowItWorks from '@/components/HowItWorks'

export const metadata: Metadata = {
  title: 'Salute to Soldiers Foundation — Honoring Those Who Served',
  description:
    'Every year, we rally around our veterans — raising funds to provide life-changing service dogs to those who\'ve sacrificed everything for our country.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection
        fullBleed
        eyebrow="Salute to Soldiers Foundation"
        title="Honoring Those Who Served"
        subtitle="Every year, we rally around our veterans — raising funds to provide life-changing service dogs to those who've sacrificed everything for our country."
        primaryCta={{ label: 'Donate Now', href: '/donate' }}
        secondaryCta={{ label: 'Learn More', href: '/about' }}
      />

      <StatsBanner />

      <MissionSection />

      <HowItWorks />

      {/* Upcoming Event CTA Banner */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
            Mark Your Calendar
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Annual Golf Tournament
          </h2>
          <p className="text-white/70 text-lg mb-2">
            {/* TODO: Update with confirmed date and location */}
            Fall 2026 &mdash; Location TBD
          </p>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Join us for our annual fundraising golf tournament. All proceeds fund service dogs for
            deserving veterans, active-duty service members, and first responders.
          </p>
          <Link
            href="/events"
            className="inline-block bg-red text-white px-8 py-4 rounded-md font-semibold hover:bg-red-dark transition-colors"
          >
            View Event Details
          </Link>
        </div>
      </section>

      {/* Sponsor Logos Strip */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-gray-900 mb-3">
            Thank You to Our Sponsors
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Our mission wouldn&apos;t be possible without their generous support.
          </p>
          <SponsorGrid />
          <div className="text-center mt-10">
            <Link
              href="/sponsors"
              className="text-navy font-semibold text-sm hover:text-navy-light transition-colors underline underline-offset-4"
            >
              View All Sponsors →
            </Link>
          </div>
        </div>
      </section>

      {/* Donation Tiers preview */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-3">
              Give Today
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Every Gift Makes a Difference
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Choose a giving level that feels right for you. 100% of your donation goes directly
              to America&apos;s VetDogs.
            </p>
          </div>
          <DonationTiers />
        </div>
      </section>

      {/* Final Donation CTA */}
      <section className="bg-red py-20 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Make a Difference Today</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Your gift funds the training of a service dog that will change a veteran&apos;s life
            forever.
          </p>
          <Link
            href="/donate"
            className="inline-block bg-white text-red px-10 py-4 rounded-md font-bold text-lg hover:bg-white/90 transition-colors"
          >
            Donate Now
          </Link>
        </div>
      </section>
    </>
  )
}
