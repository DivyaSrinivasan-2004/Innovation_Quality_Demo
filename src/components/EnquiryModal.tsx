import './EnquiryModal.css'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  submitEnquiry,
  isEnquiryDemoMode,
} from '../data/services/enquiryService'
import type {
  EnquiryPayload,
  EnquiryResponse,
} from '../data/services/enquiryService'

const STORAGE_KEY = 'iq:enquiry-modal:last-shown'
const OPEN_DELAY = 1500
const ease = [0.22, 1, 0.36, 1] as const

// This popup is intentionally demo-only for now. Do not send real enquiries
// from it until the client approves live submission and its validation.
const services = [
  'Construction',
  'Civil Works',
  'Interior & Exterior Painting',
  'Decorative Paintings',
  'Texture Finishes',
  'Wallpapers',
  'Fabrics',
  'Metal & Protective Coatings',
  'Waterproofing',
  'Swimming Pool Maintenance',
  'Interior Works',
  'Modular Kitchens & Wardrobes',
] as const

const images = import.meta.glob<string>(
  '../assets/images/enquiry/*.{webp,jpg,jpeg,png,WEBP,JPG,JPEG,PNG}',
  { eager: true, query: '?url', import: 'default' },
)

function findImage(name: string) {
  return Object.entries(images).find(([path]) =>
    path.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() === name,
  )?.[1]
}

const modalImage = findImage('enquiry-modal') || findImage('enquiry-interior')

type FormValues = Pick<EnquiryPayload,
  'fullName' | 'phone' | 'email' | 'service' | 'location' | 'description' | 'privacyAccepted'
>
type Field = keyof FormValues
type TextField = Exclude<Field, 'privacyAccepted'>
type Errors = Partial<Record<Field, string>>

const initialForm: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  location: '',
  description: '',
  privacyAccepted: false,
}

function normalizePhone(value: string) {
  return value.trim().replace(/[\s()-]/g, '')
}

function validate(values: FormValues): Errors {
  const errors: Errors = {}
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }
  if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(normalizePhone(values.phone))) {
    errors.phone = 'Please enter a valid Indian mobile number.'
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!services.some(service => service === values.service)) {
    errors.service = 'Please select a service.'
  }
  if (!values.location.trim()) {
    errors.location = 'Please enter your city or neighbourhood.'
  }
  if (values.description.length > 1000) {
    errors.description = 'Please keep your message within 1,000 characters.'
  }
  if (!values.privacyAccepted) {
    errors.privacyAccepted = 'Please acknowledge the Privacy Policy.'
  }
  return errors
}

// Module fallback prevents repeat openings during this SPA visit
// when browser storage is unavailable. No personal data is stored.
let lastShown = ''
function hasShown() {
  const today = new Date().toDateString()
  if (lastShown === today) return true
  try {
    return window.localStorage.getItem(STORAGE_KEY) === today
  } catch {
    return false
  }
}
function markShown() {
  lastShown = new Date().toDateString()
  try {
    window.localStorage.setItem(STORAGE_KEY, lastShown)
  } catch {
    // Browser storage may be unavailable; keep the in-memory fallback.
  }
}

