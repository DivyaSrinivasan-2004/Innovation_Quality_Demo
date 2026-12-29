
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Link,
  useParams,
} from 'react-router'

import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Share2,
  Link2,
  Check,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'

import Footer from './Home/Footer'
import consultationImage from '../assets/ctaBackground.png'
import Reveal from '../components/Reveal'

import { blogs } from '../data/blogs'
import type { Blog, BlogSection } from '../data/blogs'

import { initialServices as services } from '../data/services'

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
        uppercase tracking-[0.22em]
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
   REUSABLE ARTICLE IMAGE
======================================== */

function EditorialImage({
  src,
  alt,
  caption,
  aspect = 'aspect-[4/5]',
  priority = false,
}: {
  src: string
  alt: string
  caption?: string
  aspect?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return null
  }

  return (
    <figure>
      <Reveal type="image">
        <div
          className={`
            group relative overflow-hidden
            bg-linen ${aspect}
          `}
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            onError={() => setFailed(true)}
            className="
              h-full w-full object-cover
              transition-transform
              duration-[1200ms] ease-out
              motion-safe:group-hover:scale-[1.04]
              motion-reduce:transition-none
            "
          />
        </div>
      </Reveal>

      {caption && (
        <figcaption
          className="
            mt-4 border-l border-stone
            pl-3 text-xs leading-relaxed
            text-muted
          "
        >
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/* ========================================
   ARTICLE METADATA
======================================== */

function ArticleMetadata({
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
        <Clock3 size={13} strokeWidth={1.5} />

        {blog.readingTime} min read
      </span>
    </div>
  )
}

/* ========================================
   SHARE AND COPY LINK
======================================== */

function ShareActions({
  blog,
}: {
  blog: Blog
}) {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!copied) return

    const timer = window.setTimeout(() => {
      setCopied(false)
    }, 2500)

    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      )

      setCopied(true)
      setStatus('Article link copied.')
    } catch {
      setStatus(
        'Unable to copy automatically. Please copy the URL from your address bar.'
      )
    }
  }

  async function shareArticle() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.description,
          url: window.location.href,
        })

        setStatus('Article shared.')
      } catch (error) {
        if (
          error instanceof Error &&
          error.name === 'AbortError'
        ) {
          return
        }

        await copyLink()
      }
    } else {
      await copyLink()
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-5">

        <button
          type="button"
          onClick={shareArticle}
          className="
            group inline-flex items-center
            gap-2 text-xs font-semibold
            text-muted transition-colors
            hover:text-ink
          "
        >
          <Share2 size={16} strokeWidth={1.5} />

          Share article
        </button>

        <span
          aria-hidden="true"
          className="h-4 w-px bg-ink/20"
        />

        <button
          type="button"
          onClick={copyLink}
          className="
            inline-flex items-center
            gap-2 text-xs font-semibold
            text-muted transition-colors
            hover:text-ink
          "
        >
          {copied ? (
            <Check size={16} strokeWidth={1.5} />
          ) : (
            <Link2 size={16} strokeWidth={1.5} />
          )}

          {copied ? 'Link copied' : 'Copy link'}
        </button>

      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-2 max-w-sm text-xs text-muted"
      >
        {status}
      </p>
    </div>
  )
}

/* ========================================
   SECTION 01 — MINIMAL EDITORIAL HERO
======================================== */

