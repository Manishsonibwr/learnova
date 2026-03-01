"use client"

import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LSADashboard() {
  const router = useRouter()
  const [available, setAvailable] = useState(true)

  async function handleLogout() {
    await supabase.auth.signOut()
    router.replace("/login")
  }

  return (
    <div className="space-y-12">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-semibold text-[#C6A75E]">
            Welcome Back 👋
          </h1>
          <p className="text-white/60 mt-2">
            Empowering structured learning experiences.
          </p>
        </div>

        <div className="flex items-center gap-4">

          {/* Availability Toggle */}
          <button
            onClick={() => setAvailable(!available)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition ${
              available
                ? "bg-green-500/20 text-green-400 border border-green-400/30"
                : "bg-white/10 text-white/60 border border-white/20"
            }`}
          >
            {available ? "Available" : "Unavailable"}
          </button>

          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-white/5 border border-white/20 rounded-xl hover:bg-white/10 transition text-white/80"
          >
            Logout
          </button>

        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Upcoming Sessions</p>
          <h3 className="text-3xl font-semibold mt-3">5</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Total Students</p>
          <h3 className="text-3xl font-semibold mt-3">8</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Sessions Completed</p>
          <h3 className="text-3xl font-semibold mt-3">42</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Monthly Earnings</p>
          <h3 className="text-3xl font-semibold mt-3">AED 3,200</h3>
        </div>

      </div>

      {/* TODAY’S SCHEDULE */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">
          Today’s Sessions
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">

          <div className="flex justify-between items-center text-white/70">
            <div>
              <p className="font-medium">Math Support</p>
              <p className="text-sm text-white/40">10:00 AM - 11:00 AM</p>
            </div>
            <span className="text-[#C6A75E] text-sm">Upcoming</span>
          </div>

          <div className="flex justify-between items-center text-white/70">
            <div>
              <p className="font-medium">Reading Therapy</p>
              <p className="text-sm text-white/40">1:00 PM - 2:00 PM</p>
            </div>
            <span className="text-green-400 text-sm">Completed</span>
          </div>

        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <button
            className="bg-[#C6A75E] text-black p-6 rounded-2xl font-semibold hover:scale-[1.02] transition"
          >
            Set Availability
          </button>

          <button
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition"
          >
            View All Bookings
          </button>

          <button
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition"
          >
            Update Profile
          </button>

        </div>
      </div>

    </div>
  )
}