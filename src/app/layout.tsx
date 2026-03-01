"use client"

import "./globals.css"
import { usePathname } from "next/navigation"
import Navbar from "@/components/layout/Navbar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const isDashboard = pathname?.startsWith("/dashboard")

  return (
    <html lang="en">
      <body className="bg-[#0B0B0F] text-white">

        {!isDashboard && <Navbar />}

        <div className={!isDashboard ? "pt-20" : ""}>
          {children}
        </div>

      </body>
    </html>
  )
}