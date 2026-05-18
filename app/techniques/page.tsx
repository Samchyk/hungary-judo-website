import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'

const techniques = [
  {
    name: 'Seoi Nage',
    description: 'Vállddobás',
    details: 'Az egyik legalapvetőbb és legerősebb dobás a judoban. A judoka csípőjét forgatási pontként használja az ellenfél váll feletti dobásához.',
    category: 'Állóharcok',
    image: '/images/standing-techniques.jpg',
  },
  {
    name: 'O Goshi',
    description: 'Fő Csípődobás',
    details: 'Klasszikus technika, ahol a judoka az ellenfelet a csípőjén át elhúzza. Bemutatja a minimális erő maximális hatásához szükséges alapelveit.',
    category: 'Állóharcok',
    image: '/images/throws-article.jpg',
  },
  {
    name: 'Uchi Mata',
    description: 'Belső Comb Dobás',
    details: 'Sokoldalú dobás, amely különböző távolságokból végezhető. Kulcs az egyensúly és az idő megértéséhez a judo alapjainak elsajátításában.',
    category: 'Állóharcok',
    image: '/images/health-benefits.jpg',
  },
  {
    name: 'Osoto Gari',
    description: 'Fő Külső Betakarítás',
    details: 'Hatékony lábas technika, ahol a judoka az ellenfél lábát elhúzza, miközben felső testét irányítja. Bemutatja az erőkar elvét.',
    category: 'Láb Technikák',
    image: '/images/leg-techniques.jpg',
  },
  {
    name: 'Osoto Gaeshi',
    description: 'Fő Belső Betakarítás',
    details: 'Erős betakarító technika, amely kiváló idő és helyzeti készséget igényel. Gyakran használt fejlett kombinációkban.',
    category: 'Láb Technikák',
    image: '/images/conditioning-article.jpg',
  },
  {
    name: 'Shio Gatame',
    description: 'Mellkasfogás',
    details: 'Alapvető talajharci fogatási pozíció. Bemutatja a megfelelő súlyelosztást és irányítást a newazaban.',
    category: 'Talajharcok',
    image: '/images/groundwork-techniques.jpg',
  },
  {
    name: 'Kesa Gatame',
    description: 'Sálfogás',
    details: 'Egy másik lényeges fogatási pozíció. Különféle dobásokból átfordítható, és rendkívül hatékony a versenyben.',
    category: 'Talajharcok',
    image: '/images/groundwork-article.jpg',
  },
  {
    name: 'Juji Gatame',
    description: 'Kereszt Kar Zár',
    details: 'Karblokk behúzás a talajharcon. Bemutatja az ízületi zárások alapelveit és az irányítást.',
    category: 'Talajharcok',
    image: '/images/belt-progression.jpg',
  },
]

export default function TechniquesPage() {
  const categories = Array.from(new Set(techniques.map(t => t.category)))

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-br from-background via-secondary to-background">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Technikák</h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Fedezd fel az alapvető és fejlett technikákat, amelyek a judo alapját képezik. Az alapvető dobásoktól az összetett behúzásokig, minden technika az egyensúly, az erőkar és az irányítás alapelveit megtestesíti.
            </p>
          </div>
        </section>

        {/* Techniques Grid */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            {categories.map((category) => (
              <div key={category} className="mb-16">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-8 pb-4 border-b border-border">
                  {category}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {techniques
                    .filter((t) => t.category === category)
                    .map((technique, idx) => (
                      <div
                        key={idx}
                        className="overflow-hidden bg-background border border-border hover:border-primary transition-colors hover:shadow-md"
                      >
                        <div className="relative h-40 bg-muted overflow-hidden">
                          <Image
                            src={technique.image}
                            alt={technique.name}
                            width={400}
                            height={200}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-1">{technique.name}</h3>
                          <p className="text-sm text-primary font-medium mb-3">{technique.description}</p>
                          <p className="text-foreground/70 text-sm leading-relaxed">{technique.details}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-16 md:py-24 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Tanulási útvonal</h2>
            <div className="space-y-6">
              {[
                { title: 'Alapok', desc: 'Sajátítsd el az alapvető fogásokat, az eséstechnikát (ukemi) és az alapvető dobásokat, mint a Seoi Nage és az O Goshi.' },
                { title: 'Középhaladó', desc: 'Fejleszd a jártasságot a lábtechnikákban, a kombinációkban és az alapvető talajharci pozíciókban.' },
                { title: 'Haladó', desc: 'Finomítsd a versenytechnikákat, értsd meg a pozícióváltásokat és alakítsd ki a személyes stílusodat.' },
                { title: 'Mester szint', desc: 'Taníts másokat, újíts a hagyományos formákon belül, és mélyítsd el a filozófiai megértést.' },
              ].map((level, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold rounded-full flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{level.title}</h3>
                    <p className="text-foreground/70">{level.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Tanulj a szakértőktől</h2>
            <p className="mb-8 opacity-90">
              Látogasd meg a blogunkat részletes cikkekért az egyes technikákról és a biztonságos gyakorlásról.
            </p>
            <Link
              href="/blog?filter=Techniques"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Technikai útmutatók olvasása
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
