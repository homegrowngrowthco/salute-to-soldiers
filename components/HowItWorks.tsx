'use client'

import { motion } from 'framer-motion'
import { Users, Dog, Heart } from 'lucide-react'

const steps = [
  {
    icon: Users,
    title: 'We Raise Funds',
    description:
      'Our annual golf tournament brings together sponsors, donors, and supporters from across the community to raise money for our mission.',
    step: '01',
  },
  {
    icon: Dog,
    title: "VetDogs Trains the Dogs",
    description:
      "America's VetDogs uses our donations to train and certify service dogs — a process that takes 1.5–2 years per dog and costs approximately $50,000.",
    step: '02',
  },
  {
    icon: Heart,
    title: 'Veterans Receive Dogs',
    description:
      'Qualifying veterans, active-duty service members, and first responders receive fully trained service dogs completely free of charge.',
    step: '03',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-red font-semibold text-sm uppercase tracking-widest mb-4">
            The Process
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            From a golf tournament to a life-changing partnership — here&apos;s how your support
            becomes a veteran&apos;s best friend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 text-6xl font-black text-gray-100 leading-none select-none">
                  {step.step}
                </div>
                <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mb-5">
                  <Icon size={28} className="text-navy" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
