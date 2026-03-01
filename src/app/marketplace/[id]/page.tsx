"use client"

import { useParams, useRouter } from "next/navigation"
import { lsas } from "@/data/mockData"
import { useState } from "react"

export default function LSAProfileDetail() {
  const params = useParams()
  const router = useRouter()
  const lsa = lsas.find((l) => l.id === Number(params.id))

  const [selectedSlot, setSelectedSlot] = useState("")
  const [sessionType, setSessionType] = useState("trial")

  if (!lsa) return <div className="p-20">LSA Not Found</div>

  const handleBooking = () => {
    alert(`Booked ${sessionType} session with ${lsa.name} at ${selectedSlot}`)
    router.push("/parent")
  }

  const slots = [
    "10:00 AM",
    "12:00 PM",
    "3:00 PM",
    "6:00 PM",
  ]

  return (
    <div className="min-h-screen px-6 py-20 bg-linear-to-br from-indigo-500/10 via-sky-400/10 to-cyan-400/10">

      <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/20 p-10 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold mb-4">{lsa.name}</h1>
        <p className="text-sm mb-2">{lsa.specialization} Specialist</p>
        <p className="mb-4">{lsa.bio}</p>
        <p className="font-semibold mb-8">AED {lsa.rate}/hour</p>

        {/* Session Type */}
        <div className="mb-6">
          <p className="mb-2 text-sm">Select Session Type:</p>
          <div className="flex gap-4">
            <button
              onClick={() => setSessionType("trial")}
              className={`px-6 py-2 rounded-lg border ${
                sessionType === "trial"
                  ? "bg-primary text-white"
                  : "bg-white/30 dark:bg-white/5"
              }`}
            >
              Free Trial (15 min)
            </button>

            <button
              onClick={() => setSessionType("paid")}
              className={`px-6 py-2 rounded-lg border ${
                sessionType === "paid"
                  ? "bg-primary text-white"
                  : "bg-white/30 dark:bg-white/5"
              }`}
            >
              Paid Session
            </button>
          </div>
        </div>

        {/* Time Slots */}
        <div className="mb-8">
          <p className="mb-3 text-sm">Available Time Slots:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {slots.map((slot) => (
              <button
                key={slot}
                onClick={() => setSelectedSlot(slot)}
                className={`p-3 rounded-lg border ${
                  selectedSlot === slot
                    ? "bg-primary text-white"
                    : "bg-white/30 dark:bg-white/5"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleBooking}
          disabled={!selectedSlot}
          className="w-full bg-primary text-white py-3 rounded-lg hover:scale-105 transition disabled:opacity-50"
        >
          Confirm Booking
        </button>

      </div>
    </div>
  )
}