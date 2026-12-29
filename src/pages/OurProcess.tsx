import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Footer from './Home/Footer'
import consultationImage from '../assets/ctaBackground.png'
import Reveal from '../components/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

// Accept WebP, JPG, JPEG and PNG without requiring every file to exist.
const processImages = import.meta.glob<string>(
  '../assets/images/process/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}',
  { eager: true, query: '?url', import: 'default' },
)

function getImage(name: string) {
  return Object.entries(processImages).find(([path]) =>
    path.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() === name,
  )?.[1]
}

const steps = [
  {
    id: 'consultation',
    title: 'Consultation',
    short: 'Understanding your requirements',
    intro:
      'Tell us what you want to change, where the work will happen and what budget and timeline you have in mind. We identify what needs a closer look on site.',
    description:
      'Every project begins with a conversation. We listen to your ideas, understand the existing space and discuss your priorities. Where required, a site assessment helps identify practical requirements and suitable solutions.',
    points: [
      'Initial discussion and requirement gathering',
      'Understanding design and functional preferences',
      'Site assessment, where required',
      'Discussion of budget and expected timeline',
      'Identification of suitable services and materials',
    ],
    outcome: 'Clearer project requirements and agreed next steps.',
    alt: 'A consultation involving architectural plans and material samples',
  },
  {
    id: 'planning',
    title: 'Planning',
    short: 'Creating a clear plan',
    intro:
      'We agree on the scope, materials, site requirements and sequence of work. Where useful, we review samples or layouts with you before execution.',
    description:
      'Once the requirements are understood, we translate them into a practical plan. The scope, material choices, work sequence and site requirements are discussed so everyone has a clearer understanding before work begins.',
    points: [
      'Defining the scope of work',
      'Material and finish selection',
      'Reviewing samples or layouts, where applicable',
      'Cost estimation and scheduling',
      'Planning site preparation and coordination',
    ],
    outcome: 'An agreed scope of work and a structured execution plan.',
    alt: 'Architectural drawings and samples used to plan a project',
  },
  {
    id: 'execution',
    title: 'Execution',
    short: 'Bringing the plan to life',
    intro:
      'The team carries out the agreed work, coordinates trades and checks preparation and finishes as the project progresses.',
    description:
      'During execution, attention is given to preparation, application and workmanship. The team coordinates the relevant activities and reviews progress. Changes or unexpected site conditions are discussed before additional work is undertaken.',
    points: [
      'Site preparation and material readiness',
      'Carrying out the agreed services',
      'Coordination of relevant trades and activities',
      'Workmanship and finish checks',
      'Progress communication and discussion of changes',
    ],
    outcome: 'Work carried out in line with the agreed project scope.',
    alt: 'Construction and renovation work in progress on site',
  },
  {
    id: 'completion',
    title: 'Completion',
    short: 'Reviewing the finished work',
    intro:
      'We review the completed work with you, check it against the agreed requirements and discuss any final adjustments.',
    description:
      'The final stage brings together the details that make a project complete. Finished surfaces, functionality and relevant workmanship are reviewed. Where applicable, we discuss care and maintenance to help you look after the completed space.',
    points: [
      'Final inspection of completed work',
      'Review against the agreed scope',
      'Discussion of any final adjustments',
      'Client walkthrough and handover',
      'Care and maintenance guidance, where applicable',
    ],
    outcome: 'A reviewed and handed-over project, ready for its intended use.',
    alt: 'A completed contemporary architectural interior',
  },
] as const

const serviceApproaches = [
  {
    title: 'Construction & Civil Works',
    description: 'Site conditions, structural requirements, work sequencing and coordination guide the approach to construction and civil projects.',
    path: '/services/construction',
  },
  {
    title: 'Painting & Surface Finishes',
    description: 'Surface preparation, material compatibility, colours, textures and application methods are considered before finishing begins.',
    path: '/services/interior-exterior-painting',
  },
  {
    title: 'Interiors & Modular Solutions',
    description: 'Space requirements, measurements, functionality, layouts and finish selections inform the planning and installation process.',
    path: '/services/modular-kitchens-wardrobes',
  },
  {
    title: 'Protection & Maintenance',
    description: 'Existing conditions, sources of deterioration and suitable protective or maintenance solutions shape the work required.',
    path: '/services/waterproofing',
  },
] as const

