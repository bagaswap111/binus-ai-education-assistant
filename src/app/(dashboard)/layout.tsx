"use client"

import { signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/chat", label: "Chat" },
  { href: "/subjects", label: "Subjects" },
  { href: "/projects", label: "Projects" },
  { href: "/exams", label: "Exams" },
  { href: "/questions", label: "Questions" },
  { href: "/plagiarism", label: "Plagiarism" },
  { href: "/academic", label: "Academic" },
  { href: "/teaching", label: "Teaching" },
  { href: "/collaboration", label: "Collaborate" },
  { href: "/analytics", label: "Analytics" },
  { href: "/admin", label: "Admin", roles: ["ADMIN", "SUPER_ADMIN"] },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const pathname = usePathname()
  const role = session?.user?.role

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col border-r bg-zinc-50 p-4">
        <div className="mb-6 text-lg font-bold">BINUS AI</div>
        <nav className="flex flex-col gap-1">
          {navItems
            .filter((item) => !item.roles || (role && item.roles.includes(role)))
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  pathname === item.href ? "bg-zinc-200 text-zinc-900" : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
        </nav>
        <div className="mt-auto pt-4 border-t">
          <p className="mb-1 text-xs text-zinc-500">{session?.user?.email}</p>
          <p className="mb-2 text-xs font-medium">{role}</p>
          <button onClick={() => signOut()} className="w-full rounded-md bg-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-300">
            Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
