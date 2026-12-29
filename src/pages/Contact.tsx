
import { Link } from 'react-router'

import {
  ArrowUpRight,
  ArrowDown,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Camera,
  Globe,
  Navigation, 
  Building2,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'framer-motion'

import consultationImage from '../assets/ctaBackground.png'
import Reveal from '../components/Reveal'

import contactHeroImage
  from '../assets/images/contact/contact-hero.jpg'

import contactInteriorImage
  from '../assets/images/contact/contact-interior.jpg'


// ========================================
// COMPANY CONTACT CONFIGURATION
// ========================================

// Replace these empty values once the
// client confirms the official details.

const contactConfig = {
  phone: '',
  email: '',
  whatsapp: '',
  address: '',
  businessHours: '',

  // Google Maps configuration
  mapEmbedUrl: '',
  directionsUrl: '',

  // Official social media links
  instagram: '',
  facebook: '',
  linkedin: '',
}


// ========================================
// CONTACT INFORMATION
// ========================================

const contactDetails = [
  {
    number: '01',
    icon: Phone,
    title: 'Give us a call',
    description: 'Speak with us about your requirements.',
    value:
      contactConfig.phone ||
      'Phone number pending',
    href: contactConfig.phone
      ? `tel:${contactConfig.phone.replace(/[\s()-]/g, '')}`
      : '',
  },
  {
    number: '02',
    icon: Mail,
    title: 'Write to us',
    description: 'Share your questions or project details.',
    value:
      contactConfig.email ||
      'Email address pending',
    href: contactConfig.email
      ? `mailto:${contactConfig.email}`
      : '',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Chat with us',
    description: 'Connect with us through WhatsApp.',
    value: contactConfig.whatsapp
      ? 'Start a conversation'
      : 'WhatsApp details pending',
    href: contactConfig.whatsapp
      ? `https://wa.me/${contactConfig.whatsapp.replace(/\D/g, '')}`
      : '',
  },
  {
    number: '04',
    icon: MapPin,
    title: 'Visit us',
    description: 'Find our business location.',
    value:
      contactConfig.address ||
      'Business address pending',
    href: contactConfig.directionsUrl,
  },
  {
    number: '05',
    icon: Clock,
    title: 'Business hours',
    description: 'Know when to reach our team.',
    value:
      contactConfig.businessHours ||
      'To be confirmed',
    href: '',
  },
]


// ========================================
// SOCIAL MEDIA CONFIGURATION
// ========================================

const socialLinks = [
  {
    number: '01',
    name: 'Instagram',
    description: 'Discover our spaces and ideas.',
    icon: Camera,
    href: contactConfig.instagram,
  },
  {
    number: '02',
    name: 'Facebook',
    description: 'Follow our latest updates.',
    icon: Globe,
    href: contactConfig.facebook,
  },
  {
    number: '03',
    name: 'LinkedIn',
    description: 'Connect with us professionally.',
    icon: Building2,
    href: contactConfig.linkedin,
  },
  {
    number: '04',
    name: 'WhatsApp',
    description: 'Start a direct conversation.',
    icon: MessageCircle,
    href: contactConfig.whatsapp
      ? `https://wa.me/${contactConfig.whatsapp.replace(/\D/g, '')}`
      : '',
  },
]


// ========================================
// MAIN CONTACT PAGE
// ========================================

export default function Contact() {

  const reduceMotion = useReducedMotion()


  // ========================================
  // HERO ANIMATION CONFIGURATION
  // ========================================

  function heroTransition(delay = 0) {
    return {
      duration: reduceMotion ? 0 : 1.1,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    }
  }


  return (
    <>

      {/* ========================================
          01 — CONTACT HERO
          THE CONVERSATION
      ======================================== */}

      <section
        className="
          page-hero relative isolate flex min-h-[var(--hero-height,55svh)]
          items-center overflow-hidden
          border-b border-ink/15 bg-linen
          pt-[var(--header-height)]
        "
      >

        {/* Architectural conversation photograph */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 -z-30
            overflow-hidden
          "
        >

          <motion.img
            src={contactHeroImage}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 1.06 }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              h-full w-full object-cover
              object-[70%_center]
              md:object-[right_center]
            "
          />

        </div>


        {/* Shared hero gradients */}
        <div aria-hidden="true" className="page-hero-overlay" />
        <div aria-hidden="true" className="page-hero-navbar-overlay" />


        {/* Hero content */}

        <div className="site-container page-hero-content relative z-10">

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(0.1)}
            className="
              mb-4 flex items-center gap-3
              text-[10px] font-semibold
              uppercase tracking-[0.25em]
              text-ink
            "
          >

            <span className="h-px w-8 bg-ink" />

            Contact

          </motion.div>


          {/* Original reference heading */}

          <div className="overflow-hidden pb-2">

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
              transition={heroTransition(0.2)}
              className="
                page-hero-title
                text-ink
              "
            >

              Let's{' '}

              <span className="italic text-ink">
                talk.
              </span>

            </motion.h1>

          </div>


          {/* Original reference description */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(0.5)}
            className="
              mt-4 max-w-xl
              text-sm font-medium leading-[1.9]
              text-ink md:text-base
            "
          >

            Get in touch to talk about a project
            or ask about an IQ service.

          </motion.p>


          {/* Scroll to contact information */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition(0.7)}
          >

            <a
              href="#contact-details"
              className="
                group mt-5 inline-flex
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
                  flex size-10 items-center
                  justify-center rounded-full
                  border border-ink/60
                  transition-colors duration-500
                  group-hover:bg-ink
                  group-hover:text-paper
                "
              >

                <ArrowDown
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-y-0.5
                  "
                />

              </span>

              Get in touch

            </a>

          </motion.div>

        </div>

      </section>


      {/* ========================================
          02 — CONTACT INFORMATION
      ======================================== */}

      <section
        id="contact-details"
        className="
          overflow-hidden bg-paper
          py-16 md:py-24 lg:py-28
        "
      >

        <div className="site-container">

          <div
            className="
              grid grid-cols-1 items-start
              gap-14
              lg:grid-cols-[0.9fr_1.1fr]
              lg:gap-16 xl:gap-24
            "
          >


            {/* LEFT — Editorial introduction */}

            <div className="min-w-0">

              <Reveal distance={15}>

                <div
                  className="
                    mb-6 flex items-center gap-3
                    text-[10px] font-semibold
                    uppercase tracking-[0.25em]
                    text-muted
                  "
                >

                  <span className="h-px w-8 bg-muted" />

                  Get in touch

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
                    text-[clamp(2.8rem,5vw,5.5rem)]
                    leading-[1.06]
                    tracking-[-0.045em]
                    text-ink
                  "
                >

                  Good things begin with

                  <span className="block italic text-muted">
                    a conversation.
                  </span>

                </h2>

              </Reveal>


              <Reveal delay={0.2}>

                <p
                  className="
                    mt-6 max-w-lg
                    text-sm leading-[1.95]
                    text-muted md:text-base
                  "
                >

                  Whether you have a question,
                  an idea or a project in mind,
                  we'd love to hear from you.

                </p>

              </Reveal>


              {/* Supporting architectural photograph */}

              <figure className="mt-8 md:mt-10">

                <Reveal
                  type="image"
                  delay={0.2}
                >

                  <div
                    className="
                      group relative
                      aspect-[4/3]
                      overflow-hidden bg-linen
                      lg:aspect-[4/5]
                    "
                  >

                    <img
                      src={contactInteriorImage}
                      alt="Contemporary architectural interior with natural materials and warm lighting"
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full w-full object-cover
                        transition-transform
                        duration-[1200ms]
                        ease-out
                        motion-safe:group-hover:scale-105
                      "
                    />

                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute inset-0
                        bg-linear-to-t
                        from-ink/60
                        via-transparent
                        to-transparent
                      "
                    />

                    <div
                      className="
                        absolute inset-x-0 bottom-0
                        p-6 text-paper md:p-8
                      "
                    >

                      <p
                        className="
                          mb-3 text-[10px]
                          uppercase tracking-[0.2em]
                          text-paper/90
                        "
                      >

                        Every conversation matters

                      </p>

                      <p
                        className="
                          font-heading
                          text-3xl leading-tight
                          md:text-4xl
                        "
                      >

                        Better spaces begin
                        with understanding.

                      </p>

                    </div>

                  </div>

                </Reveal>

                <figcaption
                  className="
                    mt-3 text-[11px]
                    leading-relaxed text-muted
                  "
                >

                  Architectural photography for illustration

                </figcaption>

              </figure>

            </div>


            {/* ========================================
                RIGHT — INTERACTIVE CONTACT ROWS
            ======================================== */}

            <div className="min-w-0 lg:pt-12">

              <Reveal distance={20}>

                <div
                  className="
                    mb-7 flex items-center
                    justify-between gap-4
                  "
                >

                  <h2
                    className="
                      font-heading text-3xl
                      tracking-[-0.035em]
                      text-ink md:text-4xl
                    "
                  >

                    Contact details

                  </h2>

                  <span
                    className="
                      text-[10px] font-semibold
                      uppercase tracking-[0.2em]
                      text-muted
                    "
                  >

                    IQ / Contact

                  </span>

                </div>

              </Reveal>


              {contactDetails.map((item, index) => {

                const Icon = item.icon

                const isExternal =
                  item.href.startsWith('https://')

                const content = (
                  <>

                    {/* Contact icon */}

                    <div
                      className={`
                        flex size-12 shrink-0
                        items-center justify-center
                        rounded-full border
                        border-ink/20
                        text-muted
                        transition-all duration-500
                        md:size-14
                        ${
                          item.href
                            ? 'group-hover:bg-ink group-hover:text-paper group-hover:border-ink'
                            : ''
                        }
                      `}
                    >

                      <Icon
                        size={21}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                    </div>


                    {/* Contact information */}

                    <div
                      className={`
                        min-w-0 flex-1
                        transition-transform duration-500
                        ${
                          item.href
                            ? 'motion-safe:group-hover:translate-x-1'
                            : ''
                        }
                      `}
                    >

                      <p
                        className="
                          mb-1 text-[10px]
                          uppercase tracking-[0.2em]
                          text-muted
                        "
                      >

                        {item.number}

                      </p>

                      <h3
                        className="
                          font-heading text-2xl
                          leading-tight text-ink
                          md:text-3xl
                        "
                      >

                        {item.title}

                      </h3>

                      <p
                        className="
                          mt-2 text-xs
                          leading-relaxed text-muted
                        "
                      >

                        {item.description}

                      </p>

                      <p
                        className="
                          mt-2 break-words
                          text-sm font-semibold
                          leading-relaxed text-ink
                        "
                      >

                        {item.value}

                      </p>

                    </div>


                    {/* Arrow only for active links */}

                    {item.href && (

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="
                          shrink-0 text-muted
                          transition-transform duration-500
                          motion-safe:group-hover:-translate-y-1
                          motion-safe:group-hover:translate-x-1
                        "
                      />

                    )}

                  </>
                )

                const rowClass = `
                  group relative flex
                  items-center gap-4
                  border-t border-ink/20
                  py-6 md:gap-6 md:py-7
                  transition-colors duration-500
                `

                return (

                  <Reveal
                    key={item.number}
                    delay={index * 0.1}
                    distance={25}
                  >

                    {item.href ? (

                      <a
                        href={item.href}
                        target={
                          isExternal
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          isExternal
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className={`
                          ${rowClass}
                          hover:border-ink
                        `}
                      >

                        {content}

                        <span
                          aria-hidden="true"
                          className="
                            absolute left-0 top-0
                            h-px w-full
                            origin-left scale-x-0
                            bg-ink
                            transition-transform duration-500
                            group-hover:scale-x-100
                          "
                        />

                      </a>

                    ) : (

                      <div className={rowClass}>

                        {content}

                      </div>

                    )}

                  </Reveal>

                )

              })}

              <div className="border-t border-ink/20" />


              {/* Consultation link */}

              <Reveal delay={0.15}>

                <Link
                  to="/enquiry"
                  className="
                    group relative mt-8
                    inline-flex items-center gap-8
                    pb-3 text-sm font-semibold
                    text-ink
                  "
                >

                  Book a Consultation

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:-translate-y-1
                      motion-safe:group-hover:translate-x-1
                    "
                  />

                  <span
                    className="
                      absolute bottom-0 left-0
                      h-px w-full bg-ink/30
                    "
                  />

                  <span
                    className="
                      absolute bottom-0 left-0
                      h-px w-full origin-left
                      scale-x-0 bg-ink
                      transition-transform duration-500
                      group-hover:scale-x-100
                    "
                  />

                </Link>

              </Reveal>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================
          03 — OUR LOCATION
      ======================================== */}

      <section
        className="
          overflow-hidden bg-linen
          border-y border-ink/10
          py-16 md:py-24 lg:py-28
        "
      >

        <div className="site-container">

          <Reveal distance={15}>

            <div
              className="
                mb-6 flex items-center gap-3
                text-[10px] font-semibold
                uppercase tracking-[0.25em]
                text-muted
              "
            >

              <span className="h-px w-8 bg-muted" />

              Our location

            </div>

          </Reveal>


          <Reveal
            delay={0.1}
            distance={35}
          >

            <h2
              className="
                font-heading
                text-[clamp(3rem,6vw,6.5rem)]
                leading-[1.05]
                tracking-[-0.05em]
                text-ink
              "
            >

              Find{' '}

              <span className="italic text-muted">
                us.
              </span>

            </h2>

          </Reveal>


          <div
            className="
              mt-10 grid grid-cols-1
              items-center gap-10
              lg:mt-14
              lg:grid-cols-[0.65fr_1.35fr]
              lg:gap-16
            "
          >


            {/* Location information */}

            <div className="min-w-0">

              <Reveal delay={0.15}>

                <div
                  className="
                    flex size-14 items-center
                    justify-center rounded-full
                    border border-ink/20
                    text-muted
                  "
                >

                  <MapPin
                    size={25}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                </div>

                <h3
                  className="
                    mt-6 font-heading
                    text-3xl leading-tight
                    tracking-[-0.035em]
                    text-ink md:text-4xl
                  "
                >

                  IQ — Innovation Quality

                </h3>

                <p
                  className="
                    mt-4 max-w-sm
                    whitespace-pre-line
                    text-sm leading-[1.9]
                    text-muted
                  "
                >

                  {contactConfig.address ||
                    'Business address to be confirmed.'}

                </p>

              </Reveal>


              <Reveal delay={0.25}>

                <div
                  className="
                    mt-7 border-t
                    border-ink/20 pt-6
                  "
                >

                  <div className="flex items-start gap-3">

                    <Clock
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-muted"
                    />

                    <div>

                      <p
                        className="
                          text-sm font-semibold text-ink
                        "
                      >

                        Business hours

                      </p>

                      <p
                        className="
                          mt-2 whitespace-pre-line
                          text-sm leading-relaxed text-muted
                        "
                      >

                        {contactConfig.businessHours ||
                          'To be confirmed.'}

                      </p>

                    </div>

                  </div>

                </div>

              </Reveal>


              <Reveal delay={0.35}>

                {contactConfig.directionsUrl ? (

                  <a
                    href={contactConfig.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group mt-8 inline-flex
                      items-center gap-6
                      border border-ink
                      bg-ink px-6 py-4
                      text-sm font-semibold text-paper
                      transition-colors duration-500
                      hover:bg-muted hover:border-muted
                    "
                  >

                    Get Directions

                    <Navigation
                      size={17}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:translate-x-1
                      "
                    />

                  </a>

                ) : (

                  <p
                    className="
                      mt-8 flex items-center gap-3
                      text-xs leading-relaxed text-muted
                    "
                  >

                    <Navigation
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                    Directions will be available
                    once our address is confirmed.

                  </p>

                )}

              </Reveal>

            </div>


            {/* ========================================
                MAP / ARCHITECTURAL PLACEHOLDER
            ======================================== */}

            <Reveal
              delay={0.2}
              distance={30}
              className="min-w-0"
            >

              <div
                className="
                  relative min-h-[340px]
                  overflow-hidden
                  border border-ink/15
                  bg-paper
                  md:min-h-[440px]
                "
              >

                {contactConfig.mapEmbedUrl ? (

                  <iframe
                    src={contactConfig.mapEmbedUrl}
                    title="IQ Innovation Quality business location"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="
                      absolute inset-0
                      h-full w-full border-0
                    "
                  />

                ) : (

                  <>

                    {/* Decorative grid */}

                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute inset-0
                      "
                      style={{
                        backgroundImage: `
                          linear-gradient(
                            rgba(96,94,82,0.07) 1px,
                            transparent 1px
                          ),
                          linear-gradient(
                            90deg,
                            rgba(96,94,82,0.07) 1px,
                            transparent 1px
                          )
                        `,
                        backgroundSize: '30px 30px',
                      }}
                    />


                    {/* Abstract map illustration */}

                    <svg
                      viewBox="0 0 700 440"
                      preserveAspectRatio="xMidYMid slice"
                      fill="none"
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute inset-0
                        h-full w-full
                        text-muted opacity-20
                      "
                    >

                      <g
                        fill="currentColor"
                        opacity="0.16"
                      >

                        <path d="M20 20H170V100H20Z" />

                        <path d="M230 30H410V140H230Z" />

                        <path d="M480 20H680V120H480Z" />

                        <path d="M30 210H150V390H30Z" />

                        <path d="M220 300H420V420H220Z" />

                        <path d="M510 240H680V420H510Z" />

                      </g>

                      <g
                        stroke="currentColor"
                        strokeWidth="13"
                        opacity="0.35"
                      >

                        <path d="M-20 150L720 220" />

                        <path d="M190 -20L180 460" />

                        <path d="M460 -20L480 460" />

                        <path d="M-20 320L720 350" />

                      </g>

                      <g
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="6 8"
                      >

                        <path d="M0 80L700 110" />

                        <path d="M350 0V440" />

                        <path d="M0 270L700 290" />

                        <path d="M80 0L100 440" />

                        <path d="M600 0L620 440" />

                      </g>

                    </svg>


                    {/* Placeholder information */}

                    <div
                      className="
                        absolute inset-0
                        flex items-center justify-center
                        p-6
                      "
                    >

                      <div
                        className="
                          relative w-full max-w-xs
                          border border-ink/10
                          bg-paper/95
                          px-6 py-8
                          text-center
                          backdrop-blur-sm
                        "
                      >

                        <div
                          className="
                            mx-auto flex size-16
                            items-center justify-center
                            rounded-full
                            border border-ink/20
                            text-muted
                          "
                        >

                          <MapPin
                            size={30}
                            strokeWidth={1.2}
                            aria-hidden="true"
                          />

                        </div>

                        <p
                          className="
                            mt-5 text-[10px]
                            font-semibold uppercase
                            tracking-[0.2em] text-muted
                          "
                        >

                          Location map

                        </p>

                        <h3
                          className="
                            mt-3 font-heading
                            text-3xl text-ink
                          "
                        >

                          Coming soon

                        </h3>

                        <p
                          className="
                            mt-3 text-xs
                            leading-[1.8] text-muted
                          "
                        >

                          Our location map will be
                          available once the business
                          address is confirmed.

                        </p>

                      </div>

                    </div>


                    <span
                      className="
                        absolute bottom-4 left-4
                        text-[9px] uppercase
                        tracking-[0.15em]
                        text-muted
                      "
                    >

                      Illustrative map / No location shown

                    </span>

                  </>

                )}

              </div>

            </Reveal>

          </div>

        </div>

      </section>


      {/* ========================================
          04 — SOCIAL MEDIA
      ======================================== */}

      <section
        className="
          relative overflow-hidden
          bg-ink text-paper
          py-16 md:py-24 lg:py-28
        "
      >

        {/* Subtle decorative architectural lines */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-y-0 right-0
            hidden w-1/3 opacity-10
            lg:block
          "
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                135deg,
                transparent,
                transparent 45px,
                #AEB39D 45px,
                #AEB39D 46px
              )
            `,
            maskImage: `
              linear-gradient(
                90deg,
                transparent,
                black
              )
            `,
          }}
        />


        <div className="site-container relative">

          <div
            className="
              grid grid-cols-1
              items-start gap-12
              lg:grid-cols-[0.8fr_1.2fr]
              lg:gap-20
            "
          >


            {/* Social introduction */}

            <div className="min-w-0">

              <Reveal distance={15}>

                <div
                  className="
                    mb-6 flex items-center gap-3
                    text-[10px] font-semibold
                    uppercase tracking-[0.25em]
                    text-stone
                  "
                >

                  <span className="h-px w-8 bg-stone" />

                  Follow our journey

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
                    text-[clamp(3rem,6vw,6.5rem)]
                    leading-[1.05]
                    tracking-[-0.05em]
                    text-paper
                  "
                >

                  Stay

                  <span className="block italic text-stone">
                    connected.
                  </span>

                </h2>

              </Reveal>


              <Reveal delay={0.25}>

                <p
                  className="
                    mt-6 max-w-md
                    text-sm leading-[1.95]
                    text-stone md:text-base
                  "
                >

                  Explore our work, discover ideas
                  and follow what we're creating.

                </p>

              </Reveal>

            </div>


            {/* Social media rows */}

            <div className="min-w-0 lg:pt-4">

              {socialLinks.map((social, index) => {

                const Icon = social.icon

                const content = (
                  <>

                    <div
                      className={`
                        flex size-12 shrink-0
                        items-center justify-center
                        rounded-full
                        border border-paper/25
                        text-stone
                        transition-all duration-500
                        ${
                          social.href
                            ? 'group-hover:bg-paper group-hover:text-ink group-hover:border-paper'
                            : ''
                        }
                      `}
                    >

                      <Icon
                        size={21}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                    </div>


                    <div
                      className={`
                        min-w-0 flex-1
                        transition-transform duration-500
                        ${
                          social.href
                            ? 'motion-safe:group-hover:translate-x-2'
                            : ''
                        }
                      `}
                    >

                      <h3
                        className="
                          font-heading text-2xl
                          leading-tight
                          text-paper md:text-3xl
                        "
                      >

                        {social.name}

                      </h3>

                      <p
                        className="
                          mt-1 text-xs
                          leading-relaxed text-stone
                        "
                      >

                        {social.description}

                      </p>

                    </div>


                    {social.href ? (

                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="
                          shrink-0 text-stone
                          transition-transform duration-500
                          motion-safe:group-hover:-translate-y-1
                          motion-safe:group-hover:translate-x-1
                        "
                      />

                    ) : (

                      <span
                        className="
                          shrink-0 text-[9px]
                          uppercase tracking-[0.12em]
                          text-stone
                        "
                      >

                        Coming soon

                      </span>

                    )}

                  </>
                )

                const rowClass = `
                  group relative flex
                  items-center gap-4
                  border-t border-paper/20
                  py-6 md:gap-6 md:py-7
                  transition-colors duration-500
                `

                return (

                  <Reveal
                    key={social.number}
                    delay={index * 0.12}
                    distance={25}
                  >

                    {social.href ? (

                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
                          ${rowClass}
                          hover:border-stone
                        `}
                      >

                        {content}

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

                      </a>

                    ) : (

                      <div className={rowClass}>

                        {content}

                      </div>

                    )}

                  </Reveal>

                )

              })}

              <div className="border-t border-paper/20" />

            </div>

          </div>

        </div>

      </section>


      
{/* ========================================
    05 — CONSULTATION CTA
    ANIMATED ARCHITECTURAL ARCHES
======================================== */}

