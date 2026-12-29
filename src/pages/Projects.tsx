
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ArrowDown } from 'lucide-react'

import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from 'framer-motion'

import consultationImage from '../assets/ctaBackground.png'
import Reveal from '../components/Reveal'

import {
  projects,
  projectCategories,
} from '../data/projects'

import type { ProjectFilter } from '../data/projects'

const projectHeroAssets = import.meta.glob<string>(
  '../assets/images/projects/projects-hero.{webp,jpeg,jpg,png}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

const projectsHeroImage =
  Object.values(projectHeroAssets)[0] ?? ''

// ========================================
// ANIMATION CONFIGURATION
// ========================================

const ease = [0.22, 1, 0.36, 1] as const

function ProjectsHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="page-hero bg-linen">
      {/* BACKGROUND PHOTOGRAPH */}

      {projectsHeroImage && (
        <motion.img
          src={projectsHeroImage}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          initial={
            reduceMotion
              ? false
              : { scale: 1.06 }
          }
          animate={{ scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
              page-hero-image
            object-[65%_center]
            md:object-center
          "
        />
      )}

      {/* SOFT LINEN GRADIENT */}
      <div aria-hidden="true" className="page-hero-overlay" />

      {/* NAVBAR VISIBILITY GRADIENT */}
      <div aria-hidden="true" className="page-hero-navbar-overlay" />

      {/* HERO CONTENT */}

      <div className="site-container page-hero-content">
        <div className="max-w-5xl">

          {/* SECTION LABEL */}

          <Reveal distance={15}>
            <div
              className="
                flex items-center gap-4
                text-[11px] font-semibold
                uppercase tracking-[0.22em]
                text-muted
              "
            >
              <span className="h-px w-9 bg-muted" />

              Portfolio Preview
            </div>
          </Reveal>

          {/* HERO HEADING */}

          <Reveal delay={0.1} distance={45}>
            <h1
              className="
                mt-4 page-hero-title
                text-ink
              "
            >
              The{' '}

              <span className="italic text-ink">
  portfolio.
</span>
            </h1>
          </Reveal>

          {/* ORIGINAL CLIENT DESCRIPTION */}

          <Reveal delay={0.2} distance={25}>
            <p
              className="
  mt-4 max-w-xl
  text-sm font-medium leading-[1.9]
  text-ink md:text-base
"
            >
              These illustrative projects use stock
              photography to show the kinds of spaces
              IQ services can support. They are not
              completed IQ projects.
            </p>
          </Reveal>

          {/* SCROLL TO PORTFOLIO */}

          <Reveal delay={0.3} distance={15}>
            <a
              href="#project-gallery"
              className="
                group mt-5 inline-flex
                items-center gap-4
                text-link
              "
            >
              <span
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full border
                  border-ink/30
                  transition-colors duration-300
                  group-hover:bg-ink
                  group-hover:text-paper
                "
              >
                <ArrowDown
                  size={19}
                  strokeWidth={1.5}
                  className="
                    transition-transform
                    duration-300
                    motion-safe:group-hover:translate-y-1
                  "
                />
              </span>

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.18em]
                "
              >
                Explore the Portfolio
              </span>
            </a>
          </Reveal>

        </div>
      </div>
    </section>
  )
}


// ========================================
// CONSULTATION CTA LINEWORK
// ========================================

function ConsultationLinework() {

  const reduceMotion = useReducedMotion()

  return (

    <svg
      viewBox="0 0 700 500"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax meet"

      className="
        pointer-events-none
        absolute right-0 bottom-0
        h-full w-full
        text-muted
        opacity-[0.14]
        md:w-[60%]
        md:opacity-[0.25]
      "
    >

      {/* NESTED ARCHITECTURAL OUTLINES */}

      {Array.from({ length: 10 }, (_, index) => (

        <motion.path

          key={index}

          d={`
            M ${180 + index * 26} 500
            V ${180 - index * 10}
            L ${340 + index * 26} ${70 - index * 10}
            L ${500 + index * 26} ${180 - index * 10}
            V 500
          `}

          stroke="currentColor"
          strokeWidth="1"

          initial={
            reduceMotion
              ? false
              : { pathLength: 0, opacity: 0 }
          }

          whileInView={{
            pathLength: 1,
            opacity: 1,
          }}

          viewport={{
            once: true,
            amount: 0.2,
          }}

          transition={{
            duration: reduceMotion ? 0 : 2,
            delay: reduceMotion ? 0 : index * 0.1,
            ease,
          }}

        />

      ))}


      {/* TECHNICAL DRAWING DETAILS */}

      {Array.from({ length: 6 }, (_, index) => (

        <motion.line

          key={`detail-${index}`}

          x1="120"
          x2="700"
          y1={300 + index * 35}
          y2={300 + index * 35}

          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="4 6"

          initial={
            reduceMotion
              ? false
              : { opacity: 0 }
          }

          whileInView={{ opacity: 0.6 }}

          viewport={{ once: true }}

          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.6 + index * 0.1,
          }}

        />

      ))}

    </svg>

  )

}


