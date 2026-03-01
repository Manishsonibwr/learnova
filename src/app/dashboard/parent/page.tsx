"use client"

import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function ParentDashboard() {
  const router = useRouter()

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
            Manage your child’s learning journey effortlessly.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-white/5 border border-white/20 rounded-xl hover:bg-white/10 transition text-white/80"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Upcoming Sessions</p>
          <h3 className="text-3xl font-semibold mt-3">3</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Active LSA</p>
          <h3 className="text-3xl font-semibold mt-3">1</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Completed Sessions</p>
          <h3 className="text-3xl font-semibold mt-3">12</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition">
          <p className="text-white/60 text-sm">Pending Payments</p>
          <h3 className="text-3xl font-semibold mt-3">AED 450</h3>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <button
            onClick={() => router.push("/marketplace")}
            className="bg-[#C6A75E] text-black p-6 rounded-2xl font-semibold hover:scale-[1.02] transition"
          >
            Book New Session
          </button>

          <button
            onClick={() => router.push("/dashboard/parent")}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition"
          >
            View My Sessions
          </button>

          <button
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#C6A75E]/40 transition"
          >
            Message LSA
          </button>

        </div>
      </div>

      {/* RECENT ACTIVITY */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">
          Recent Activity
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">

          <div className="flex justify-between text-white/70">
            <span>Math Support Session</span>
            <span>Completed</span>
          </div>

          <div className="flex justify-between text-white/70">
            <span>Reading Therapy</span>
            <span>Upcoming - Tomorrow</span>
          </div>

        </div>
      </div>

    </div>
  )
}