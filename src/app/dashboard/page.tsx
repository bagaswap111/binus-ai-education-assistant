"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const roleRedirects: Record<string, string> = {
  ADMIN: "/admin",
  SUPER_ADMIN: "/admin",
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (session?.user) {
      const role = session.user.role
      const target = roleRedirects[role]
      if (target) router.push(target)
    }
  }, [session, status, router])

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-zinc-500">Welcome to BINUS AI. Select a feature from the sidebar.</p>
    </div>
  )
}
