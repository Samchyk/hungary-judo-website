'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts } from '@/lib/blog-data'
import { useEffect, useState } from 'react'

export default function BlogPage() {
  const categories = Array.from(
    new Set(blogPosts.map((post) => post.category))
  )

  const [activeCategory, setActiveCategory] =
    useState('all')

  const getCategoryId = (category: string) =>
    category.toLowerCase().replace(/\s+/g, '-')

  useEffect(() => {
    const sections = document.querySelectorAll('section[data-category]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id =
              entry.target.getAttribute('data-category')

            if (id) {
              setActiveCategory(id)
            }
          }
        })
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.2,
      }
    )

    sections.forEach((section) =>
      observer.observe(section)
    )

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24 px-6 bg-gradient-to-br from-background via-secondary to-background">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Blog
            </h1>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Meglátások, technikák és történetek a
              judo világából.
            </p>
          </div>
        </section>

        {/* Blog */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            {/* Category Filter */}
            <div className="mb-12 flex flex-wrap gap-3 sticky top-20 z-20 bg-background/90 backdrop-blur-sm py-4">
              <Link
                href="#all"
                onClick={() =>
                  setActiveCategory('all')
                }
                className={`px-4 py-2 text-sm font-medium border transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                }`}
              >
                Összes Cikk
              </Link>

              {categories.map((category) => {
                const categoryId =
                  getCategoryId(category)

                const isActive =
                  activeCategory === categoryId

                return (
                  <Link
                    key={category}
                    href={`#${categoryId}`}
                    onClick={() =>
                      setActiveCategory(categoryId)
                    }
                    className={`px-4 py-2 text-sm font-medium border transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary text-foreground hover:text-primary'
                    }`}
                  >
                    {category}
                  </Link>
                )
              })}
            </div>

            {/* Categories */}
            <div id="all" className="space-y-20">
              {categories.map((category) => {
                const categoryId =
                  getCategoryId(category)

                return (
                  <section
                    key={category}
                    id={categoryId}
                    data-category={categoryId}
                    className="scroll-mt-32"
                  >
                    {/* Title */}
                    <div className="mb-8">
                      <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                        {category}
                      </h2>

                      <div className="mt-3 h-px bg-border" />
                    </div>

                    {/* Posts */}
                    <div className="space-y-8">
                      {blogPosts
                        .filter(
                          (post) =>
                            post.category ===
                            category
                        )
                        .map((post) => (
                          <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            className="group block overflow-hidden border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
                          >
                            <div className="flex flex-col md:flex-row">
                              <div className="relative w-full md:w-80 h-48 md:h-auto flex-shrink-0 overflow-hidden bg-muted">
                                <Image
                                  src={post.image}
                                  alt={post.title}
                                  width={320}
                                  height={240}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>

                              <div className="flex-1 p-8 flex flex-col justify-between">
                                <div>
                                  <span className="inline-block px-3 py-1 text-xs font-semibold text-primary bg-primary/10 mb-3">
                                    {post.category}
                                  </span>

                                  <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors mb-3">
                                    {post.title}
                                  </h3>

                                  <p className="text-foreground/70 leading-relaxed mb-4">
                                    {post.excerpt}
                                  </p>
                                </div>

                                <span className="text-primary text-sm font-medium group-hover:translate-x-2 transition-transform inline-block">
                                  Cikk olvasása →
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}