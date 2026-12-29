
import { useState, useRef } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router'

import {
  ArrowUpRight,
  ArrowDown,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'

import Footer from './Home/Footer'
import Reveal from '../components/Reveal'

import {
  submitEnquiry,
  isEnquiryDemoMode,
} from '../data/services/enquiryService'

import type {
  EnquiryPayload,
  EnquiryResponse,
} from '../data/services/enquiryService'

import enquiryInteriorImage
  from '../assets/images/enquiry/enquiry-interior.jpg'
import enquiryHeroImage
  from '../assets/images/enquiry/enquiry-hero.jpg'


// ========================================
// SERVICE OPTIONS
// ========================================

const services = [
  'Construction & civil works',
  'Painting & decorative finishes',
  'Interiors',
  'Waterproofing',
  'Metal coatings',
  'Swimming pool care',
  'Modular kitchen',
  'Modular wardrobe',
  'Other',
]


// ========================================
// CONSULTATION STEPS
// ========================================

const consultationSteps = [
  {
    number: '01',
    title: 'Understand your vision',
    description:
      'We begin by understanding your space, requirements and expectations.',
  },
  {
    number: '02',
    title: 'Explore suitable solutions',
    description:
      'We consider the services, materials and approaches suited to your project.',
  },
  {
    number: '03',
    title: 'Plan the next steps',
    description:
      'We discuss the scope and how your project can move forward.',
  },
]


// ========================================
// INITIAL FORM STATE
// ========================================

const initialForm: EnquiryPayload = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  location: '',
  budget: '',
  description: '',
  privacyAccepted: false,
}

type FieldName = keyof EnquiryPayload

type FormErrors = Partial<
  Record<FieldName, string>
>


// ========================================
// FORM VALIDATION
// ========================================

function validateForm(
  values: EnquiryPayload
): FormErrors {

  const errors: FormErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter a valid name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      values.email.trim()
    )
  ) {
    errors.email = 'Please enter a valid email address.'
  }

  // Phone number is optional.
  // Validate only when a number is entered.

  const phone = values.phone
    .trim()
    .replace(/[\s()-]/g, '')

  if (
    phone &&
    !/^(?:\+91|91|0)?[6-9]\d{9}$/.test(phone)
  ) {
    errors.phone =
      'Please enter a valid Indian mobile number.'
  }

  if (!services.includes(values.service)) {
    errors.service = 'Please select a service.'
  }

  if (!values.description.trim()) {
    errors.description =
      'Please tell us a little about your project.'
  }

  if (!values.privacyAccepted) {
    errors.privacyAccepted =
      'Please acknowledge the Privacy Policy.'
  }

  return errors
}


// ========================================
// ARCHITECTURAL BLUEPRINT COMPONENT
// ========================================

function ArchitecturalBlueprint() {

  const reduceMotion = useReducedMotion()

  const drawingPaths = [
    'M80 170 L280 45 L480 170',
    'M80 170 L80 320 L280 425 L480 320 L480 170',
    'M80 170 L280 275 L480 170',
    'M280 275 L280 425',
    'M280 45 L280 275',
    'M65 170 L65 155 L280 20 L495 155 L495 170',
    'M65 155 L280 265 L495 155',
    'M105 195 L250 270 L250 385 L105 310 Z',
    'M155 220 L155 335',
    'M205 245 L205 360',
    'M310 270 L455 195 L455 310 L310 385 Z',
    'M360 245 L360 360',
    'M410 220 L410 335',
    'M105 250 L250 325',
    'M310 325 L455 250',
  ]

  return (
    <svg
      viewBox="0 0 560 480"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >

      {/* Main architectural structure */}

      {drawingPaths.map((path, index) => (
        <motion.path
          key={index}
          d={path}
          stroke="currentColor"
          strokeWidth={1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={
            reduceMotion
              ? false
              : { pathLength: 0, opacity: 0 }
          }
          animate={{
            pathLength: 1,
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.8,
            delay: reduceMotion ? 0 : index * 0.1,
            ease: 'easeInOut',
          }}
        />
      ))}


      {/* Architectural dimension lines */}

      <motion.g
        initial={
          reduceMotion ? false : { opacity: 0 }
        }
        animate={{ opacity: 0.7 }}
        transition={{
          duration: reduceMotion ? 0 : 1,
          delay: reduceMotion ? 0 : 2.2,
        }}
        stroke="currentColor"
        strokeWidth={0.8}
      >

        <path
          d="M50 175 V320 M40 175 H60 M40 320 H60"
        />

        <path
          d="M65 345 L280 455 L495 345"
          strokeDasharray="4 5"
        />

        <path
          d="M65 335 V355 M495 335 V355"
        />

        <path
          d="M280 445 V465"
        />

        <circle cx="280" cy="275" r="5" />

        <path
          d="M15 170 H535"
          strokeDasharray="3 7"
          opacity="0.4"
        />

        <path
          d="M280 0 V480"
          strokeDasharray="3 7"
          opacity="0.4"
        />

      </motion.g>


      {/* Drawing annotations */}

      <motion.g
        initial={
          reduceMotion ? false : { opacity: 0 }
        }
        animate={{ opacity: 0.8 }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 2.5,
        }}
        fill="currentColor"
        fontSize="9"
        letterSpacing="2"
      >

        <text x="85" y="55">
          CONCEPT STUDY
        </text>

        <text x="355" y="445">
          IQ / 01
        </text>

      </motion.g>

    </svg>
  )
}


