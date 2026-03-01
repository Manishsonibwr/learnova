"use client"

import { motion } from "framer-motion"

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-36 px-6 bg-[#0F0F12]"
    >
      <div className="max-w-6xl mx-auto text-center">

      <motion.h2
  initial={{ opacity: 0, x: -120 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{
    duration: 1,
    ease: [0.22, 1, 0.36, 1], // luxury cubic-bezier easing
  }}
  viewport={{ once: true }}
  className="text-4xl md:text-5xl font-semibold text-[#C6A75E] mb-28"
>
  How Learnova Works
</motion.h2>

        <div className="grid md:grid-cols-3 gap-20">

          <StepCard
            number="01"
            title="Browse Verified LSAs"
            desc="Explore qualified specialists tailored to ADHD, ASD, Dyslexia and SEN needs."
          />

          <StepCard
            number="02"
            title="Book Free Trial"
            desc="Connect directly and schedule a 15-minute introductory session."
          />

          <StepCard
            number="03"
            title="Start Personalized Support"
            desc="Track sessions, progress, and build consistent learning outcomes."
          />

        </div>

      </div>
    </section>
  )
}

function StepCard({
  number,
  title,
  desc,
}: {
  number: string
  title: string
  desc: string
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Vertical Gold Line */}
      <div className="w-0.5 h-20 bg-[#C6A75E] mb-8 opacity-60" />

      {/* Number */}
      <div className="text-5xl font-light text-[#C6A75E] mb-6">
        {number}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-[#C6A75E] mb-4">
        {title}
      </h3>

      {/* Description */}
      <p className="text-white/80 leading-relaxed max-w-xs">
        {desc}
      </p>

      {/* Bottom Accent Line */}
      <div className="w-12 h-0.5 bg-[#C6A75E] mt-8 opacity-40" />
    </motion.div>
  )
}