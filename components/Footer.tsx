'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export function Footer() {
  const [currentYear, setCurrentYear] = useState('')

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString())
  }, [])

  return (
    <footer className="bg-foreground text-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-4">
              Hungary<span className="text-accent">cselgancs</span>
            </h2>
            <p className="text-background/70 text-sm leading-relaxed">
              A judo mindenkinek való. Tanuld meg az egyensúlyt, a fegyelmet és a tradíciót.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-background mb-4">Navigáció</h3>
            <ul className="space-y-3">
              <li><Link href="/blog" className="text-background/70 hover:text-background transition-colors text-sm">Blog</Link></li>
              <li><Link href="/techniques" className="text-background/70 hover:text-background transition-colors text-sm">Technikák</Link></li>
              <li><Link href="/history" className="text-background/70 hover:text-background transition-colors text-sm">Történelem</Link></li>
              <li><Link href="/principles" className="text-background/70 hover:text-background transition-colors text-sm">Alapelvek</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-background mb-4">Jogi</h3>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-background/70 hover:text-background transition-colors text-sm">Adatvédelem</Link></li>
              <li><Link href="/cookies" className="text-background/70 hover:text-background transition-colors text-sm">Sütik</Link></li>
              <li><Link href="/about" className="text-background/70 hover:text-background transition-colors text-sm">Rólunk</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-background mb-4">Kapcsolat</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Kérdésed van? <Link href="/about" className="text-background hover:underline">Írj nekünk</Link>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/70">
          <p>&copy; {currentYear} HungaryCselgancs. Minden jog fenntartva.</p>
          <p>contact@hungarycselgancs.com</p>
        </div>
      </div>
    </footer>
  )
}
