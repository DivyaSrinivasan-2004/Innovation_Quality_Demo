
import {
  useEffect,
  useRef,
  useState,
} from 'react'

import { Link, useParams } from 'react-router'

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'

import consultationImage from '../assets/ctaBackground.png'
import Reveal from '../components/Reveal'

import { projects } from '../data/projects'
import type {
  Project,
  GalleryImage,
} from '../data/projects'

import { initialServices as services } from '../data/services'

// ========================================
// ANIMATION CONFIGURATION
// ========================================

const ease = [0.22, 1, 0.36, 1] as const

// ========================================
// REUSABLE SECTION LABEL
// ========================================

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

// ========================================
// FULLSCREEN IMAGE LIGHTBOX
// ========================================

function ProjectLightbox({
  images,
  activeIndex,
  onChange,
  onClose,
}: {
  images: GalleryImage[]
  activeIndex: number
  onChange: (index: number) => void
  onClose: () => void
}) {
  const reduceMotion = useReducedMotion()

  const dialogRef =
    useRef<HTMLDialogElement>(null)

  const closeRef =
    useRef<HTMLButtonElement>(null)

  const activeImage = images[activeIndex]

  const previousImage = () => {
    onChange(
      (activeIndex - 1 + images.length) %
        images.length
    )
  }

  const nextImage = () => {
    onChange(
      (activeIndex + 1) % images.length
    )
  }

  // Open native modal dialog and lock scrolling

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    const previousFocus =
      document.activeElement as HTMLElement | null

    const previousOverflow =
      document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    closeRef.current?.focus()

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow =
        previousOverflow

      previousFocus?.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Project photograph gallery"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          previousImage()
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault()
          nextImage()
        }
      }}
      className="
        fixed inset-0 m-0
        h-dvh max-h-none
        w-screen max-w-none
        overflow-hidden
        border-0 bg-ink p-0
        text-paper
        backdrop:bg-ink
      "
    >
      <motion.div
        initial={
          reduceMotion ? false : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.3,
        }}
        className="flex h-full flex-col"
      >
        {/* LIGHTBOX HEADER */}

        <div
          className="
            flex shrink-0 items-center
            justify-between gap-4
            px-5 py-4 md:px-10 md:py-6
          "
        >
          <div>
            <p
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-stone
              "
            >
              IQ — Project Gallery
            </p>

            <p
              aria-live="polite"
              className="mt-2 text-sm text-paper"
            >
              {String(activeIndex + 1).padStart(2, '0')}
              {' / '}
              {String(images.length).padStart(2, '0')}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close image gallery"
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-full border border-paper/30
              transition-colors duration-300
              hover:bg-paper hover:text-ink
            "
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* MAIN IMAGE */}

        <div
          className="
            relative flex min-h-0 flex-1
            items-center justify-center
            overflow-hidden px-12 md:px-24
          "
        >
          <AnimatePresence
            mode={reduceMotion ? 'sync' : 'wait'}
            initial={false}
          >
            <motion.img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.98 }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: reduceMotion ? 1 : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                ease,
              }}
              className="
                h-full w-full
                object-contain
              "
            />
          </AnimatePresence>

          {/* PREVIOUS IMAGE */}

          <button
            type="button"
            onClick={previousImage}
            disabled={images.length < 2}
            aria-label="Previous photograph"
            className="
              absolute left-2 top-1/2
              flex h-10 w-10
              -translate-y-1/2
              items-center justify-center
              rounded-full border border-paper/30
              bg-ink/70
              transition-colors duration-300
              hover:bg-paper hover:text-ink
              disabled:opacity-30
              md:left-8 md:h-12 md:w-12
            "
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          {/* NEXT IMAGE */}

          <button
            type="button"
            onClick={nextImage}
            disabled={images.length < 2}
            aria-label="Next photograph"
            className="
              absolute right-2 top-1/2
              flex h-10 w-10
              -translate-y-1/2
              items-center justify-center
              rounded-full border border-paper/30
              bg-ink/70
              transition-colors duration-300
              hover:bg-paper hover:text-ink
              disabled:opacity-30
              md:right-8 md:h-12 md:w-12
            "
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* IMAGE CAPTION AND THUMBNAILS */}

        <div
          className="
            shrink-0 px-5 py-4
            text-center md:py-6
          "
        >
          <p
            aria-live="polite"
            className="text-xs text-paper/90 md:text-sm"
          >
            {activeImage.caption}
          </p>

          <div
            className="
              mt-4 flex justify-center
              gap-2 overflow-x-auto
            "
          >
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => onChange(index)}
                aria-label={`View photograph ${index + 1}`}
                aria-pressed={activeIndex === index}
                className={`
                  h-10 w-14 shrink-0
                  overflow-hidden border-2
                  transition-opacity duration-300
                  md:h-14 md:w-20
                  ${
                    activeIndex === index
                      ? 'border-paper opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-100'
                  }
                `}
              >
                <img
                  src={image.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <p className="mt-4 text-[10px] text-stone">
            Illustrative photography
          </p>
        </div>
      </motion.div>
    </dialog>
  )
}

