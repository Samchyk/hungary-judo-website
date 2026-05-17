'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const hasCookieConsent = localStorage.getItem('cookieConsent')
    if (!hasCookieConsent) {
      setTimeout(() => {
        setIsVisible(true)
        setIsAnimating(true)
      }, 500)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true')
    setIsAnimating(false)
    setTimeout(() => setIsVisible(false), 300)
  }

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'false')
    setIsAnimating(false)
    setTimeout(() => setIsVisible(false), 300)
  }

  if (!isVisible) return null

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 transition-all duration-300 z-40 ${
        isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <div className="bg-foreground text-background border-t border-background/20 p-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="font-semibold mb-2">Süti beállítások</h3>
            <p className="text-sm text-background/80">
              Sütiket használunk az oldal működtetéséhez és a felhasználói élmény javításához.{' '}
              <Link href="/cookies" className="underline hover:text-background">
                Tudj meg többet
              </Link>
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={handleDeny}
              className="px-4 py-2 text-sm font-medium border border-background/40 hover:bg-background/10 transition-colors"
            >
              Elutasítás
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 text-sm font-medium bg-accent text-foreground hover:opacity-90 transition-opacity"
            >
              Elfogadás
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
