"use client"

import Link from "next/link"

type LSA = {
  id: number
  name: string
  specialization: string
  location: string
  rate: number
  bio: string
}

export default function LSACard({ lsa }: { lsa: LSA }) {
  return (
    <div className="group backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/20 p-6 rounded-2xl shadow-lg transition duration-300 hover:scale-[1.02] hover:shadow-2xl">

      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 bg-linear-to-br from-indigo-400 to-sky-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {lsa.name.charAt(0)}
        </div>

        <div>
          <h3 className="font-bold text-lg">
            {lsa.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {lsa.specialization} Specialist
          </p>
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
        {lsa.bio}
      </p>

      {/* Footer Info */}
      <div className="flex justify-between items-center text-sm mb-4">
        <span className="text-gray-600 dark:text-gray-400">
          📍 {lsa.location}
        </span>

        <span className="font-semibold text-primary">
          AED {lsa.rate}/hr
        </span>
      </div>

      {/* CTA */}
      <Link href={`/marketplace/${lsa.id}`}>
        <button className="w-full bg-primary text-white py-2 rounded-lg transition duration-300 group-hover:scale-105">
          View Profile
        </button>
      </Link>

    </div>
  )
}