const commitments = [
  {
    title: 'Quality workmanship',
    description: 'Attention to preparation, materials, application and the finished result.',
  },
  {
    title: 'Clear communication',
    description: 'Keeping requirements, progress and proposed changes open for discussion.',
  },
  {
    title: 'Structured planning',
    description: 'Organising the scope and sequence before work moves forward.',
  },
  {
    title: 'Attention to detail',
    description: 'Considering both the appearance and practical performance of the finished work.',
  },
] as const

const faqs = [
  {
    question: 'How do I start a project with IQ?',
    answer: 'Submit an enquiry with your contact information, location and a brief description of the work you have in mind. This helps us understand your requirements and discuss the next steps.',
  },
  {
    question: 'Do I need a complete design before contacting you?',
    answer: 'No. You can approach us with an initial idea, reference photographs or a description of what you want to achieve. These can form the starting point for the consultation.',
  },
  {
    question: 'How long will my project take?',
    answer: 'The timeline depends on the scope, site conditions, material availability and type of service. An expected schedule can be discussed during planning once the requirements are understood.',
  },
  {
    question: 'Can I choose my own materials and finishes?',
    answer: 'Your material and finish preferences can be discussed during consultation and planning. Suitability, compatibility and availability should be considered before final selections are made.',
  },
  {
    question: 'Can IQ work on existing properties?',
    answer: 'IQ offers services relevant to new and existing properties, including civil works, painting, interior works, protective coatings and maintenance. The scope depends on an assessment of the property and the work required.',
  },
  {
    question: 'What if the requirements change during execution?',
    answer: 'Proposed changes should be discussed, including their impact on materials, cost and timeline, before proceeding with additional or revised work.',
  },
  {
    question: 'What happens after the work is completed?',
    answer: 'The finished work is reviewed against the agreed scope. Any final adjustments and applicable care or maintenance guidance can be discussed during the completion and handover stage.',
  },
] as const

