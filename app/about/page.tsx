'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useState } from 'react'
import Image from 'next/image'

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    // Simulate submission
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('An error occurred. Please try again.')
    }
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* About Banner */}
        <section className="py-16 md:py-24 px-6 relative h-96 md:h-80 overflow-hidden">
          <Image
            src="/images/about-banner.jpg"
            alt="Judo training community"
            fill
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="max-w-4xl mx-auto relative z-10 flex flex-col justify-center h-full">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">A HungaryCselgancsról</h1>
            <p className="text-lg text-white/90 leading-relaxed max-w-2xl">
              Missziónk a judo művészetének és szellemének előmozdítása közösségünk körül.
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-foreground/70 leading-relaxed mb-6">
                HungaryCselgancs exists to preserve and promote the traditions of judo while making this martial art accessible to everyone. We believe that through judo, people develop discipline, respect, and the confidence to overcome challenges.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                Our community values the principles of mutual benefit, continuous improvement, and personal growth. Whether you&apos;re a complete beginner or an advanced practitioner, there&apos;s a place for you in our dojo.
              </p>
            </div>
            <div className="space-y-8">
              {[
                { title: 'Community-Driven', desc: 'Built by judokas, for judokas' },
                { title: 'Tradition-Focused', desc: 'Honoring Hungarian judo heritage' },
                { title: 'Education-First', desc: 'Sharing knowledge freely' },
                { title: 'Inclusive', desc: 'Open to all ages and abilities' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold rounded-full flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Respect',
                  description: 'We honor the traditions of judo and the contributions of all who practice this art. Respect guides our interactions both on and off the mat.'
                },
                {
                  title: 'Excellence',
                  description: 'We strive for continuous improvement in all aspects of judo. Excellence means pushing our limits while maintaining safety and integrity.'
                },
                {
                  title: 'Community',
                  description: 'We believe in the power of community. Together, we learn faster, achieve more, and create lasting friendships and bonds.'
                },
              ].map((value, idx) => (
                <div key={idx} className="p-8 bg-background border border-border text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Get In Touch</h2>
            
            {submitted && (
              <div className="mb-8 p-6 bg-primary/10 border border-primary text-primary rounded">
                <p className="font-semibold mb-2">Thank you for your message!</p>
                <p className="text-sm">We&apos;ve received your inquiry and will get back to you soon.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded">
                  {error}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="inquiry">General Inquiry</option>
                  <option value="training">Training Question</option>
                  <option value="feedback">Feedback</option>
                  <option value="partnership">Partnership Interest</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Your message..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>

            <div className="mt-16 pt-12 border-t border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Get Involved</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Learn Judo</h4>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    Interested in starting your judo journey? Visit our blog for beginner guides and training tips. We welcome practitioners of all levels.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Share Your Story</h4>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    Have a judo story to share? We&apos;d love to hear about your experiences, insights, and journey in this martial art.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
