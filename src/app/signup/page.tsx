"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()

  const [role, setRole] = useState<"parent" | "lsa">("parent")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSignup() {
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields")
      return
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: role,        // 🔥 THIS STORES ROLE
          full_name: name,
        },
      },
    })

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    alert("Account created successfully!")
    router.push("/login")
  }

  return (
    <section className="min-h-screen bg-[#0F0F12] flex pt-12">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-1/2 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.08),transparent_60%)]" />
        <div className="relative z-10 max-w-md text-center px-12">
          <h1 className="text-5xl font-semibold text-[#C6A75E] mb-6">
            Join Learnova
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Create your premium account and begin your structured learning journey.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex flex-1 items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md bg-[#0E1C1F] border border-[#C6A75E]/30 rounded-3xl p-12 shadow-2xl"
        >

          <h2 className="text-3xl font-semibold text-[#C6A75E] mb-8 text-center">
            Create Account
          </h2>

          {/* ROLE SELECTOR */}
          <div className="flex bg-[#0F0F12] rounded-full p-1 mb-10 border border-[#C6A75E]/30">
            {["parent", "lsa"].map((item) => (
              <button
                key={item}
                onClick={() => setRole(item as "parent" | "lsa")}
                className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
                  role === item
                    ? "bg-[#C6A75E] text-black"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item === "parent" ? "Parent" : "LSA"}
              </button>
            ))}
          </div>

          {/* INPUTS */}
          <div className="space-y-8">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E]"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E]"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E]"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E]"
            />

          </div>

          {/* CTA */}
          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full mt-12 bg-[#C6A75E] text-black py-4 rounded-full font-semibold hover:scale-105 transition"
          >
            {loading
              ? "Creating Account..."
              : `Register as ${role === "parent" ? "Parent" : "LSA"}`}
          </button>

          <p className="text-center text-white/60 text-sm mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-[#C6A75E]">
              Sign In
            </Link>
          </p>

        </motion.div>
      </div>
    </section>
  )
}