<section
  className="
    relative isolate overflow-hidden
    border-y border-paper/10
    bg-ink text-paper
    py-20 md:py-28 lg:py-36
  "
>

  {/* ========================================
      LEFT ARCHITECTURAL PATTERN
  ======================================== */}

  <motion.svg
    viewBox="0 0 420 540"
    fill="none"
    aria-hidden="true"
    focusable="false"
    initial={reduceMotion ? false : 'hidden'}
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    className="
      pointer-events-none
      absolute -bottom-24 -left-32
      -z-20
      h-[320px] w-[250px]
      text-stone opacity-25
      sm:h-[420px] sm:w-[330px]
      md:-left-28 md:opacity-45
      lg:-left-20 lg:h-[540px] lg:w-[420px]
      xl:-left-10
    "
  >

    {Array.from({ length: 12 }, (_, index) => {

      const inset = index * 12
      const radius = 190 - inset
      const left = 20 + inset
      const right = 400 - inset
      const top = 70 + inset

      return (

        <motion.path
          key={`left-arch-${index}`}
          d={`
            M ${left} 540
            V ${top + radius}
            A ${radius} ${radius}
              0 0 1
              ${right} ${top + radius}
            V 540
          `}
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          variants={{
            hidden: {
              pathLength: reduceMotion ? 1 : 0,
              opacity: reduceMotion ? 1 : 0,
            },
            visible: {
              pathLength: 1,
              opacity: 1,
            },
          }}
          transition={{
            duration: reduceMotion ? 0 : 2.2,
            delay: reduceMotion ? 0 : index * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

      )

    })}

  </motion.svg>


  {/* ========================================
      RIGHT ARCHITECTURAL PATTERN
  ======================================== */}

  <motion.svg
    viewBox="0 0 420 540"
    fill="none"
    aria-hidden="true"
    focusable="false"
    initial={reduceMotion ? false : 'hidden'}
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
    className="
      pointer-events-none
      absolute -right-32 -top-24
      -z-20 rotate-180
      h-[320px] w-[250px]
      text-stone opacity-25
      sm:h-[420px] sm:w-[330px]
      md:-right-28 md:opacity-45
      lg:-right-20 lg:h-[540px] lg:w-[420px]
      xl:-right-10
    "
  >

    {Array.from({ length: 12 }, (_, index) => {

      const inset = index * 12
      const radius = 190 - inset
      const left = 20 + inset
      const right = 400 - inset
      const top = 70 + inset

      return (

        <motion.path
          key={`right-arch-${index}`}
          d={`
            M ${left} 540
            V ${top + radius}
            A ${radius} ${radius}
              0 0 1
              ${right} ${top + radius}
            V 540
          `}
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          variants={{
            hidden: {
              pathLength: reduceMotion ? 1 : 0,
              opacity: reduceMotion ? 1 : 0,
            },
            visible: {
              pathLength: 1,
              opacity: 1,
            },
          }}
          transition={{
            duration: reduceMotion ? 0 : 2.2,
            delay: reduceMotion
              ? 0
              : 0.15 + index * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

      )

    })}

  </motion.svg>

  <img
    src={consultationImage}
    alt=""
    loading="lazy"
    className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
  />
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#171A14]/70" />


  {/* ========================================
      CTA CONTENT
  ======================================== */}

  <div
    className="
      site-container relative
      z-10 text-center
    "
  >

    {/* Section label */}

    <Reveal distance={15}>

      <div
        className="
          mb-7 flex items-center
          justify-center gap-3
          text-[9px] font-semibold
          uppercase tracking-[0.2em]
          text-paper/90
          sm:text-[10px]
          sm:tracking-[0.25em]
        "
      >

        <span
          className="
            h-px w-5 shrink-0
            bg-paper/80 sm:w-8
          "
        />

        Have something in mind?

        <span
          className="
            h-px w-5 shrink-0
            bg-paper/80 sm:w-8
          "
        />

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
          mx-auto max-w-5xl
          font-heading
          text-[clamp(2.8rem,7vw,7.5rem)]
          leading-[1.05]
          tracking-[-0.05em]
          text-paper
        "
      >

        Let's bring your

        <span
          className="
            block italic text-paper/90
          "
        >

          vision to life.

        </span>

      </h2>

    </Reveal>


    {/* Supporting description */}

    <Reveal
      delay={0.25}
      distance={20}
    >

      <p
        className="
          mx-auto mt-6 max-w-xl
          text-sm leading-[1.9]
          text-paper/90 md:text-base
        "
      >

        Tell us about your space,
        your ideas and what you'd
        like to achieve.

      </p>

    </Reveal>


    {/* ========================================
        CTA BUTTONS
    ======================================== */}

    <Reveal
      delay={0.4}
      distance={20}
    >

      <div
        className="
          mx-auto mt-9 flex
          max-w-xl flex-col
          items-center justify-center
          gap-4 sm:flex-row
        "
      >

        {/* Primary CTA */}

        <Link
          to="/enquiry"
          className="
            group inline-flex
            min-h-14 w-full
            items-center justify-between
            gap-8 border border-paper
            bg-paper px-6 py-4
            text-sm font-semibold
            text-ink
            transition-colors duration-500
            hover:border-paper
            hover:bg-paper/90
            sm:w-auto
          "
        >

          Book a Consultation

          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
            className="
              shrink-0
              transition-transform duration-500
              motion-safe:group-hover:-translate-y-1
              motion-safe:group-hover:translate-x-1
            "
          />

        </Link>


        {/* Secondary CTA */}

        <Link
          to="/services"
          className="
            group inline-flex
            min-h-14 w-full
            items-center justify-between
            gap-8 border border-paper/60
            bg-transparent px-6 py-4
            text-sm font-semibold
            text-paper
            transition-colors duration-500
            hover:border-paper
            hover:bg-paper
            hover:text-ink
            sm:w-auto
          "
        >

          Explore Services

          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
            className="
              shrink-0
              transition-transform duration-500
              motion-safe:group-hover:-translate-y-1
              motion-safe:group-hover:translate-x-1
            "
          />

        </Link>

      </div>

    </Reveal>

  </div>

</section>


    </>
  )
}
