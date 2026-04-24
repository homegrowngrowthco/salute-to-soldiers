'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function MissionSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
              Who We Are
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Since 2018, the Salute to Soldiers Foundation has hosted an annual golf tournament
              fundraiser dedicated to supporting America&apos;s VetDogs — a nonprofit that provides
              highly trained service dogs at no cost to disabled veterans, active-duty service
              members, and first responders.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              These remarkable animals assist with mobility, alert to danger, and provide critical
              support to those living with PTSD. Through the generosity of our sponsors, golfers,
              and donors, we&apos;ve raised over $100,000 and sponsored 14 service dogs since our
              founding.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-navy font-semibold hover:text-red transition-colors"
            >
              Read Our Story
              <span className="ml-2">→</span>
            </Link>
          </motion.div>

          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* TODO: Replace with <Image src="/mission-photo.jpg" alt="Veteran with service dog" fill className="object-cover rounded-2xl" /> */}
            <div className="bg-navy/10 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center text-navy/40">
                <div className="text-5xl mb-3">🐾</div>
                <p className="text-sm font-medium uppercase tracking-widest">
                  Photo: Veteran with Service Dog
                </p>
                <p className="text-xs mt-1">Replace with real photo in /public/mission-photo.jpg</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-navy/20 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
