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

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Kérjük, töltsd ki az összes mezőt')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Kérjük, adj meg egy érvényes e-mail címet')
      return
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })

      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('Hiba történt. Kérjük, próbáld újra.')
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
            alt="Judo edzőközösség"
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
              <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Küldetésünk</h2>
              <p className="text-foreground/70 leading-relaxed mb-6">
                A HungaryCselgancs azért létezik, hogy megőrizze és népszerűsítse a judo hagyományait, miközben ezt a harcművészetet mindenki számára elérhetővé teszi. Hisszük, hogy a judo révén az emberek kifejlesztik a fegyelmet, a tiszteletet és az önbizalmat a kihívások leküzdéséhez.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                Közösségünk a kölcsönös haszon, a folyamatos fejlődés és a személyes növekedés alapelveit értékeli. Akár teljesen kezdő vagy, akár haladó gyakorló, helyed van a dojónkban.
              </p>
            </div>
            <div className="space-y-8">
              {[
                { title: 'Közösség által vezérelt', desc: 'Judokák által, judokáknak építve' },
                { title: 'Hagyományközpontú', desc: 'A magyar judo örökségének tisztelete' },
                { title: 'Oktatás az első helyen', desc: 'A tudás szabad megosztása' },
                { title: 'Befogadó', desc: 'Nyitva minden korosztály és képesség előtt' },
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
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Értékeink</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Tisztelet',
                  description: 'Tiszteljük a judo hagyományait és mindazok hozzájárulását, akik ezt a művészetet gyakorolják. A tisztelet vezérli kapcsolatainkat a tatamin és azon kívül egyaránt.'
                },
                {
                  title: 'Kiválóság',
                  description: 'Folyamatos fejlődésre törekszünk a judo minden területén. A kiválóság azt jelenti, hogy átlépjük határainkat, miközben megőrizzük a biztonságot és az integritást.'
                },
                {
                  title: 'Közösség',
                  description: 'Hiszünk a közösség erejében. Együtt gyorsabban tanulunk, többet érünk el, és tartós barátságokat és kötelékeket alakítunk ki.'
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
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Lépj kapcsolatba</h2>

            {submitted && (
              <div className="mb-8 p-6 bg-primary/10 border border-primary text-primary rounded">
                <p className="font-semibold mb-2">Köszönjük az üzenetedet!</p>
                <p className="text-sm">Megkaptuk a megkeresésed, és hamarosan válaszolunk.</p>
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
                  <label className="block text-sm font-medium text-foreground mb-2">Név</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="A neved"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">E-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="te@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tárgy</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                >
                  <option value="">Válassz tárgyat</option>
                  <option value="inquiry">Általános érdeklődés</option>
                  <option value="training">Edzéssel kapcsolatos kérdés</option>
                  <option value="feedback">Visszajelzés</option>
                  <option value="partnership">Partnerségi érdeklődés</option>
                  <option value="other">Egyéb</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Üzenet</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Az üzeneted..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Üzenet küldése
              </button>
            </form>

            <div className="mt-16 pt-12 border-t border-border">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Csatlakozz hozzánk</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Tanulj judot</h4>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    Érdekel a judo világa? Látogasd meg a blogunkat kezdő útmutatókért és edzési tippekért. Minden szintű gyakorlót szívesen látunk.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Oszd meg a történeted</h4>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    Van judo történeted, amit megosztanál? Szívesen hallanánk a tapasztalataidról, meglátásaidról és az utadról ebben a harcművészetben.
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
