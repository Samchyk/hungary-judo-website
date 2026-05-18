import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts } from '@/lib/blog-data'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3)

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-16 px-6 bg-gradient-to-br from-background via-secondary to-background border-b border-border">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="text-primary hover:text-primary/80 transition-colors text-sm font-medium mb-6 inline-block"
            >
              ← Vissza a bloghoz
            </Link>
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary bg-primary/10 mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </section>

        {/* Featured Image */}
        <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-muted">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="w-full h-full object-cover"
            priority
          />
        </section>

        {/* Article Content */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <article className="prose prose-lg max-w-none">
              <div className="text-foreground/90 leading-relaxed space-y-6">
                {post.content.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h3 key={idx} className="text-xl font-semibold text-foreground mt-8 mb-4">
                        {paragraph.replace(/\*\*/g, '')}
                      </h3>
                    )
                  }
                  return (
                    <p key={idx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  )
                })}
              </div>
            </article>
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="py-16 md:py-24 px-6 bg-muted/30">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Kapcsolódó cikkek</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="group p-6 bg-background border border-border hover:border-primary transition-colors"
                  >
                    <span className="inline-block px-3 py-1 text-xs font-semibold text-primary bg-primary/10 mb-3">
                      {relatedPost.category}
                    </span>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-foreground/70 line-clamp-3 mb-4">
                      {relatedPost.excerpt}
                    </p>
                    <span className="text-primary text-sm font-medium group-hover:translate-x-1 transition-transform inline-block">
                      Olvasás →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16 md:py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Fedezz fel többet</h2>
            <p className="mb-8 opacity-90">
              Találj további cikkeket a technikákról, filozófiáról és a judo világáról.
            </p>
            <Link
              href="/blog"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold hover:opacity-90 transition-opacity"
            >
              Összes cikk megtekintése
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
