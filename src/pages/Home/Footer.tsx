import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'

// ========================================
// FOOTER NAVIGATION
// ========================================

const exploreLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Our Services', path: '/services' },
  { name: 'Our Projects', path: '/projects' },
  { name: 'Our Process', path: '/our-process' },
  { name: 'Blogs & Insights', path: '/blogs' },
  { name: 'Contact Us', path: '/contact' },
]

const serviceLinks = [
  'Construction & Civil Works',
  'Painting & Decorative Finishes',
  'Interiors & Modular Solutions',
  'Waterproofing & Coatings',
  'Property & Pool Maintenance',
]

// Add the client's verified profile URLs here. Empty URLs remain disabled.
const socialLinks = [
  { name: 'Instagram', url: '', icon: 'instagram' },
  { name: 'Facebook', url: '', icon: 'facebook' },
  { name: 'LinkedIn', url: '', icon: 'linkedin' },
  { name: 'YouTube', url: '', icon: 'youtube' },
  { name: 'WhatsApp', url: '', icon: 'whatsapp' },
] as const

type SocialPlatform = (typeof socialLinks)[number]['icon']

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {platform === 'instagram' && <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/></>}
      {platform === 'facebook' && <path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.4a22 22 0 0 0-2.7-.2C12.6 2.2 10 3.9 10 7v2.5H7V13h3v9z"/>}
      {platform === 'linkedin' && <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10v7M11 17v-7m0 3a3 3 0 0 1 6 0v4"/><circle cx="7.5" cy="7" r="1" fill="currentColor" stroke="none"/></>}
      {platform === 'youtube' && <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></>}
      {platform === 'whatsapp' && <><path d="M21 11.7a9 9 0 0 1-13.5 7.8L3 21l1.5-4.5A9 9 0 1 1 21 11.7Z"/><path fill="currentColor" stroke="none" d="M8.1 7.1c-.5 0-1.2.7-1.2 1.8 0 2.9 3.6 6.8 6.8 7.6 1.5.4 2.7-.5 2.9-1.4.1-.4-.1-.6-.5-.8l-2-1c-.4-.2-.6 0-.9.4l-.6.7c-1.8-.7-3-1.9-3.7-3.6l.7-.8c.2-.2.2-.5.1-.8l-.9-2c-.1-.2-.4-.2-.7-.1Z"/></>}
    </svg>
  )
}

function FooterSocials() {
  const reduceMotion = useReducedMotion()
  const iconClass = 'group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink focus-visible:bg-paper focus-visible:text-ink'

  return (
    <div className="mt-7">
      <h3 className="mb-3 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-stone">Follow us</h3>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Social media">
        {socialLinks.map(({ name, url, icon }, index) => (
          <motion.div
            key={name}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.09 }}
          >
            {url ? (
              <motion.a href={url} target="_blank" rel="noopener noreferrer"
                aria-label={`${name} (opens in a new tab)`} title={name}
                className={iconClass}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.08 }}
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}>
                <SocialIcon platform={icon} />
              </motion.a>
            ) : (
              <motion.span role="img" aria-label={`${name} — profile link coming soon`}
                title={`${name} — coming soon`} className={iconClass}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}>
                <SocialIcon platform={icon} />
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ========================================
// FOOTER COMPONENT
// ========================================

// Decorative architectural elevation — independent of footer navigation.
function FooterBlueprint() {
  const reduceMotion = useReducedMotion()
  const outlines = Array.from({ length: 9 }, (_, i) => {
    const x = 810 + i * 48
    const y = 180 + i * 12
    return `M${x} 480 V${y} L${x + 230} ${y - 145} V480`
  })
  const paths = [
    ...outlines,
    'M0 480 L310 170 L620 480',
    'M0 450 L310 140 L650 480',
    'M310 140 V480',
    'M90 480 V360 L310 140',
    'M720 480 V290 L1030 90 L1340 290 V480',
  ]

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-stone"
        fill="none"
        stroke="currentColor"
        focusable="false"
      >
        <g opacity="0.12" strokeWidth="1">
          {paths.map((d, index) => (
            <motion.path
              key={d}
              d={d}
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reduceMotion ? 0 : 1.8, delay: reduceMotion ? 0 : index * 0.065, ease: 'easeOut' }}
            />
          ))}
        </g>
        <motion.g
          strokeWidth="0.7"
          strokeDasharray="4 9"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 0.07 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduceMotion ? 0 : 1.2 }}
        >
          <path d="M0 120H1440 M0 300H1440 M0 420H1440 M310 0V480 M1030 0V480" />
        </motion.g>
      </svg>
      <div className="absolute inset-0 bg-linear-to-r from-ink/75 via-ink/35 to-transparent" />
    </div>
  )
}