function ProcessImage({ name, alt, className = '' }: {
  name: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const src = getImage(name)

  return (
    <div className={`relative overflow-hidden bg-linen ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 motion-safe:hover:scale-[1.035]"
        />
      ) : (
        <div role="img" aria-label={`${alt} — photograph unavailable`}
          className="flex h-full min-h-48 w-full items-center justify-center border border-stone/40 p-8 text-center text-sm text-muted">
          Photograph unavailable
        </div>
      )}
    </div>
  )
}

function ArchitecturalLines({ className = '' }: { className?: string }) {
  const reducedMotion = useReducedMotion()
  const paths = [
    'M 40 400 V 190 L 210 55 L 380 190 V 400',
    'M 95 400 V 209 L 210 118 L 325 209 V 400',
    'M 150 400 V 250 Q 210 140 270 250 V 400',
    'M 380 190 L 535 105 L 535 400',
    'M 210 55 L 365 15 L 535 105',
    'M 380 255 L 535 173 M 380 320 L 535 239',
    'M 15 400 H 555 M 15 420 H 555',
    'M 210 55 V 400 M 40 190 H 380',
  ]
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 570 440"
      fill="none" className={className}>
      <g stroke="currentColor" strokeWidth="1.1" vectorEffect="non-scaling-stroke">
        {paths.map((d, index) => (
          <motion.path key={d} d={d}
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reducedMotion ? { duration: 0 } : {
              duration: 1.65, delay: index * 0.09, ease,
            }}
          />
        ))}
      </g>
    </svg>
  )
}

function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] ${light ? 'text-stone' : 'text-muted'}`}>
      <span aria-hidden="true" className={`h-px w-8 shrink-0 ${light ? 'bg-stone' : 'bg-muted'}`} />
      {children}
    </p>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={className}>↗</span>
}

export default function OurProcess() {
  const reducedMotion = useReducedMotion()
  const processHeroImage = getImage('process-hero')

  const [activeStep, setActiveStep] = useState<string>(steps[0].id)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // Respect reduced-motion preferences even if global CSS enables smooth scrolling.
  useEffect(() => {
    if (!reducedMotion) return
    const root = document.documentElement
    const previous = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    return () => { root.style.scrollBehavior = previous }
  }, [reducedMotion])

  // Derive the active stage from the user's current scroll position.
  useEffect(() => {
    let frame = 0
    function update() {
      const marker = window.innerHeight * 0.42
      let current: string = steps[0].id
      for (const step of steps) {
        const element = document.getElementById(step.id)
        if (element && element.getBoundingClientRect().top <= marker) current = step.id
      }
      setActiveStep(current)
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <>
    <main className="bg-paper text-ink">
      {/* ========================================
    SECTION 01 — ARCHITECTURAL HERO
======================================== */}

<section className="page-hero bg-linen text-ink border-b border-stone/45">

  {/* BACKGROUND IMAGE */}

  {processHeroImage && (
    <motion.img
      src={processHeroImage}
      alt=""
      aria-hidden="true"
      fetchPriority="high"
      initial={
        reducedMotion
          ? false
          : { scale: 1.06, opacity: 0.7 }
      }
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 1.8,
        ease,
      }}
      className="page-hero-image -z-20"
    />
  )}

  {/* FOCUSED LINEN GRADIENT */}

  <div
    aria-hidden="true"
    className="
      absolute inset-0 -z-10
      bg-[linear-gradient(90deg,rgba(239,235,227,0.95)_0%,rgba(239,235,227,0.8)_40%,rgba(239,235,227,0.35)_100%)]
      md:bg-[linear-gradient(90deg,rgba(239,235,227,0.92)_0%,rgba(239,235,227,0.8)_20%,rgba(239,235,227,0.35)_45%,rgba(239,235,227,0.1)_60%,transparent_75%)]
    "
  />

  {/* NAVBAR VISIBILITY GRADIENT */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-x-0 top-0
      -z-10 h-[120px]
      bg-linear-to-b
      from-linen/65
      to-transparent
    "
  />

  {/* HERO CONTENT */}

  <div className="site-container page-hero-content">

    <motion.div
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.75,
        ease,
      }}
      className="max-w-4xl"
    >

      <SectionLabel>
        How we work
      </SectionLabel>

      <h1 className="page-hero-title mt-5">
        From consultation

        <br className="hidden sm:block" />{' '}

        <span className="italic text-muted">
          to completion.
        </span>
      </h1>

      <p
        className="
          mt-5 max-w-xl
          text-sm leading-relaxed
          text-muted sm:text-base
        "
      >
        See what to expect as we agree on the scope,
        plan the work, carry it out and review the
        result with you.
      </p>

    </motion.div>

  </div>

</section>

      {/* 02 — OUR APPROACH */}
      <section className="section-spacing">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal type="image">
            <ProcessImage name="approach" alt="Architecture and construction professionals discussing a project"
              className="aspect-[4/3] sm:aspect-[5/4]" />
          </Reveal>
          <Reveal distance={24}>
            <SectionLabel>Our approach</SectionLabel>
            <h2 className="editorial-heading mt-5">Good work begins with <span className="italic text-muted">a clear plan.</span></h2>
            <div className="mt-6 space-y-4 text-sm leading-[1.9] text-muted sm:text-base">
              <p>At IQ, we believe that successful projects begin with a clear understanding of your needs. Whether you are constructing a new space, renovating an existing property or improving its finishes, our approach brings together thoughtful planning, suitable materials and careful execution.</p>
              <p>From the initial discussion to the final review, the aim is to keep the work organised and aligned with your expectations. We consider the details that contribute to the appearance, functionality and durability of a space.</p>
            </div>
            <a href="#process-journey" className="mt-8 inline-flex items-center gap-3 border-b border-ink pb-2 text-sm font-bold">
              Discover our process <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 03 — INTERACTIVE PROCESS OVERVIEW */}
      <section id="process-journey" className="scroll-mt-6 border-y border-stone/45 bg-linen py-16 sm:py-20">
        <div className="site-container">
          <Reveal>
            <h2 className="editorial-heading text-center">Four steps. <span className="italic text-muted">One clear direction.</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-muted sm:text-base">
              Select a stage to explore what happens at each point of your project.
            </p>
          </Reveal>
          <nav aria-label="Project process stages" className="mt-12 grid grid-cols-1 gap-px border border-stone/50 bg-stone/50 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const active = activeStep === step.id
              return (
                <a key={step.id} href={`#${step.id}`}
                  aria-current={active ? 'step' : undefined}
                  className={`group relative flex min-h-44 flex-col justify-between overflow-hidden p-6 transition-colors duration-300 lg:p-7 ${active ? 'bg-ink text-paper' : 'bg-linen text-ink hover:bg-paper'}`}>
                  <div className={`flex items-center justify-between text-xs font-bold tracking-widest ${active ? 'text-stone' : 'text-muted'}`}>
                    <span>STEP {String(index + 1).padStart(2, '0')}</span>
                    <Arrow className="text-xl transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" />
                  </div>
                  <div className="mt-6">
                    <span className="block font-heading text-3xl">{step.title}</span>
                    <span className={`mt-2 block text-xs leading-relaxed ${active ? 'text-paper/80' : 'text-muted'}`}>{step.short}</span>
                  </div>
                  {active && <motion.span layoutId="process-active-indicator" transition={reducedMotion ? { duration: 0 } : { duration: 0.35, ease }}
                    className="absolute inset-x-0 bottom-0 h-1 bg-stone" />}
                </a>
              )
            })}
          </nav>
        </div>
      </section>

      {/* 04 — THE FOUR DETAILED STAGES */}
      <section className="section-spacing" aria-label="Detailed process">
        <div className="site-container">
          {steps.map((step, index) => (
            <article id={step.id} key={step.id}
              className={`scroll-mt-6 grid items-center gap-9 border-b border-stone/45 py-14 first:pt-0 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:py-20 xl:gap-24`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <Reveal distance={24}>
                  <SectionLabel>{`Step ${String(index + 1).padStart(2, '0')}`}</SectionLabel>
                  <h2 className="editorial-heading mt-4">{step.title}</h2>
                  <p className="mt-5 text-base font-semibold leading-[1.75] text-ink sm:text-lg">{step.intro}</p>
                  <p className="mt-4 text-sm leading-[1.9] text-muted sm:text-base">{step.description}</p>
                  <h3 className="mt-7 font-body text-sm font-bold">What this stage includes</h3>
                  <ul className="mt-3 space-y-2.5">
                    {step.points.map(point => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-stone" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 border-l-2 border-stone bg-linen px-5 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Stage outcome</p>
                    <p className="mt-2 text-sm font-semibold leading-relaxed">{step.outcome}</p>
                  </div>
                </Reveal>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <Reveal type="image">
                  <ProcessImage name={step.id} alt={step.alt} className="aspect-[4/3] lg:aspect-[5/4]" />
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 05 — SERVICE-SPECIFIC PROCESS */}
      <section className="section-spacing border-y border-stone/45 bg-linen">
        <div className="site-container">
          <Reveal>
            <div className="max-w-3xl">
              <SectionLabel>Built around your needs</SectionLabel>
              <h2 className="editorial-heading mt-5">Different services. <span className="italic text-muted">A tailored approach.</span></h2>
              <p className="mt-5 text-sm leading-[1.9] text-muted sm:text-base">
                The four stages provide a common framework, while the actual work is adapted to the needs of each service, property and project.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-px border border-stone/50 bg-stone/50 md:grid-cols-2">
            {serviceApproaches.map((service, index) => (
              <Reveal key={service.path} delay={index * 0.08} className="h-full">
                <Link to={service.path} className="group flex h-full min-h-48 flex-col justify-between bg-paper p-7 transition-colors hover:bg-linen sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-3xl leading-tight sm:text-4xl">{service.title}</h3>
                    <Arrow className="shrink-0 text-2xl transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" />
                  </div>
                  <p className="mt-5 max-w-lg text-sm leading-[1.8] text-muted">{service.description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — OUR COMMITMENT */}
      <section className="section-spacing bg-ink text-paper">
        <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionLabel light>Our commitment</SectionLabel>
            <h2 className="editorial-heading mt-5 text-paper">Care at <span className="italic text-stone">every stage.</span></h2>
            <p className="mt-6 max-w-md text-sm leading-[1.9] text-paper/80 sm:text-base">
              A considered process is about more than finishing the job. It is about understanding the requirements, communicating clearly and caring about the details along the way.
            </p>
          </Reveal>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {commitments.map((commitment, index) => (
              <Reveal key={commitment.title} delay={index * 0.08}>
                <div className="border-t border-stone/50 pt-5">
                  <h3 className="font-heading text-3xl text-paper">{commitment.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/80">{commitment.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — FAQ */}
      <section className="section-spacing">
        <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionLabel>Frequently asked questions</SectionLabel>
            <h2 className="editorial-heading mt-5">What you may <span className="italic text-muted">want to know.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.9] text-muted sm:text-base">
              A few answers to help you understand the process before getting started.
            </p>
          </Reveal>
          <Reveal>
            <div className="border-t border-stone/60">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.question} className="border-b border-stone/60">
                    <h3 className="font-body">
                      <button type="button" id={`process-faq-button-${index}`}
                        aria-expanded={isOpen} aria-controls={`process-faq-panel-${index}`}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-5 py-6 text-left text-sm font-semibold leading-relaxed sm:text-base">
                        {faq.question}
                        <motion.span aria-hidden="true" animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.25 }}
                          className="shrink-0 text-2xl font-normal leading-none text-muted">+</motion.span>
                      </button>
                    </h3>
                    <div id={`process-faq-panel-${index}`} aria-labelledby={`process-faq-button-${index}`} role="region">
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div key="answer"
                            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reducedMotion ? 0 : 0.3, ease }}
                            className="overflow-hidden">
                            <p className="pb-6 pr-6 text-sm leading-[1.9] text-muted">{faq.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 — CONSULTATION CTA */}
      <section className="relative isolate overflow-hidden border-t border-stone/50 bg-ink text-paper py-20 sm:py-28">
        <img
          src={consultationImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[#171A14]/70" />
        <ArchitecturalLines className="pointer-events-none absolute -bottom-16 -right-12 -z-10 h-auto w-[90%] max-w-[650px] text-paper/90 opacity-15 sm:w-[57%] lg:opacity-25" />
        <div className="site-container text-center">
          <Reveal>
            <h2 className="editorial-heading text-paper mx-auto max-w-4xl">Your vision. <span className="italic text-paper/90">Our next conversation.</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.9] text-paper/90 sm:text-base">
              Tell us what you have in mind. Let's explore the requirements, possibilities and next steps for your project.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/enquiry" className="group inline-flex min-h-12 w-full items-center justify-center gap-8 border border-paper bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper/90 sm:w-auto">
                Book a Consultation <Arrow className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </Link>
              <Link to="/services" className="inline-flex min-h-12 w-full items-center justify-center border border-paper/60 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink sm:w-auto">
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
    <Footer />
    </>
  )
}