// ========================================
// INLINE FIELD ERROR
// ========================================

function FieldError({
  message,
  id,
}: {
  message?: string
  id: string
}) {

  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: -4 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -4 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
          className="
            mt-2 flex items-start gap-1.5
            text-xs leading-relaxed
            text-red-700
          "
        >
          <AlertCircle
            size={13}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />

          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}


// ========================================
// MAIN ENQUIRY PAGE
// ========================================

export default function Enquiry() {

  const reduceMotion = useReducedMotion()

  const formRef = useRef<HTMLFormElement>(null)

  const [formData, setFormData] =
    useState<EnquiryPayload>(initialForm)

  const [errors, setErrors] =
    useState<FormErrors>({})

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const [result, setResult] =
    useState<EnquiryResponse | null>(null)

  const [submitError, setSubmitError] =
    useState('')


  // ========================================
  // UPDATE FORM VALUES
  // ========================================

  function updateField<K extends FieldName>(
    field: K,
    value: EnquiryPayload[K]
  ) {

    const nextValues = {
      ...formData,
      [field]: value,
    }

    setFormData(nextValues)

    // Revalidate fields that already have errors.

    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: validateForm(nextValues)[field],
      }))
    }

    setSubmitError('')
    setResult(null)
  }


  // ========================================
  // VALIDATE ON BLUR
  // ========================================

  function handleBlur(field: FieldName) {

    const fieldError = validateForm(formData)[field]

    setErrors((previous) => ({
      ...previous,
      [field]: fieldError,
    }))
  }


  // ========================================
  // FORM SUBMISSION
  // ========================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault()

    if (isSubmitting) return

    setResult(null)
    setSubmitError('')

    const validationErrors =
      validateForm(formData)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {

      const firstInvalidField =
        Object.keys(validationErrors)[0]

      requestAnimationFrame(() => {
        const element =
          formRef.current?.querySelector<HTMLElement>(
            `[name="${firstInvalidField}"]`
          )

        element?.focus()
      })

      return
    }

    setIsSubmitting(true)

    try {

      const payload: EnquiryPayload = {
        ...formData,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone
          .trim()
          .replace(/[\s()-]/g, ''),
        location: formData.location.trim(),
        budget: formData.budget.trim(),
        description: formData.description.trim(),
      }

      const response =
        await submitEnquiry(payload)

      setResult(response)

      // Clear the form only after a confirmed
      // live submission. Retain demo drafts.

      if (response.mode === 'live') {
        setFormData({ ...initialForm })
        setErrors({})
      }

    } catch {

      setSubmitError(
        'We could not complete your enquiry. Please try again.'
      )

    } finally {

      setIsSubmitting(false)

    }
  }


  // ========================================
  // REUSABLE INPUT STYLES
  // ========================================

  const labelClass = `
    mb-2 block
    text-xs font-semibold
    leading-relaxed text-ink
  `

  function inputClass(field: FieldName) {

    return `
      w-full min-h-[52px]
      rounded-none border
      bg-paper px-4 py-3
      text-sm text-ink
      placeholder:text-muted/70
      outline-none
      transition-all duration-300
      focus:border-ink
      focus:ring-1 focus:ring-ink/20
      disabled:cursor-not-allowed
      disabled:opacity-60
      ${
        errors[field]
          ? 'border-red-700'
          : 'border-ink/25'
      }
    `
  }


  // ========================================
  // HERO ANIMATION CONFIGURATION
  // ========================================

  function heroTransition(delay = 0) {

    return {
      duration: reduceMotion ? 0 : 1,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    }
  }


  return (
    <>

      
{/* ========================================
    01 — ENQUIRY HERO
    BLUEPRINT MEETS REALITY
======================================== */}

<section
  className="
    page-hero border-b border-ink/15 bg-linen
  "
>

  {/* ========================================
      LAYER 01 — ARCHITECTURAL PHOTOGRAPH
  ======================================== */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute inset-0 -z-30
      overflow-hidden
    "
  >

    <motion.img
      src={enquiryHeroImage}
      alt=""
      loading="eager"
      fetchPriority="high"
      decoding="async"
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              scale: 1.06,
            }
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
        h-full w-full
        object-cover
        object-[70%_center]
        md:object-[right_center]
      "
    />

  </div>


  {/* ========================================
      LAYER 02 — LINEN GRADIENT
  ======================================== */}

  <div aria-hidden="true" className="page-hero-overlay" />
  <div aria-hidden="true" className="page-hero-navbar-overlay" />


  {/* ========================================
      LAYER 03 — ARCHITECTURAL GRID
  ======================================== */}

  <motion.div
    aria-hidden="true"
    initial={
      reduceMotion
        ? false
        : { opacity: 0 }
    }
    animate={{ opacity: 1 }}
    transition={{
      duration: reduceMotion ? 0 : 1.2,
      delay: reduceMotion ? 0 : 0.2,
    }}
    className="
      pointer-events-none
      absolute inset-0 -z-[15]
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
      backgroundSize: '36px 36px',
      maskImage: `
        linear-gradient(
          90deg,
          transparent 0%,
          rgba(0,0,0,0.25) 35%,
          black 100%
        )
      `,
      WebkitMaskImage: `
        linear-gradient(
          90deg,
          transparent 0%,
          rgba(0,0,0,0.25) 35%,
          black 100%
        )
      `,
    }}
  />


  {/* ========================================
      LAYER 04 — ANIMATED BLUEPRINT
  ======================================== */}

  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute -right-20
      top-[12%] -z-10
      h-[90%] w-[80%]
      text-ink opacity-10
      md:right-0
      md:w-[55%]
      md:opacity-35
      xl:right-[3%]
      xl:w-[45%]
      xl:opacity-45
    "
  >

    <ArchitecturalBlueprint />

  </div>


  {/* ========================================
      LAYER 05 — HERO CONTENT
  ======================================== */}

  <div className="site-container page-hero-content">

    {/* Section label */}

    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 15,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={heroTransition(0.1)}
      className="
        mb-4 flex items-center gap-3
        text-[10px] font-semibold
        uppercase tracking-[0.25em]
        text-ink
      "
    >

      <span className="h-px w-8 bg-ink" />

      Project Enquiry

    </motion.div>


    {/* ========================================
        MAIN HERO HEADING
    ======================================== */}

    <h1
      className="
        max-w-6xl
        page-hero-title
        text-ink
      "
    >

      {/* First heading line */}

      <span className="block overflow-hidden pb-1">

        <motion.span
          initial={
            reduceMotion
              ? false
              : {
                  y: '110%',
                  opacity: 0,
                }
          }
          animate={{
            y: '0%',
            opacity: 1,
          }}
          transition={heroTransition(0.2)}
          className="block"
        >

          Tell us what{' '}

          <span className="italic text-ink">
            you're
          </span>

        </motion.span>

      </span>


      {/* Second heading line */}

      <span className="block overflow-hidden pb-1">

        <motion.span
          initial={
            reduceMotion
              ? false
              : {
                  y: '110%',
                  opacity: 0,
                }
          }
          animate={{
            y: '0%',
            opacity: 1,
          }}
          transition={heroTransition(0.35)}
          className="block italic text-ink"
        >

          planning.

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
          : {
              opacity: 0,
              y: 20,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={heroTransition(0.55)}
      className="
        mt-4 max-w-xl
        text-sm font-medium leading-[1.9]
        text-ink md:text-base
      "
    >

      Share a few details about your site,
      scope and budget to prepare an enquiry.

    </motion.p>


    {/* ========================================
        SCROLL TO ENQUIRY FORM
    ======================================== */}

    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 15,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={heroTransition(0.75)}
    >

      <a
        href="#project-brief"
        className="
          group mt-5 inline-flex
          items-center gap-3
          text-[10px] font-semibold
          uppercase tracking-[0.2em]
          text-ink
          transition-colors duration-300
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

        Start your enquiry

      </a>

    </motion.div>

  </div>

</section>



      {/* ========================================
          02 — PROJECT CONSULTATION & FORM
      ======================================== */}

      <section
        id="project-brief"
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
              lg:grid-cols-[0.8fr_1.2fr]
              lg:gap-14 xl:gap-20
            "
          >


            {/* ========================================
                LEFT — CONSULTATION INTRODUCTION
            ======================================== */}

            <aside
              className="
                order-2 min-w-0
                lg:order-1
              "
            >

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

                  Let's get started

                </div>

              </Reveal>


              <Reveal
                delay={0.1}
                distance={30}
              >

                <h2
                  className="
                    font-heading
                    text-[clamp(2.5rem,4.3vw,4.8rem)]
                    leading-[1.06]
                    tracking-[-0.045em]
                    text-ink
                  "
                >

                  From your vision

                  <span className="block italic text-muted">
                    to the finishing touch.
                  </span>

                </h2>

              </Reveal>


              <Reveal delay={0.2}>

                <p
                  className="
                    mt-6 max-w-lg
                    text-sm leading-[1.9]
                    text-muted
                  "
                >
                  Whether you're building something new,
                  renewing an existing space or looking
                  after your property, tell us what you
                  have in mind.
                </p>

              </Reveal>


              {/* Architectural photograph */}

              <Reveal
                type="image"
                delay={0.2}
                className="mt-8"
              >

                <div
                  className="
                    group relative
                    aspect-[4/3]
                    overflow-hidden
                    bg-linen
                    lg:aspect-[4/5]
                  "
                >

                  <img
                    src={enquiryInteriorImage}
                    alt="
                      Contemporary architectural interior
                      with refined materials and finishes
                    "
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
                      absolute inset-0
                      bg-linear-to-t
                      from-ink/65
                      via-transparent
                      to-transparent
                    "
                  />

                  <div
                    className="
                      absolute inset-x-0 bottom-0
                      p-6 md:p-8
                      text-paper
                    "
                  >

                    <p
                      className="
                        mb-3 text-[10px]
                        uppercase tracking-[0.2em]
                        text-paper/90
                      "
                    >
                      Thoughtfully considered spaces
                    </p>

                    <p
                      className="
                        font-heading
                        text-3xl leading-tight
                        md:text-4xl
                      "
                    >
                      Every space starts
                      with an idea.
                    </p>

                  </div>

                </div>

              </Reveal>


              <p className="mt-3 text-[11px] text-muted">
                Architectural photography for illustration
              </p>


              {/* ========================================
                  WHAT HAPPENS NEXT
              ======================================== */}

              <div className="mt-10 md:mt-12">

                <Reveal distance={15}>

                  <p
                    className="
                      mb-5 text-[10px]
                      font-semibold uppercase
                      tracking-[0.25em]
                      text-muted
                    "
                  >
                    What happens next
                  </p>

                </Reveal>


                {consultationSteps.map((step, index) => (

                  <Reveal
                    key={step.number}
                    delay={index * 0.12}
                    distance={20}
                  >

                    <div
                      className="
                        group grid
                        grid-cols-[40px_1fr]
                        gap-4
                        border-t border-ink/20
                        py-5
                        transition-colors duration-500
                        hover:border-ink
                      "
                    >

                      <span
                        className="
                          font-heading text-2xl
                          text-muted
                        "
                      >
                        {step.number}
                      </span>

                      <div
                        className="
                          transition-transform
                          duration-500
                          motion-safe:group-hover:translate-x-1
                        "
                      >

                        <h3
                          className="
                            font-heading text-2xl
                            leading-tight text-ink
                          "
                        >
                          {step.title}
                        </h3>

                        <p
                          className="
                            mt-2 text-sm
                            leading-[1.8]
                            text-muted
                          "
                        >
                          {step.description}
                        </p>

                      </div>

                    </div>

                  </Reveal>

                ))}

                <div className="border-t border-ink/20" />

              </div>

            </aside>


            {/* ========================================
                RIGHT — ENQUIRY FORM
            ======================================== */}

            <div
              className="
                order-1 min-w-0
                lg:order-2
              "
            >

              <Reveal
                delay={0.15}
                duration={1}
                distance={30}
              >

                <div
                  className="
                    border border-ink/10
                    bg-linen
                    p-5 sm:p-8
                    lg:p-10 xl:p-12
                  "
                >

                  {/* Form heading */}

                  <div className="mb-8">

                    <div
                      className="
                        mb-4 flex items-center gap-3
                        text-[10px] font-semibold
                        uppercase tracking-[0.2em]
                        text-muted
                      "
                    >

                      <span className="h-px w-6 bg-muted" />

                      Your requirements

                    </div>

                    <h2
                      className="
                        font-heading
                        text-[clamp(2.4rem,4vw,4rem)]
                        leading-tight
                        tracking-[-0.04em]
                        text-ink
                      "
                    >
                      Your project brief
                    </h2>

                    <p
                      className="
                        mt-4 text-sm
                        leading-[1.85]
                        text-muted
                      "
                    >
                      Tell us a little about your
                      requirements so we can understand
                      what your project needs.
                    </p>

                  </div>


                  {/* Demo mode disclosure */}

                  {isEnquiryDemoMode && (

                    <div
                      className="
                        mb-7 flex items-start gap-3
                        border-l-2 border-muted
                        bg-paper/70
                        px-4 py-4
                      "
                    >

                      <AlertCircle
                        size={17}
                        strokeWidth={1.5}
                        className="
                          mt-0.5 shrink-0 text-muted
                        "
                        aria-hidden="true"
                      />

                      <div>

                        <p
                          className="
                            text-xs font-semibold
                            text-ink
                          "
                        >
                          Demonstration mode
                        </p>

                        <p
                          className="
                            mt-1 text-xs
                            leading-[1.8]
                            text-muted
                          "
                        >
                          This form prepares a draft.
                          Your details are not sent or
                          stored by the website.
                        </p>

                      </div>

                    </div>

                  )}


                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSubmitting}
                  >

                    <p className="mb-5 text-xs text-muted">
                      Fields marked with * are required.
                    </p>

                    <fieldset
                      disabled={isSubmitting}
                      className="min-w-0"
                    >

                      <div
                        className="
                          grid grid-cols-1
                          gap-x-5 gap-y-6
                          sm:grid-cols-2
                        "
                      >


                        {/* FULL NAME */}

                        <div className="min-w-0">

                          <label
                            htmlFor="fullName"
                            className={labelClass}
                          >
                            Full name *
                          </label>

                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            required
                            maxLength={100}
                            value={formData.fullName}
                            onChange={(event) =>
                              updateField(
                                'fullName',
                                event.target.value
                              )
                            }
                            onBlur={() =>
                              handleBlur('fullName')
                            }
                            aria-invalid={!!errors.fullName}
                            aria-describedby={
                              errors.fullName
                                ? 'fullName-error'
                                : undefined
                            }
                            className={inputClass('fullName')}
                          />

                          <FieldError
                            id="fullName-error"
                            message={errors.fullName}
                          />

                        </div>


                        {/* EMAIL ADDRESS */}

                        <div className="min-w-0">

                          <label
                            htmlFor="email"
                            className={labelClass}
                          >
                            Email address *
                          </label>

                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                            maxLength={254}
                            value={formData.email}
                            onChange={(event) =>
                              updateField(
                                'email',
                                event.target.value
                              )
                            }
                            onBlur={() =>
                              handleBlur('email')
                            }
                            aria-invalid={!!errors.email}
                            aria-describedby={
                              errors.email
                                ? 'email-error'
                                : undefined
                            }
                            className={inputClass('email')}
                          />

                          <FieldError
                            id="email-error"
                            message={errors.email}
                          />

                        </div>


                        {/* PHONE NUMBER */}

                        <div className="min-w-0">

                          <label
                            htmlFor="phone"
                            className={labelClass}
                          >

                            Phone number{' '}

                            <span className="font-normal text-muted">
                              (optional)
                            </span>

                          </label>

                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="Your phone number"
                            maxLength={20}
                            value={formData.phone}
                            onChange={(event) =>
                              updateField(
                                'phone',
                                event.target.value
                              )
                            }
                            onBlur={() =>
                              handleBlur('phone')
                            }
                            aria-invalid={!!errors.phone}
                            aria-describedby={
                              errors.phone
                                ? 'phone-error'
                                : undefined
                            }
                            className={inputClass('phone')}
                          />

                          <FieldError
                            id="phone-error"
                            message={errors.phone}
                          />

                        </div>


                        {/* SERVICE SELECTION */}

                        <div className="min-w-0">

                          <label
                            htmlFor="service"
                            className={labelClass}
                          >
                            Service *
                          </label>

                          <div className="relative">

                            <select
                              id="service"
                              name="service"
                              required
                              value={formData.service}
                              onChange={(event) =>
                                updateField(
                                  'service',
                                  event.target.value
                                )
                              }
                              onBlur={() =>
                                handleBlur('service')
                              }
                              aria-invalid={!!errors.service}
                              aria-describedby={
                                errors.service
                                  ? 'service-error'
                                  : undefined
                              }
                              className={`
                                ${inputClass('service')}
                                appearance-none
                                cursor-pointer pr-10
                                ${
                                  !formData.service
                                    ? 'text-muted'
                                    : ''
                                }
                              `}
                            >

                              <option value="">
                                Select a service
                              </option>

                              {services.map((service) => (

                                <option
                                  key={service}
                                  value={service}
                                >
                                  {service}
                                </option>

                              ))}

                            </select>

                            <ChevronDown
                              size={18}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="
                                pointer-events-none
                                absolute right-4
                                top-1/2 -translate-y-1/2
                                text-muted
                              "
                            />

                          </div>

                          <FieldError
                            id="service-error"
                            message={errors.service}
                          />

                        </div>


                        {/* PROJECT LOCATION */}

                        <div className="min-w-0">

                          <label
                            htmlFor="location"
                            className={labelClass}
                          >

                            Project location{' '}

                            <span className="font-normal text-muted">
                              (optional)
                            </span>

                          </label>

                          <input
                            id="location"
                            name="location"
                            type="text"
                            placeholder="City or neighbourhood"
                            maxLength={150}
                            value={formData.location}
                            onChange={(event) =>
                              updateField(
                                'location',
                                event.target.value
                              )
                            }
                            className={inputClass('location')}
                          />

                        </div>


                        {/* APPROXIMATE BUDGET */}

                        <div className="min-w-0">

                          <label
                            htmlFor="budget"
                            className={labelClass}
                          >

                            Approximate budget{' '}

                            <span className="font-normal text-muted">
                              (optional)
                            </span>

                          </label>

                          <input
                            id="budget"
                            name="budget"
                            type="text"
                            placeholder="Range and currency, if known"
                            maxLength={100}
                            value={formData.budget}
                            onChange={(event) =>
                              updateField(
                                'budget',
                                event.target.value
                              )
                            }
                            className={inputClass('budget')}
                          />

                        </div>


                        {/* PROJECT DESCRIPTION */}

                        <div className="sm:col-span-2">

                          <label
                            htmlFor="description"
                            className={labelClass}
                          >
                            Tell us about your project *
                          </label>

                          <textarea
                            id="description"
                            name="description"
                            rows={6}
                            required
                            maxLength={2000}
                            placeholder="
                              Share your goals, timeline
                              and any details about the site.
                            "
                            value={formData.description}
                            onChange={(event) =>
                              updateField(
                                'description',
                                event.target.value
                              )
                            }
                            onBlur={() =>
                              handleBlur('description')
                            }
                            aria-invalid={!!errors.description}
                            aria-describedby={
                              errors.description
                                ? 'description-error description-count'
                                : 'description-count'
                            }
                            className={`
                              ${inputClass('description')}
                              min-h-[150px] resize-y
                            `}
                          />

                          <div
                            className="
                              mt-1 flex
                              items-start justify-between
                              gap-3
                            "
                          >

                            <FieldError
                              id="description-error"
                              message={errors.description}
                            />

                            <span
                              id="description-count"
                              className="
                                ml-auto shrink-0
                                text-[11px] text-muted
                              "
                            >
                              {formData.description.length}
                              /2000
                            </span>

                          </div>

                        </div>

                      </div>


                      {/* ========================================
                          PRIVACY POLICY ACKNOWLEDGEMENT
                      ======================================== */}

                      <div className="mt-7">

                        <div
                          className="
                            flex items-start gap-3
                          "
                        >

                          <input
                            id="privacyAccepted"
                            name="privacyAccepted"
                            type="checkbox"
                            required
                            checked={formData.privacyAccepted}
                            onChange={(event) =>
                              updateField(
                                'privacyAccepted',
                                event.target.checked
                              )
                            }
                            aria-invalid={
                              !!errors.privacyAccepted
                            }
                            aria-describedby={
                              errors.privacyAccepted
                                ? 'privacy-error'
                                : undefined
                            }
                            className="
                              mt-0.5 size-4 shrink-0
                              cursor-pointer accent-ink
                            "
                          />

                          <div
                            className="
                              text-xs leading-[1.8]
                              text-muted
                            "
                          >

                            <label htmlFor="privacyAccepted">
                              I've read the{' '}
                            </label>

                            <Link
                              to="/privacy-policy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                font-semibold text-ink
                                underline underline-offset-4
                                hover:text-muted
                              "
                            >
                              Privacy Policy
                            </Link>

                            .

                          </div>

                        </div>

                        <FieldError
                          id="privacy-error"
                          message={errors.privacyAccepted}
                        />

                      </div>


                      {/* ========================================
                          SUBMIT BUTTON
                      ======================================== */}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="
                          group relative mt-8
                          inline-flex min-h-14
                          w-full items-center
                          justify-between gap-8
                          overflow-hidden
                          border border-ink
                          bg-ink px-6 py-4
                          text-sm font-semibold
                          text-paper
                          transition-colors duration-500
                          hover:bg-muted
                          hover:border-muted
                          disabled:cursor-not-allowed
                          disabled:opacity-70
                          sm:w-auto
                        "
                      >

                        {isSubmitting ? (

                          <>

                            {isEnquiryDemoMode
                              ? 'Preparing draft...'
                              : 'Submitting enquiry...'}

                            <LoaderCircle
                              size={19}
                              aria-hidden="true"
                              className="
                                motion-safe:animate-spin
                              "
                            />

                          </>

                        ) : (

                          <>

                            {isEnquiryDemoMode
                              ? 'Prepare Draft'
                              : 'Submit Enquiry'}

                            <ArrowUpRight
                              size={18}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="
                                transition-transform
                                duration-500
                                motion-safe:group-hover:-translate-y-1
                                motion-safe:group-hover:translate-x-1
                              "
                            />

                          </>

                        )}

                      </button>

                    </fieldset>


                    {/* ========================================
                        SUCCESS AND ERROR STATES
                    ======================================== */}

                    <div aria-live="polite">

                      <AnimatePresence>

                        {result && (

                          <motion.div
                            key="success"
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, y: 12 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.4,
                            }}
                            className="
                              mt-7 flex items-start gap-4
                              border border-stone
                              bg-paper p-5
                            "
                          >

                            <motion.div
                              initial={
                                reduceMotion
                                  ? false
                                  : { scale: 0.5 }
                              }
                              animate={{ scale: 1 }}
                              transition={{
                                duration: reduceMotion ? 0 : 0.4,
                              }}
                            >

                              <CheckCircle2
                                size={25}
                                strokeWidth={1.5}
                                className="text-muted"
                                aria-hidden="true"
                              />

                            </motion.div>

                            <div>

                              <h3
                                className="
                                  font-heading text-2xl
                                  text-ink
                                "
                              >
                                {result.mode === 'demo'
                                  ? 'Draft prepared'
                                  : 'Enquiry received'}
                              </h3>

                              <p
                                className="
                                  mt-2 text-sm
                                  leading-[1.8]
                                  text-muted
                                "
                              >
                                {result.message}
                              </p>

                              {result.enquiryId && (

                                <p
                                  className="
                                    mt-2 text-xs
                                    font-semibold text-muted
                                  "
                                >
                                  Reference: {result.enquiryId}
                                </p>

                              )}

                            </div>

                          </motion.div>

                        )}


                        {submitError && (

                          <motion.div
                            key="error"
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, y: 8 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="
                              mt-7 flex items-start gap-3
                              border border-red-700/30
                              bg-red-50 p-4
                              text-sm leading-relaxed
                              text-red-700
                            "
                          >

                            <AlertCircle
                              size={19}
                              className="shrink-0"
                              aria-hidden="true"
                            />

                            {submitError}

                          </motion.div>

                        )}

                      </AnimatePresence>

                    </div>

                  </form>

                </div>

              </Reveal>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  )
}
