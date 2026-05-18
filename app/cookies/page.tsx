'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useEffect, useState } from 'react'

export default function CookiesPage() {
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Süti Szabályzat</h1>
            <p className="text-foreground/70">Utolsó frissítés: {lastUpdated}</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none text-foreground/90 space-y-8">

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Mik azok a sütik?</h2>
              <p className="leading-relaxed">
                A sütik kis szöveges adatok, amelyeket a böngésződ vagy az eszközöd tárol. Lehetővé teszik a weboldalak számára, hogy információkat őrizzenek meg a látogatásodról, például a preferenciáidról és beállításaidról. A sütiket általában a felhasználói élmény javítására és a webhely analitikai adatainak gyűjtésére használják.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Hogyan használjuk a sütiket</h2>
              <p className="leading-relaxed mb-4">A HungaryCselgancs a következő célokra használ sütiket:</p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Alapvető sütik</h3>
              <p className="leading-relaxed text-foreground/80 mb-3">
                Ezek a sütik szükségesek a weboldal megfelelő működéséhez. Segítenek megjegyezni a süti hozzájárulási beállításodat, így nem jelenik meg a süti banner minden látogatásnál.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Beállítási sütik</h3>
              <p className="leading-relaxed text-foreground/80 mb-3">
                Ezek a sütik a weboldalunkkal kapcsolatos preferenciáidról tárolnak információt, lehetővé téve, hogy a következő látogatásaid során személyre szabjuk az élményt.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Analitikai sütik</h3>
              <p className="leading-relaxed text-foreground/80">
                A hozzájárulásoddal analitikai sütiket használhatunk annak megértésére, hogyan használják a látogatók a weboldalunkat. Ez az információ segít fejleszteni a tartalmunkat és a felhasználói élményt.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">A süti választásaid</h2>
              <p className="leading-relaxed mb-4">
                Jogod van elfogadni vagy elutasítani a sütiket. Amikor először látogatod meg az oldalunkat, egy süti hozzájárulási bannert jelenítünk meg. A következőket teheted:
              </p>
              <ul className="space-y-2 text-foreground/80 mb-4">
                <li><strong>Összes süti elfogadása:</strong> Kattints az „Elfogadás&quot; gombra, hogy minden süti típust engedélyezz a jobb felhasználói élmény érdekében.</li>
                <li><strong>Összes süti elutasítása:</strong> Kattints az „Elutasítás&quot; gombra a nem alapvető sütik elutasításához.</li>
                <li><strong>Böngésző beállítások:</strong> A böngésződ beállításait is módosíthatod a sütik kezelésének szabályozásához.</li>
              </ul>
              <p className="leading-relaxed text-foreground/80">
                Felhívjuk a figyelmedet, hogy a sütik elutasítása befolyásolhatja a weboldalunk működését és megjelenését.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Sütik letiltása</h2>
              <p className="leading-relaxed">
                A legtöbb webböngésző lehetővé teszi a sütik kezelését a beállításokon keresztül. Ezeket a beállításokat általában a böngésző preferenciáiban vagy adatvédelmi részében találhatod meg. A folyamat attól függ, melyik böngészőt használod. Ha úgy döntesz, hogy letiltod a sütiket, weboldalunk egyes funkciói nem működhetnek megfelelően.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Harmadik féltől származó sütik</h2>
              <p className="leading-relaxed">
                Nem osztunk meg sütiadatokat harmadik felekkel marketing célokra. Weboldalunk jelenleg nem használ harmadik féltől származó sütiket nyomon követésre vagy reklámozásra.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">A szabályzat frissítései</h2>
              <p className="leading-relaxed">
                Időről időre frissíthetjük ezt a Süti Szabályzatot, hogy tükrözze a gyakorlatunkban bekövetkező változásokat, illetve egyéb működési, jogi vagy szabályozási okokból. Az „Utolsó frissítés&quot; dátum jelzi, mikor módosították utoljára ezt a szabályzatot.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Kapcsolat</h2>
              <p className="leading-relaxed">
                Ha kérdéseid vannak a sütik használatával kapcsolatban, kérjük, lépj kapcsolatba velünk a weboldalunkon található kapcsolatfelvételi űrlapon, vagy látogasd meg a Rólunk oldalunkat.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
