"use client"

import { motion } from "framer-motion"

export default function Testimonials() {
  return (
    <section 
      id ="testimonials"
       className="py-36 px-6 bg-[#0F0F12] text-center"  
    >

      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-semibold text-[#C6A75E] mb-6"
      >
        Voices of Trust
      </motion.h2>

      <div className="w-20 h-0.5 bg-[#C6A75E] mx-auto mb-24 opacity-70" />

      <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto">

        <TestimonialCard
          image="https://randomuser.me/api/portraits/women/44.jpg"
          name="Samantha Payne"
          role="Parent • Dubai"
          review="Learnova connected us with the perfect ADHD specialist. The professionalism and transparency gave us complete peace of mind."
        />

        <TestimonialCard
          image="https://randomuser.me/api/portraits/men/32.jpg"
          name="Redin Kingsly"
          role="Certified LSA"
          review="I’ve built a steady client base while maintaining full control over my schedule and pricing. The ecosystem feels premium."
        />

        <TestimonialCard
          image="https://randomuser.me/api/portraits/men/76.jpg"
          name="Bojan Chandrasekar"
          role="Parent • Sharjah"
          review="Clear pricing, verified professionals, and effortless communication. Exactly what families in the UAE need."
        />

      </div>

    </section>
  )
}

function TestimonialCard({
  image,
  name,
  role,
  review,
}: {
  image: string
  name: string
  role: string
  review: string
}) {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4 }}
      className="relative bg-[#0E1C1F] rounded-3xl p-12 shadow-2xl border border-[#C6A75E]/30 hover:shadow-[0_0_50px_rgba(198,167,94,0.25)] transition-all duration-500"
    >
      {/* Gold quotation mark */}
      <div className="absolute top-6 right-8 text-6xl text-[#C6A75E]/10 font-serif">
        “
      </div>

      {/* Avatar Centered */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-[#C6A75E] p-1 shadow-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

      {/* Review Text */}
      <p className="text-white/90 leading-relaxed text-lg mb-8">
        {review}
      </p>

      {/* Name */}
      <h4 className="text-lg font-semibold text-[#C6A75E]">
        {name}
      </h4>

      <p className="text-white/60 text-sm mt-1">
        {role}
      </p>

    </motion.div>
  )
}