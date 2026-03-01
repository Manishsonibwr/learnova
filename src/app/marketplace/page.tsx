"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

type LSA = {
  id: string
  name: string
  specialization: string
  location: string
  rating: number
  image: string
}

const specialists: LSA[] = [
  {
    id: "1",
    name: "Emily Carter",
    specialization: "ADHD Specialist",
    location: "Dubai",
    rating: 4.9,
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: "2",
    name: "Michael Tan",
    specialization: "Autism Support",
    location: "Abu Dhabi",
    rating: 4.8,
    image: "https://randomuser.me/api/portraits/men/42.jpg",
  },
  {
    id: "3",
    name: "Sophia Rahman",
    specialization: "Dyslexia Specialist",
    location: "Sharjah",
    rating: 5.0,
    image: "https://randomuser.me/api/portraits/women/32.jpg",
  },
]

export default function MarketplacePage() {
  const router = useRouter()

  const [lsas, setLsas] = useState<LSA[]>([])
  const [specializationFilter, setSpecializationFilter] = useState("")
  const [locationFilter, setLocationFilter] = useState("")

  useEffect(() => {
    setLsas(specialists)
  }, [])

  const filtered = lsas.filter((lsa) => {
    return (
      (specializationFilter === "" ||
        lsa.specialization === specializationFilter) &&
      (locationFilter === "" || lsa.location === locationFilter)
    )
  })

  return (
    <section className="min-h-screen bg-[#0B0B0F] text-white px-8 py-24">

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-semibold text-[#C6A75E] mb-4">
          Discover Specialists
        </h1>
        <p className="text-white/60">
          Find the perfect Learning Support Assistant for your child.
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="max-w-5xl mx-auto mb-16 flex flex-col md:flex-row gap-6 justify-center">

        <select
          value={specializationFilter}
          onChange={(e) => setSpecializationFilter(e.target.value)}
          className="bg-[#C6A75E] border border-white/10 px-4 py-3 rounded-xl text-white"
        >
          <option value="">All Specializations</option>
          <option>ADHD Specialist</option>
          <option>Autism Support</option>
          <option>Dyslexia Specialist</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="bg-[#C6A75E] border border-white/10 px-4 py-3 rounded-xl text-white"
        >
          <option value="">All Locations</option>
          <option>Dubai</option>
          <option>Abu Dhabi</option>
          <option>Sharjah</option>
        </select>

      </div>

      {/* LSA Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {filtered.map((lsa) => (
          <div
            key={lsa.id}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-[#C6A75E]/40 transition duration-300"
          >

            {/* Image Visible To Everyone */}
            <div className="w-28 h-28 mx-auto rounded-2xl overflow-hidden shadow-xl mb-6">
              <img
                src={lsa.image}
                alt={lsa.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-xl font-semibold text-center">
              {lsa.name}
            </h3>

            <p className="text-center text-white/60 mt-2">
              {lsa.specialization}
            </p>

            <p className="text-center text-white/40 text-sm mt-1">
              {lsa.location}
            </p>

            <p className="text-center text-[#C6A75E] mt-3">
              ⭐ {lsa.rating}
            </p>

            <button
              onClick={() => router.push(`/lsa/${lsa.id}`)}
              className="mt-8 w-full bg-[#C6A75E] text-black py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              View Profile
            </button>

          </div>
        ))}

      </div>
    </section>
  )
}