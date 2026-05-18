import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export default function HistoryPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-br from-background via-secondary to-background">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">A Judo Története</h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Japán eredeteitől Magyarországon való helyzetig, a judo egy globális harcművészetté fejlődött. Fedezd fel a történeteket, az úttörőket és az ezrt a fegyelmez formált mérföldköveket.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {[
                {
                  year: '1882',
                  title: 'Judo Alapítása Japánban',
                  description: 'Jigoro Kano, egy japán pedagógus, alapította meg a judot mint modern harcművészetet, amely a judzsucu elemeiből ötvözi az biztonságot, a kölcsönös előnyöket és a technika hatékonyságát.',
                  image: '/images/history-origin.jpg',
                },
                {
                  year: '1911',
                  title: 'Judo Eléri Európát',
                  description: 'Japán mesterek utaztak Európába, hogy bemutassák a judot. A sport kezdett érdeklődést felkelteni Franciaország, Németország és más európai nemzetekben.',
                  image: '/images/philosophy-article.jpg',
                },
                {
                  year: '1920-1930',
                  title: 'A Judo Magyarországon Megjelenik',
                  description: 'Magyar lelkesedésű kezdtek edzésbe és saját megközelítéseket fejleszteni. A magyar tradició a technikára és az intézetesített edzésre helyezte a hangsúlyt.',
                  image: '/images/philosophy-unique.jpg',
                },
                {
                  year: '1956',
                  title: 'Olimpiai Felismerés',
                  description: 'A judot olimpiai sportként ismerték el, bemutatási eventos kezdtek megjelenni a Játékokon. Ez jelentősen megnövelte a sport globális jelenlétét.',
                  image: '/images/history-olympics.jpg',
                },
                {
                  year: '1964',
                  title: 'Judo Olimpiai Sportként',
                  description: 'A judo hivatalos olimpiai versenysportként debütált a tokiói Játékokon. Ez a pillanat a judot igaz globális sportossá alakította.',
                  image: '/images/throws-article.jpg',
                },
                {
                  year: '1972',
                  title: 'Női Judo Fejlődik',
                  description: 'A női judo nemzetközi fejlődésbe kezdett, azonban az olimpiai befogadás később jött. A női judokák versenyzésbe kezdtek és magukérasa, mint képzett sportolók.',
                  image: '/images/competition-article.jpg',
                },
                {
                  year: '1992',
                  title: 'Női Judo az Olimpián',
                  description: 'A női judot végre beépítették az Olimpiai Játékokba Barcelonában. Ez egy jelentős mérföldkő volt a nemek közötti egyenlőségért a sportban.',
                  image: '/images/mental-preparation.jpg',
                },
                {
                  year: 'Mai Nap',
                  title: 'Globális Judo Közösség',
                  description: 'Ma a judot világszerte milliók gyakorolják. Magyarország továbbra is vezetőként működik, világszínvonalú versenyzőket termel és hozzájárul a judo fejlődéséhez.',
                  image: '/images/about-banner.jpg',
                },
              ].map((period, idx) => (
                <div key={idx} className="flex gap-6 md:gap-12">
                  <div className="flex flex-col items-center md:flex-col md:items-end md:flex-1">
                    <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold rounded-full mb-4" />
                    <div className="hidden md:block text-right">
                      <div className="text-2xl font-bold text-primary">{period.year}</div>
                    </div>
                  </div>
                  <div className="flex-1 pb-12 border-l-2 border-border pl-6 md:pl-12 md:border-0 md:flex md:gap-6">
                    <div className="md:flex-1">
                      <div className="md:hidden text-primary font-bold mb-2">{period.year}</div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{period.title}</h3>
                      <p className="text-foreground/70 leading-relaxed">{period.description}</p>
                    </div>
                    <div className="hidden md:block flex-1">
                      <Image
                        src={period.image}
                        alt={period.title}
                        width={300}
                        height={200}
                        className="w-full h-40 object-cover rounded border border-border"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hungarian Excellence */}
        <section className="py-16 md:py-24 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Magyar judo kiválóság</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Versenysport öröksége</h3>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  Magyarország számos olimpiai érmest és világbajnokot nevelt ki. A magyar judo megközelítése a rendszerezett edzésre, a technikai pontosságra és a folyamatos fejlődésre helyezi a hangsúlyt.
                </p>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Több olimpiai aranyérmes</li>
                  <li>• Világbajnoki versenyzők</li>
                  <li>• Befolyásos judo edzők és elméleti szakemberek</li>
                  <li>• Erős hazai versenyszerkezet</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Edzésfilozófia</h3>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  A magyar judo klubok szigorú edzésprogramjaikról, kiváló edzői munkájukról és a kölcsönös fejlődés kultúrájáról ismertek. A hangsúly egyaránt a technikai mesterségbeli tudáson és a személyes fejlődésen marad.
                </p>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Rendszerezett előrehaladás az övfokozatokon</li>
                  <li>• Közösségközpontú edzés</li>
                  <li>• A sport és a hagyományos értékek egyensúlya</li>
                  <li>• Mentorálás és tudásátadás</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Key Figures */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">A judo befolyásos alakjai</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  name: 'Jigoro Kano',
                  role: 'A modern judo megalapítója',
                  contribution: 'Megalkotta a judot mint a biztonságot, hatékonyságot és kölcsönös hasznot hangsúlyozó harcművészetet. Víziója a jujutsut modern fegyelemmé alakította át.',
                },
                {
                  name: 'Olimpiai úttörők',
                  role: 'Magyar bajnokok',
                  contribution: 'Magyar judokák, akik az olimpiai versenyek révén a sport világszintű figyelmét hívták fel, és nemzetünket judo-nagyhatalommá tették.',
                },
                {
                  name: 'Női úttörők',
                  role: 'Nők a judoban',
                  contribution: 'Utat törtek a nemek közötti egyenlőség előtt a judoban, bizonyítva, hogy a nők is versenyezhetnek a legmagasabb szinten, és generációkat inspiráltak.',
                },
                {
                  name: 'Modern edzők',
                  role: 'A tudás őrzői',
                  contribution: 'Megőrzik a hagyományos judo alapelveket, miközben az edzési módszereket a modern sport követelményeihez és a sportolók fejlődéséhez igazítják.',
                },
              ].map((figure, idx) => (
                <div key={idx} className="p-6 bg-background border border-border hover:border-primary transition-colors">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{figure.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{figure.role}</p>
                  <p className="text-foreground/70 leading-relaxed">{figure.contribution}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Fedezz fel többet</h2>
            <p className="mb-8 opacity-90">
              Olvasd el blogcikkeinket a judo történetéről, bajnokairól és kulturális jelentőségéről szóló mélyebb történetekért.
            </p>
            <Link
              href="/blog?filter=History"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Történelmi cikkek
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
