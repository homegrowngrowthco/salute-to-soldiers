'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Shield, Star, Dog } from 'lucide-react'

const tiers = [
  {
    amount: '$25',
    title: 'Friend of the Foundation',
    icon: Heart,
    description: 'Every dollar makes a difference. Your gift supports our mission to honor veterans through the gift of a service dog.',
    featured: false,
  },
  {
    amount: '$100',
    title: 'Supporter',
    icon: Shield,
    description: 'Help fund the training and care of a service dog that will transform a veteran\'s daily life.',
    featured: false,
  },
  {
    amount: '$500',
    title: 'Patriot',
    icon: Star,
    description: 'A significant contribution that directly funds America\'s VetDogs training programs for our nation\'s heroes.',
    featured: false,
  },
  {
    amount: '$5,000',
    title: 'Service Dog Sponsor',
    icon: Dog,
    description: 'Sponsor a complete service dog for a deserving veteran, active-duty service member, or first responder — at no cost to them.',
    featured: true,
  },
]

export default function DonationTiers() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {tiers.map((tier, i) => {
        const Icon = tier.icon
        return (
          <motion.div
            key={tier.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative rounded-xl p-6 flex flex-col ${
              tier.featured
                ? 'bg-navy text-white shadow-2xl ring-2 ring-red scale-105'
                : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
            } transition-shadow`}
          >
            {tier.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Most Impactful
              </div>
            )}
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                tier.featured ? 'bg-white/10' : 'bg-navy/10'
              }`}
            >
              <Icon size={24} className={tier.featured ? 'text-white' : 'text-navy'} />
            </div>
            <div
              className={`text-3xl font-bold mb-1 ${tier.featured ? 'text-white' : 'text-navy'}`}
            >
              {tier.amount}
            </div>
            <div
              className={`font-semibold text-base mb-3 ${
                tier.featured ? 'text-white/90' : 'text-gray-800'
              }`}
            >
              {tier.title}
            </div>
            <p
              className={`text-sm leading-relaxed flex-1 ${
                tier.featured ? 'text-white/70' : 'text-gray-600'
              }`}
            >
              {tier.description}
            </p>
            <Link
              href="/donate"
              className={`mt-5 block text-center py-2.5 rounded-md font-semibold text-sm transition-colors duration-200 ${
                tier.featured
                  ? 'bg-red hover:bg-red-dark text-white'
                  : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
              }`}
            >
              Give {tier.amount}
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
