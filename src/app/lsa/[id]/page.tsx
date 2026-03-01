"use client"

import { useParams, useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

const specialists = [
  {
    id: "1",
    name: "Emily Carter",
    specialization: "ADHD Specialist",
    location: "Dubai",
    price: "AED 180 / session",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    about:
      "Emily is a certified Learning Support Assistant specializing in ADHD intervention strategies with 7+ years of experience.",
  },
  {
    id: "2",
    name: "Michael Tan",
    specialization: "Autism Support",
    location: "Abu Dhabi",
    price: "AED 200 / session",
    image: "https://randomuser.me/api/portraits/men/42.jpg",
    about:
      "Michael provides structured autism support programs tailored to communication and sensory needs.",
  },
  {
    id: "3",
    name: "Sophia Rahman",
    specialization: "Dyslexia Specialist",
    location: "Sharjah",
    price: "AED 170 / session",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    about:
      "Sophia focuses on dyslexia-focused reading reinforcement and academic structuring strategies.",
  },
]

export default function LSAProfile() {
  const params = useParams()
  const router = useRouter()

  const profile = specialists.find((s) => s.id === params.id)

  async function handleBookSession() {
    const {
      data: { session },
    } = await supabase.auth.getSession()

    // If not logged in → send to login with redirect
    if (!session) {
      router.push(`/login?redirect=/booking/${params.id}`)
      return
    }

    // If logged in → go directly to booking
    router.push(`/booking/${params.id}`)
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F12] text-white">
        Profile not found.
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-[#0F0F12] py-32 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">

          <div className="relative">
            <div className="w-44 h-44 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={profile.image}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#C6A75E] text-black px-6 py-1 rounded-full text-sm font-medium">
              {profile.specialization}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-semibold text-[#C6A75E] mb-4">
              {profile.name}
            </h1>

            <p className="text-white/70 text-lg">
              {profile.location}
            </p>

            <p className="text-white mt-6 text-xl">
              {profile.price}
            </p>
          </div>

        </div>

        {/* About */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[#C6A75E] mb-3">
            About
          </h2>
          <div className="w-16 h-0.5 bg-[#C6A75E]/70"></div>
        </div>

        <p className="text-white/80 leading-relaxed text-lg">
          {profile.about}
        </p>

        {/* CTA */}
        <div className="text-center mt-24">
          <button
            onClick={handleBookSession}
            className="bg-[#C6A75E] text-black px-12 py-4 rounded-full text-lg font-semibold hover:scale-105 transition duration-300 shadow-xl"
          >
            Book a Session
          </button>
        </div>

      </div>
    </section>
  )
}