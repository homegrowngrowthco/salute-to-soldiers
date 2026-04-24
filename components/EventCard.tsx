'use client'

import Link from 'next/link'
import { Calendar, MapPin, DollarSign } from 'lucide-react'

interface EventCardProps {
  year?: string
  title: string
  date: string
  location?: string
  amountRaised?: string
  description?: string
  isPast?: boolean
  registrationHref?: string
  sponsorHref?: string
}

export default function EventCard({
  year,
  title,
  date,
  location,
  amountRaised,
  description,
  isPast = false,
  registrationHref = '/contact',
  sponsorHref = '/sponsors',
}: EventCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      {/* Photo placeholder */}
      <div className="h-48 bg-navy flex items-center justify-center">
        {/* TODO: Replace with <Image src={`/gallery/event-${year}.jpg`} alt={title} fill className="object-cover" /> */}
        <div className="text-center text-white/40">
          <div className="text-4xl font-bold mb-1">{year}</div>
          <div className="text-xs uppercase tracking-widest">Event Photo</div>
        </div>
      </div>

      <div className="p-6">
        {isPast && year && (
          <span className="inline-block bg-navy/10 text-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3">
            {year}
          </span>
        )}
        <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={14} />
            <span>{date}</span>
          </div>
          {location && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={14} />
              <span>{location}</span>
            </div>
          )}
          {amountRaised && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <DollarSign size={14} />
              <span>{amountRaised} raised</span>
            </div>
          )}
        </div>
        {description && <p className="text-sm text-gray-600 leading-relaxed mb-5">{description}</p>}
        {!isPast && (
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={registrationHref}
              className="bg-red text-white px-5 py-2.5 rounded-md font-semibold text-sm text-center hover:bg-red-dark transition-colors"
            >
              Register to Play
            </Link>
            <Link
              href={sponsorHref}
              className="border-2 border-navy text-navy px-5 py-2.5 rounded-md font-semibold text-sm text-center hover:bg-navy hover:text-white transition-colors"
            >
              Become a Sponsor
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
