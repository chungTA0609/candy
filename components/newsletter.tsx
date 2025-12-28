"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    // Simulate API call
    setTimeout(() => {
      setStatus("success")
      setEmail("")
      setTimeout(() => setStatus("idle"), 3000)
    }, 1000)
  }

  return (
    <section className="container mx-auto px-4 py-12 md:py-20">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">Stay Connected</h2>
        <p className="text-lg text-muted-foreground text-pretty">
          Get exclusive offers and updates about new sweets from craft villages across Vietnam.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === "loading"}
            className="flex-1"
            aria-label="Email address"
          />
          <Button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white whitespace-nowrap"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Joining..." : status === "success" ? "Joined!" : "Join"}
          </Button>
        </form>

        {status === "success" && <p className="text-sm text-green-600">Thank you for subscribing!</p>}
      </div>
    </section>
  )
}
