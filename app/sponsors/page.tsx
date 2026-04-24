import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import SponsorGrid from '@/components/SponsorGrid'

export const metadata: Metadata = {
  title: 'Sponsors & Partners',
  description:
    'Our mission is made possible by the incredible generosity of our sponsors and community partners. Learn how to become a sponsor.',
}

const sponsorshipBenefits = [
  {
    tier: 'Presenting Sponsor',
    price: 'Call for pricing',
    benefits: [
      'Premier logo placement on all event materials',
      'Exclusive naming rights to the tournament',
      'Speaking opportunity at the event',
      'Complimentary foursome',
      'Recognition on website, social media, and press releases',
      'Banner placement at event',
    ],
    featured: true,
  },
  {
    tier: 'Gold Sponsor',
    price: 'Call for pricing',
    benefits: [
      'Logo on event materials and website',
      'Complimentary twosome',
      'Hole sponsorship',
      'Recognition on social media',
      'Banner at event',
    ],
    featured: false,
  },
  {
    tier: 'Silver Sponsor',
    price: 'Call for pricing',
    benefits: [
      'Logo on event program and website',
      'Hole sponsorship',
      'Recognition on social media',
    ],
    featured: false,
  },
  {
    tier: 'Community Partner',
    price: 'Call for pricing',
    benefits: [
      'Name listed in event program',
      'Website recognition',
      'Social media shoutout',
    ],
    featured: false,
  },
]

export default function SponsorsPage() {
  return (
    <>
      <HeroSection title="Our Partners & Sponsors" eyebrow="With Gratitude" />

      {/* Sponsor logo tiers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Thank You to Our Sponsors
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              These organizations and individuals make our mission possible. Their generosity
              directly funds service dogs for America&apos;s heroes.
            </p>
          </div>
          {/* TODO: Replace placeholder boxes with real sponsor logos */}
          <SponsorGrid showAll />
        </div>
      </section>

      {/* Sponsorship packages */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
              Partner With Us
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sponsorship Opportunities</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Align your brand with a cause that matters. Each sponsorship tier offers unique
              recognition and benefits for your organization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sponsorshipBenefits.map((pkg) => (
              <div
                key={pkg.tier}
                className={`rounded-xl p-6 flex flex-col ${
                  pkg.featured
                    ? 'bg-navy text-white shadow-2xl ring-2 ring-red'
                    : 'bg-white text-gray-700 shadow-md'
                }`}
              >
                {pkg.featured && (
                  <span className="inline-block bg-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4 self-start">
                    Premier
                  </span>
                )}
                <h3
                  className={`text-lg font-bold mb-1 ${pkg.featured ? 'text-white' : 'text-navy'}`}
                >
                  {pkg.tier}
                </h3>
                <p
                  className={`text-sm mb-5 ${pkg.featured ? 'text-white/60' : 'text-gray-500'}`}
                >
                  {pkg.price}
                </p>
                <ul className="space-y-2 flex-1">
                  {pkg.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className={`text-sm flex items-start gap-2 ${
                        pkg.featured ? 'text-white/80' : 'text-gray-600'
                      }`}
                    >
                      <span className="text-red mt-0.5 flex-shrink-0">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-6 block text-center py-2.5 rounded-md font-semibold text-sm transition-colors ${
                    pkg.featured
                      ? 'bg-red hover:bg-red-dark text-white'
                      : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  Inquire
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Sponsor CTA */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
            Get Involved
          </p>
          <h2 className="text-3xl font-bold mb-5">Become a Sponsor</h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Sponsoring the Salute to Soldiers Foundation is a meaningful way to honor veterans, gain
            brand visibility, and demonstrate your organization&apos;s commitment to giving back.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/sponsorship-package.pdf" // TODO: Add real sponsorship PDF to /public/sponsorship-package.pdf
              className="bg-red text-white px-8 py-4 rounded-md font-semibold hover:bg-red-dark transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Sponsorship Package
            </a>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-md font-semibold hover:bg-white hover:text-navy transition-colors"
            >
              Contact Us to Sponsor
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
