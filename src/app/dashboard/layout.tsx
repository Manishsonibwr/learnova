"use client"

import { ReactNode, useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import {
  LayoutDashboard,
  Calendar,
  MessageCircle,
  CreditCard,
  Settings,
  Users,
  DollarSign,
  Clock,
  ArrowLeftCircle,
} from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    async function loadRole() {
      const { data: { session } } = await supabase.auth.getSession()
      const userRole = session?.user.user_metadata?.role
      setRole(userRole || null)
    }
    loadRole()
  }, [])

  if (!role) return null

  const parentMenu = [
    { name: "Overview", icon: LayoutDashboard, path: "/dashboard/parent" },
    { name: "My Children", icon: Users, path: "/dashboard/parent" },
    { name: "Sessions", icon: Calendar, path: "/dashboard/parent" },
    { name: "Messages", icon: MessageCircle, path: "/dashboard/parent" },
    { name: "Payments", icon: CreditCard, path: "/dashboard/parent" },
    { name: "Settings", icon: Settings, path: "/dashboard/parent" },
  ]

  const lsaMenu = [
    { name: "Overview", icon: LayoutDashboard, path: "/dashboard/lsa" },
    { name: "Bookings", icon: Calendar, path: "/dashboard/lsa" },
    { name: "Availability", icon: Clock, path: "/dashboard/lsa" },
    { name: "Earnings", icon: DollarSign, path: "/dashboard/lsa" },
    { name: "Messages", icon: MessageCircle, path: "/dashboard/lsa" },
    { name: "Settings", icon: Settings, path: "/dashboard/lsa" },
  ]

  const adminMenu = [
    { name: "Overview", icon: LayoutDashboard, path: "/dashboard/admin" },
    { name: "Users", icon: Users, path: "/dashboard/admin" },
    { name: "Reports", icon: DollarSign, path: "/dashboard/admin" },
    { name: "Settings", icon: Settings, path: "/dashboard/admin" },
  ]

  const menu =
    role === "parent"
      ? parentMenu
      : role === "lsa"
      ? lsaMenu
      : adminMenu

  return (
    <div className="min-h-screen flex bg-[#0B0B0F] text-white">

      <aside className="w-72 p-6">
        <div className="h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col">

          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-[#C6A75E]">
              Learnova
            </h2>
            <p className="text-white/40 text-xs mt-1 capitalize">
              {role} Dashboard
            </p>
          </div>

          {/* MAIN MENU */}
          <nav className="space-y-2 flex-1">
            {menu.map((item) => {
              const Icon = item.icon
              const active = pathname === item.path

              return (
                <button
                  key={item.name}
                  onClick={() => router.push(item.path)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 relative
                    ${
                      active
                        ? "bg-[#C6A75E]/10 text-[#C6A75E]"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                >
                  {active && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-[#C6A75E] rounded-r-full" />
                  )}
                  <Icon size={18} />
                  <span className="text-sm font-medium tracking-wide">
                    {item.name}
                  </span>
                </button>
              )
            })}
          </nav>

          {/* 🔥 BACK TO MARKETPLACE (NEW ADDITION) */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <button
              onClick={() => router.push("/marketplace")}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition"
            >
              <ArrowLeftCircle size={18} />
              <span className="text-sm font-medium tracking-wide">
                Back to Marketplace
              </span>
            </button>
          </div>

        </div>
      </aside>

      <main className="flex-1 p-12">
        {children}
      </main>

    </div>
  )
}