"use client"
import { motion } from "framer-motion"
export default function WhyLearnova() {
  return (
    <section
      id="why-learnova"
      className="relative py-32 px-6 bg-[#0F0F12] overflow-hidden"
    >
      {/* Subtle background depth */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/30 to-black/50 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

      <motion.h2
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-semibold text-[#C6A75E] text-center mb-6"
              >
                Why Learnova
        </motion.h2>

        <div className="w-24 h-0.5 bg-[#C6A75E] mx-auto mb-20 opacity-60" />

        <div className="space-y-28">

          <FeatureBlock
            number="01"
            title="Personalized Matching"
            desc="Connect with Learning Support Assistants specializing in ADHD, autism spectrum support, dyslexia, and SEN tailored to your child's needs."
          />

          <FeatureBlock
            number="02"
            title="Flexible & Easy Booking"
            desc="Schedule free trial sessions or paid sessions at your convenience — online or at home — with complete clarity."
            reverse
          />

          <FeatureBlock
            number="03"
            title="Trusted Introductions"
            desc="Review professional profiles, certifications, and experience before making decisions — ensuring confidence and peace of mind."
          />

          <FeatureBlock
            number="04"
            title="Professional Growth & Visibility"
            desc="LSAs gain consistent opportunities, build reputation, and enjoy transparent payouts within a premium ecosystem."
            reverse
          />

        </div>

      </div>
    </section>
  )
}

function FeatureBlock({
  number,
  title,
  desc,
  reverse,
}: {
  number: string
  title: string
  desc: string
  reverse?: boolean
}) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-12 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Number */}
      <div className="text-[80px] md:text-[120px] font-bold text-[#C6A75E]/20">
        {number}
      </div>

      {/* Card */}
      <div className="relative flex-1 bg-[#0E1C1F] border-l-4 border-[#C6A75E] p-10 rounded-2xl shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(198,167,94,0.25)]">

        <h3 className="text-2xl font-semibold text-[#C6A75E] mb-6 tracking-wide">
          {title}
        </h3>

        <p className="text-white/90 leading-relaxed text-lg">
          {desc}
        </p>

      </div>
    </div>
  )
}