// ========================================
// CLICKABLE PROJECT PHOTOGRAPH
// ========================================

function ProjectPhotograph({
  image,
  number,
  onOpen,
  aspect = 'aspect-[4/5]',
  delay = 0,
}: {
  image: GalleryImage
  number: number
  onOpen: () => void
  aspect?: string
  delay?: number
}) {
  return (
    <figure className="min-w-0">
      <Reveal type="image" delay={delay}>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Enlarge ${image.caption}`}
          className={`
            group relative block w-full
            overflow-hidden bg-linen
            ${aspect}
          `}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading={number === 1 ? 'eager' : 'lazy'}
            decoding="async"
            className="
              h-full w-full object-cover
              transition-transform
              duration-[1200ms] ease-out
              motion-safe:group-hover:scale-105
            "
          />

          {/* ENLARGE BUTTON */}

          <span
            aria-hidden="true"
            className="
              absolute bottom-4 right-4
              flex h-10 w-10
              items-center justify-center
              bg-paper text-ink
              transition-colors duration-300
              group-hover:bg-ink
              group-hover:text-paper
              md:h-12 md:w-12
            "
          >
            <Plus
              size={20}
              strokeWidth={1.4}
              className="
                transition-transform duration-500
                motion-safe:group-hover:rotate-90
              "
            />
          </span>
        </button>
      </Reveal>

      <figcaption
        className="
          mt-3 flex items-start
          justify-between gap-3
          text-[11px] leading-relaxed
          text-muted
        "
      >
        <span>
          {String(number).padStart(2, '0')}
          {' — '}
          {image.caption}
        </span>
      </figcaption>
    </figure>
  )
}

// ========================================
// CTA ARCHITECTURAL ARCHES
// ========================================

function ProjectCtaPattern() {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        h-full w-full text-muted
        opacity-[0.13]
        md:opacity-[0.22]
      "
    >
      {Array.from({ length: 8 }, (_, index) => {
        const radius = 100 + index * 23
        const height = 245 - index * 15

        return (
          <g key={index}>
            <motion.path
              d={`
                M ${110 - radius} 500
                V ${height}
                A ${radius} ${radius}
                0 0 1 ${110 + radius} ${height}
                V 500
              `}
              stroke="currentColor"
              strokeWidth="0.8"
              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0, opacity: 0 }
              }
              whileInView={{
                pathLength: 1,
                opacity: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 2.3,
                delay: reduceMotion ? 0 : index * 0.1,
                ease,
              }}
            />

            <motion.path
              d={`
                M ${1090 - radius} 500
                V ${height}
                A ${radius} ${radius}
                0 0 1 ${1090 + radius} ${height}
                V 500
              `}
              stroke="currentColor"
              strokeWidth="0.8"
              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0, opacity: 0 }
              }
              whileInView={{
                pathLength: 1,
                opacity: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 2.3,
                delay: reduceMotion ? 0 : index * 0.1,
                ease,
              }}
            />
          </g>
        )
      })}
    </svg>
  )
}

// ========================================
// PROJECT CONSULTATION CTA
// ========================================

function ProjectConsultation() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        border-t border-ink/10
        bg-ink
        py-16 md:py-24 lg:py-28
      "
    >
      <ProjectCtaPattern />

      <img
        src={consultationImage}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#171A14]/70" />

      <div className="site-container relative z-10">
        <div className="mx-auto w-full max-w-5xl text-center">
          <Reveal distance={15}>
            <div className="mb-6 flex justify-center">
              <SectionLabel light>
                Start a Conversation
              </SectionLabel>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            duration={1.1}
            distance={35}
          >
            <h2
              className="
                font-heading
                text-[clamp(3rem,6.5vw,7rem)]
                leading-[1.04]
                tracking-[-0.05em]
                text-paper
              "
            >
              What would you

              <span className="block italic text-paper/90">
                like to transform?
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.25} distance={20}>
            <p
              className="
                mx-auto mt-6 max-w-xl
                text-sm leading-[1.9]
                text-paper/90 md:text-base
              "
            >
              Tell us what you're building,
              renewing or looking after.
            </p>
          </Reveal>

          <Reveal delay={0.4} distance={20}>
            <div
              className="
                mt-8 flex flex-col
                items-stretch justify-center gap-3
                sm:flex-row sm:items-center
                md:mt-10
              "
            >
              <Link
                to="/enquiry"
                className="
                  group inline-flex items-center
                  justify-between gap-8
                  border border-paper bg-paper
                  px-6 py-4
                  text-xs font-semibold text-ink
                  transition-colors duration-500
                  hover:bg-paper/90 hover:text-ink
                  sm:text-sm
                "
              >
                Book a Consultation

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

              <Link
                to="/contact"
                className="
                  group inline-flex items-center
                  justify-between gap-8
                  border border-paper/60
                  px-6 py-4
                  text-xs font-semibold text-paper
                  transition-colors duration-500
                  hover:bg-paper hover:text-ink
                  sm:text-sm
                "
              >
                Contact Us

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
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ========================================
// DYNAMIC PROJECT CONTENT
// ========================================

function ProjectContent({
  project,
}: {
  project: Project
}) {
  const reduceMotion = useReducedMotion()

  const [activeImage, setActiveImage] =
    useState<number | null>(null)

  const projectIndex = projects.findIndex(
    (item) => item.slug === project.slug
  )

  const nextProject =
    projects[(projectIndex + 1) % projects.length]

  // Combine featured photograph and gallery

  const images: GalleryImage[] = [
    {
      src: project.image,
      alt: project.imageAlt,
      caption: 'Featured architectural perspective',
    },
    ...project.gallery,
  ]

  // Match relevant services with existing data

  const relevantServices = project.relevantServices
    .map((slug) =>
      services.find((service) => service.slug === slug)
    )
    .filter(
      (service): service is (typeof services)[number] =>
        service !== undefined
    )

  // Retrieve highlight photograph by filename.
  // Featured image is used temporarily if missing.

  function getHighlightImage(imageNumber: number) {
    const expectedCaptionIndex = imageNumber - 2

    const expectedNumber =
      String(imageNumber).padStart(2, '0')

    const galleryImage = project.gallery.find(
      (image) =>
        image.src.includes(
          `${project.slug}-${expectedNumber}`
        )
    )

    if (galleryImage) return galleryImage

    // Gallery order is reliable when all five
    // supporting photographs are available.

    if (project.gallery.length === 5) {
      return project.gallery[expectedCaptionIndex]
    }

    return images[0]
  }

  useEffect(() => {
    const previousTitle = document.title

    document.title =
      `${project.title} | IQ - Innovation Quality`

    return () => {
      document.title = previousTitle
    }
  }, [project.title])

  return (
    <>
      {/* ========================================
          SECTION 01 — PROJECT HERO
      ======================================== */}

      <section
        className="
          page-hero
          border-b border-ink/20
          bg-linen
        "
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 720 480"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full text-muted opacity-15 md:w-2/3 md:opacity-25 lg:w-[55%]"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 75%)' }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        >
          {/* Drafting guides and dimension marks */}
          <g strokeWidth="0.6" opacity="0.7">
            <path d="M0 110H720M0 265H720M0 438H720M170 64V480M470 32V480M650 45V480" />
            <path d="M158 83H662M165 88l10-10M465 88l10-10M645 88l10-10M686 98V450M681 115l10-10M681 270l10-10M681 443l10-10" />
            <path strokeDasharray="6 6" d="M0 227L720 47M0 343L720 223M0 391L720 463" />
          </g>

          {/* Cantilevered roof, recessed glazing and terrace */}
          <path strokeWidth="1.6" d="M58 213L470 110L750 180V206L470 141L58 235ZM470 110V141M20 340L470 265L750 312V330L470 288L20 356ZM470 265V288M0 391L470 438L750 410" />
          <path d="M170 209V315M430 150V272M510 150V272M650 183V295M170 209L430 166L510 181L650 194M170 333V408M430 295V434M510 294V434M650 315V420M170 350L430 315L510 326L650 332" />
          {Array.from({ length: 7 }, (_, index) => {
            const x = 200 + index * 34
            return (
              <path
                key={x}
                strokeWidth="0.8"
                d={`M${x} ${209 - (x - 170) * 43 / 260} V${340 - (x - 20) / 6} M${x} ${350 - (x - 170) * 35 / 260} V${391 + x / 10}`}
              />
            )
          })}
          <path d="M545 184V278M580 188V283M615 191V289M545 328V431M580 329V427M615 331V424M430 166V272M430 315V434" />
        </svg>

        <div className="site-container page-hero-content">
          <div className="mx-auto max-w-[1280px]">

            {/* BACK TO PORTFOLIO */}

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
              <Link
                to="/projects"
                className="
                  group relative mb-4
                  inline-flex items-center gap-8
                  border-b border-ink pb-3
                  text-xs font-semibold text-ink
                  md:text-sm
                "
              >
                All projects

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
            </motion.div>

            {/* PROJECT CATEGORY */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.1,
                ease,
              }}
            >
              <SectionLabel>
                {`${project.category} / ${project.type}`}
              </SectionLabel>
            </motion.div>

            {/* PROJECT TITLE */}

            <div className="mt-3 overflow-hidden">
              <motion.h1
                initial={
                  reduceMotion
                    ? false
                    : { y: '105%', opacity: 0 }
                }
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.15,
                  delay: reduceMotion ? 0 : 0.15,
                  ease,
                }}
                className="
                  font-heading
                  text-[clamp(2.5rem,5.5vw,6rem)]
                  leading-[1.08]
                  tracking-[-0.055em]
                  text-ink pb-3
                  wrap-break-word
                "
              >
                {project.title}
              </motion.h1>
            </div>

            {/* PROJECT SUBTITLE */}

            <motion.p
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.45,
                ease,
              }}
              className="
                mt-2 max-w-3xl
                text-sm leading-relaxed
                text-muted md:text-base
              "
            >
              {project.subtitle}
            </motion.p>

            {/* PROJECT NUMBER */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0 }
              }
              animate={{ opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.7,
              }}
              className="
                mt-4 flex items-center
                justify-between gap-4
              "
            >
              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-muted
                "
              >
                {project.id}
                {' / '}
                {String(projects.length).padStart(2, '0')}
                {' — Portfolio Collection'}
              </span>

              <a
                href="#featured-project"
                aria-label="Scroll to featured photograph"
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full border border-ink/30
                  text-muted
                  transition-colors duration-300
                  hover:bg-ink hover:text-paper
                "
              >
                <ArrowDown size={17} strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 02 — FEATURED IMAGE
      ======================================== */}

      <section
        id="featured-project"
        aria-label="Featured project photograph"
        className="bg-paper pt-10 md:pt-14 lg:pt-16"
      >
        <div className="site-container">
          <div className="mx-auto max-w-[1280px]">
            <ProjectPhotograph
              image={images[0]}
              number={1}
              aspect="aspect-[4/3] md:aspect-video"
              onOpen={() => setActiveImage(0)}
            />
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 03 — ABOUT THIS EXAMPLE
      ======================================== */}

      <section className="bg-paper py-12 md:py-16 lg:py-20">
        <div className="site-container">
          <div
            className="
              mx-auto max-w-[1280px]
              border-t border-ink/20
              pt-10 md:pt-14
            "
          >
            <div
              className="
                grid grid-cols-1 items-center
                gap-8
                lg:grid-cols-[0.35fr_0.65fr]
                lg:gap-16
              "
            >
              <Reveal distance={20}>
                <SectionLabel>
                  About This Example
                </SectionLabel>
              </Reveal>

              <div>
                <Reveal
                  delay={0.15}
                  distance={35}
                  duration={1.1}
                >
                  <h2
                    className="
                      font-heading
                      text-[clamp(2rem,3.5vw,4rem)]
                      leading-[1.2]
                      tracking-[-0.035em]
                      text-ink
                    "
                  >
                    {project.overview}
                  </h2>
                </Reveal>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 04 — ARCHITECTURAL GALLERY
      ======================================== */}

      {project.gallery.length > 0 && (
        <section
          aria-label="Architectural inspiration gallery"
          className="
            overflow-hidden bg-paper
            pb-16 pt-8 md:pb-24 lg:pb-32
          "
        >
          <div className="site-container">
            <div className="mx-auto max-w-[1280px]">

              <Reveal distance={15}>
                <SectionLabel>
                  A Closer Look
                </SectionLabel>
              </Reveal>

              <Reveal delay={0.1} distance={30}>
                <h2
                  className="
                    mt-5 font-heading
                    text-[clamp(2.8rem,5.5vw,6rem)]
                    leading-[1.05]
                    tracking-[-0.045em]
                    text-ink
                  "
                >
                  Space, light{' '}

                  <span className="italic text-muted">
                    and detail.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.2} distance={15}>
                <p
                  className="
                    mt-4 max-w-xl
                    text-sm leading-relaxed text-muted
                  "
                >
                  A collection of related architectural
                  references exploring materials,
                  surfaces and spatial details.
                </p>
              </Reveal>

              {/* EDITORIAL GALLERY GRID */}

              <div
                className="
                  mt-10 grid grid-cols-1
                  items-start gap-x-8 gap-y-10
                  md:mt-14 md:grid-cols-12
                  lg:gap-x-12 lg:gap-y-16
                "
              >
                {project.gallery.map((image, index) => {
                  const position = index % 5

                  const layout = [
                    'md:col-span-7',
                    'md:col-span-5 md:mt-20',
                    'md:col-span-12',
                    'md:col-span-6',
                    'md:col-span-6 md:mt-12',
                  ][position]

                  const aspect = [
                    'aspect-[4/5]',
                    'aspect-[4/5]',
                    'aspect-video',
                    'aspect-[5/4]',
                    'aspect-[5/4]',
                  ][position]

                  return (
                    <div
                      key={image.src}
                      className={layout}
                    >
                      <ProjectPhotograph
                        image={image}
                        number={index + 2}
                        aspect={aspect}
                        delay={(index % 2) * 0.12}
                        onOpen={() =>
                          setActiveImage(index + 1)
                        }
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================
          SECTION 05 — DESIGN HIGHLIGHTS
      ======================================== */}

      <section
        className="
          overflow-hidden
          border-y border-ink/10
          bg-linen
          py-16 md:py-24 lg:py-28
        "
      >
        <div className="site-container">
          <div className="mx-auto max-w-[1280px]">

            <Reveal distance={15}>
              <SectionLabel>
                Design Highlights
              </SectionLabel>
            </Reveal>

            <Reveal delay={0.1} distance={35}>
              <h2
                className="
                  mt-5 font-heading
                  text-[clamp(2.8rem,5.5vw,6rem)]
                  leading-[1.05]
                  tracking-[-0.045em]
                  text-ink
                "
              >
                Considered{' '}

                <span className="italic text-muted">
                  in every detail.
                </span>
              </h2>
            </Reveal>

            <div
              className="
                mt-10 grid grid-cols-1
                gap-10
                md:mt-14 md:grid-cols-3
                md:gap-6 lg:gap-8
              "
            >
              {project.highlights.map((highlight, index) => {
                const image = getHighlightImage(
                  highlight.imageNumber
                )

                return (
                  <article
                    key={highlight.title}
                    className="min-w-0"
                  >
                    <Reveal
                      type="image"
                      delay={index * 0.12}
                    >
                      <button
                        type="button"
                        aria-label={`Enlarge ${highlight.title} inspiration`}
                        onClick={() =>
                          setActiveImage(
                            images.findIndex(
                              (item) => item.src === image.src
                            )
                          )
                        }
                        className="
                          group relative block
                          aspect-[4/5] w-full
                          overflow-hidden bg-paper
                        "
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="
                            h-full w-full object-cover
                            transition-transform
                            duration-[1000ms]
                            motion-safe:group-hover:scale-105
                          "
                        />

                        <span
                          aria-hidden="true"
                          className="
                            absolute bottom-3 right-3
                            flex h-9 w-9
                            items-center justify-center
                            bg-paper text-ink
                          "
                        >
                          <Plus size={17} strokeWidth={1.5} />
                        </span>
                      </button>
                    </Reveal>

                    <Reveal
                      delay={0.15 + index * 0.1}
                      distance={20}
                    >
                      <div className="mt-5">
                        <p
                          className="
                            text-[10px] font-semibold
                            uppercase tracking-[0.2em]
                            text-muted
                          "
                        >
                          {String(index + 1).padStart(2, '0')}
                          {' / '}
                          {highlight.label}
                        </p>

                        <h3
                          className="
                            mt-3 font-heading
                            text-[clamp(1.8rem,2.5vw,3rem)]
                            leading-tight
                            tracking-[-0.025em]
                            text-ink
                          "
                        >
                          {highlight.title}
                        </h3>

                        <p
                          className="
                            mt-3 text-sm
                            leading-[1.85] text-muted
                          "
                        >
                          {highlight.description}
                        </p>
                      </div>
                    </Reveal>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 06 — RELEVANT IQ SERVICES
      ======================================== */}

      {relevantServices.length > 0 && (
        <section
          className="
            relative overflow-hidden
            bg-ink text-paper
            py-16 md:py-24 lg:py-28
          "
        >
          <div className="site-container">
            <div
              className="
                mx-auto grid max-w-[1280px]
                grid-cols-1 gap-12
                lg:grid-cols-[0.85fr_1.15fr]
                lg:gap-20
              "
            >
              {/* LEFT CONTENT */}

              <div>
                <Reveal distance={15}>
                  <SectionLabel light>
                    Relevant IQ Capabilities
                  </SectionLabel>
                </Reveal>

                <Reveal delay={0.1} distance={35}>
                  <h2
                    className="
                      mt-6 font-heading
                      text-[clamp(3rem,5vw,5.5rem)]
                      leading-[1.05]
                      tracking-[-0.045em]
                      text-paper
                    "
                  >
                    Bring your

                    <span className="block italic text-stone">
                      ideas to life.
                    </span>
                  </h2>
                </Reveal>

                <Reveal delay={0.25} distance={20}>
                  <p
                    className="
                      mt-6 max-w-md
                      text-sm leading-[1.9]
                      text-paper/75
                    "
                  >
                    Explore IQ services that may
                    support similar spaces,
                    materials and finishing requirements.
                  </p>
                </Reveal>
              </div>

              {/* SERVICE LINKS */}

              <div className="border-b border-paper/20">
                {relevantServices.map((service, index) => (
                  <Reveal
                    key={service.id}
                    delay={index * 0.12}
                    distance={20}
                  >
                    <Link
                      to={service.path ?? `/services/${service.slug}`}
                      className="
                        group flex items-center
                        gap-4 border-t border-paper/20
                        py-6 md:gap-6 md:py-8
                        transition-colors duration-300
                        hover:border-stone
                      "
                    >
                      <span
                        className="
                          shrink-0 font-heading
                          text-xl text-stone
                        "
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3
                        className="
                          flex-1 font-heading
                          text-[clamp(1.6rem,2.8vw,3rem)]
                          leading-tight text-paper
                          transition-transform duration-500
                          motion-safe:group-hover:translate-x-2
                        "
                      >
                        {service.title}
                      </h3>

                      <span
                        className="
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          rounded-full
                          border border-paper/30
                          transition-colors duration-300
                          group-hover:bg-paper
                          group-hover:text-ink
                          md:h-12 md:w-12
                        "
                      >
                        <ArrowUpRight
                          size={20}
                          strokeWidth={1.4}
                        />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================
          SECTION 07 — NEXT PROJECT
      ======================================== */}

      <section
        className="
          overflow-hidden bg-paper
          py-16 md:py-24 lg:py-28
        "
      >
        <div className="site-container">
          <div className="mx-auto max-w-[1280px]">

            <Reveal distance={15}>
              <div
                className="
                  mb-6 flex flex-wrap
                  items-center justify-between
                  gap-4 md:mb-8
                "
              >
                
                  

                <SectionLabel>
                  {`Next Project / ${nextProject.id}`}
                </SectionLabel>
              </div>
            </Reveal>

            <Reveal type="image" delay={0.1}>
              <Link
                to={nextProject.path}
                className="
                  group relative isolate block
                  min-h-[300px]
                  overflow-hidden bg-ink
                  aspect-[4/3] md:aspect-[21/9]
                "
              >
                <img
                  src={nextProject.image}
                  alt={nextProject.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="
                    absolute inset-0
                    h-full w-full object-cover
                    transition-transform
                    duration-[1200ms]
                    motion-safe:group-hover:scale-105
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-linear-to-t
                    from-black/85
                    via-black/20
                    to-transparent
                  "
                />

                <div
                  className="
                    absolute inset-x-0 bottom-0
                    flex items-end justify-between
                    gap-5 p-6 md:p-10 lg:p-12
                  "
                >
                  <div className="min-w-0">
                    <p
                      className="
                        mb-3 text-[9px]
                        font-semibold uppercase
                        tracking-[0.2em]
                        text-paper/90
                        md:text-[10px]
                      "
                    >
                      {nextProject.category}
                      {' / '}
                      {nextProject.type}
                    </p>

                    <h2
                      className="
                        font-heading
                        text-[clamp(2.2rem,5vw,6rem)]
                        leading-[1.08]
                        tracking-[-0.04em]
                        text-paper
                      "
                    >
                      {nextProject.title}
                    </h2>
                  </div>

                  <span
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-full border border-paper/60
                      text-paper
                      transition-colors duration-500
                      group-hover:bg-paper
                      group-hover:text-ink
                      md:h-16 md:w-16
                    "
                  >
                    <ArrowUpRight
                      size={24}
                      strokeWidth={1.4}
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:-translate-y-1
                        motion-safe:group-hover:translate-x-1
                      "
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================================
          SECTION 08 — CONSULTATION CTA
      ======================================== */}

      <ProjectConsultation />

      {/* FULLSCREEN IMAGE VIEWER */}

      {activeImage !== null && (
        <ProjectLightbox
          images={images}
          activeIndex={activeImage}
          onChange={setActiveImage}
          onClose={() => setActiveImage(null)}
        />
      )}
    </>
  )
}

// ========================================
// DYNAMIC ROUTE ENTRY POINT
// ========================================

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>()

  const project = projects.find(
    (item) => item.slug === slug
  )

  // Handle invalid or unknown project URLs

  if (!project) {
    return (
      <section
        className="
          flex min-h-[70vh] items-center
          justify-center bg-linen
          px-6 text-center
          pt-[calc(var(--header-height)+48px)]
          pb-16
        "
      >
        <div>
          <p
            className="
              text-xs font-semibold uppercase
              tracking-[0.25em] text-muted
            "
          >
            Project unavailable
          </p>

          <h1
            className="
              mt-5 font-heading
              text-[clamp(3rem,6vw,6rem)]
              leading-tight text-ink
            "
          >
            Project not found.
          </h1>

          <p className="mt-5 text-sm text-muted">
            This portfolio entry could not be found.
          </p>

          <Link
            to="/projects"
            className="
              mt-8 inline-flex items-center gap-4
              border border-ink bg-ink
              px-6 py-4 text-sm text-paper
              transition-colors duration-300
              hover:bg-transparent hover:text-ink
            "
          >
            <ArrowLeft size={17} />

            Back to Portfolio
          </Link>
        </div>
      </section>
    )
  }

  return (
    <ProjectContent
      key={project.slug}
      project={project}
    />
  )
}