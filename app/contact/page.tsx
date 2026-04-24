import type { Metadata } from 'next'
import { Mail, Facebook, Instagram, Clock } from 'lucide-react'
import HeroSection from '@/components/HeroSection'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the Salute to Soldiers Foundation for general inquiries, sponsorship opportunities, volunteer information, or media requests.',
}

export default function ContactPage() {
  return (
    <>
      <HeroSection title="Get in Touch" eyebrow="Contact Us" />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">We&apos;d Love to Hear From You</h2>
              <p className="text-gray-600 leading-relaxed mb-10">
                Whether you&apos;re interested in sponsoring, volunteering, playing in our tournament,
                or just want to learn more about our mission — we&apos;re here to help. The best way to
                reach us is by email or through the contact form.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    {/* TODO: Replace with real email address */}
                    <a
                      href="mailto:info@asalutetosoldiers.com"
                      className="text-navy hover:text-red transition-colors text-sm"
                    >
                      info@asalutetosoldiers.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Response Time</h3>
                    <p className="text-gray-500 text-sm">We typically respond within 1–2 business days.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Facebook size={18} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Facebook</h3>
                    {/* TODO: Replace href with real Facebook page URL */}
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy hover:text-red transition-colors text-sm"
                    >
                      @SaluteToSoldiersFoundation
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Instagram size={18} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Instagram</h3>
                    {/* TODO: Replace href with real Instagram page URL */}
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy hover:text-red transition-colors text-sm"
                    >
                      @SaluteToSoldiers
                    </a>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-10 bg-gray-100 rounded-xl h-48 flex items-center justify-center">
                {/* TODO: Optionally embed a Google Maps iframe for the event venue */}
                <p className="text-gray-400 text-sm text-center">
                  Event venue map coming soon
                </p>
              </div>
            </div>

            {/* Right: Contact form */}
            <div className="bg-gray-50 rounded-2xl p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
