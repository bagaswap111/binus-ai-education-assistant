"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"

export default function LoginPage() {
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    })
    if (res?.error) return setError("Invalid credentials")
    window.location.href = "/dashboard"
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl border p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Sign in to BINUS AI</h1>
        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="button"
          onClick={() => signIn("microsoft-entra-id", { callbackUrl: "/dashboard" })}
          className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-zinc-50"
        >
          <svg className="h-5 w-5" viewBox="0 0 21 21" fill="none">
            <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
            <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
            <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
            <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
          </svg>
          Sign in with Microsoft (@binus.ac.id)
        </button>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <hr className="flex-1" />
          <span>or sign in with email</span>
          <hr className="flex-1" />
        </div>

        <input name="email" type="email" placeholder="Email" required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-zinc-400" />
        <input name="password" type="password" placeholder="Password" required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-zinc-400" />
        <button type="submit" className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800">
          Sign In
        </button>
        <p className="text-center text-xs text-zinc-500">
          Don&apos;t have an account?{" "}
          <a href="/register" className="text-zinc-900 underline">Register</a>
        </p>
      </form>
    </div>
  )
}
