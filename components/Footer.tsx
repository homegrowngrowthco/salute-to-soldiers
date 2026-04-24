import Link from 'next/link'
import { Mail, Facebook, Instagram } from 'lucide-react'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/donate', label: 'Donate' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              {/* TODO: Replace with <Image src="/logo.png" alt="Salute to Soldiers Foundation" width={44} height={44} /> */}
              <div className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">S2S</span>
              </div>
              <span className="font-bold text-lg">Salute to Soldiers</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed italic">
              &ldquo;Honoring those who served. Changing lives one dog at a time.&rdquo;
            </p>
            <div className="flex gap-4 mt-6">
              {/* TODO: Replace href values with real social media URLs */}
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="mailto:info@asalutetosoldiers.com"
                aria-label="Email"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href="mailto:info@asalutetosoldiers.com"
                  className="hover:text-white transition-colors"
                >
                  {/* TODO: Replace with real email address */}
                  info@asalutetosoldiers.com
                </a>
              </li>
              <li className="text-white/60">
                {/* TODO: Add phone number if applicable */}
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/donate"
                className="inline-block bg-red text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-red-dark transition-colors"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>
            Salute to Soldiers Foundation is a registered 501(c)(3) nonprofit organization.
            Donations are tax-deductible to the extent permitted by law.
          </p>
          <p>© {new Date().getFullYear()} Salute to Soldiers Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
