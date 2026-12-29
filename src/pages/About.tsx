
import { Link } from 'react-router'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'

import Reveal from '../components/Reveal'
import Footer from './Home/Footer'
import ServiceGallery from '../components/ServiceGallery'
import aboutHeroImage from '../assets/images/about/about-hero.jpg'
import aboutIntroImage from '../assets/images/about/about-intro.jpg'
import aboutValuesImage from '../assets/images/about/about-values.jpg'
import aboutCtaImage from '../assets/images/about/about-cta.jpg'
import aboutMissionImage from '../assets/images/about/about-mission.jpg'
import aboutVisionImage from '../assets/images/about/about-vision.jpg'

const values = [
  {
    number: '01',
    title: 'Careful preparation',
    description:
      'Understanding the space, its requirements and the right materials before work begins.',
  },
  {
    number: '02',
    title: 'Clear communication',
    description:
      'Keeping expectations, decisions and progress aligned throughout the work.',
  },
  {
    number: '03',
    title: 'Attention to detail',
    description:
      'Considering every surface, connection and finishing touch with care.',
  },
]

// ========================================
// MISSION & VISION CONTENT
// ========================================

const missionVision = [
  {
    number: '01',
    label: 'Our Mission',
    heading: 'Improve the places people use',
    highlight: 'every day.',

    paragraphs: [
      'To improve the places people use every day through careful preparation, suitable materials and work that meets the agreed scope.',

      'That can mean preparing a wall properly before painting, coordinating joinery with the rest of a fit-out, or reviewing the source of dampness before specifying a repair.',
    ],

    image: aboutMissionImage,
    imageAlt:
      'Contemporary residential interior with natural materials and generous daylight',

    caption: 'Our purpose',
    reverse: false,
  },

  {
    number: '02',
    label: 'Our Vision',
    heading: 'Make quality the expectation at',
    highlight: 'every stage.',

    paragraphs: [
      'To make quality the expectation at every stage of a project, from the first site visit to the final finish and ongoing care.',

      'We want the work to be practical to live with and maintain. Seeing a finish in the room, understanding what it needs to stay in good condition, and reviewing the result at handover all help.',
    ],

    image: aboutVisionImage,
    imageAlt:
      'Contemporary architectural residence featuring timber, glass and carefully considered exterior finishes',

    caption: 'Our direction',
    reverse: true,
  },
]

