'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useEffect, useState } from 'react'

export default function PrivacyPage() {
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    const today = new Date()
    const formatted = today.toLocaleDateString('hu-HU', {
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
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Bevezetés</h2>
              <p className="leading-relaxed">
                A HungaryCselgancs (a továbbiakban „mi&quot;, „minket&quot; vagy „miénk&quot;) üzemelteti a HungaryCselgancs weboldalt. Ez az oldal tájékoztatást nyújt a személyes adatok gyűjtésével, használatával és nyilvánosságra hozatalával kapcsolatos szabályainkról, amikor a Szolgáltatásunkat használod, valamint az adatokkal kapcsolatos választási lehetőségeidről.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Információgyűjtés és felhasználás</h2>
              <p className="leading-relaxed mb-4">Többféle információt gyűjtünk különböző célokból, hogy biztosítsuk és javítsuk a Szolgáltatásunkat számodra.</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Az adatok típusai</h3>
              <ul className="space-y-3 text-foreground/80">
                <li><strong>Személyes adatok:</strong> Amikor a weboldalunkon található űrlapon keresztül kapcsolatba lépsz velünk, gyűjtjük a neved, e-mail címed és az üzeneted tartalmát. Ezt az információt kizárólag a megkeresésed megválaszolására használjuk.</li>
                <li><strong>Süti adatok:</strong> Sütiket használunk a süti hozzájárulással kapcsolatos preferenciáid nyomon követésére. Beállíthatod a böngésződet úgy, hogy elutasítsa a sütiket, vagy figyelmeztessen, amikor sütiket küldenek.</li>
                <li><strong>Használati adatok:</strong> Gyűjthetünk információkat arról, hogyan éred el és használod a Szolgáltatást, beleértve az IP-címet, a böngésző típusát és verzióját, valamint a meglátogatott oldalakat.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Az adatok felhasználása</h2>
              <p className="leading-relaxed mb-4">A HungaryCselgancs a gyűjtött adatokat különböző célokra használja:</p>
              <ul className="space-y-2 text-foreground/80">
                <li>A Szolgáltatás biztosítására és fenntartására</li>
                <li>A Szolgáltatásunk változásairól való tájékoztatásra</li>
                <li>Annak lehetővé tételére, hogy részt vehess a Szolgáltatásunk interaktív funkcióiban</li>
                <li>Ügyfélszolgálat biztosítására</li>
                <li>Elemzések vagy értékes információk gyűjtésére, hogy javíthassuk a Szolgáltatásunkat</li>
                <li>A Szolgáltatásunk használatának nyomon követésére</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Az adatok biztonsága</h2>
              <p className="leading-relaxed">
                Az adataid biztonsága fontos számunkra, de ne feledd, hogy az interneten történő átvitel egyetlen módszere és az elektronikus tárolás egyetlen módszere sem 100%-osan biztonságos. Bár törekszünk arra, hogy kereskedelmi szempontból elfogadható eszközöket használjunk a személyes adataid védelmére, abszolút biztonságukat nem tudjuk garantálni.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">A jelen Adatvédelmi Nyilatkozat módosításai</h2>
              <p className="leading-relaxed">
                Időről időre frissíthetjük az Adatvédelmi Nyilatkozatunkat. A változásokról értesítünk az új Adatvédelmi Nyilatkozat ezen az oldalon való közzétételével, valamint az „Utolsó frissítés&quot; dátum jelen Adatvédelmi Nyilatkozat tetején történő frissítésével.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Kapcsolat</h2>
              <p className="leading-relaxed">
                Ha kérdéseid vannak a jelen Adatvédelmi Nyilatkozattal kapcsolatban, kérjük, lépj kapcsolatba velünk a weboldalunkon található kapcsolatfelvételi űrlapon, vagy látogasd meg a Rólunk oldalunkat.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
