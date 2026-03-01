"use client"

import Link from "next/link"
import { LayoutDashboard, Users, CheckCircle, BarChart3 } from "lucide-react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex bg-linear-to-br from-indigo-500/10 via-sky-400/10 to-cyan-400/10 dark:from-indigo-900/20 dark:via-sky-900/20 dark:to-cyan-900/20">

      {/* Sidebar */}
      <aside className="w-64 backdrop-blur-xl bg-white/40 dark:bg-white/5 border-r border-white/20 p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-10">Learnova</h2>

        <nav className="flex flex-col gap-6 text-sm">
          <Link href="/admin" className="flex items-center gap-3 hover:text-primary">
            <LayoutDashboard size={18} /> Overview
          </Link>

          <Link href="/admin/users" className="flex items-center gap-3 hover:text-primary">
            <Users size={18} /> Users
          </Link>

          <Link href="/admin/approvals" className="flex items-center gap-3 hover:text-primary">
            <CheckCircle size={18} /> Approvals
          </Link>

          <Link href="/admin/reports" className="flex items-center gap-3 hover:text-primary">
            <BarChart3 size={18} /> Reports
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}