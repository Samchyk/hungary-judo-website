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
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Judo Principles</h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Judo is built on timeless principles that extend far beyond the mat. These principles guide practitioners' actions, shape character, and foster community.
            </p>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-16">
              {[
                {
                  title: 'Mutual Benefit and Prosperity',
                  description: 'Jita Kyoei',
                  image: '/images/principles-mutual.jpg',
                  content: `The fundamental philosophy of judo. Training partners work together, each helping the other improve. Victory comes through cooperation, not domination.
                  
In practice, this means:
• Helping training partners master techniques
• Sharing knowledge without reservation
• Understanding that your training partner's success benefits you
• Creating a supportive community where everyone thrives

This principle transforms the dojo from a competitive arena into a place of mutual growth and collective improvement.`,
                },
                {
                  title: 'Maximum Efficiency, Minimum Effort',
                  description: 'Seiryoku Zenyo',
                  image: '/images/principles-efficiency.jpg',
                  content: `The principle that drives technical excellence. Rather than relying on strength, judo emphasizes proper technique, timing, and leverage.
                  
In practice, this means:
• Using an opponent's momentum against them
• Positioning your body efficiently
• Understanding biomechanics over raw power
• Finding the path of least resistance
• Developing skill that transcends physical limitations

This principle democratizes judo—anyone can succeed through proper technique, regardless of size or strength.`,
                },
                {
                  title: 'Respect and Courtesy',
                  description: 'Rei',
                  image: '/images/principles-respect.jpg',
                  content: `Central to judo culture. The bow acknowledges the value of your training partner and the opportunity to learn.
                  
In practice, this means:
• Bowing before and after practice
• Listening to instructors with full attention
• Thanking your training partners
• Honoring the traditions of the art
• Treating opponents with dignity

Respect creates the psychological safety necessary for practitioners to take risks, try new techniques, and grow.`,
                },
                {
                  title: 'Discipline and Perseverance',
                  description: 'Kinben',
                  image: '/images/principles-discipline.jpg',
                  content: `The character development that comes through consistent practice. Judo builds discipline through repetition, challenge, and the pursuit of mastery.
                  
In practice, this means:
• Showing up for training regularly
• Pushing through discomfort
• Practicing techniques thousands of times
• Learning from failures
• Maintaining high standards

True mastery requires years of disciplined practice. This teaches lessons about commitment and long-term thinking applicable to all areas of life.`,
                },
                {
                  title: 'Continuous Improvement',
                  description: 'Kaizen',
                  image: '/images/principles-improvement.jpg',
                  content: `The journey, not the destination, is what matters. Judo practitioners are never "finished"—there is always something new to learn or refine.
                  
In practice, this means:
• Analyzing your performance critically
• Learning from more experienced practitioners
• Experimenting with new techniques and approaches
• Embracing mistakes as learning opportunities
• Setting new goals as you achieve current ones

This mindset prevents complacency and keeps practitioners engaged throughout their lives.`,
                },
                {
                  title: 'Self-Control and Mental Strength',
                  description: 'Seishin',
                  image: '/images/principles-discipline.jpg',
                  content: `Judo develops mental toughness and emotional regulation. Through facing challenges and overcoming fears, practitioners build psychological resilience.
                  
In practice, this means:
• Managing fear during challenging training
• Maintaining composure in competition
• Controlling emotions and reactions
• Bouncing back from defeat
• Making sound decisions under pressure

Mental strength developed on the mat transfers to life challenges beyond judo.`,
                },
                {
                  title: 'Community and Belonging',
                  description: 'Kyodo',
                  image: '/images/principles-community.jpg',
                  content: `Judo creates strong community bonds. The dojo is a family where people from diverse backgrounds unite around shared values and goals.
                  
In practice, this means:
• Supporting fellow judokas
• Celebrating victories together
• Offering encouragement during struggles
• Teaching newer students
• Maintaining traditions and rituals

Strong community creates environments where people feel valued and motivated to continue their judo journey.`,
                },
                {
                  title: 'Humility Before Nature and Others',
                  description: 'Yawara',
                  image: '/images/principles-respect.jpg',
                  content: `Understanding the limitations of technique and accepting that mastery is endless. True strength comes from humility, not arrogance.
                  
In practice, this means:
• Acknowledging superior opponents
• Learning from everyone, regardless of rank
• Avoiding overconfidence
• Helping others improve
• Recognizing that judo is bigger than any individual

This humility prevents ego from interfering with learning and keeps practitioners grounded in judo's core values.`,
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
            <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Living the Principles</h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              The principles of judo extend far beyond the mat. They provide a framework for ethical living, personal development, and positive contribution to society.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  context: 'In Education',
                  description: 'Judo teaches discipline, respect for authority, and the value of hard work—qualities essential for academic success.',
                },
                {
                  context: 'In Work',
                  description: 'The principles of efficiency, continuous improvement, and teamwork translate directly to professional excellence.',
                },
                {
                  context: 'In Relationships',
                  description: 'Respect, mutual benefit, and community values create stronger, healthier personal and family relationships.',
                },
                {
                  context: 'In Society',
                  description: 'When many people embrace these principles, communities become more cooperative, supportive, and harmonious.',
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
            <h2 className="text-3xl font-serif font-bold mb-4">Begin Your Journey</h2>
            <p className="mb-8 opacity-90">
              Ready to experience these principles firsthand? Join our community and start your judo practice today.
            </p>
            <a
              href="/about"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
