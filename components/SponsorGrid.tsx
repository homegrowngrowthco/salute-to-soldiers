'use client'

import { motion } from 'framer-motion'

interface Sponsor {
  name: string
  tier: 'presenting' | 'gold' | 'silver' | 'community'
}

// TODO: Replace placeholder data with real sponsor names and swap divs for <Image> tags
const sponsors: Sponsor[] = [
  { name: 'Presenting Sponsor', tier: 'presenting' },
  { name: 'Gold Sponsor A', tier: 'gold' },
  { name: 'Gold Sponsor B', tier: 'gold' },
  { name: 'Silver Sponsor A', tier: 'silver' },
  { name: 'Silver Sponsor B', tier: 'silver' },
  { name: 'Silver Sponsor C', tier: 'silver' },
  { name: 'Community Partner A', tier: 'community' },
  { name: 'Community Partner B', tier: 'community' },
  { name: 'Community Partner C', tier: 'community' },
]

const tierSizes: Record<Sponsor['tier'], string> = {
  presenting: 'h-24 w-56',
  gold: 'h-20 w-44',
  silver: 'h-16 w-36',
  community: 'h-14 w-32',
}

interface SponsorGridProps {
  tiers?: Sponsor['tier'][]
  showAll?: boolean
}

export default function SponsorGrid({ tiers, showAll = false }: SponsorGridProps) {
  const filtered = tiers ? sponsors.filter((s) => tiers.includes(s.tier)) : sponsors

  const grouped = filtered.reduce<Record<string, Sponsor[]>>((acc, s) => {
    if (!acc[s.tier]) acc[s.tier] = []
    acc[s.tier].push(s)
    return acc
  }, {})

  if (!showAll) {
    return (
      <div className="flex flex-wrap justify-center gap-6 items-center">
        {filtered.map((sponsor, i) => (
          <motion.div
            key={sponsor.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`${tierSizes[sponsor.tier]} bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs font-medium text-center px-2`}
          >
            {/* TODO: Replace with <Image src={`/sponsors/${slug}.png`} alt={sponsor.name} fill className="object-contain p-3" /> */}
            [Sponsor Logo]
          </motion.div>
        ))}
      </div>
    )
  }

  const tierLabels: Record<Sponsor['tier'], string> = {
    presenting: 'Presenting Sponsor',
    gold: 'Gold Sponsors',
    silver: 'Silver Sponsors',
    community: 'Community Partners',
  }

  const tierOrder: Sponsor['tier'][] = ['presenting', 'gold', 'silver', 'community']

  return (
    <div className="space-y-16">
      {tierOrder.map((tier) => {
        const group = grouped[tier]
        if (!group) return null
        return (
          <div key={tier}>
            <h3 className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">
              {tierLabels[tier]}
            </h3>
            <div className="flex flex-wrap justify-center gap-6 items-center">
              {group.map((sponsor, i) => (
                <motion.div
                  key={sponsor.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={`${tierSizes[tier]} bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs font-medium text-center px-2 hover:bg-gray-200 transition-colors cursor-pointer`}
                >
                  {/* TODO: Replace with real sponsor logo <Image> */}
                  [Sponsor Logo]
                </motion.div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
