"use client"

import { useEffect, useState } from "react"

const quotes = [
  "Your career is your responsibility. Take the next step today.",
  "Every application is a step closer to your dream job.",
  "Stay consistent. Success comes to those who don’t quit.",
  "Opportunities don’t happen, you create them."
]

export function LoginQuotes() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length)
    }, 5000) // change every 5s
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-full w-full items-center justify-center bg-primary text-primary-foreground p-10 text-center">
      <p className="text-2xl font-semibold transition-opacity duration-700">
        {quotes[index]}
      </p>
    </div>
  )
}
