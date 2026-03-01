"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function DashboardRouter() {
  const router = useRouter()

  useEffect(() => {
    async function checkSession() {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        router.replace("/login")
        return
      }

      const role = session.user.user_metadata?.role

      if (!role) {
        router.replace("/dashboard/parent")
        return
      }

      if (role === "admin") {
        router.replace("/dashboard/admin")
      } else if (role === "parent") {
        router.replace("/dashboard/parent")
      } else if (role === "lsa") {
        router.replace("/dashboard/lsa")
      }
    }

    checkSession()
  }, [router])

  return null
}