function BlogHero({
  blog,
}: {
  blog: Blog
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="
        page-hero
        border-b border-ink/10 bg-linen
      "
    >
      {/* SUBTLE ARCHITECTURAL LINEWORK */}

      <svg
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-0 top-0 -z-10
          h-full w-[55%]
          text-muted opacity-[0.08]
        "
      >
        {Array.from(
          { length: 8 },
          (_, index) => {
            const radius = 80 + index * 30

            return (
              <path
                key={index}
                d={`
                  M ${500 - radius} 500
                  V 240
                  A ${radius} ${radius}
                  0 0 1 ${500 + radius} 240
                  V 500
                `}
                stroke="currentColor"
                strokeWidth="0.8"
              />
            )
          }
        )}
      </svg>

      <div className="site-container page-hero-content">
        <div
          className="
            mx-auto max-w-[1120px]
          "
        >

          {/* BACK NAVIGATION */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease,
            }}
          >
          </motion.div>

          {/* ARTICLE METADATA */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.1,
              ease,
            }}
            className="mt-4"
          >
            <ArticleMetadata blog={blog} />
          </motion.div>

          {/* ARTICLE TITLE */}

          <div className="mt-3 overflow-hidden">
            <motion.h1
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 60 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.1,
                delay: reduceMotion ? 0 : 0.15,
                ease,
              }}
              className="
                max-w-[1000px] pb-3
                font-heading
                text-[clamp(2.25rem,4.5vw,5rem)]
                leading-[1.05]
                tracking-[-0.05em]
                text-ink
              "
            >
              {blog.title}
            </motion.h1>
          </div>

          {/* INTRODUCTORY DESCRIPTION */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.35,
              ease,
            }}
            className="
              mt-2 max-w-3xl
              text-sm leading-relaxed
              text-muted md:text-base
              lg:text-lg
            "
          >
            {blog.description}
          </motion.p>

          {/* JOURNAL BRANDING AND SHARING */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.5,
            }}
            className="
              mt-4 flex flex-wrap
              items-start justify-between
              gap-5 border-t border-ink/15
              pt-3
            "
          >
            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-muted
              "
            >
              IQ Journal / {blog.id}
            </span>

            <ShareActions blog={blog} />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   SECTION 02 — CINEMATIC COVER IMAGE
======================================== */

