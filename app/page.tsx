import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CookieBanner } from '@/components/CookieBanner'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 px-6 bg-gradient-to-br from-background via-secondary to-background">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
                Az Egyensúly és Fegyelem Művészete
              </h1>
              <p className="text-lg text-foreground/70 mb-8 leading-relaxed max-w-xl">
                Fedezd fel a judo mélyreható filozófiáját a magyar tradíciók által. Tanuld meg azokat a technikákat, amelyek bajnokokat alakítottak, és értsd meg azokat az alapelveket, amelyek túlmutatnak az összetűzési téren.
              </p>
              <div className="flex gap-4">
                <Link
                  href="/about"
                  className="px-8 py-3 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Kezdd el
                </Link>
                <Link
                  href="/blog"
                  className="px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors font-medium"
                >
                  Blog Böngészése
                </Link>
              </div>
            </div>
            <div className="hidden md:block relative">
              <div className="absolute inset-0 bg-primary/10 -rotate-3 rounded-lg" />
              <div className="relative bg-accent/5 p-8 rounded-lg border border-border overflow-hidden">
                <Image
                  src="/images/judo-hero.jpg"
                  alt="Judo harcművészet gyakorlása"
                  width={500}
                  height={400}
                  className="rounded object-cover w-full h-80"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg rounded">1</div>
                <h3 className="text-xl font-semibold text-foreground">Tanulj Technikákat</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Sajátítsd el az alapvető és fejlett technikákat, amelyeket világszerte alkalmaznak. A dobásoktól a földharcoláson túl, megértsd a mozgás mechanikáját.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg rounded">2</div>
                <h3 className="text-xl font-semibold text-foreground">Ismerd Meg a Történelmet</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Fedezd fel a judo gazdag történetét Magyarországon. Ismerd meg, hogy ez a harcművészet hogyan lett közösségünk alapköve.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg rounded">3</div>
                <h3 className="text-xl font-semibold text-foreground">Befogadj Filozófiát</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Fedezd fel azokat az alapelveket, amelyek a judo gyakorlóit vezetik. Tanulj a tiszteletről, fegyelemről és a tökéletesség közvetlen üldözéséről.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Content */}
        <section className="py-16 md:py-24 px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12">Kiemelt Cikkek</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {[
                { title: 'Lényeges Judo Dobások Magyarázata', image: '/images/throws-article.jpg', desc: 'Átfogó útmutató az alapvető és fejlett dobások biomechanikájának megértéséhez.' },
                { title: 'Mentális Rugalmasság Építése Judon Keresztül', image: '/images/mental-preparation.jpg', desc: 'Fedezd fel, hogyan erősíti meg a judo edzés a mentális erőt és a személyiséget.' },
              ].map((item, i) => (
                <Link
                  key={i}
                  href="/blog"
                  className="group block overflow-hidden bg-background border border-border hover:border-primary transition-colors"
                >
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={600}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 mb-4 leading-relaxed">
                      {item.desc}
                    </p>
                    <span className="text-primary text-sm font-medium group-hover:translate-x-2 transition-transform inline-block">Tovább Olvasás →</span>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/blog"
              className="inline-block px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors font-medium"
            >
              Összes Cikk Megtekintése
            </Link>
          </div>
        </section>

        {/* Sections Preview */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-12">Fedezd fel az Erőforrásainkat</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: 'Technikák', href: '/techniques', desc: 'Alapvető és fejlett mozgások tanulása' },
                { title: 'Történelem', href: '/history', desc: 'Magyar judo öröksége' },
                { title: 'Alapelvek', href: '/principles', desc: 'Alapvető filozófia és értékek' },
                { title: 'Rólunk', href: '/about', desc: 'Ismerj meg közösségünket' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block p-6 bg-muted hover:bg-primary/5 transition-colors border border-border hover:border-primary/50 text-center"
                >
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-foreground/60">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 px-6 bg-primary text-primary-foreground">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              Készen Állsz Megkezdeni az Utazásodat?
            </h2>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Csatlakozz a judo rajongók közösségéhez és fedezd fel az átalakulást, amely az odaadásból, fegyelemből és gyakorlásból ered.
            </p>
            <Link
              href="/about"
              className="inline-block px-8 py-4 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Lépj Kapcsolatba
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}
