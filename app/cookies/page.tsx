'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useEffect, useState } from 'react'

export default function CookiesPage() {
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    const today = new Date()
    const formatted = today.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    setLastUpdated(formatted)
  }, [])

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-16 px-6 bg-gradient-to-br from-background via-secondary to-background border-b border-border">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Cookie Policy</h1>
            <p className="text-foreground/70">Last updated: {lastUpdated}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none text-foreground/90 space-y-8">
            
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">What Are Cookies?</h2>
              <p className="leading-relaxed">
                Cookies are small pieces of text stored on your browser or device. They allow websites to remember information about your visit, such as your preferences and settings. Cookies are commonly used to enhance user experience and collect website analytics.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">How We Use Cookies</h2>
              <p className="leading-relaxed mb-4">HungaryCselgancs uses cookies for the following purposes:</p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Essential Cookies</h3>
              <p className="leading-relaxed text-foreground/80 mb-3">
                These cookies are necessary for the website to function properly. They help remember your cookie consent preference so that you are not presented with the cookie banner on every visit.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Preference Cookies</h3>
              <p className="leading-relaxed text-foreground/80 mb-3">
                These cookies store information about your preferences on our website, allowing us to tailor your experience on subsequent visits.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Analytics Cookies</h3>
              <p className="leading-relaxed text-foreground/80">
                With your consent, we may use analytics cookies to understand how visitors use our website. This information helps us improve our content and user experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Your Cookie Choices</h2>
              <p className="leading-relaxed mb-4">
                You have the right to accept or reject cookies. When you first visit our site, we present you with a cookie consent banner. You can:
              </p>
              <ul className="space-y-2 text-foreground/80 mb-4">
                <li><strong>Accept All Cookies:</strong> Click &quot;Accept&quot; to allow all cookie types for an enhanced experience.</li>
                <li><strong>Reject All Cookies:</strong> Click &quot;Deny&quot; to reject non-essential cookies.</li>
                <li><strong>Browser Settings:</strong> You can also adjust your browser settings to control how cookies are handled.</li>
              </ul>
              <p className="leading-relaxed text-foreground/80">
                Please note that rejecting cookies may affect the functionality and appearance of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Disabling Cookies</h2>
              <p className="leading-relaxed">
                Most web browsers allow you to control cookies through their settings. You can usually find these settings in your browser&apos;s preferences or privacy section. The process varies depending on which browser you use. If you choose to disable cookies, some features of our website may not work as intended.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Third-Party Cookies</h2>
              <p className="leading-relaxed">
                We do not share cookie data with third parties for marketing purposes. Our website does not currently use third-party cookies for tracking or advertising.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Updates to This Policy</h2>
              <p className="leading-relaxed">
                We may update this Cookie Policy periodically to reflect changes in our practices or for other operational, legal, or regulatory reasons. The &quot;Last updated&quot; date indicates when this policy was last modified.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Contact Us</h2>
              <p className="leading-relaxed">
                If you have questions about our use of cookies, please contact us through the contact form on our website or visit our About page.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