// ========================================
// PROJECTS PAGE
// ========================================

export default function Projects() {

  const reduceMotion = useReducedMotion()

  const [activeCategory, setActiveCategory] =
    useState<ProjectFilter>('All')


  // ========================================
  // FILTER PROJECTS
  // ========================================

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === 'All' ||
      project.category === activeCategory
  )


  return (

    <>

      {/* ========================================
          SECTION 01 — PORTFOLIO HERO
      ======================================== */}

      <ProjectsHero />


      {/* ========================================
          SECTION 02 — PROJECT GALLERY
      ======================================== */}

      <section

        id="project-gallery"

        aria-label="Project portfolio"

        className="
          bg-paper
          py-16 md:py-24 lg:py-28
        "

      >

        <div className="site-container">


          {/* ========================================
              ANIMATED CATEGORY FILTERS
          ======================================== */}

          <Reveal distance={20}>

            <LayoutGroup id="portfolio-filters">

              <div
                role="group"
                aria-label="Filter projects by category"
                className="grid grid-cols-2 gap-1 rounded-2xl border border-ink/10 bg-linen p-1 sm:inline-flex sm:rounded-full"
              >
                {projectCategories.map((category) => {
                  const selected = activeCategory === category
                  const count = category === 'All'
                    ? projects.length
                    : projects.filter(project => project.category === category).length

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={selected}
                      className={`
                        relative isolate inline-flex min-h-11 cursor-pointer items-center
                        justify-center gap-2 rounded-xl px-2 text-xs font-semibold
                        transition-colors duration-200 motion-reduce:transition-none
                        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
                        sm:rounded-full sm:px-4 lg:gap-3 lg:px-6 lg:text-sm
                        ${selected ? 'text-paper' : 'text-ink hover:bg-paper'}
                      `}
                    >
                      {selected && (
                        <motion.span
                          layoutId={reduceMotion ? undefined : 'active-portfolio-filter'}
                          aria-hidden="true"
                          initial={false}
                          className="absolute inset-0 -z-10 rounded-[inherit] bg-ink shadow-sm"
                          transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                        />
                      )}
                      {category}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${selected ? 'bg-paper/15 text-paper' : 'bg-ink/5 text-muted'}`}
                      >
                        <span className="sr-only">Projects in category </span>
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>

            </LayoutGroup>

          </Reveal>


          {/* ========================================
              DYNAMIC PROJECT COUNT
          ======================================== */}

          <Reveal delay={0.1} distance={12}>

            <div

              aria-live="polite"
              aria-atomic="true"

              className="
                mt-7 mb-6
                text-xs leading-relaxed
                text-muted
                md:mt-9 md:mb-8
              "

            >

              {filteredProjects.length}{' '}

              portfolio{' '}

              {
                filteredProjects.length === 1
                  ? 'entry'
                  : 'entries'
              }

            </div>

          </Reveal>


          {/* ========================================
              ANIMATED PROJECT GRID
          ======================================== */}

          <LayoutGroup id="portfolio-grid">

            <motion.div

              layout={!reduceMotion}

              className="
                relative grid
                grid-cols-1
                gap-x-6 gap-y-10
                sm:grid-cols-2
                lg:gap-x-8 lg:gap-y-14
              "

            >

              <AnimatePresence

                mode={
                  reduceMotion
                    ? 'sync'
                    : 'popLayout'
                }

              >

                {filteredProjects.map((project, index) => (

                  <motion.article

                    key={project.id}

                    layout={
                      reduceMotion
                        ? false
                        : 'position'
                    }

                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 20 }
                    }

                    animate={{
                      opacity: 1,
                      y: 0,
                    }}

                    exit={
                      reduceMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 0,
                            y: 12,
                            transition: {
                              duration: 0.2,
                            },
                          }
                    }

                    transition={{
                      duration: reduceMotion ? 0 : 0.55,
                      delay: reduceMotion ? 0 : (index % 2) * 0.1,
                      ease,
                      layout: {
                        duration: reduceMotion ? 0 : 0.6,
                        ease,
                      },
                    }}

                    className="min-w-0"

                  >

                    {/* ENTIRE PROJECT CARD LINK */}

                    <Link

                      to={project.path}

                      aria-label={`View ${project.title} — illustrative project`}

                      className="
                        group relative block
                        border-b border-ink/20
                        pb-4 md:pb-5
                      "

                    >

                      {/* PROJECT IMAGE REVEAL */}

                      <Reveal

                        type="image"

                        delay={
                          (index % 2) * 0.12
                        }

                      >

                        <div

                          className="
                            relative
                            aspect-[7/5]
                            overflow-hidden
                            bg-linen
                          "

                        >

                          <img

                            src={project.image}

                            alt={project.imageAlt}

                            loading={
                              index < 2
                                ? 'eager'
                                : 'lazy'
                            }

                            decoding="async"

                            className="
                              h-full w-full
                              object-cover object-center
                              transition-transform
                              duration-[1000ms]
                              ease-out
                              motion-safe:group-hover:scale-105
                            "

                          />

                        </div>

                      </Reveal>


                      {/* PROJECT INFORMATION */}

                      <Reveal

                        distance={15}

                        delay={
                          0.1 + (index % 2) * 0.1
                        }

                      >

                        <div

                          className="
                            mt-4
                            flex items-center
                            justify-between gap-4
                            md:mt-5
                          "

                        >

                          {/* PROJECT TITLE AND CATEGORY */}

                          <div className="min-w-0">

                            <p

                              className="
                                mb-2
                                text-[9px]
                                font-semibold uppercase
                                tracking-[0.16em]
                                leading-relaxed
                                text-muted
                                md:text-[10px]
                              "

                            >

                              {project.category}

                              {' / '}

                              {project.type}

                            </p>


                            <h2

                              className="
                                font-heading
                                text-[clamp(1.7rem,3.1vw,3.5rem)]
                                leading-[1.1]
                                tracking-[-0.035em]
                                text-ink
                                transition-colors duration-300
                                group-hover:text-muted
                              "

                            >

                              {project.title}

                            </h2>

                          </div>


                          {/* ANIMATED CIRCULAR ARROW */}

                          <span

                            aria-hidden="true"

                            className="
                              flex shrink-0
                              h-10 w-10
                              items-center justify-center
                              rounded-full
                              border border-ink/35
                              text-muted
                              transition-colors duration-500
                              group-hover:border-ink
                              group-hover:bg-ink
                              group-hover:text-paper
                              group-focus-visible:bg-ink
                              group-focus-visible:text-paper
                              md:h-12 md:w-12
                            "

                          >

                            <ArrowUpRight

                              size={19}

                              strokeWidth={1.4}

                              className="
                                transition-transform
                                duration-500 ease-out
                                motion-safe:group-hover:-translate-y-0.5
                                motion-safe:group-hover:translate-x-0.5
                              "

                            />

                          </span>

                        </div>

                      </Reveal>


                      {/* ANIMATED BOTTOM BORDER */}

                      <span

                        aria-hidden="true"

                        className="
                          pointer-events-none
                          absolute bottom-0 left-0
                          h-px w-full
                          origin-left
                          scale-x-0 bg-ink
                          transition-transform
                          duration-700 ease-out
                          group-hover:scale-x-100
                          group-focus-visible:scale-x-100
                          motion-reduce:transition-none
                        "

                      />

                    </Link>

                  </motion.article>

                ))}

              </AnimatePresence>

            </motion.div>

          </LayoutGroup>

        </div>

      </section>


      {/* ========================================
          SECTION 03 — CONSULTATION CTA
      ======================================== */}

      <section

        className="
          relative isolate overflow-hidden
          border-t border-ink/10
          bg-ink
          py-16 md:py-24 lg:py-28
        "

      >

        <img
          src={consultationImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <ConsultationLinework />
        <div aria-hidden="true" className="absolute inset-0 bg-[#171A14]/70" />

        <div className="site-container relative z-10">

  <div className="mx-auto w-full max-w-5xl text-center">


            {/* CTA LABEL */}

            <Reveal distance={15}>

              <div

                className="
  mb-6 flex items-center justify-center gap-3
  text-[10px] font-semibold
  uppercase tracking-[0.25em]
  text-paper/90
"
              >

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-paper/80"
                />

                Start a Conversation

              </div>

            </Reveal>


            {/* CTA HEADING */}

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


            {/* CTA DESCRIPTION */}

            <Reveal delay={0.25} distance={20}>

              <p

                className="
  mx-auto mt-6 max-w-xl
  text-sm leading-[1.9]
  text-paper/90 md:text-base
"
              >

                Tell us what you're building, renewing
                or looking after.

              </p>

            </Reveal>


            {/* CTA BUTTONS */}

            <Reveal delay={0.4} distance={20}>

              <div

                className="
  mt-8 flex flex-col
  items-stretch justify-center gap-3
  sm:flex-row sm:items-center
  md:mt-10
"
              >

                {/* BOOK A CONSULTATION */}

                <Link

                  to="/enquiry"

                  className="
                    group inline-flex
                    items-center justify-between
                    gap-8 border border-paper
                    bg-paper px-6 py-4
                    text-xs font-semibold
                    text-ink
                    transition-colors duration-500
                    hover:bg-paper/90
                    hover:text-ink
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


                {/* CONTACT US */}

                <Link

                  to="/contact"

                  className="
                    group inline-flex
                    items-center justify-between
                    gap-8 border border-paper/60
                    bg-transparent px-6 py-4
                    text-xs font-semibold
                    text-paper
                    transition-colors duration-500
                    hover:border-paper
                    hover:bg-paper
                    hover:text-ink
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

    </>

  )

}
