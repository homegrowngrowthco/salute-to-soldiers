import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Learn about the history of the Salute to Soldiers Foundation, our partnership with America\'s VetDogs, and the team behind the mission.',
}

const timeline = [
  {
    year: '2018',
    title: 'Foundation Established',
    description:
      'The Salute to Soldiers Foundation held its inaugural golf tournament, raising funds and awareness for veteran service dog programs.',
  },
  {
    year: '2019',
    title: 'First Service Dog Sponsored',
    description:
      'Through our partnership with America\'s VetDogs, we funded our first service dog — a milestone that defined our mission.',
  },
  {
    year: '2020',
    title: 'Continued Giving',
    description:
      'Despite challenges, our community showed up. We adapted and continued our fundraising efforts for those who served.',
  },
  {
    year: '2021',
    title: 'Growing Impact',
    description:
      'Year after year, our donor and sponsor base expanded, allowing us to fund multiple service dogs annually.',
  },
  {
    year: '2022',
    title: 'Reaching New Milestones',
    description: 'Cumulative giving surpassed $75,000, with more service dogs in training funded by our community.',
  },
  {
    year: '2023',
    title: '$100,000+ Raised',
    description:
      'A landmark year — we surpassed $100,000 in total donations and celebrated 14 service dogs sponsored since founding.',
  },
  {
    year: '2024',
    title: 'Growing Stronger',
    description:
      'New sponsors joined our cause and we continued building on our legacy of service and support for veterans.',
  },
  {
    year: '2025–Present',
    title: 'Looking Ahead',
    description:
      'We press forward with renewed commitment — hosting our annual tournament and expanding our reach to fund even more service dogs.',
  },
]

// TODO: Replace with real board member data
const leadershipTeam = [
  { name: 'Board Member Name', title: 'Founder & President' },
  { name: 'Board Member Name', title: 'Vice President' },
  { name: 'Board Member Name', title: 'Treasurer' },
  { name: 'Board Member Name', title: 'Secretary' },
  { name: 'Board Member Name', title: 'Board Director' },
  { name: 'Board Member Name', title: 'Board Director' },
]

const values = [
  {
    title: 'Honor',
    description:
      'We hold the service and sacrifice of our veterans, active-duty military, and first responders in the highest regard.',
    icon: '🎖️',
  },
  {
    title: 'Service',
    description:
      'Like those we support, we believe in giving back — showing up for our community and for those who need us most.',
    icon: '🤝',
  },
  {
    title: 'Impact',
    description:
      'Every dollar we raise, every event we host, every dog we fund — it all translates into real change in real lives.',
    icon: '⭐',
  },
]

export default function AboutPage() {
  return (
    <>
      <HeroSection title="Our Story" eyebrow="About the Foundation" />

      {/* The Foundation */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Foundation</h2>
          <div className="prose prose-lg text-gray-600 space-y-5">
            <p>
              The Salute to Soldiers Foundation was established in 2018 with a simple but powerful
              idea: bring people together through the sport of golf to raise money for those who
              have sacrificed so much for our country.
            </p>
            <p>
              Each year, we host an annual charity golf tournament that draws sponsors, players, and
              supporters from across the region. The funds raised go directly to{' '}
              <a
                href="https://www.vetdogs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy font-semibold hover:text-red transition-colors"
              >
                America&apos;s VetDogs
              </a>
              , a leading nonprofit that provides fully trained service dogs — at absolutely no cost
              — to disabled veterans, active-duty service members, and first responders.
            </p>
            <p>
              Since our first tournament in 2018, we&apos;ve raised over $100,000 and funded 14
              service dogs. Each one of those dogs represents a veteran whose life has been
              transformed — gaining mobility assistance, anxiety relief, or a companion that helps
              them navigate life after service.
            </p>
          </div>
        </div>
      </section>

      {/* America's VetDogs Partnership */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image placeholder */}
            <div className="bg-navy/10 rounded-2xl h-80 flex items-center justify-center">
              {/* TODO: Replace with <Image src="/vetdogs-partnership.jpg" alt="America's VetDogs training" fill className="object-cover rounded-2xl" /> */}
              <div className="text-center text-navy/40">
                <div className="text-4xl mb-3">🐕</div>
                <p className="text-sm font-medium uppercase tracking-widest">VetDogs Training Photo</p>
              </div>
            </div>
            <div>
              <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
                Our Partner
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">
                America&apos;s VetDogs Partnership
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                America&apos;s VetDogs is a nationally recognized nonprofit founded in 2003 that
                trains and places guide and service dogs with veterans, active-duty service
                members, and first responders — entirely free of charge to the recipient.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Each service dog takes 1.5–2 years and approximately $50,000 to train. These dogs
                are matched with individuals who need assistance with mobility, anxiety, PTSD, and
                other service-related conditions. The bond they form is life-changing.
              </p>
              <a
                href="https://www.vetdogs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-navy font-semibold hover:text-red transition-colors"
              >
                Learn more at VetDogs.org →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
              Our Journey
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Impact Timeline</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="relative flex gap-6 pl-2">
                  <div className="flex-shrink-0 w-10 h-10 bg-navy rounded-full flex items-center justify-center z-10">
                    <span className="text-white text-xs font-bold">
                      {item.year.slice(-2)}
                    </span>
                  </div>
                  <div className="pb-2">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="text-xs font-bold text-red uppercase tracking-widest">
                        {item.year}
                      </span>
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
              The People Behind the Mission
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Leadership Team</h2>
          </div>
          {/* TODO: Replace placeholder names and titles with real board member data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadershipTeam.map((member, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden text-center">
                {/* TODO: Replace with <Image src={`/team/${member.slug}.jpg`} alt={member.name} width={200} height={200} className="object-cover w-full h-48" /> */}
                <div className="h-48 bg-navy/10 flex items-center justify-center">
                  <div className="w-20 h-20 bg-navy/20 rounded-full flex items-center justify-center">
                    <span className="text-navy/50 text-2xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
              What Drives Us
            </p>
            <h2 className="text-3xl font-bold">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white/5 rounded-xl p-8 text-center border border-white/10"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-white/70 leading-relaxed text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="py-20 bg-red text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-white/80 text-lg mb-8">
            Every contribution — big or small — brings us closer to changing another veteran&apos;s life.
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
