"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Great_Vibes } from "next/font/google"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
})

export default function Navbar() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    async function checkSession() {
      const { data: { session } } = await supabase.auth.getSession()
      setIsLoggedIn(!!session)
    }

    checkSession()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsLoggedIn(!!session)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="fixed top-6 left-0 w-full z-50 flex justify-center">
      
      <div className="w-[95%] max-w-6xl bg-[#0E1C1F]/80 backdrop-blur-xl border border-[#C6A75E]/30 rounded-full px-8 py-1.5 shadow-xl flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className={`${greatVibes.className} text-[#C6A75E] text-4xl md:text-5xl tracking-wide`}
        >
          Learnova
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">

          <NavItem href="/#how-it-works">How It Works</NavItem>
          <NavItem href="/#why-learnova">Why Learnova</NavItem>
          <NavItem href="/#testimonials">Our Clients</NavItem>
          <NavItem href="/marketplace">Marketplace</NavItem>

        </nav>

        {/* CTA (UI IDENTICAL) */}
        {isLoggedIn ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            onClick={() => router.push("/dashboard")}
            className="bg-[#C6A75E] text-black px-6 py-2 rounded-full text-sm font-semibold shadow-lg"
          >
            Dashboard
          </motion.button>
        ) : (
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-[#C6A75E] text-black px-6 py-2 rounded-full text-sm font-semibold shadow-lg"
            >
              Login/SignUp
            </motion.button>
          </Link>
        )}

      </div>
    </header>
  )
}

function NavItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="relative text-white hover:text-[#C6A75E] transition duration-300"
    >
      {children}
      <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-[#C6A75E] transition-all duration-300 group-hover:w-full"></span>
    </Link>
  )
}