import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import DonationTiers from '@/components/DonationTiers'

export const metadata: Metadata = {
  title: 'Donate — Support Our Mission',
  description:
    'Your gift funds the training of a service dog that will change a veteran\'s life forever. 100% of your donation goes to America\'s VetDogs.',
}

export default function DonatePage() {
  return (
    <>
      <HeroSection title="Support Our Mission" eyebrow="Give Today" />

      {/* Impact copy */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Gift Changes Lives</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-6">
            100% of every donation made to the Salute to Soldiers Foundation goes directly to
            America&apos;s VetDogs — funding the training and placement of highly skilled service
            dogs for veterans, active-duty service members, and first responders.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            A single service dog costs approximately{' '}
            <span className="font-semibold text-navy">$50,000</span> to train and place. That
            means a <span className="font-semibold text-navy">$5,000 gift</span> directly funds
            one-tenth of a dog. A group of friends pooling $50,000 fully sponsors one veteran&apos;s
            life-changing companion.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
            {[
              { amount: '$25', impact: 'Supports daily care and training supplies' },
              { amount: '$100', impact: 'Funds a week of professional dog training' },
              { amount: '$5,000', impact: 'Contributes to a complete service dog placement' },
            ].map((item) => (
              <div key={item.amount} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-2xl font-bold text-navy mb-2">{item.amount}</div>
                <p className="text-gray-600 text-sm">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-3">
              Choose Your Impact
            </p>
            <h2 className="text-3xl font-bold text-gray-900">Giving Levels</h2>
          </div>
          <DonationTiers />
        </div>
      </section>

      {/* Donorbox Embed */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Give?</h2>
            <p className="text-gray-600">
              Use the secure form below to make a one-time or recurring donation.
              All transactions are encrypted and secure.
            </p>
          </div>

          {/*
            DONORBOX EMBED
            ─────────────────────────────────────────────────────────
            1. Sign up for free at https://donorbox.org (select Nonprofit)
            2. Create a campaign for the Salute to Soldiers Foundation
            3. In your Donorbox dashboard → Embed Code, copy the <script> and <iframe> tags
            4. Replace the placeholder div below with your embed code
            5. The embed will show a full donation form with card, PayPal, etc.
            ─────────────────────────────────────────────────────────
          */}
          <div
            id="donorbox-placeholder"
            className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center bg-gray-50"
          >
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">
              Donorbox Widget Goes Here
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              Sign up at{' '}
              <span className="text-navy font-semibold">donorbox.org</span>,
              create a campaign, then paste your embed code here.
            </p>
            <p className="text-gray-400 text-xs">
              File: <code className="bg-gray-200 px-1 py-0.5 rounded">app/donate/page.tsx</code>
              — replace the <code className="bg-gray-200 px-1 py-0.5 rounded">#donorbox-placeholder</code> div
            </p>
          </div>

          <p className="text-center text-gray-400 text-xs mt-6">
            Alternatively, use a{' '}
            <span className="font-semibold">Stripe Payment Link</span> — replace the div above
            with a button linking to your Stripe-hosted checkout URL.
          </p>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm mb-4">
            The Salute to Soldiers Foundation is a registered 501(c)(3) nonprofit organization.
            Your donation is tax-deductible to the full extent permitted by law.
          </p>
          <p className="text-gray-400 text-xs">
            Questions about donating?{' '}
            <Link href="/contact" className="text-navy hover:text-red transition-colors underline">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
