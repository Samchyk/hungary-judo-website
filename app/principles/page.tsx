import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Image from 'next/image'

export default function PrinciplesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-br from-background via-secondary to-background">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Judo Alapelvek</h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              A judo időtlen alapelvekre épül, amelyek messze túlmutatnak a tatamin. Ezek az alapelvek vezérlik a gyakorlók tetteit, formálják a jellemet és erősítik a közösséget.
            </p>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-16">
              {[
                {
                  title: 'Kölcsönös haszon és jólét',
                  description: 'Jita Kyoei',
                  image: '/images/principles-mutual.jpg',
                  content: `A judo alapvető filozófiája. Az edzőtársak együttműködnek, mindegyikük segíti a másikat a fejlődésben. A győzelem az együttműködésből, nem a dominanciából fakad.

A gyakorlatban ez a következőket jelenti:
• Az edzőtársak segítése a technikák elsajátításában
• A tudás fenntartások nélküli megosztása
• Annak megértése, hogy az edzőtársad sikere a te hasznodra is válik
• Olyan támogató közösség létrehozása, ahol mindenki gyarapodik

Ez az alapelv a dojot versengő arénából a kölcsönös növekedés és a közös fejlődés helyévé alakítja át.`,
                },
                {
                  title: 'Maximális hatékonyság, minimális erőfeszítés',
                  description: 'Seiryoku Zenyo',
                  image: '/images/principles-efficiency.jpg',
                  content: `A technikai kiválóságot vezérlő alapelv. Az erőre való támaszkodás helyett a judo a helyes technikára, az időzítésre és az erőkarra helyezi a hangsúlyt.

A gyakorlatban ez a következőket jelenti:
• Az ellenfél lendületének felhasználása ellene
• A test hatékony elhelyezése
• A biomechanika megértése a nyers erő helyett
• A legkisebb ellenállás útjának megtalálása
• Olyan készség fejlesztése, amely meghaladja a fizikai korlátokat

Ez az alapelv demokratizálja a judot – bárki sikeres lehet a megfelelő technikával, mérettől vagy erőtől függetlenül.`,
                },
                {
                  title: 'Tisztelet és udvariasság',
                  description: 'Rei',
                  image: '/images/principles-respect.jpg',
                  content: `A judo kultúrájának központi eleme. A meghajlás elismeri az edzőtársad értékét és a tanulás lehetőségét.

A gyakorlatban ez a következőket jelenti:
• Meghajlás a gyakorlás előtt és után
• Az oktatók figyelmes meghallgatása
• Az edzőtársak megköszönése
• A művészet hagyományainak tisztelete
• Az ellenfelek méltóságteljes kezelése

A tisztelet megteremti azt a pszichológiai biztonságot, amely szükséges ahhoz, hogy a gyakorlók kockázatokat vállaljanak, új technikákat próbáljanak ki és fejlődjenek.`,
                },
                {
                  title: 'Fegyelem és kitartás',
                  description: 'Kinben',
                  image: '/images/principles-discipline.jpg',
                  content: `A jellemfejlődés, amely a következetes gyakorlás révén jön létre. A judo a fegyelmet az ismétlés, a kihívás és a mesteri tudás megszerzése iránti törekvés révén építi fel.

A gyakorlatban ez a következőket jelenti:
• Rendszeres megjelenés az edzéseken
• A kényelmetlenség leküzdése
• A technikák ezerszeres gyakorlása
• Tanulás a kudarcokból
• A magas mércék fenntartása

Az igazi mesterségbeli tudás évek fegyelmezett gyakorlását igényli. Ez olyan leckéket tanít az elkötelezettségről és a hosszú távú gondolkodásról, amelyek az élet minden területén alkalmazhatók.`,
                },
                {
                  title: 'Folyamatos fejlődés',
                  description: 'Kaizen',
                  image: '/images/principles-improvement.jpg',
                  content: `Az út számít, nem a cél. A judo gyakorlók sosem „készülnek el" – mindig van valami új, amit meg lehet tanulni vagy finomítani.

A gyakorlatban ez a következőket jelenti:
• A teljesítményed kritikus elemzése
• Tanulás tapasztaltabb gyakorlóktól
• Új technikákkal és megközelítésekkel való kísérletezés
• A hibák tanulási lehetőségként való elfogadása
• Új célok kitűzése a jelenlegiek elérésekor

Ez a gondolkodásmód megelőzi az önelégültséget, és életük végéig elkötelezetten tartja a gyakorlókat.`,
                },
                {
                  title: 'Önkontroll és mentális erő',
                  description: 'Seishin',
                  image: '/images/conditioning-unique.jpg',
                  content: `A judo mentális szívósságot és érzelmi szabályozást fejleszt. A kihívásokkal való szembenézés és a félelmek leküzdése révén a gyakorlók pszichológiai rugalmasságot építenek fel.

A gyakorlatban ez a következőket jelenti:
• A félelem kezelése a kihívást jelentő edzések során
• A higgadtság megőrzése a versenyen
• Az érzelmek és reakciók irányítása
• Visszatérés a vereség után
• Megalapozott döntések meghozatala nyomás alatt

A tatamin kifejlesztett mentális erő átültethető a judón túli élethelyzetekre.`,
                },
                {
                  title: 'Közösség és összetartozás',
                  description: 'Kyodo',
                  image: '/images/principles-community.jpg',
                  content: `A judo erős közösségi kötelékeket hoz létre. A dojo egy család, ahol különböző hátterű emberek a közös értékek és célok köré egyesülnek.

A gyakorlatban ez a következőket jelenti:
• A judotársak támogatása
• A győzelmek közös megünneplése
• Bátorítás nyújtása a nehézségek során
• Az újabb tanulók tanítása
• A hagyományok és rituálék fenntartása

Az erős közösség olyan környezetet teremt, ahol az emberek értékesnek érzik magukat, és motiváltak a judo útjuk folytatására.`,
                },
                {
                  title: 'Alázat a természet és mások előtt',
                  description: 'Yawara',
                  image: '/images/kids-judo-article.jpg',
                  content: `A technika korlátainak megértése és annak elfogadása, hogy a mesterségbeli tudás végtelen. Az igazi erő az alázatból, nem az arroganciából fakad.

A gyakorlatban ez a következőket jelenti:
• A jobb ellenfelek elismerése
• Tanulás mindenkitől, rangtól függetlenül
• A túlzott önbizalom elkerülése
• Mások segítése a fejlődésben
• Annak felismerése, hogy a judo nagyobb bármelyik egyénnél

Ez az alázat megakadályozza, hogy az ego beleavatkozzon a tanulásba, és a gyakorlókat a judo alapvető értékeiben tartja.`,
                },
              ].map((principle, idx) => (
                <div key={idx} className="pb-12 border-b border-border last:border-0">
                  <div className="grid md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold rounded-full flex-shrink-0">
                          {idx + 1}
                        </div>
                        <div>
                          <h2 className="text-2xl font-semibold text-foreground mb-1">{principle.title}</h2>
                          <p className="text-primary font-medium italic">{principle.description}</p>
                        </div>
                      </div>
                      <div className="text-foreground/80 leading-relaxed whitespace-pre-line">
                        {principle.content}
                      </div>
                    </div>
                    <div className="hidden md:block">
                      <Image
                        src={principle.image}
                        alt={principle.title}
                        width={300}
                        height={250}
                        className="w-full h-48 object-cover rounded border border-border"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Living the Principles */}
        <section className="py-16 md:py-24 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Az alapelvek megélése</h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              A judo alapelvei messze túlmutatnak a tatamin. Keretet biztosítanak az etikus élethez, a személyes fejlődéshez és a társadalomhoz való pozitív hozzájáruláshoz.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  context: 'Az oktatásban',
                  description: 'A judo fegyelemre, a tekintély tiszteletére és a kemény munka értékére tanít – olyan tulajdonságokra, amelyek elengedhetetlenek a tanulmányi sikerhez.',
                },
                {
                  context: 'A munkában',
                  description: 'A hatékonyság, a folyamatos fejlődés és a csapatmunka alapelvei közvetlenül átültethetők a szakmai kiválóságra.',
                },
                {
                  context: 'A kapcsolatokban',
                  description: 'A tisztelet, a kölcsönös haszon és a közösségi értékek erősebb, egészségesebb személyes és családi kapcsolatokat hoznak létre.',
                },
                {
                  context: 'A társadalomban',
                  description: 'Amikor sokan elfogadják ezeket az alapelveket, a közösségek együttműködőbbé, támogatóbbá és harmonikusabbá válnak.',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-background border border-border">
                  <h3 className="font-semibold text-foreground mb-3">{item.context}</h3>
                  <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Kezdd el az utadat</h2>
            <p className="mb-8 opacity-90">
              Készen állsz, hogy első kézből megtapasztald ezeket az alapelveket? Csatlakozz közösségünkhöz és kezdd el a judo gyakorlást még ma.
            </p>
            <a
              href="/about"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Kezdd el
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
