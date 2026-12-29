
import { useState } from 'react'
import { Link } from 'react-router'

import {
  ArrowUpRight,
  ArrowDown,
  Clock3,
  Image as ImageIcon,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from 'framer-motion'

import Footer from './Home/Footer'
import Reveal from '../components/Reveal'

import {
  blogs,
  blogCategories,
  blogPageImages,
  blogConfig,
} from '../data/blogs'

import type {
  Blog,
  BlogFilter,
} from '../data/blogs'

/* ========================================
   ANIMATION CONFIGURATION
======================================== */

const ease = [0.22, 1, 0.36, 1] as const

/* ========================================
   REUSABLE SECTION LABEL
======================================== */

function SectionLabel({
  children,
  light = false,
}: {
  children: string
  light?: boolean
}) {
  return (
    <div
      className={`
        flex items-center gap-3
        text-[10px] font-semibold
        uppercase tracking-[0.25em]
        ${light ? 'text-stone' : 'text-muted'}
      `}
    >
      <span
        aria-hidden="true"
        className={`
          h-px w-8 shrink-0
          ${light ? 'bg-stone' : 'bg-muted'}
        `}
      />

      {children}
    </div>
  )
}

/* ========================================
   REUSABLE IMAGE COMPONENT
======================================== */

function BlogImage({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} — image unavailable`}
        className="
          flex h-full w-full
          flex-col items-center justify-center
          gap-3 bg-linen text-muted
        "
      >
        <ImageIcon size={30} strokeWidth={1} />

        <span
          className="
            text-[10px] uppercase
            tracking-[0.2em]
          "
        >
          IQ Journal
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`
        h-full w-full object-cover
        ${className}
      `}
    />
  )
}

/* ========================================
   SECTION 01 — LIGHT ARCHITECTURAL HERO
======================================== */

function BlogHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="
        page-hero bg-linen text-ink
      "
    >
      {/* BACKGROUND PHOTOGRAPH */}

      {blogPageImages.hero && (
        <motion.img
          src={blogPageImages.hero}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          initial={
            reduceMotion
              ? false
              : { scale: 1.08, opacity: 0.6 }
          }
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.8,
            ease,
          }}
          className="
            page-hero-image
          "
        />
      )}

      {/* SHARED HERO GRADIENTS */}
      <div aria-hidden="true" className="page-hero-overlay" />
      <div aria-hidden="true" className="page-hero-navbar-overlay" />

      {/* HERO CONTENT */}

      <div className="site-container page-hero-content">
        <div
          className="
            mx-auto max-w-[1280px]
          "
        >
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease,
            }}
          >
            <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink">
              <span aria-hidden="true" className="h-px w-8 shrink-0 bg-ink" />
              IQ Journal
            </div>
          </motion.div>

          <div className="mt-4 overflow-hidden">
            <motion.h1
              initial={
                reduceMotion
                  ? false
                  : { y: '110%', opacity: 0 }
              }
              animate={{
                y: '0%',
                opacity: 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                delay: reduceMotion ? 0 : 0.15,
                ease,
              }}
              className="
                pb-2 page-hero-title
                text-ink
              "
            >
              The{' '}

              <span className="italic text-ink">
                blog.
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.45,
              ease,
            }}
            className="
              mt-3 max-w-xl
              text-sm font-medium leading-[1.9]
              text-ink
              md:text-base
            "
          >
            Practical advice on planning,
            finishing and maintaining your space.
          </motion.p>

          {/* SCROLL INDICATOR */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 10 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.75,
              ease,
            }}
            className="mt-5"
          >
            <a
              href="#journal-articles"
              className="
                group inline-flex
                items-center gap-4
                text-[10px] font-semibold
                uppercase tracking-[0.18em]
                text-ink
              "
            >
              <span
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  border border-ink/60
                  transition-colors duration-300
                  group-hover:border-ink
                  group-hover:bg-ink
                  group-hover:text-paper
                "
              >
                <ArrowDown
                  size={18}
                  strokeWidth={1.5}
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-y-1
                  "
                />
              </span>

              Explore the journal
            </a>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          h-px bg-ink/15
        "
      />
    </section>
  )
}

/* ========================================
   REUSABLE ARTICLE METADATA
======================================== */

function BlogMetadata({
  blog,
}: {
  blog: Blog
}) {
  return (
    <div
      className="
        flex flex-wrap items-center
        gap-x-3 gap-y-2
        text-[10px] font-semibold
        uppercase tracking-[0.16em]
        text-muted
      "
    >
      <span>
        {blog.id} / {blog.category}
      </span>

      <span
        aria-hidden="true"
        className="h-1 w-1 rounded-full bg-stone"
      />

      <span
        className="
          inline-flex items-center
          gap-1.5 tracking-normal
        "
      >
        <Clock3 size={12} strokeWidth={1.5} />

        {blog.readingTime} min read
      </span>
    </div>
  )
}

/* ========================================
   REUSABLE ARTICLE PHOTOGRAPH
======================================== */

function ArticleImage({
  blog,
  featured = false,
}: {
  blog: Blog
  featured?: boolean
}) {
  return (
    <div
      className={`
        relative overflow-hidden bg-linen
        ${
          featured
            ? 'aspect-[5/4] lg:aspect-[6/5]'
            : 'aspect-[5/3]'
        }
      `}
    >
      <BlogImage
        key={blog.image}
        src={blog.image}
        alt={blog.imageAlt}
        className="
          transition-transform
          duration-[1200ms] ease-out
          motion-safe:group-hover:scale-105
          motion-safe:group-focus-visible:scale-105
        "
      />

      {/* IMAGE OVERLAY */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-ink/0
          transition-colors duration-500
          group-hover:bg-ink/10
        "
      />

      {/* ARTICLE NUMBER */}

      <span
        aria-hidden="true"
        className="
          absolute left-4 top-4
          flex h-10 w-10
          items-center justify-center
          bg-paper font-heading
          text-lg text-ink
          md:left-5 md:top-5
          md:h-12 md:w-12
        "
      >
        {blog.id}
      </span>

      {/* FEATURED LABEL */}

      {featured && (
        <span
          className="
            absolute right-4 top-4
            bg-paper px-4 py-3
            text-[9px] font-semibold
            uppercase tracking-[0.18em]
            text-ink
            md:right-5 md:top-5
          "
        >
          Featured article
        </span>
      )}

      {/* HOVER OVERLAY */}

      <span
        aria-hidden="true"
        className="
          absolute bottom-4 right-4
          hidden items-center gap-3
          bg-paper px-4 py-3
          text-xs font-semibold text-ink
          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
          group-focus-visible:opacity-100
          md:inline-flex
        "
      >
        Read article

        <ArrowUpRight size={15} strokeWidth={1.5} />
      </span>
    </div>
  )
}

/* ========================================
   REUSABLE CIRCULAR ARROW
======================================== */

function ArticleArrow() {
  return (
    <span
      aria-hidden="true"
      className="
        flex h-11 w-11 shrink-0
        items-center justify-center
        rounded-full
        border border-ink/30
        text-ink
        transition-colors duration-500
        group-hover:bg-ink
        group-hover:text-paper
        group-focus-visible:bg-ink
        group-focus-visible:text-paper
        md:h-12 md:w-12
      "
    >
      <ArrowUpRight
        size={20}
        strokeWidth={1.4}
        className="
          transition-transform duration-500
          motion-safe:group-hover:-translate-y-0.5
          motion-safe:group-hover:translate-x-0.5
        "
      />
    </span>
  )
}

/* ========================================
   ANIMATED ARTICLE UNDERLINE
======================================== */

function ArticleUnderline() {
  return (
    <div
      aria-hidden="true"
      className="
        relative mt-6 h-px
        overflow-hidden bg-ink/15
        md:mt-8
      "
    >
      <span
        className="
          absolute inset-0
          origin-left scale-x-0
          bg-ink
          transition-transform duration-700
          ease-out
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
          motion-reduce:transition-none
        "
      />
    </div>
  )
}

/* ========================================
   FEATURED EDITORIAL ARTICLE
======================================== */

function FeaturedArticle({
  blog,
}: {
  blog: Blog
}) {
  return (
    <article>
      <Link
        to={blog.path}
        aria-label={`Read article: ${blog.title}`}
        className="
          group grid grid-cols-1
          items-center gap-8
          md:grid-cols-[1.1fr_0.9fr]
          md:gap-10 lg:gap-16
          xl:gap-20
        "
      >
        {/* LEFT — FEATURED IMAGE */}

        <Reveal type="image">
          <ArticleImage
            blog={blog}
            featured
          />
        </Reveal>

        {/* RIGHT — FEATURED CONTENT */}

        <Reveal
          direction="left"
          distance={30}
          delay={0.15}
        >
          <div className="min-w-0">

            <BlogMetadata blog={blog} />

            <h2
              className="
                mt-5 font-heading
                text-[clamp(2.5rem,4.5vw,4.8rem)]
                leading-[1.1]
                tracking-[-0.04em]
                text-ink
              "
            >
              {blog.title}
            </h2>

            <p
              className="
                mt-5 max-w-lg
                text-sm leading-[1.9]
                text-muted md:text-base
              "
            >
              {blog.description}
            </p>

            <div
              className="
                mt-8 flex items-center
                justify-between gap-5
              "
            >
              <span
                className="
                  text-sm font-semibold
                  text-ink
                "
              >
                Read article
              </span>

              <ArticleArrow />
            </div>

            <ArticleUnderline />

          </div>
        </Reveal>
      </Link>
    </article>
  )
}

/* ========================================
   STANDARD EDITORIAL ARTICLE CARD
======================================== */

function BlogCard({
  blog,
}: {
  blog: Blog
}) {
  return (
    <article className="h-full min-w-0">
      <Link
        to={blog.path}
        aria-label={`Read article: ${blog.title}`}
        className="group flex h-full flex-col"
      >
        <ArticleImage blog={blog} />

        <div className="flex flex-1 flex-col pt-6">

          <BlogMetadata blog={blog} />

          <div
            className="
              mt-4 flex items-start
              justify-between gap-4
            "
          >
            <h2
              className="
                flex-1 font-heading
                text-[clamp(1.9rem,3vw,3.2rem)]
                leading-[1.12]
                tracking-[-0.035em]
                text-ink
              "
            >
              {blog.title}
            </h2>

            <ArticleArrow />
          </div>

          <p
            className="
              mt-4 max-w-xl
              text-sm leading-[1.9]
              text-muted md:text-base
            "
          >
            {blog.description}
          </p>

          <div className="mt-auto pt-6">
            <span
              className="
                inline-flex items-center gap-3
                text-xs font-semibold text-ink
              "
            >
              Read article

              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                "
              />
            </span>

            <ArticleUnderline />
          </div>

        </div>
      </Link>
    </article>
  )
}

/* ========================================
   SECTION 02 — EDITORIAL JOURNAL
======================================== */

function BlogJournal() {
  const reduceMotion = useReducedMotion()

  const [activeCategory, setActiveCategory] =
    useState<BlogFilter>('All')

  const filteredBlogs =
    activeCategory === 'All'
      ? blogs
      : blogs.filter(
          (blog) => blog.category === activeCategory
        )

  const featuredBlog =
    activeCategory === 'All'
      ? filteredBlogs.find(
          (blog) => blog.isFeatured
        ) ?? filteredBlogs[0]
      : undefined

  const remainingBlogs = filteredBlogs.filter(
    (blog) => blog.id !== featuredBlog?.id
  )

  return (
    <section
      id="journal-articles"
      className="
        overflow-hidden bg-paper
        py-16 md:py-24 lg:py-28
      "
    >
      <div className="site-container">
        <div className="mx-auto max-w-[1280px]">

          <LayoutGroup id="iq-blog-journal">

            {/* JOURNAL HEADER */}

            <Reveal distance={20}>
              <SectionLabel>
                Explore the Journal
              </SectionLabel>

              <div
                className="
                  mt-5 flex flex-wrap
                  items-end justify-between
                  gap-5
                "
              >
                <h2
                  className="
                    font-heading
                    text-[clamp(2.8rem,5vw,5rem)]
                    leading-[1.08]
                    tracking-[-0.045em]
                    text-ink
                  "
                >
                  Ideas &amp;{' '}

                  <span className="italic text-muted">
                    insights.
                  </span>
                </h2>

                {blogConfig.showArticleCount && (
                  <p
                    aria-live="polite"
                    aria-atomic="true"
                    className="text-sm text-muted"
                  >
                    {filteredBlogs.length}{' '}
                    {
                      filteredBlogs.length === 1
                        ? 'article'
                        : 'articles'
                    }
                  </p>
                )}
              </div>
            </Reveal>

            {/* OPTIONAL CATEGORY FILTERS */}

            {blogConfig.showFilters && (
              <Reveal delay={0.1} distance={15}>
                <div
                  role="group"
                  aria-label="Filter blog articles"
                  className="
                    mt-8 flex flex-wrap
                    items-center gap-2
                  "
                >
                  {blogCategories.map((category) => {
                    const isActive =
                      activeCategory === category

                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() =>
                          setActiveCategory(category)
                        }
                        className={`
                          relative isolate
                          overflow-hidden
                          border px-5 py-3
                          text-xs font-semibold
                          transition-colors duration-300
                          md:px-6 md:text-sm
                          ${
                            isActive
                              ? 'border-ink text-paper'
                              : `
                                border-ink/25 text-ink
                                hover:border-ink
                                hover:bg-linen
                              `
                          }
                        `}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={
                              reduceMotion
                                ? undefined
                                : 'active-blog-filter'
                            }
                            className="
                              absolute inset-0
                              -z-10 bg-ink
                            "
                            transition={{
                              duration:
                                reduceMotion ? 0 : 0.35,
                              ease,
                            }}
                          />
                        )}

                        {category}
                      </button>
                    )
                  })}
                </div>
              </Reveal>
            )}

            <div className="mt-8 h-px bg-ink/15" />

            {/* DYNAMIC ARTICLE LAYOUT */}

            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.div
                key={activeCategory}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 15 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -10,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease,
                }}
              >

                {/* FEATURED ARTICLE */}

                {featuredBlog && (
                  <div className="mt-10 md:mt-14">

                    <Reveal distance={15}>
                      <SectionLabel>
                        Featured Article
                      </SectionLabel>
                    </Reveal>

                    <div className="mt-6 md:mt-8">
                      <FeaturedArticle
                        blog={featuredBlog}
                      />
                    </div>

                  </div>
                )}

                {/* REMAINING ARTICLES */}

                {remainingBlogs.length > 0 && (
                  <div
                    className={
                      featuredBlog
                        ? `
                          mt-16 border-t border-ink/15
                          pt-12 md:mt-24 md:pt-16
                        `
                        : 'mt-10 md:mt-14'
                    }
                  >
                    {featuredBlog && (
                      <Reveal distance={20}>
                        <div className="mb-8 md:mb-10">

                          <SectionLabel>
                            More from the Journal
                          </SectionLabel>

                          <h2
                            className="
                              mt-4 font-heading
                              text-[clamp(2.5rem,4vw,4rem)]
                              leading-[1.1]
                              tracking-[-0.04em]
                              text-ink
                            "
                          >
                            Keep{' '}

                            <span className="italic text-muted">
                              exploring.
                            </span>
                          </h2>

                        </div>
                      </Reveal>
                    )}

                    <div
                      className="
                        grid grid-cols-1
                        gap-x-10 gap-y-14
                        md:grid-cols-2
                        lg:gap-x-14
                      "
                    >
                      {remainingBlogs.map(
                        (blog, index) => (
                          <Reveal
                            key={blog.id}
                            delay={(index % 2) * 0.15}
                            distance={25}
                            duration={0.9}
                            className="
                              h-full
                              [&>div]:h-full
                            "
                          >
                            <BlogCard blog={blog} />
                          </Reveal>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* EMPTY STATE */}

                {filteredBlogs.length === 0 && (
                  <div className="py-20 text-center">
                    <h2
                      className="
                        font-heading text-4xl
                        text-ink
                      "
                    >
                      More ideas are on the way.
                    </h2>

                    <p className="mt-4 text-sm text-muted">
                      No articles are available in
                      this category yet.
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveCategory('All')
                      }
                      className="
                        mt-6 border-b border-ink
                        pb-2 text-sm font-semibold
                        text-ink
                      "
                    >
                      View all articles
                    </button>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>

          </LayoutGroup>
        </div>
      </div>
    </section>
  )
}

/* ========================================
   SECTION 03 — DARK SPLIT CTA
   IMAGE LEFT / CONTENT RIGHT
======================================== */

function BlogConsultation() {
  return (
    <section
      className="
        relative isolate
        overflow-hidden bg-ink
        text-paper
      "
    >
      <div
        className="
          grid grid-cols-1
          lg:grid-cols-[0.95fr_1.05fr]
        "
      >

        {/* LEFT SIDE — ARCHITECTURAL IMAGE */}

        <div
          className="
            relative min-h-[300px]
            overflow-hidden bg-linen
            md:min-h-[420px]
            lg:min-h-[560px]
          "
        >
          <Reveal
            type="image"
            className="
              absolute inset-0
              [&>div]:h-full
              [&>div>div]:h-full
            "
          >
            <BlogImage
              src={blogPageImages.consultation}
              alt="Architectural material samples, design drawings and interior finishing selections"
              className="object-center"
            />
          </Reveal>

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              bg-linear-to-t
              from-ink/35 to-transparent
            "
          />

          <div
            className="
              absolute bottom-6 left-6
              text-[10px] font-semibold
              uppercase tracking-[0.2em]
              text-white
              md:bottom-8 md:left-8
            "
          >
            IQ — Innovation Quality
          </div>
        </div>

        {/* RIGHT SIDE — CTA CONTENT */}

        <div
          className="
            relative flex items-center
            overflow-hidden
            px-6 py-16
            md:px-14 md:py-20
            lg:px-[clamp(48px,6vw,110px)]
            lg:py-24
          "
        >
          {/* ARCHITECTURAL LINEWORK */}

          <svg
            viewBox="0 0 500 600"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0
              h-full w-full
              text-stone opacity-[0.08]
            "
          >
            {Array.from(
              { length: 9 },
              (_, index) => {
                const radius = 90 + index * 20

                return (
                  <path
                    key={index}
                    d={`
                      M ${420 - radius} 600
                      V ${300 - index * 12}
                      A ${radius} ${radius}
                      0 0 1
                      ${420 + radius} ${300 - index * 12}
                      V 600
                    `}
                    stroke="currentColor"
                    strokeWidth="0.8"
                  />
                )
              }
            )}
          </svg>

          <div className="relative z-10 max-w-xl">

            <Reveal distance={15}>
              <SectionLabel light>
                From Ideas to Reality
              </SectionLabel>
            </Reveal>

            <Reveal
              delay={0.12}
              distance={30}
              duration={1.1}
            >
              <h2
                className="
                  mt-6 font-heading
                  text-[clamp(2.8rem,4.8vw,5.5rem)]
                  leading-[1.06]
                  tracking-[-0.045em]
                  text-paper
                "
              >
                Good ideas deserve

                <span
                  className="
                    block italic text-stone
                  "
                >
                  good execution.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.25} distance={20}>
              <p
                className="
                  mt-6 max-w-md
                  text-sm leading-[1.9]
                  text-paper/75 md:text-base
                "
              >
                Planning a new space or improving
                an existing one? Let's talk about
                what works for you.
              </p>
            </Reveal>

            <Reveal delay={0.4} distance={20}>
              <Link
                to="/enquiry"
                className="
                  group mt-8 inline-flex
                  items-center justify-between
                  gap-10 border border-paper
                  bg-paper px-6 py-4
                  text-sm font-semibold
                  text-ink
                  transition-colors duration-500
                  hover:bg-transparent
                  hover:text-paper
                  md:mt-10
                "
              >
                Talk to Our Team

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:-translate-y-1
                    motion-safe:group-hover:translate-x-1
                  "
                />
              </Link>
            </Reveal>

          </div>
        </div>

      </div>
    </section>
  )
}

/* ========================================
   MAIN BLOGS PAGE
======================================== */

export default function Blogs() {
  return (
    <>
      <BlogHero />

      <BlogJournal />

      <BlogConsultation />
      <Footer />
    </>
  )
}