export default function Footer() {
  const reduceMotion = useReducedMotion()
  const contentRef = useRef<HTMLDivElement>(null)

  const contentVisible = useInView(contentRef, {
    once: true,
    amount: 'some',
  })

  // Reusable animation settings
  const reveal = (
    visible: boolean,
    delay = 0
  ) => ({
    initial: false as const,

    animate: {
      opacity: reduceMotion || visible ? 1 : 0.65,
      y: reduceMotion || visible ? 0 : 25,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.9,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  })

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-paper">
      <FooterBlueprint />

      <div className="site-container relative z-10">

        {/* ========================================
            02 — MAIN FOOTER CONTENT
        ======================================== */}

        <div
          ref={contentRef}
          className="
            grid grid-cols-1 gap-8 py-10
            sm:grid-cols-2
            lg:grid-cols-4 lg:gap-10
          "
        >

          {/* ========================================
              BRAND INFORMATION
          ======================================== */}

          <motion.div
            {...reveal(contentVisible)}
          >

            <Link
              to="/"
              aria-label="Innovation Quality home"
              className="
                inline-flex items-center
                gap-3 text-paper
              "
            >

              {/* Logo */}

              <svg
                width="38"
                height="38"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 12L20 3L37 12L20 21L3 12Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />

                <path
                  d="M3 19L20 28L37 19"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />

                <path
                  d="M3 26L20 35L37 26"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>

              <div className="flex flex-col">

                <span className="
                  text-2xl font-bold
                  leading-none tracking-[0.18em]
                ">
                  IQ
                </span>

                <span className="
                  mt-1 text-[8px] font-semibold
                  tracking-[0.18em] text-stone
                ">
                  INNOVATION QUALITY
                </span>

              </div>
            </Link>

            <p className="
              mt-6 max-w-xs text-sm
              leading-[1.9] text-stone
            ">
              Construction, finishing and maintenance
              services for new and existing spaces.
            </p>

            <p className="
              mt-4 font-heading text-xl
              italic text-paper
            ">
              Work done with care.
            </p>


          </motion.div>

          {/* ========================================
              EXPLORE
          ======================================== */}

          <motion.div
            {...reveal(contentVisible, 0.1)}
          >

            <h3 className="
              mb-4 font-body text-[11px]
              font-bold uppercase
              tracking-[0.2em] text-paper
            ">
              Explore
            </h3>

            <div className="
              flex flex-col items-start gap-3
            ">

              {exploreLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="
                    group inline-flex items-center
                    gap-2 text-sm text-stone
                    transition-colors duration-300
                    hover:text-paper
                  "
                >

                  <span className="
                    underline-offset-4
                    group-hover:underline
                  ">
                    {link.name}
                  </span>

                  <ArrowUpRight
                    size={12}
                    className="
                      -translate-x-1 opacity-0
                      transition-all duration-300
                      group-hover:translate-x-0
                      motion-reduce:transform-none motion-reduce:transition-none
                      group-hover:opacity-100
                    "
                  />

                </Link>
              ))}

            </div>
          </motion.div>

          {/* ========================================
              OUR EXPERTISE
          ======================================== */}

          <motion.div
            {...reveal(contentVisible, 0.2)}
          >

            <h3 className="
              mb-4 font-body text-[11px]
              font-bold uppercase
              tracking-[0.2em] text-paper
            ">
              Our Expertise
            </h3>

            <div className="
              flex flex-col items-start gap-3
            ">

              {serviceLinks.map((service) => (
                <Link
                  key={service}
                  to="/services"
                  className="
                    text-sm leading-relaxed
                    text-stone underline-offset-4
                    transition-colors duration-300
                    hover:text-paper hover:underline
                  "
                >
                  {service}
                </Link>
              ))}

            </div>
          </motion.div>

          {/* ========================================
              GET IN TOUCH
          ======================================== */}

          <motion.div
            {...reveal(contentVisible, 0.3)}
          >

            <h3 className="
              mb-4 font-body text-[11px]
              font-bold uppercase
              tracking-[0.2em] text-paper
            ">
              Get in Touch
            </h3>

            <p className="
              max-w-xs text-sm
              leading-[1.9] text-stone
            ">
              Have a project in mind? Let's discuss
              your requirements and explore what
              we can create together.
            </p>

            <Link
              to="/contact"
              className="
                group mt-6 inline-flex
                items-center gap-5
                border-b border-paper/40 pb-2
                text-sm font-semibold text-paper
                transition-colors hover:text-stone
              "
            >
              Contact Us

              <ArrowUpRight
                size={15}
                className="
                  transition-transform duration-300
                  motion-reduce:transform-none motion-reduce:transition-none
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />

            </Link>

            <FooterSocials />

          </motion.div>

        </div>

        {/* ========================================
            03 — COPYRIGHT BAR
        ======================================== */}

        <div className="
          flex flex-col gap-6
          border-t border-paper/15 py-5
          md:flex-row md:items-center
          md:justify-between
        ">

          <p className="text-xs text-stone">
            © {new Date().getFullYear()} IQ —
            Innovation Quality. All rights reserved.
          </p>

          <div className="
            flex flex-wrap items-center gap-6
          ">

            <Link
              to="/privacy-policy"
              className="
                text-xs text-stone
                transition-colors hover:text-paper
              "
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="
                text-xs text-stone
                transition-colors hover:text-paper
              "
            >
              Terms
            </Link>

            {/* Back to top */}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="
                group flex items-center gap-3
                text-xs text-stone
                transition-colors hover:text-paper
              "
            >
              Back to top

              <span className="
                flex size-10 items-center
                justify-center rounded-full
                border border-paper/25
                transition-all duration-300
                group-hover:bg-paper
                group-hover:text-ink
              ">
                <ArrowUp size={16} />
              </span>

            </button>

          </div>
        </div>

      </div>
    </footer>
  )
}