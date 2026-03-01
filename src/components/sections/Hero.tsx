"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0F0F12] overflow-hidden px-6 pt-40 md:pt-48">

      {/* Subtle radial spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,167,94,0.08),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">

        {/* Headline */}
        <motion.h1
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-5xl md:text-7xl font-semibold text-white leading-tight"
>
  Neurodiverse Learning
  <span className="block text-[#C6A75E] mt-4">
    Redefined
  </span>
</motion.h1>

        {/* Gold underline */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="h-0.5 bg-[#C6A75E] mx-auto mt-8"
        />

        {/* Subtext */}
        <motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.2, duration: 0.8 }}
  className="mt-10 text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
>
  Supporting ADHD, Autism, Dyslexia and Special Educational Needs —
  connecting families with verified{" "}
  <span className="text-[#C6A75E] font-semibold">
    Learning Support Assistants
  </span>{" "}
  across the UAE.
</motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-6 mt-14"
        >
          <Link href="/marketplace">
            <button className="bg-[#C6A75E] text-black px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:scale-105 transition duration-300">
              Find an LSA
            </button>
          </Link>

          <Link href="/signup">
            <button className="border border-[#C6A75E] text-[#C6A75E] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#C6A75E] hover:text-black transition duration-300">
              Join as LSA
            </button>
          </Link>
        </motion.div>

      </div>

    </section>
  )
}