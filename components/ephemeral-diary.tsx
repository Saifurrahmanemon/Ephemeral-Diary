"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

/**
 * EphemeralDiary
 * - Shows typed text in a large funky font for 1s after typing stops
 * - Letter-by-letter disappearing animation with input clearing
 * - Minimalist design with neutral colors
 * - Fully accessible and mobile-friendly
 */

export default function EphemeralDiary() {
  const [value, setValue] = useState("")
  const [displayText, setDisplayText] = useState<string[]>([])
  const [thoughts, setThoughts] = useState<Array<{ id: number; text: string }>>([])
  const [isDisappearing, setIsDisappearing] = useState(false)
  const [disappearingThoughtId, setDisappearingThoughtId] = useState<number | null>(null)
  const timerRef = useRef<number | null>(null)
  const disappearTimerRef = useRef<number | null>(null)
  const lastInputAt = useRef<number>(0)
  const thoughtIdRef = useRef<number>(0)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (displayText.length === 0 && isDisappearing) {
      // Animation complete, clear input
      setValue("")
      setIsDisappearing(false)
      setDisappearingThoughtId(null)
    }
  }, [displayText.length, isDisappearing])

  // Called on each keystroke
  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const v = e.target.value
    if (disappearingThoughtId !== null) return

    setValue(v)
    setDisplayText(v.split(""))
    setIsDisappearing(false)

    // Reset timers
    lastInputAt.current = Date.now()
    if (timerRef.current) window.clearTimeout(timerRef.current)
    if (disappearTimerRef.current) window.clearInterval(disappearTimerRef.current)

    // Start fade timer
    timerRef.current = window.setTimeout(() => {
      const elapsed = Date.now() - lastInputAt.current
      if (elapsed >= 1000) {
        setIsDisappearing(true)
        thoughtIdRef.current++
        const currentThoughtId = thoughtIdRef.current
        setDisappearingThoughtId(currentThoughtId)
        // This prevents the thought from appearing twice

        // Clear displayText immediately to start letter-by-letter removal
        setDisplayText(v.split(""))

        let letterIndex = 0
        disappearTimerRef.current = window.setInterval(() => {
          setDisplayText((prev) => {
            if (letterIndex >= prev.length) {
              if (disappearTimerRef.current) {
                window.clearInterval(disappearTimerRef.current)
              }
              return []
            }
            letterIndex++
            return prev.slice(0, prev.length - 1)
          })
        }, 30) as unknown as number

        window.setTimeout(
          () => {
            setValue("")
            setIsDisappearing(false)
            setDisappearingThoughtId(null)
          },
          v.length * 30 + 100,
        )
      }
    }, 1000)
  }

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      if (disappearTimerRef.current) window.clearInterval(disappearTimerRef.current)
    }
  }, [])

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition-colors duration-300 ${
        dark ? "bg-slate-950" : "bg-white"
      }`}
    >
      <div className="w-full max-w-2xl">
        <div className="mb-12">
          <h1 className={`text-3xl font-bold font-sans mb-2 ${dark ? "text-slate-100" : "text-slate-900"}`}>
            Ephemeral Diary
          </h1>
          <p className={`text-sm font-sans ${dark ? "text-slate-400" : "text-slate-600"}`}>
            It's purely ephemeral, offering a meditative, pressure-free way to express thoughts that don't need to be
            remembered.
          </p>
        </div>

        <div className="flex items-center justify-end mb-12">
          <button
            aria-pressed={dark}
            onClick={() => setDark((s) => !s)}
            className={`px-4 py-2 rounded-lg border font-sans text-sm font-medium transition-all hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              dark
                ? "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 focus:ring-slate-600"
                : "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 focus:ring-slate-400"
            }`}
            aria-label="Toggle dark theme"
          >
            {dark ? "Dark" : "Light"}
          </button>
        </div>

        <div className="relative min-h-48 mb-12 flex flex-col gap-6 items-center justify-center">
          <AnimatePresence mode="wait">
            {displayText.length > 0 ? (
              <motion.div
                key="ephemeral"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div className="max-w-md px-4 text-center">
                  <div
                    style={{
                      fontFamily: "'Baloo 2', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
                    }}
                    className={`text-5xl sm:text-6xl leading-tight font-bold tracking-tight break-words ${
                      dark ? "text-slate-200" : "text-slate-900"
                    }`}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <motion.span
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={{
                        visible: {
                          transition: {
                            staggerChildren: isDisappearing ? 0.015 : 0.02,
                          },
                        },
                        exit: {
                          transition: {
                            staggerChildren: 0.015,
                            staggerDirection: -1,
                          },
                        },
                      }}
                    >
                      {displayText.map((letter, i) => (
                        <motion.span
                          key={i}
                          variants={{
                            hidden: { opacity: 0, y: 4 },
                            visible: { opacity: 1, y: 0 },
                            exit: { opacity: 0, y: -4 },
                          }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          {letter}
                        </motion.span>
                      ))}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ) : thoughts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className={`select-none text-sm font-sans ${dark ? "text-slate-600" : "text-slate-400"}`}>
                  your thoughts appear for 1 second
                </p>
              </motion.div>
            ) : null}

            {thoughts.map((thought) => (
              <motion.div
                key={thought.id}
                initial={{ opacity: 0.8, y: -20 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="max-w-md px-4 text-center">
                  <div
                    style={{
                      fontFamily: "'Baloo 2', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
                    }}
                    className={`text-4xl sm:text-5xl leading-tight font-bold tracking-tight break-words opacity-60 ${
                      dark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {thought.text}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <label htmlFor="thought" className="sr-only">
          Type a thought
        </label>
        <div
          className={`rounded-lg border transition-all ${
            dark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"
          }`}
        >
          <textarea
            id="thought"
            value={value}
            onChange={handleChange}
            rows={5}
            placeholder="Type a thought — it will fade away in 1 second..."
            className={`w-full resize-none rounded-lg p-4 text-lg leading-relaxed placeholder:opacity-50 focus:outline-none transition-all font-sans ${
              dark
                ? "bg-slate-900 text-slate-100 placeholder:text-slate-600 focus:ring-2 focus:ring-slate-700"
                : "bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-slate-300"
            }`}
            aria-label="Type a thought, it will be visible for one second"
          />
        </div>

        <div className={`mt-6 text-sm font-sans ${dark ? "text-slate-600" : "text-slate-500"}`}>
          Everything here is private and temporary — nothing is saved.
        </div>
      </div>
    </div>
  )
}
