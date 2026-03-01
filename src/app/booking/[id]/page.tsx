"use client"

import { useParams } from "next/navigation"
import { SetStateAction, useState } from "react"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import "./datepicker-custom.css"

const specialists = [
  { id: "1", name: "Emily Carter", specialization: "ADHD Specialist" },
  { id: "2", name: "Michael Tan", specialization: "Autism Support" },
  { id: "3", name: "Sophia Rahman", specialization: "Dyslexia Specialist" },
]

const availability: Record<string, string[]> = {
  "1": ["10:00", "11:00", "14:00", "16:00"],
  "2": ["09:00", "13:00", "15:00"],
  "3": ["11:00", "12:00", "17:00"],
}

export default function BookSession() {
  const params = useParams()
  const profile = specialists.find((s) => s.id === params.id)

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState("")

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F12] text-white">
        Specialist not found.
      </div>
    )
  }

  const availableTimes = availability[profile.id] || []

  return (
    <section className="min-h-screen bg-[#0F0F12] py-32 px-6">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-semibold text-[#C6A75E] mb-4 text-center">
          Book a Session
        </h1>

        <p className="text-center text-white/70 mb-16">
          {profile.name} • {profile.specialization}
        </p>

        <div className="bg-[#0E1C1F] rounded-3xl p-10 shadow-2xl space-y-10">

          {/* Premium Calendar */}
          <div>
            <label className="block text-white/70 mb-4">
              Select Date
            </label>

            <DatePicker
              selected={selectedDate}
              onChange={(date: SetStateAction<Date | null>) => {
                setSelectedDate(date)
                setSelectedTime("")
              }}
              dateFormat="yyyy-MM-dd"
              placeholderText="Choose or type a date"
              className="w-full bg-[#0F0F12] border border-[#C6A75E]/40 text-white px-6 py-3 rounded-xl focus:outline-none focus:border-[#C6A75E]"
              calendarClassName="premium-calendar"
              popperClassName="premium-calendar-popper"
              minDate={new Date()}
            />
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div>
              <label className="block text-white/70 mb-6">
                Available Time Slots
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 rounded-full border transition duration-300 ${
                      selectedTime === time
                        ? "bg-[#C6A75E] text-black border-[#C6A75E]"
                        : "border-[#C6A75E]/40 text-[#C6A75E] hover:bg-[#C6A75E] hover:text-black"
                    }`}
                  >
                    {time}
                  </button>
                ))}

              </div>
            </div>
          )}

          {/* Confirm */}
          <button
            disabled={!selectedDate || !selectedTime}
            className={`w-full py-4 rounded-full font-semibold transition duration-300 ${
              selectedDate && selectedTime
                ? "bg-[#C6A75E] text-black hover:scale-105"
                : "bg-[#C6A75E]/40 text-black cursor-not-allowed"
            }`}
          >
            Confirm Booking
          </button>

        </div>

      </div>
    </section>
  )
}