export default function About() {
  const reduceMotion = useReducedMotion()


// ========================================
// ABOUT HERO — PARALLAX ANIMATION
// ========================================

const heroRef = useRef<HTMLElement>(null)

const { scrollYProgress: heroScrollProgress } = useScroll({
  target: heroRef,
  offset: ['start start', 'end start'],
})

const heroImageY = useTransform(
  heroScrollProgress,
  [0, 1],
  ['0%', '12%']
)




// ========================================
// CONSULTATION CTA — PARALLAX ANIMATION
// ========================================

const ctaRef = useRef<HTMLElement>(null)

const { scrollYProgress } = useScroll({
  target: ctaRef,
  offset: ['start end', 'end start'],
})

const ctaImageY = useTransform(
  scrollYProgress,
  [0, 1],
  ['-8%', '8%']
)


  return (
    <>

      
{/* ========================================
    01 — ABOUT HERO
======================================== */}

<section
  ref={heroRef}
  className="page-hero border-b border-ink/15 bg-linen"
>

  {/* ========================================
      ARCHITECTURAL BACKGROUND IMAGE
  ======================================== */}

  <motion.div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-x-0
      -top-[15%] bottom-0
      -z-30
    "
    style={{
      y: reduceMotion ? 0 : heroImageY,
    }}
  >

    <motion.img
      src={aboutHeroImage}
      alt=""
      fetchPriority="high"
      initial={
        reduceMotion
          ? false
          : {
              scale: 1.07,
              opacity: 0,
            }
      }
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 1.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        h-full w-full
        object-cover
        object-[65%_center]
        lg:object-center
      "
    />

  </motion.div>


  {/* Shared hero gradients */}
  <div aria-hidden="true" className="page-hero-overlay" />
  <div aria-hidden="true" className="page-hero-navbar-overlay" />


  {/* ========================================
      HERO CONTENT
  ======================================== */}

  <div className="site-container page-hero-content">

    <div className="relative max-w-5xl">

      {/* ========================================
          SECTION LABEL
      ======================================== */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 15 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mb-4 flex items-center gap-3
          text-[10px] font-semibold
          uppercase tracking-[0.25em]
          text-ink
        "
      >

        <span
          aria-hidden="true"
          className="h-px w-8 bg-ink"
        />

        About IQ - Innovation Quality

      </motion.div>


      {/* ========================================
          MAIN HERO HEADING
      ======================================== */}

      <h1
        className="
          page-hero-title
          text-ink
        "
      >

        {/* First line */}

        <span className="block overflow-hidden pb-1">

          <motion.span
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
              delay: reduceMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block"
          >
            Work done
          </motion.span>

        </span>


        {/* Second line */}

        <span className="block overflow-hidden pb-1">

          <motion.span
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
              delay: reduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block italic text-ink"
          >
            with care.
          </motion.span>

        </span>

      </h1>


      {/* ========================================
          HERO DESCRIPTION
      ======================================== */}

      <motion.p
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 25 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          delay: reduceMotion ? 0 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mt-4 max-w-lg
          text-sm font-medium leading-[1.9]
          text-ink
          md:text-base
        "
      >
        Construction, finishing and maintenance
        services for new and existing spaces.
      </motion.p>

    </div>

  {/* ========================================
      SCROLL TO EXPLORE INDICATOR
  ======================================== */}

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
      delay: reduceMotion ? 0 : 1,
    }}
    className="relative z-10 mt-5"
  >

      <a
        href="#about-introduction"
        className="
          group inline-flex
          items-center gap-3
          text-[10px] font-semibold
          uppercase tracking-[0.2em]
          text-ink
          transition-colors duration-300
          hover:text-ink
        "
      >

        <span
          className="
            flex size-10
            items-center justify-center
            rounded-full
            border border-ink/60
            transition-colors duration-500
            group-hover:border-ink
            group-hover:bg-ink
            group-hover:text-paper
          "
        >

          <motion.span
            className="flex"
            animate={
              reduceMotion
                ? { y: 0 }
                : { y: [0, 4, 0] }
            }
            transition={{
              duration: 1.8,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >

            <ArrowDown
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </motion.span>

        </span>

        Scroll to explore

      </a>

  </motion.div>

  </div>

</section>



      {/* 02 — COMPANY INTRODUCTION */}

<section
  id="about-introduction"
  className="overflow-hidden bg-paper py-16 md:py-24 lg:py-32"
>
        <div className="site-container">

          <div
            className="
              grid grid-cols-1
              items-center gap-12
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-16 xl:gap-20
            "
          >

            {/* ========================================
                LEFT SIDE — COMPANY CONTENT
            ======================================== */}

            <div className="min-w-0">

              {/* Section label */}

              <Reveal distance={15}>
                <div
                  className="
                    mb-6 flex items-center gap-3
                    text-[10px] font-semibold uppercase
                    tracking-[0.25em] text-muted
                  "
                >
                  <span className="h-px w-8 bg-muted" />

                  01 / About IQ
                </div>
              </Reveal>


              {/* Main heading */}

              <Reveal
                delay={0.1}
                duration={1.1}
                distance={40}
              >
                <h2
                  className="
                    font-heading
                    text-[clamp(2.8rem,5.3vw,6rem)]
                    leading-[1.04]
                    tracking-[-0.05em]
                    text-ink
                  "
                >
                  From building work

                  <span
                    className="
                      block italic text-muted
                    "
                  >
                    to the finishing touch.
                  </span>
                </h2>
              </Reveal>


              {/* Company description */}

              <Reveal
                delay={0.25}
                distance={25}
              >
                <p
                  className="
                    mt-7 max-w-xl
                    text-sm leading-[1.95]
                    text-muted
                    md:text-base
                  "
                >
                  IQ – Innovation Quality brings together
                  construction, civil works, painting,
                  decorative finishes and interiors. We
                  also help protect and maintain spaces
                  through waterproofing, metal coatings
                  and swimming pool care, and fit modular
                  kitchens and wardrobes around the way
                  you use them.
                </p>
              </Reveal>


              {/* Explore capabilities link */}

              <Reveal
                delay={0.4}
                distance={20}
              >
                <Link
                  to="/services"
                  className="
                    group relative mt-8
                    inline-flex items-center
                    gap-8 pb-3
                    text-sm font-semibold
                    text-ink
                  "
                >
                  Explore Our Capabilities

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="
                      transition-transform duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />

                  {/* Default underline */}

                  <span
                    className="
                      absolute bottom-0 left-0
                      h-px w-full bg-ink/30
                    "
                  />

                  {/* Animated underline */}

                  <span
                    className="
                      absolute bottom-0 left-0
                      h-px w-full
                      origin-left scale-x-0
                      bg-ink
                      transition-transform duration-500
                      group-hover:scale-x-100
                    "
                  />
                </Link>
              </Reveal>

            </div>


            {/* ========================================
                RIGHT SIDE — ARCHITECTURAL IMAGE
            ======================================== */}

            <figure className="min-w-0">

              <Reveal
                type="image"
                delay={0.15}
              >
                <div
                  className="
                    group relative
                    aspect-[5/4]
                    overflow-hidden
                    bg-linen
                  "
                >
                  <img
                    src={aboutIntroImage}
                    alt="Contemporary architectural interior overlooking an outdoor swimming pool"
                    loading="lazy"
                    decoding="async"
                    className="
                      h-full w-full object-cover
                      transition-transform duration-700
                      ease-out
                      motion-safe:group-hover:scale-[1.035]
                    "
                  />
                </div>
              </Reveal>

            </figure>

          </div>
        </div>
      </section>


      
{/* ========================================
    03 — OUR VALUES
======================================== */}

<section
  className="
    relative overflow-hidden
    bg-ink text-paper
    py-16 md:py-24 lg:py-28
  "
>
  <div className="site-container">

    {/* Section label */}

    <Reveal distance={15}>
      <div
        className="
          mb-7 flex items-center gap-3
          text-[10px] font-semibold uppercase
          tracking-[0.25em] text-paper
        "
      >
        <span className="h-px w-8 bg-paper" />

        What guides us
      </div>
    </Reveal>

    {/* Main two-column layout */}

    <div
      className="
        grid grid-cols-1
        items-start gap-12
        lg:grid-cols-2
        lg:gap-16 xl:gap-20
      "
    >

      {/* ========================================
          LEFT SIDE — VALUES CONTENT
      ======================================== */}

      <div className="min-w-0 order-1 lg:order-2">

        {/* Main heading */}

        <Reveal
          delay={0.1}
          duration={1.1}
          distance={35}
        >
          <h2
            className="
              font-heading
              text-[clamp(3rem,6vw,6.5rem)]
              leading-[1.05]
              tracking-[-0.05em]
              text-paper
            "
          >
            Our Values
          </h2>
        </Reveal>

        {/* Description */}

        <Reveal
          delay={0.2}
          distance={25}
        >
          <p
            className="
              mt-6 max-w-xl
              text-sm leading-[1.95]
              text-paper/90
              md:text-base
            "
          >
            We believe quality starts with careful
            preparation, clear communication and
            choosing materials suited to the job.
            We carry these values through from the
            first conversation to the final checks.
          </p>
        </Reveal>

        {/* ========================================
            VALUES LIST
        ======================================== */}

        <div className="mt-10 md:mt-12">

          {values.map((value, index) => (

            <Reveal
              key={value.number}
              delay={index * 0.12}
              distance={25}
            >

              <div
                className="
                  group relative
                  grid grid-cols-[40px_1fr]
                  gap-4
                  border-t border-paper/20
                  py-6 md:py-7
                  transition-colors duration-500
                  hover:border-stone
                "
              >

                {/* Value number */}

                <span
                  className="
                    pt-1 font-heading
                    text-xl text-stone
                    transition-colors duration-300
                    group-hover:text-paper
                  "
                >
                  {value.number}
                </span>

                {/* Value content */}

                <div
                  className="
                    transition-transform duration-500
                    motion-safe:group-hover:translate-x-2
                  "
                >

                  <h3
                    className="
                      font-heading
                      text-2xl md:text-3xl
                      leading-tight
                      tracking-[-0.025em]
                      text-paper
                    "
                  >
                    {value.title}
                  </h3>

                  <p
                    className="
                      mt-2 max-w-md
                      text-sm leading-[1.8]
                      text-stone
                    "
                  >
                    {value.description}
                  </p>

                </div>

                {/* Animated accent line */}

                <span
                  aria-hidden="true"
                  className="
                    absolute left-0 top-0
                    h-px w-full
                    origin-left scale-x-0
                    bg-stone
                    transition-transform duration-500
                    group-hover:scale-x-100
                  "
                />

              </div>

            </Reveal>

          ))}

          <div className="border-t border-paper/20" />

        </div>

      </div>

      {/* ========================================
          RIGHT SIDE — ARCHITECTURAL IMAGE
      ======================================== */}

      <figure
  className="
    min-w-0
    order-2 lg:order-1
    lg:mt-12
  "
>

        <Reveal
          type="image"
          delay={0.15}
        >

          <div
            className="
              group relative
              aspect-[4/3]
              overflow-hidden
              bg-muted
              lg:aspect-[4/5]
            "
          >

            <img
              src={aboutValuesImage}
              alt="Contemporary architectural interior with natural materials and refined finishes"
              loading="lazy"
              decoding="async"
              className="
                h-full w-full object-cover
                transition-transform
                duration-[1200ms] ease-out
                motion-safe:group-hover:scale-105
              "
            />

            {/* Subtle image overlay */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                bg-gradient-to-t
                from-ink/15 to-transparent
              "
            />

          </div>

        </Reveal>    

      </figure>

    </div>
  </div>
</section>


{/* ========================================
    MISSION & VISION
    ALTERNATING EDITORIAL LAYOUT
======================================== */}

<section
  className="
    relative isolate overflow-hidden
    bg-paper
    py-16 md:py-24 lg:py-32
  "
>

  {/* Subtle architectural background lines */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-0 -z-10
      hidden lg:block
    "
    style={{
      backgroundImage: `
        linear-gradient(
          90deg,
          transparent 49.95%,
          rgba(96,94,82,0.06) 50%,
          transparent 50.05%
        )
      `,
    }}
  />


  <div className="site-container">

    <div className="space-y-16 md:space-y-24 lg:space-y-32">

      {missionVision.map((item) => (

        <article
          key={item.number}
          className="
            relative grid grid-cols-1
            items-center
            lg:grid-cols-12
          "
        >

          {/* ========================================
              ARCHITECTURAL PHOTOGRAPH
          ======================================== */}

          <figure
            className={`
              relative min-w-0
              row-start-2
              lg:row-start-1
              ${
                item.reverse
                  ? 'lg:col-start-1 lg:col-end-9'
                  : 'lg:col-start-5 lg:col-end-13'
              }
            `}
          >

            <Reveal
              type="image"
              delay={0.1}
            >

              <div
                className="
                  group relative
                  aspect-[5/4]
                  overflow-hidden bg-linen
                  sm:aspect-[16/11]
                  lg:aspect-[5/4]
                "
              >

                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="
                    h-full w-full
                    object-cover object-center
                    transition-transform
                    duration-[1200ms]
                    ease-out
                    motion-safe:group-hover:scale-105
                  "
                />


                {/* Subtle photograph overlay */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-linear-to-t
                    from-ink/10
                    to-transparent
                  "
                />

              </div>

            </Reveal>


            {/* ========================================
                ARCHITECTURAL CORNER DETAILS
            ======================================== */}

            {/* Top outer corner */}

            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.85 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.45,
              }}
              className={`
                pointer-events-none
                absolute -top-3
                hidden size-12
                border-t border-stone
                lg:block
                ${
                  item.reverse
                    ? '-left-3 border-l'
                    : '-right-3 border-r'
                }
              `}
            />


            {/* Bottom outer corner */}

            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.85 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.6,
              }}
              className={`
                pointer-events-none
                absolute -bottom-3
                hidden size-12
                border-b border-stone
                lg:block
                ${
                  item.reverse
                    ? '-left-3 border-l'
                    : '-right-3 border-r'
                }
              `}
            />

          </figure>


          {/* ========================================
              OVERLAPPING EDITORIAL CONTENT
          ======================================== */}

          <div
            className={`
              relative z-10 min-w-0
              row-start-1
              lg:row-start-1
              ${
                item.reverse
                  ? 'lg:col-start-7 lg:col-end-13'
                  : 'lg:col-start-1 lg:col-end-7'
              }
            `}
          >

            <Reveal
              direction={
                item.reverse
                  ? 'left'
                  : 'right'
              }
              distance={35}
              delay={0.2}
              duration={1.1}
            >

              <div
                className="
                  relative isolate
                  overflow-hidden
                  border border-ink/5
                  bg-linen
                  px-6 py-9
                  sm:px-10 sm:py-12
                  lg:px-10 lg:py-14
                  xl:px-14 xl:py-16
                  2xl:px-16
                "
              >


                {/* ========================================
                    OVERSIZED DECORATIVE NUMBER
                ======================================== */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute -right-2 -top-5
                    -z-10 select-none
                    font-heading
                    text-[clamp(8rem,16vw,17rem)]
                    leading-none
                    tracking-[-0.08em]
                    text-stone/20
                    md:-top-8 md:right-2
                  "
                >

                  {item.number}

                </span>


                {/* Small editorial label */}

                <div
                  className="
                    mb-6 flex items-center gap-3
                    text-[10px] font-semibold
                    uppercase tracking-[0.25em]
                    text-muted
                    md:mb-8
                  "
                >

                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-muted"
                  />

                  {item.label}

                </div>


                {/* ========================================
                    MISSION / VISION HEADING
                ======================================== */}

                <h2
                  className="
                    font-heading
                    text-[clamp(2.5rem,4.5vw,5rem)]
                    leading-[1.06]
                    tracking-[-0.045em]
                    text-ink
                  "
                >

                  {item.heading}{' '}

                  <span className="italic text-muted">

                    {item.highlight}

                  </span>

                </h2>


                {/* ========================================
                    ORIGINAL REFERENCE PARAGRAPHS
                ======================================== */}

                <div
                  className="
                    mt-6 max-w-xl
                    space-y-4
                    text-sm leading-[1.9]
                    text-muted
                    md:mt-7 md:text-base
                  "
                >

                  {item.paragraphs.map(
                    (paragraph, index) => (

                      <p key={index}>

                        {paragraph}

                      </p>

                    )
                  )}

                </div>


                {/* ========================================
                    ANIMATED EDITORIAL DIVIDER
                ======================================== */}

                <div className="mt-8 md:mt-10">

                  <motion.div
                    aria-hidden="true"
                    initial={
                      reduceMotion
                        ? false
                        : { scaleX: 0 }
                    }
                    whileInView={{
                      scaleX: 1,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.5,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.2,
                      delay: reduceMotion ? 0 : 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      h-px w-full
                      origin-left
                      bg-ink/20
                    "
                  />


                  {/* Editorial caption */}

                  <div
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

                      {item.number} / {item.caption}

                    </span>


                    {/* Decorative architectural symbol */}

                    <svg
                      viewBox="0 0 32 32"
                      fill="none"
                      aria-hidden="true"
                      className="
                        size-7 shrink-0
                        text-muted
                      "
                    >

                      <path
                        d="M3 28V15L16 3L29 15V28"
                        stroke="currentColor"
                        strokeWidth="1"
                      />

                      <path
                        d="M9 28V17L16 10L23 17V28"
                        stroke="currentColor"
                        strokeWidth="1"
                      />

                      <path
                        d="M16 10V28"
                        stroke="currentColor"
                        strokeWidth="0.8"
                      />

                      <path
                        d="M3 28H29"
                        stroke="currentColor"
                        strokeWidth="1"
                      />

                    </svg>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        </article>

      ))}

    </div>

  </div>

</section>


      

{/* ========================================
    OUR CAPABILITIES
    HORIZONTAL SERVICE GALLERY
======================================== */}

<section

  className="
    relative overflow-hidden
    border-y border-ink/10
    bg-linen
    py-16 md:py-24 lg:py-28
  "

>

  <div className="site-container">

    {/* SECTION LABEL */}

    <Reveal distance={15}>

      <div

        className="
          mb-6 flex items-center gap-3
          text-[10px] font-semibold
          uppercase tracking-[0.25em]
          text-muted
        "

      >

        <span
          aria-hidden="true"
          className="h-px w-8 bg-muted"
        />

        Our Capabilities

      </div>

    </Reveal>


    {/* SECTION HEADING */}

    <Reveal
      delay={0.1}
      duration={1.1}
      distance={35}
    >

      <h2

        className="
          max-w-5xl
          font-heading
          text-[clamp(2.8rem,5.5vw,6rem)]
          leading-[1.06]
          tracking-[-0.045em]
          text-ink
        "

      >

        Build, finish,{' '}

        <span className="italic text-muted">

          and maintain.

        </span>

      </h2>

    </Reveal>


    {/* HORIZONTAL SERVICE GALLERY */}

    <div className="mt-10 md:mt-14 lg:mt-16">

      <ServiceGallery />

    </div>

  </div>

</section>




      
{/* ========================================
    05 — CONSULTATION CTA
======================================== */}

<section
  ref={ctaRef}
  className="
    relative isolate
    flex min-h-[520px]
    items-center justify-center
    overflow-hidden bg-ink
    py-20 md:min-h-[600px]
    lg:min-h-[680px]
  "
>

  {/* ========================================
      PARALLAX BACKGROUND IMAGE
  ======================================== */}

  <motion.div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute -inset-y-[12%]
      inset-x-0 -z-20
    "
    style={{
      y: reduceMotion ? 0 : ctaImageY,
    }}
  >

    <img
      src={aboutCtaImage}
      alt=""
      loading="lazy"
      decoding="async"
      className="
        h-full w-full
        object-cover object-center
      "
    />

  </motion.div>


  {/* ========================================
      DARK BACKGROUND OVERLAYS
  ======================================== */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-0 -z-10
      bg-ink/60
    "
  />

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-0 -z-10
      bg-linear-to-t
      from-ink/50
      via-transparent
      to-ink/20
    "
  />


  {/* ========================================
      CONSULTATION CONTENT
  ======================================== */}

  <div className="site-container">

    <div
      className="
        mx-auto flex max-w-5xl
        flex-col items-center
        text-center text-paper
      "
    >

      {/* Section label */}

      <Reveal
        distance={15}
        duration={0.8}
      >

        <div
          className="
            mb-7 flex items-center
            justify-center gap-3
            text-[10px] font-semibold
            uppercase tracking-[0.25em]
            text-paper
            md:gap-4
          "
        >

          <span
            aria-hidden="true"
            className="h-px w-5 bg-paper/70 md:w-8"
          />

          Start a Conversation

          <span
            aria-hidden="true"
            className="h-px w-5 bg-paper/70 md:w-8"
          />

        </div>

      </Reveal>


      {/* ========================================
          MAIN CTA HEADING
      ======================================== */}

      <Reveal
        delay={0.1}
        duration={1.2}
        distance={40}
      >

        <h2
          className="
            font-heading
            text-[clamp(3rem,7vw,7.5rem)]
            leading-[1.05]
            tracking-[-0.05em]
            text-paper
          "
        >

          What would you

          <span
            className="
              block italic
              text-paper
            "
          >
            like to transform?
          </span>

        </h2>

      </Reveal>


      {/* ========================================
          DESCRIPTION
      ======================================== */}

      <Reveal
        delay={0.25}
        distance={25}
      >

        <p
          className="
            mx-auto mt-7
            max-w-xl text-sm
            leading-[1.9]
            text-paper/90
            md:text-base
          "
        >
          Tell us what you're building,
          renewing or looking after.
        </p>

      </Reveal>


      {/* ========================================
          CTA BUTTONS
      ======================================== */}

      <Reveal
        delay={0.4}
        distance={25}
        className="w-full sm:w-auto"
      >

        <div
          className="
            mt-9 flex flex-col
            items-stretch justify-center
            gap-4
            sm:flex-row sm:items-center
            md:mt-11
          "
        >

          {/* ========================================
              PRIMARY BUTTON — CONSULTATION
          ======================================== */}

          <Link
            to="/enquiry"
            className="
              group inline-flex
              min-h-14 items-center
              justify-between gap-8
              border border-paper
              bg-paper px-7 py-4
              text-sm font-semibold
              text-ink
              transition-colors duration-500
              hover:border-stone
              hover:bg-stone
            "
          >

            Book a Consultation

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="
                transition-transform duration-500
                motion-safe:group-hover:-translate-y-1
                motion-safe:group-hover:translate-x-1
              "
            />

          </Link>


          {/* ========================================
              SECONDARY BUTTON — CONTACT
          ======================================== */}

          <Link
            to="/contact"
            className="
              group inline-flex
              min-h-14 items-center
              justify-between gap-8
              border border-paper/80
              bg-transparent px-7 py-4
              text-sm font-semibold
              text-paper
              transition-colors duration-500
              hover:border-paper
              hover:bg-paper
              hover:text-ink
            "
          >

            Contact Us

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="
                transition-transform duration-500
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


      <Footer />
    </>
  )
}
