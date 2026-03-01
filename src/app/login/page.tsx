"use client"
export const dynamic = "force-dynamic"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { supabase } from "@/lib/supabase"
import { useRouter, useSearchParams } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const redirectTo = searchParams.get("redirect")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    if (!email || !password) {
      alert("Please enter email and password")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    // ✅ If redirect param exists → go there
    if (redirectTo) {
      router.replace(redirectTo)
    } else {
      // ✅ Otherwise go to dashboard
      router.replace("/dashboard")
    }
  }

  return (
    <section className="min-h-screen bg-[#0F0F12] flex pt-12">

      <div className="hidden lg:flex w-1/2 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.08),transparent_60%)]" />
        <div className="relative z-10 max-w-md text-center px-12">
          <h1 className="text-5xl font-semibold text-[#C6A75E] mb-6">
            Welcome Back
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Access your premium dashboard and continue building
            structured, trusted learning experiences.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md bg-[#0E1C1F] border border-[#C6A75E]/30 rounded-3xl p-12 shadow-2xl"
        >

          <h2 className="text-3xl font-semibold text-[#C6A75E] mb-8 text-center">
            Sign In
          </h2>

          <div className="mb-8">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 px-2 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E] transition"
            />
          </div>

          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-[#C6A75E]/40 px-2 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#C6A75E] transition"
            />
          </div>

          <div className="text-right mb-8">
            <Link
              href="/forgot-password"
              className="text-sm text-[#C6A75E] hover:opacity-70 transition"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-[#C6A75E] text-black py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-xl"
          >
            {loading ? "Signing In..." : "Login"}
          </button>

          <div className="my-10 flex items-center">
            <div className="flex-1 h-px bg-[#C6A75E]/30"></div>
            <span className="px-4 text-white/40 text-sm">OR</span>
            <div className="flex-1 h-px bg-[#C6A75E]/30"></div>
          </div>

          <p className="text-center text-white/60 text-sm">
            Don’t have an account?{" "}
            <Link
              href="/signup"
              className="text-[#C6A75E] hover:opacity-70 transition"
            >
              Create one
            </Link>
          </p>

        </motion.div>
      </div>
    </section>
  )
}