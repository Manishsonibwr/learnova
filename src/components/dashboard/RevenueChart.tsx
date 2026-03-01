"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { month: "Jan", revenue: 40000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 61000 },
  { month: "Apr", revenue: 72000 },
  { month: "May", revenue: 84300 },
]

export default function RevenueChart() {
  return (
    <div className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/20 p-8 rounded-2xl shadow-lg h-100">
      <h2 className="text-xl font-semibold mb-6">
        Revenue Growth
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#0EA5E9"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}