function FieldGroup({ name, label, error, children, className = '' }: {
  name: TextField
  label: string
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={`iq-modal-${name}`} className="iq-enquiry-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`iq-modal-${name}-error`} className="mt-1 text-xs leading-relaxed text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}

function ModalDialog({ onDismiss }: { onDismiss: () => void }) {
  const reducedMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const submittingRef = useRef(false)
  const activeRef = useRef(true)
  const [visible, setVisible] = useState(true)
  const [imageFailed, setImageFailed] = useState(false)
  const [values, setValues] = useState<FormValues>({ ...initialForm })
  const [errors, setErrors] = useState<Errors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<EnquiryResponse | null>(null)
  const [submitError, setSubmitError] = useState('')

  // The native dialog provides focus trapping and makes background content
  // inert. The body lock prevents the homepage from scrolling underneath.
  useEffect(() => {
    activeRef.current = true
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    if (dialog && !dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      activeRef.current = false
      if (dialog?.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  function requestClose() {
    // Keep the dialog modal while its exit animation runs.
    setVisible(false)
  }

  function updateField<K extends Field>(field: K, value: FormValues[K]) {
    const next = { ...values, [field]: value }
    setValues(next)
    if (errors[field]) {
      setErrors(previous => ({ ...previous, [field]: validate(next)[field] }))
    }
    setResult(null)
    setSubmitError('')
  }

  function validateField(field: Field) {
    setErrors(previous => ({ ...previous, [field]: validate(values)[field] }))
  }

  function inputClass(field: TextField) {
    return `iq-enquiry-input ${errors[field] ? 'iq-enquiry-invalid' : ''}`
  }

  function accessibility(field: Field) {
    return {
      'aria-invalid': !!errors[field],
      'aria-describedby': errors[field] ? `iq-modal-${field}-error` : undefined,
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current || result?.mode === 'demo') return
    setSubmitError('')
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      })
      return
    }

    // Explicit guard: today's popup must not transmit actual customer data.
    if (!isEnquiryDemoMode) {
      setSubmitError('The popup is available in demo mode only. Please use the full enquiry page.')
      return
    }

    submittingRef.current = true
    setIsSubmitting(true)
    try {
      const payload: EnquiryPayload = {
        fullName: values.fullName.trim(),
        phone: normalizePhone(values.phone),
        email: values.email.trim(),
        service: values.service,
        location: values.location.trim(),
        description: values.description.trim(),
        budget: '',
        privacyAccepted: values.privacyAccepted,
      }
      const response = await submitEnquiry(payload)
      if (!activeRef.current) return
      if (response.mode === 'demo') {
        setResult(response)
      } else {
        setSubmitError('The service returned an unexpected submission mode. Please check the enquiry service configuration.')
      }
    } catch {
      if (activeRef.current) {
        setSubmitError('We could not prepare the enquiry draft. Please try again.')
      }
    } finally {
      submittingRef.current = false
      if (activeRef.current) setIsSubmitting(false)
    }
  }

  const entrance = (delay = 0) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : delay, ease },
  })

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="iq-modal-heading"
      aria-describedby="iq-modal-intro"
      onCancel={event => { event.preventDefault(); requestClose() }}
      className="iq-enquiry-dialog iq-enquiry-v3"
    >
      <AnimatePresence initial={true} onExitComplete={onDismiss}>
        {visible && (
          <motion.div
            key="enquiry-overlay"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reducedMotion ? 1 : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="iq-enquiry-overlay"
            onClick={event => {
              if (event.target === event.currentTarget) requestClose()
            }}
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, ease }}
              className="iq-enquiry-panel"
            >
              {/* LEFT — ARCHITECTURAL PHOTOGRAPH */}
              <div className="iq-enquiry-photo">
                {modalImage && !imageFailed ? (
                  <motion.img
                    src={modalImage}
                    alt=""
                    aria-hidden="true"
                    onError={() => setImageFailed(true)}
                    initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)', scale: 1.06 }}
                    animate={{ clipPath: 'inset(0 0% 0 0)', scale: 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.95, ease }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(145deg,#EFEBE3,#AEB39D)]" aria-hidden="true" />
                )}
              </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={requestClose}
                  aria-label="Close enquiry popup"
                  className="iq-enquiry-close"
                >
                  <span aria-hidden="true">×</span>
                </button>

              {/* RIGHT — ENQUIRY FORM */}
              <div className="iq-enquiry-content">


                <motion.div {...entrance(0.12)}>
                  <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-muted sm:text-[11px]">
                    <span aria-hidden="true" className="h-px w-7 shrink-0 bg-muted" />
                    Start a conversation
                  </p>
                  <h2 id="iq-modal-heading" className="iq-enquiry-heading">
                    Tell us about <span className="italic">your project.</span>
                  </h2>
                  <p id="iq-modal-intro" className="mt-3 text-sm leading-relaxed text-muted">
                    Share your vision with us, and let's explore how we can bring it to life.
                  </p>
                </motion.div>

                <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-5">
                  <fieldset disabled={isSubmitting} className="min-w-0 border-0 p-0">
                    <motion.div {...entrance(0.2)} className="iq-enquiry-fields">
                      <FieldGroup name="fullName" label="Name *" error={errors.fullName}>
                        <input
                          id="iq-modal-fullName" name="fullName"
                          autoComplete="name" required maxLength={100}
                          value={values.fullName}
                          onChange={event => updateField('fullName', event.target.value)}
                          onBlur={() => validateField('fullName')}
                          className={inputClass('fullName')} {...accessibility('fullName')}
                        />
                      </FieldGroup>
                      <FieldGroup name="phone" label="Phone *" error={errors.phone}>
                        <input
                          id="iq-modal-phone" name="phone"
                          type="tel" autoComplete="tel" required maxLength={24}
                          placeholder="+91"
                          value={values.phone}
                          onChange={event => updateField('phone', event.target.value)}
                          onBlur={() => validateField('phone')}
                          className={inputClass('phone')} {...accessibility('phone')}
                        />
                      </FieldGroup>
                      <FieldGroup name="email" label="Email" error={errors.email}>
                        <input
                          id="iq-modal-email" name="email"
                          type="email" autoComplete="email" maxLength={254}
                          value={values.email}
                          onChange={event => updateField('email', event.target.value)}
                          onBlur={() => validateField('email')}
                          className={inputClass('email')} {...accessibility('email')}
                        />
                      </FieldGroup>
                      <FieldGroup name="service" label="Service *" error={errors.service}>
                        <select
                          id="iq-modal-service" name="service" required
                          value={values.service}
                          onChange={event => updateField('service', event.target.value)}
                          onBlur={() => validateField('service')}
                          className={inputClass('service')} {...accessibility('service')}
                        >
                          <option value="" disabled>Select a service</option>
                          {services.map(service => <option key={service} value={service}>{service}</option>)}
                        </select>
                      </FieldGroup>
                      <FieldGroup name="location" label="Location *" error={errors.location} className="iq-enquiry-wide">
                        <input
                          id="iq-modal-location" name="location"
                          autoComplete="address-level2" required maxLength={150}
                          placeholder="City or neighbourhood"
                          value={values.location}
                          onChange={event => updateField('location', event.target.value)}
                          onBlur={() => validateField('location')}
                          className={inputClass('location')} {...accessibility('location')}
                        />
                      </FieldGroup>
                      <FieldGroup name="description" label="Message" error={errors.description} className="iq-enquiry-wide">
                        <textarea
                          id="iq-modal-description"
                          name="description"
                          rows={2} maxLength={1000}
                          placeholder="Tell us a little about your requirements"
                          value={values.description}
                          onChange={event => updateField('description', event.target.value)}
                          onBlur={() => validateField('description')}
                          className={inputClass('description')}
                          {...accessibility('description')}
                        />
                      </FieldGroup>
                    </motion.div>

                    <motion.div {...entrance(0.32)} className="mt-4">
                      <div className="iq-enquiry-privacy">
                        <input
                          id="iq-modal-privacyAccepted" name="privacyAccepted" type="checkbox"
                          required checked={values.privacyAccepted}
                          onChange={event => updateField('privacyAccepted', event.target.checked)}
                          className="mt-0.5 size-4 shrink-0 accent-ink"
                          {...accessibility('privacyAccepted')}
                        />
                        <label htmlFor="iq-modal-privacyAccepted" className="text-xs leading-relaxed text-muted">
                          I've read the{' '}
                          <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">
                            Privacy Policy
                          </Link>.
                        </label>
                      </div>
                      {errors.privacyAccepted && (
                        <p id="iq-modal-privacyAccepted-error" className="mt-1 text-xs text-red-800">{errors.privacyAccepted}</p>
                      )}

                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        Demo mode — prepare an enquiry draft. Nothing is sent or stored by this popup.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          disabled={isSubmitting || result?.mode === 'demo' || !isEnquiryDemoMode}
                          className="group inline-flex min-h-12 items-center justify-center gap-6 border border-ink bg-ink px-6 py-3 text-sm font-bold text-paper transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSubmitting ? 'Preparing draft…' : result?.mode === 'demo' ? 'Draft prepared' : 'Send Enquiry'}
                          <span aria-hidden="true" className="text-lg leading-none motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">↗</span>
                        </button>
                        {!isEnquiryDemoMode && (
                          <Link to="/enquiry" onClick={requestClose} className="text-sm font-semibold underline underline-offset-4">
                            Go to the full enquiry page
                          </Link>
                        )}
                      </div>
                      {!isEnquiryDemoMode && <p className="mt-2 text-xs text-muted">Automatic popup submission is disabled while the shared service is in live mode.</p>}
                    </motion.div>
                  </fieldset>

                  {/* Keep acknowledgement inside the modal; never fake a live enquiry. */}
                  <div role="status" aria-live="polite" aria-atomic="true">
                    {result?.mode === 'demo' && (
                      <motion.div {...entrance()} className="mt-4 border border-stone bg-linen p-4">
                        <h3 className="font-heading text-2xl text-ink">Draft prepared.</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          Your enquiry draft is ready. This is a demo only — no enquiry has been sent or stored.
                        </p>
                        <button type="button" onClick={requestClose} className="mt-3 text-sm font-bold text-ink underline underline-offset-4">Close and continue browsing</button>
                      </motion.div>
                    )}
                  </div>
                  {submitError && <p role="alert" className="mt-3 text-sm text-red-800">{submitError}</p>}
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>,
    document.body,
  )
}

export default function EnquiryModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (hasShown()) return
    const timer = window.setTimeout(() => {
      if (!hasShown()) {
        markShown()
        setOpen(true)
      }
    }, OPEN_DELAY)
    return () => window.clearTimeout(timer)
  }, [])

  return open ? <ModalDialog onDismiss={() => setOpen(false)} /> : null
}