function BlogCover({
  blog,
}: {
  blog: Blog
}) {
  if (!blog.image) return null

  return (
    <section
      aria-label="Article cover photograph"
      className="bg-paper pt-8 md:pt-12"
    >
      <div className="site-container">
        <div className="mx-auto max-w-[1280px]">

          <EditorialImage
            key={blog.image}
            src={blog.image}
            alt={blog.imageAlt}
            aspect="aspect-[4/3] md:aspect-[16/8]"
            priority
          />

          <div
            className="
              mt-4 flex flex-wrap
              items-center justify-between
              gap-3 border-b border-ink/15
              pb-5
            "
          >
            <span
              className="
                text-[10px] uppercase
                tracking-[0.16em] text-muted
              "
            >
              {blog.id} — {blog.category}
            </span>

            <span
              className="
                text-[10px] uppercase
                tracking-[0.16em] text-muted
              "
            >
              IQ — Innovation Quality
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   REUSABLE ARTICLE CONTENT BLOCK
======================================== */

function ArticleContentBlock({
  section,
  index,
}: {
  section: BlogSection
  index: number
}) {
  const reversed = index % 2 !== 0

  const [imageFailed, setImageFailed] =
    useState(false)

  const hasImage =
    Boolean(section.image) && !imageFailed

  const sectionNumber = String(index + 1)
    .padStart(2, '0')

  return (
    <section
      id={`article-section-${index + 1}`}
      aria-labelledby={`article-heading-${index + 1}`}
      className="
        border-b border-ink/15
        py-12 first:pt-0
        md:py-16 lg:py-20
      "
    >
      <div
        className={`
          grid grid-cols-1 items-center
          gap-8 md:gap-12 lg:gap-20
          ${
            hasImage
              ? 'md:grid-cols-2'
              : 'mx-auto max-w-3xl'
          }
        `}
      >

        {/* SUPPORTING PHOTOGRAPH */}

        {hasImage && (
          <div
            className={
              reversed
                ? 'md:order-2'
                : 'md:order-1'
            }
          >
            <figure>
              <Reveal type="image">
                <div
                  className="
                    group relative
                    aspect-[5/4]
                    overflow-hidden bg-linen
                    md:aspect-[4/5]
                  "
                >
                  <img
                    src={section.image}
                    alt={section.imageAlt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="
                      h-full w-full object-cover
                      transition-transform
                      duration-[1200ms] ease-out
                      motion-safe:group-hover:scale-[1.04]
                      motion-reduce:transition-none
                    "
                  />

                  <span
                    aria-hidden="true"
                    className="
                      absolute left-4 top-4
                      flex h-12 w-12
                      items-center justify-center
                      bg-paper font-heading
                      text-xl text-ink
                    "
                  >
                    {sectionNumber}
                  </span>
                </div>
              </Reveal>

              <figcaption
                className="
                  mt-4 border-l border-stone
                  pl-3 text-xs leading-relaxed
                  text-muted
                "
              >
                {section.imageCaption}
              </figcaption>
            </figure>
          </div>
        )}

        {/* EDITORIAL TEXT */}

        <div
          className={`
            min-w-0
            ${
              reversed
                ? 'md:order-1'
                : 'md:order-2'
            }
          `}
        >
          <Reveal
            direction={
              hasImage
                ? reversed
                  ? 'right'
                  : 'left'
                : 'up'
            }
            distance={25}
          >
            <span
              aria-hidden="true"
              className="
                block font-heading
                text-[clamp(3rem,5vw,5rem)]
                leading-none text-stone
              "
            >
              {sectionNumber}
            </span>

            <div className="mt-5 h-px w-12 bg-stone" />

            <h2
              id={`article-heading-${index + 1}`}
              className="
                mt-6 font-heading
                text-[clamp(2.2rem,3.8vw,4rem)]
                leading-[1.12]
                tracking-[-0.04em]
                text-ink
              "
            >
              {section.heading}
            </h2>

            <div
              className="
                mt-6 space-y-4
                text-sm leading-[1.95]
                text-muted md:text-base
              "
            >
              {section.paragraphs.map(
                (paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

/* ========================================
   SECTION 03 — ALTERNATING ARTICLE CONTENT
======================================== */

function BlogArticle({
  blog,
}: {
  blog: Blog
}) {
  return (
    <section className="bg-paper section-spacing">
      <div className="site-container">
        <div className="mx-auto max-w-[1120px]">

          <Reveal distance={15}>
            <div
              className="
                mb-10 flex flex-wrap
                items-center justify-between
                gap-4 md:mb-16
              "
            >
              <SectionLabel>
                The Article
              </SectionLabel>

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.18em] text-muted
                "
              >
                {String(blog.content.length).padStart(2, '0')}
                {' '}Insights
              </span>
            </div>
          </Reveal>

          {blog.content.map((section, index) => (
            <ArticleContentBlock
              key={`${blog.slug}-${index}`}
              section={section}
              index={index}
            />
          ))}

          <div className="mt-8 md:mt-10">
            <Link
              to="/blogs"
              className="
                group inline-flex items-center
                gap-4 border-b border-ink
                pb-3 text-sm font-semibold
                text-ink
              "
            >
              Back to Blogs

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1
                "
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   REUSABLE ARCHITECTURAL ARCH PATTERN
======================================== */

function ArchitecturalPattern({
  dark = false,
}: {
  dark?: boolean
}) {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`
        pointer-events-none
        absolute inset-0 h-full w-full
        ${
          dark
            ? 'text-stone opacity-[0.12]'
            : 'text-muted opacity-[0.13]'
        }
      `}
    >
      {Array.from(
        { length: 9 },
        (_, index) => {
          const radius = 80 + index * 28

          return (
            <motion.g
              key={index}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0 }
              }
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
            >
              <motion.path
                d={`
                  M ${100 - radius} 520
                  V 260
                  A ${radius} ${radius}
                  0 0 1 ${100 + radius} 260
                  V 520
                `}
                stroke="currentColor"
                strokeWidth="1"
                initial={
                  reduceMotion
                    ? false
                    : { pathLength: 0 }
                }
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 2,
                  delay: reduceMotion ? 0 : index * 0.06,
                  ease,
                }}
              />

              <motion.path
                d={`
                  M ${1340 - radius} 520
                  V 260
                  A ${radius} ${radius}
                  0 0 1 ${1340 + radius} 260
                  V 520
                `}
                stroke="currentColor"
                strokeWidth="1"
                initial={
                  reduceMotion
                    ? false
                    : { pathLength: 0 }
                }
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 2,
                  delay: reduceMotion ? 0 : index * 0.06,
                  ease,
                }}
              />
            </motion.g>
          )
        }
      )}
    </svg>
  )
}

/* ========================================
   SECTION 04 — THE IQ PERSPECTIVE
======================================== */

function BlogTakeaway({
  blog,
}: {
  blog: Blog
}) {
  return (
    <section
      className="
        relative isolate overflow-hidden
        bg-ink py-16 text-paper
        md:py-24 lg:py-28
      "
    >
      <ArchitecturalPattern dark />

      <div className="site-container relative z-10">
        <div className="mx-auto max-w-[1000px]">

          <Reveal distance={15}>
            <SectionLabel light>
              The IQ Perspective
            </SectionLabel>
          </Reveal>

          <Reveal delay={0.1} distance={30}>
            <h2
              className="
                mt-7 max-w-4xl
                font-heading
                text-[clamp(2.8rem,5.5vw,5.8rem)]
                leading-[1.12]
                tracking-[-0.045em]
                text-paper
              "
            >
              {blog.takeaway.title}{' '}

              <span className="italic text-stone">
                {blog.takeaway.emphasis}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2} distance={20}>
            <p
              className="
                mt-6 max-w-2xl
                text-sm leading-[1.9]
                text-paper/75 md:text-base
              "
            >
              {blog.takeaway.description}
            </p>
          </Reveal>

          <Reveal delay={0.3} distance={15}>
            <div className="mt-8 h-px w-20 bg-stone/50" />
          </Reveal>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   SECTION 05 — RELEVANT IQ SERVICES
======================================== */

function RelevantServices({
  blog,
}: {
  blog: Blog
}) {
  const relatedServices = blog.relevantServices
    .map((slug) =>
      services.find(
        (service) => service.slug === slug
      )
    )
    .filter(
      (service): service is (typeof services)[number] =>
        service !== undefined
    )

  if (relatedServices.length === 0) {
    return null
  }

  return (
    <section className="bg-linen section-spacing">
      <div className="site-container">
        <div className="mx-auto max-w-[1120px]">

          <div
            className="
              grid grid-cols-1 items-start
              gap-10 lg:grid-cols-[0.85fr_1.15fr]
              lg:gap-20
            "
          >

            {/* SECTION INTRODUCTION */}

            <Reveal distance={25}>
              <SectionLabel>
                From Knowledge to Action
              </SectionLabel>

              <h2
                className="
                  mt-6 font-heading
                  text-[clamp(2.8rem,4.5vw,5rem)]
                  leading-[1.08]
                  tracking-[-0.045em]
                  text-ink
                "
              >
                Expertise for

                <span className="block italic text-muted">
                  your space.
                </span>
              </h2>

              <p
                className="
                  mt-5 max-w-md
                  text-sm leading-[1.9]
                  text-muted md:text-base
                "
              >
                Discover the IQ services that can
                support your next project.
              </p>
            </Reveal>

            {/* DYNAMIC SERVICE LINKS */}

            <div className="border-t border-ink/20">
              {relatedServices.map(
                (service, index) => (
                  <Reveal
                    key={service.id}
                    delay={index * 0.1}
                    distance={15}
                  >
                    <Link
                      to={service.path ?? `/services/${service.slug}`}
                      className="
                        group flex items-center
                        gap-4 border-b border-ink/20
                        py-6 transition-colors
                        hover:bg-paper/50
                        md:gap-6 md:py-8
                      "
                    >
                      <span
                        className="
                          text-xs font-semibold
                          text-muted
                        "
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3
                        className="
                          flex-1 font-heading
                          text-[clamp(1.5rem,2.5vw,2.5rem)]
                          leading-[1.15]
                          tracking-[-0.025em]
                          text-ink
                        "
                      >
                        {service.title}
                      </h3>

                      <span
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          rounded-full
                          border border-ink/30
                          text-ink
                          transition-colors duration-300
                          group-hover:bg-ink
                          group-hover:text-paper
                        "
                      >
                        <ArrowUpRight
                          size={19}
                          strokeWidth={1.5}
                          className="
                            transition-transform duration-300
                            motion-safe:group-hover:-translate-y-0.5
                            motion-safe:group-hover:translate-x-0.5
                          "
                        />
                      </span>
                    </Link>
                  </Reveal>
                )
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

/* ========================================
   REUSABLE RELATED ARTICLE CARD
======================================== */

function RelatedArticleCard({
  blog,
}: {
  blog: Blog
}) {
  const [imageFailed, setImageFailed] =
    useState(false)

  return (
    <article className="h-full">
      <Link
        to={blog.path}
        aria-label={`Read article: ${blog.title}`}
        className="group flex h-full flex-col"
      >

        {/* ARTICLE PHOTOGRAPH */}

        {blog.image && !imageFailed && (
          <div
            className="
              relative aspect-[5/3]
              overflow-hidden bg-linen
            "
          >
            <img
              src={blog.image}
              alt={blog.imageAlt}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="
                h-full w-full object-cover
                transition-transform
                duration-[1200ms] ease-out
                motion-safe:group-hover:scale-105
                motion-safe:group-focus-visible:scale-105
                motion-reduce:transition-none
              "
            />

            <span
              aria-hidden="true"
              className="
                absolute left-4 top-4
                flex h-11 w-11
                items-center justify-center
                bg-paper font-heading
                text-xl text-ink
              "
            >
              {blog.id}
            </span>
          </div>
        )}

        {/* ARTICLE CONTENT */}

        <div className="flex flex-1 flex-col pt-6">

          <ArticleMetadata blog={blog} />

          <div
            className="
              mt-4 flex items-start
              justify-between gap-4
            "
          >
            <h3
              className="
                flex-1 font-heading
                text-[clamp(1.9rem,3vw,3.2rem)]
                leading-[1.12]
                tracking-[-0.035em]
                text-ink
              "
            >
              {blog.title}
            </h3>

            <span
              aria-hidden="true"
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full
                border border-ink/25
                text-ink
                transition-colors duration-300
                group-hover:bg-ink
                group-hover:text-paper
                group-focus-visible:bg-ink
                group-focus-visible:text-paper
              "
            >
              <ArrowUpRight
                size={19}
                strokeWidth={1.5}
              />
            </span>
          </div>

          <p
            className="
              mt-4 text-sm leading-[1.9]
              text-muted md:text-base
            "
          >
            {blog.description}
          </p>

          <div className="mt-auto pt-6">
            <span
              className="
                inline-flex items-center
                gap-3 text-xs font-semibold
                text-ink
              "
            >
              Read article

              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
              />
            </span>

            <div
              aria-hidden="true"
              className="
                relative mt-6 h-px
                overflow-hidden bg-ink/15
              "
            >
              <span
                className="
                  absolute inset-0
                  origin-left scale-x-0
                  bg-ink
                  transition-transform duration-700
                  group-hover:scale-x-100
                  group-focus-visible:scale-x-100
                  motion-reduce:transition-none
                "
              />
            </div>
          </div>

        </div>
      </Link>
    </article>
  )
}

/* ========================================
   SECTION 06 — DYNAMIC RELATED ARTICLES
======================================== */

function RelatedArticles({
  blog,
}: {
  blog: Blog
}) {
  const relatedBlogs = blogs
    .filter(
      (article) => article.slug !== blog.slug
    )
    .slice(0, 2)

  if (relatedBlogs.length === 0) {
    return null
  }

  return (
    <section className="bg-paper section-spacing">
      <div className="site-container">
        <div className="mx-auto max-w-[1120px]">

          <Reveal distance={20}>
            <SectionLabel>
              Continue Reading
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
                More from the{' '}

                <span className="italic text-muted">
                  journal.
                </span>
              </h2>

              <Link
                to="/blogs"
                className="
                  inline-flex items-center
                  gap-3 border-b border-ink/40
                  pb-2 text-xs font-semibold
                  text-ink
                "
              >
                View all articles

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </Reveal>

          <div
            className="
              mt-10 grid grid-cols-1
              gap-x-10 gap-y-12
              md:mt-14 md:grid-cols-2
              lg:gap-x-14
            "
          >
            {relatedBlogs.map(
              (article, index) => (
                <Reveal
                  key={article.slug}
                  delay={index * 0.15}
                  distance={25}
                  className="
                    h-full [&>div]:h-full
                  "
                >
                  <RelatedArticleCard
                    blog={article}
                  />
                </Reveal>
              )
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   SECTION 07 — CENTERED PATTERN CTA
======================================== */

function BlogConsultation() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        border-t border-ink/10
        bg-ink py-20
        md:py-28 lg:py-32
      "
    >
      <img
        src={consultationImage}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
      />
      <ArchitecturalPattern />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#171A14]/70" />

      <div className="site-container relative z-10">
        <div
          className="
            mx-auto w-full max-w-5xl
            text-center
          "
        >

          <Reveal distance={15}>
            <div className="flex justify-center">
              <SectionLabel light>
                Let's Talk About Your Space
              </SectionLabel>
            </div>
          </Reveal>

          <Reveal delay={0.1} distance={30}>
            <h2
              className="
                mt-6 font-heading
                text-[clamp(2.8rem,5.5vw,5.8rem)]
                leading-[1.08]
                tracking-[-0.045em]
                text-paper
              "
            >
              Every great space starts

              <span className="block italic text-paper/90">
                with a conversation.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2} distance={20}>
            <p
              className="
                mx-auto mt-6 max-w-xl
                text-sm leading-[1.9]
                text-paper/90 md:text-base
              "
            >
              Let us help you make the right
              choices for your space.
            </p>
          </Reveal>

          <Reveal delay={0.3} distance={20}>
            <div
              className="
                mt-8 flex flex-wrap
                items-center justify-center
                gap-3 md:mt-10
              "
            >
              <Link
                to="/enquiry"
                className="
                  group inline-flex
                  items-center justify-center
                  gap-6 border border-paper
                  bg-paper px-6 py-4
                  text-sm font-semibold
                  text-ink
                  transition-colors duration-300
                  hover:bg-paper/90
                  hover:text-ink
                "
              >
                Book a Consultation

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

              <Link
                to="/contact"
                className="
                  group inline-flex
                  items-center justify-center
                  gap-6 border border-paper/60
                  px-6 py-4
                  text-sm font-semibold
                  text-paper
                  transition-colors duration-300
                  hover:border-paper hover:bg-paper
                  hover:text-ink
                "
              >
                Contact Us

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}

/* ========================================
   ARTICLE NOT FOUND
======================================== */

function BlogNotFound() {
  useEffect(() => {
    const previousTitle = document.title

    document.title =
      'Article Not Found | IQ Innovation Quality'

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <section
      className="
        flex min-h-[65vh]
        items-center justify-center
        bg-linen
        px-6 pb-20
        pt-[calc(var(--header-height)+60px)]
        text-center
      "
    >
      <div className="max-w-2xl">

        <div className="flex justify-center">
          <SectionLabel>
            IQ Journal / 404
          </SectionLabel>
        </div>

        <h1
          className="
            mt-6 font-heading
            text-[clamp(3rem,6vw,6rem)]
            leading-[1.05]
            tracking-[-0.045em]
            text-ink
          "
        >
          Article not

          <span className="block italic text-muted">
            found.
          </span>
        </h1>

        <p className="mt-6 text-sm text-muted">
          The article you are looking for
          may have moved or is no longer available.
        </p>

        <Link
          to="/blogs"
          className="
            mt-8 inline-flex items-center
            gap-4 bg-ink px-6 py-4
            text-sm font-semibold text-paper
          "
        >
          <ArrowLeft size={17} />

          Back to Blogs
        </Link>

      </div>
    </section>
  )
}

/* ========================================
   MAIN ARTICLE CONTENT
======================================== */

function BlogDetailsContent({
  blog,
}: {
  blog: Blog
}) {
  const articleRef = useRef<HTMLDivElement>(null)

  const reduceMotion = useReducedMotion()

  /* READING PROGRESS */

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(
    scrollYProgress,
    {
      stiffness: 120,
      damping: 30,
      restDelta: 0.001,
    }
  )

  /* DYNAMIC DOCUMENT TITLE */

  useEffect(() => {
    const previousTitle = document.title

    document.title =
      `${blog.title} | IQ Innovation Quality`

    return () => {
      document.title = previousTitle
    }
  }, [blog.title])

  return (
    <>

      {/* READING PROGRESS BAR */}

      <motion.div
        aria-hidden="true"
        style={{
          scaleX: reduceMotion
            ? scrollYProgress
            : smoothProgress,
        }}
        className="
          pointer-events-none fixed
          inset-x-0 top-[var(--header-height)]
          z-[100] h-[3px]
          origin-left bg-muted
        "
      />

      {/* READING AREA */}

      <article ref={articleRef}>

        <BlogHero blog={blog} />

        <BlogCover blog={blog} />

        <BlogArticle blog={blog} />

        <BlogTakeaway blog={blog} />

      </article>

      {/* SUPPORTING SECTIONS */}

      <RelevantServices blog={blog} />

      <RelatedArticles blog={blog} />

      <BlogConsultation />

    </>
  )
}

/* ========================================
   MAIN DYNAMIC BLOG DETAILS PAGE
======================================== */

export default function BlogDetails() {
  const { slug } = useParams<{ slug: string }>()

  const blog = blogs.find(
    (article) => article.slug === slug
  )

  return (
    <>
      {blog ? <BlogDetailsContent key={blog.slug} blog={blog} /> : <BlogNotFound />}
      <Footer />
    </>
  )
}