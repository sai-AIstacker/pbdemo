"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { HighlightedText } from "./highlighted-text"

export function Waitlist() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address")
      return
    }

    // Here you would typically send the email to your backend
    console.log("Waitlist signup:", email)
    setSubmitted(true)
    setEmail("")

    // Reset after 5 seconds
    setTimeout(() => {
      setSubmitted(false)
    }, 5000)
  }

  return (
    <section id="waitlist" className="py-32 md:py-29 bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary-foreground/60 text-sm tracking-[0.3em] uppercase mb-8">Get Early Access</p>

          <h2 className="text-3xl md:text-4xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-8 text-balance">
            Join the waitlist for
            <br />
            <HighlightedText>early access</HighlightedText>
          </h2>

          <p className="text-primary-foreground/70 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Be among the first to experience our platform. Enter your email to get exclusive early access and special launch benefits.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-3 bg-primary-foreground text-foreground placeholder-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#E3004] transition-all"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#E3004] text-white px-8 py-3 text-sm tracking-wide hover:bg-[#c90038] transition-colors duration-300 group font-medium"
            >
              {submitted ? "Thank you!" : "Join Waitlist"}
              {!submitted && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          {error && <p className="text-red-300 text-sm mt-4">{error}</p>}
          {submitted && <p className="text-[#E3004] text-sm mt-4">Check your email for confirmation!</p>}
        </div>
      </div>
    </section>
  )
}
