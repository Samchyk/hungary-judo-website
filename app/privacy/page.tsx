'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useEffect, useState } from 'react'

export default function PrivacyPage() {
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Adatvédelmi Nyilatkozat</h1>
            <p className="text-foreground/70">Utolsó frissítés: {lastUpdated}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none text-foreground/90 space-y-8">
            
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Introduction</h2>
              <p className="leading-relaxed">
                HungaryCselgancs (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the HungaryCselgancs website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Information Collection and Use</h2>
              <p className="leading-relaxed mb-4">We collect several different types of information for various purposes to provide and improve our Service to you.</p>
              
              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Types of Data Collected</h3>
              <ul className="space-y-3 text-foreground/80">
                <li><strong>Personal Data:</strong> When you contact us through the form on our website, we collect your name, email address, and message content. This information is used solely to respond to your inquiry.</li>
                <li><strong>Cookie Data:</strong> We use cookies to track your preferences regarding cookie consent. You can instruct your browser to refuse cookies or alert you when cookies are being sent.</li>
                <li><strong>Usage Data:</strong> We may collect information about how you access and use the Service, including the IP address, browser type and version, and pages visited.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Use of Data</h2>
              <p className="leading-relaxed mb-4">HungaryCselgancs uses the collected data for various purposes:</p>
              <ul className="space-y-2 text-foreground/80">
                <li>To provide and maintain the Service</li>
                <li>To notify you about changes to our Service</li>
                <li>To allow you to participate in interactive features of our Service</li>
                <li>To provide customer support</li>
                <li>To gather analysis or valuable information so that we can improve our Service</li>
                <li>To monitor the usage of our Service</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Security of Data</h2>
              <p className="leading-relaxed">
                The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Changes to This Privacy Policy</h2>
              <p className="leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date at the top of this Privacy Policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Contact Us</h2>
              <p className="leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us through the contact form on our website or visit our About page.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
