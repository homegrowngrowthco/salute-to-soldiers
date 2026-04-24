import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import EventCard from '@/components/EventCard'

export const metadata: Metadata = {
  title: 'Events & Tournaments',
  description:
    'Join us at the Annual Salute to Soldiers Golf Tournament. Register to play, become a sponsor, or learn about past events.',
}

// TODO: Replace with dynamic data from CMS or JSON file when available
const pastEvents = [
  {
    year: '2023',
    title: 'Annual Salute to Soldiers Golf Tournament',
    date: 'Fall 2023',
    location: 'TBD', // TODO: Add real location
    amountRaised: 'TBD', // TODO: Add actual amount raised
  },
  {
    year: '2022',
    title: 'Annual Salute to Soldiers Golf Tournament',
    date: 'Fall 2022',
    location: 'TBD',
    amountRaised: 'TBD',
  },
  {
    year: '2021',
    title: 'Annual Salute to Soldiers Golf Tournament',
    date: 'Fall 2021',
    location: 'TBD',
    amountRaised: 'TBD',
  },
]

export default function EventsPage() {
  return (
    <>
      <HeroSection title="Events & Tournaments" eyebrow="Join Us on the Green" />

      {/* Featured Upcoming Event */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-3">
              Coming Up
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Featured Upcoming Event</h2>
          </div>

          {/* Featured card — full width */}
          <div className="bg-navy rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Photo placeholder */}
              <div className="h-64 lg:h-auto bg-navy-dark flex items-center justify-center relative">
                {/* TODO: Replace with <Image src="/events/2026-tournament.jpg" alt="2026 Golf Tournament" fill className="object-cover" /> */}
                <div className="text-center text-white/30">
                  <div className="text-6xl mb-3">⛳</div>
                  <p className="text-sm uppercase tracking-widest">Event Photo Placeholder</p>
                </div>
                <div className="absolute top-4 left-4 bg-red text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                  Upcoming
                </div>
              </div>

              {/* Content */}
              <div className="p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-red font-semibold text-sm uppercase tracking-widest mb-3">
                  Annual Tournament
                </p>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Salute to Soldiers Golf Tournament
                </h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <span className="font-semibold text-white">Date:</span>
                    {/* TODO: Update with confirmed date */}
                    TBD — Fall 2026
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <span className="font-semibold text-white">Location:</span>
                    {/* TODO: Update with confirmed venue */}
                    TBD
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <span className="font-semibold text-white">Format:</span>
                    18-Hole Scramble
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  {/* TODO: Add event-specific description */}
                  Join us for a day of golf, camaraderie, and giving back. All proceeds go directly
                  to America&apos;s VetDogs to fund service dogs for our nation&apos;s heroes.
                  Registration details coming soon.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="bg-red text-white px-6 py-3 rounded-md font-semibold text-sm text-center hover:bg-red-dark transition-colors"
                  >
                    Register to Play
                  </Link>
                  <Link
                    href="/sponsors"
                    className="border-2 border-white text-white px-6 py-3 rounded-md font-semibold text-sm text-center hover:bg-white hover:text-navy transition-colors"
                  >
                    Become a Sponsor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-3">
              Looking Back
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Past Events</h2>
            <p className="text-gray-500 mt-3">
              Every year, our community comes together to make an incredible impact.
            </p>
          </div>
          {/* TODO: Replace with dynamic data from CMS or JSON file */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event) => (
              <EventCard
                key={event.year}
                year={event.year}
                title={event.title}
                date={event.date}
                location={event.location}
                amountRaised={event.amountRaised}
                isPast
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Can&apos;t Make It to the Tournament?</h2>
          <p className="text-white/80 text-lg mb-8">
            You can still make a difference. A direct donation to the Salute to Soldiers Foundation
            goes just as far.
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
