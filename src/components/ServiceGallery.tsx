
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, MouseEvent } from 'react'
import { Link } from 'react-router'
import { useReducedMotion } from 'framer-motion'

import Reveal from './Reveal'
import { initialServices as services } from '../data/services'


export default function ServiceGallery() {

  const galleryRef = useRef<HTMLDivElement>(null)

  const reduceMotion = useReducedMotion()

  const [cardsPerView, setCardsPerView] = useState(3)
  const [activePage, setActivePage] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const drag = useRef({
    pressed: false,
    moved: false,
    startX: 0,
    startScroll: 0,
  })

  const pageCount = Math.ceil(
    services.length / cardsPerView
  )


  // ========================================
  // GET CARD WIDTH INCLUDING GAP
  // ========================================

  const getCardStep = () => {

    const gallery = galleryRef.current

    if (!gallery) return 0

    const card = gallery.querySelector<HTMLElement>(
      '[data-service-card]'
    )

    if (!card) return 0

    const gap =
      parseFloat(getComputedStyle(gallery).columnGap) || 0

    return card.getBoundingClientRect().width + gap

  }


  // ========================================
  // RESPONSIVE CARD COUNT
  // ========================================

  useEffect(() => {

    const gallery = galleryRef.current

    if (!gallery) return

    const updateLayout = () => {

      const width = gallery.clientWidth

      const count =
        width >= 960 ? 3 :
        width >= 560 ? 2 : 1

      setCardsPerView(count)

    }

    updateLayout()

    const observer = new ResizeObserver(updateLayout)

    observer.observe(gallery)

    return () => observer.disconnect()

  }, [])


  // ========================================
  // UPDATE ACTIVE PAGE ON SCROLL
  // ========================================

  const handleScroll = () => {

    const gallery = galleryRef.current

    if (!gallery) return

    const step = getCardStep() * cardsPerView

    if (!step) return

    const currentPage = Math.round(
      gallery.scrollLeft / step
    )

    setActivePage(
      Math.max(
        0,
        Math.min(pageCount - 1, currentPage)
      )
    )

  }


  useEffect(() => {

    const gallery = galleryRef.current

    if (!gallery) return

    const step = getCardStep() * cardsPerView

    if (!step) return

    setActivePage(
      Math.max(
        0,
        Math.min(
          pageCount - 1,
          Math.round(gallery.scrollLeft / step)
        )
      )
    )

  }, [cardsPerView, pageCount])


  // ========================================
  // SCROLL TO A GROUP OF SERVICES
  // ========================================

  const scrollToPage = (page: number) => {

    const gallery = galleryRef.current

    if (!gallery) return

    const targetPage = Math.max(
      0,
      Math.min(pageCount - 1, page)
    )

    gallery.scrollTo({
      left: getCardStep() * cardsPerView * targetPage,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })

  }


  // ========================================
  // DESKTOP CLICK AND DRAG
  // ========================================

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {

    // Mobile and tablet use native touch scrolling.
    if (event.pointerType !== 'mouse') return

    if (event.button !== 0) return

    const gallery = galleryRef.current

    if (!gallery) return

    drag.current = {
      pressed: true,
      moved: false,
      startX: event.clientX,
      startScroll: gallery.scrollLeft,
    }

  }


  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {

    if (!drag.current.pressed) return

    const gallery = galleryRef.current

    if (!gallery) return

    const distance =
      event.clientX - drag.current.startX

    // Small mouse movements should still count as clicks.
    if (
      !drag.current.moved &&
      Math.abs(distance) < 8
    ) return

    if (!drag.current.moved) {

      drag.current.moved = true

      setIsDragging(true)

      gallery.style.scrollSnapType = 'none'
      gallery.style.scrollBehavior = 'auto'

      gallery.setPointerCapture(event.pointerId)

    }

    gallery.scrollLeft =
      drag.current.startScroll - distance

  }


  const handlePointerEnd = (
    event: PointerEvent<HTMLDivElement>
  ) => {

    const gallery = galleryRef.current

    if (!gallery || !drag.current.pressed) return

    drag.current.pressed = false

    const wasDragging = drag.current.moved

    setIsDragging(false)

    if (gallery.hasPointerCapture(event.pointerId)) {

      gallery.releasePointerCapture(event.pointerId)

    }

    gallery.style.scrollSnapType = ''
    gallery.style.scrollBehavior = ''

    if (wasDragging) {

      const step = getCardStep() * cardsPerView

      if (!step) return

      const movement =
        gallery.scrollLeft - drag.current.startScroll

      let targetPage = Math.round(
        gallery.scrollLeft / step
      )

      const startingPage = Math.round(
        drag.current.startScroll / step
      )

      // A short deliberate drag advances one group.
      if (
        Math.abs(movement) > 45 &&
        targetPage === startingPage
      ) {

        targetPage += movement > 0 ? 1 : -1

      }

      scrollToPage(targetPage)

    }

  }


  // ========================================
  // PREVENT NAVIGATION WHILE DRAGGING
  // ========================================

  const handleClickCapture = (
    event: MouseEvent<HTMLDivElement>
  ) => {

    if (drag.current.moved && event.detail !== 0) {

      event.preventDefault()
      event.stopPropagation()

      drag.current.moved = false

    }

  }


  // ========================================
  // SERVICE GALLERY
  // ========================================

  return (

    <div className="min-w-0">

      <Reveal distance={20}>

        <div

          ref={galleryRef}

          role="region"
          aria-label="Explore IQ services"

          onScroll={handleScroll}

          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onLostPointerCapture={handlePointerEnd}

          onPointerLeave={(event) => {

            if (!drag.current.moved) {
              handlePointerEnd(event)
            }

          }}

          onClickCapture={handleClickCapture}

          onDragStart={(event) => {
            event.preventDefault()
          }}

          className={`
            flex gap-5 md:gap-6
            overflow-x-auto overflow-y-hidden
            snap-x snap-mandatory
            overscroll-x-contain
            select-none
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            ${
              isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
            }
          `}

        >

          {services.map((service, index) => (

            <article

              key={service.id}

              data-service-card

              style={{
                flexBasis:
                  `calc((100% - ${
                    cardsPerView - 1
                  } * ${
                    cardsPerView === 1 ? 0 : 'var(--gallery-gap)'
                  }) / ${cardsPerView})`,
              }}

              className={`
                min-w-0 shrink-0
                [--gallery-gap:20px]
                md:[--gallery-gap:24px]
                ${
                  index % cardsPerView === 0
                    ? 'snap-start snap-always'
                    : ''
                }
              `}

            >

              <Link

                to={service.path ?? `/services/${service.slug}`}

                draggable={false}

                aria-label={`Explore ${service.title}`}

                className={`
                  group relative block
                  aspect-[4/3]
                  isolate overflow-hidden
                  bg-ink
                  ${
                    isDragging
                      ? 'cursor-grabbing'
                      : 'cursor-pointer'
                  }
                  focus-visible:outline-2
                  focus-visible:-outline-offset-4
                  focus-visible:outline-paper
                `}

              >

                {/* SERVICE PHOTOGRAPH */}

                <img

                  src={service.image}

                  alt={service.imageAlt ?? service.title}

                  loading="lazy"
                  decoding="async"
                  draggable={false}

                  className="
                    absolute inset-0
                    h-full w-full
                    object-cover object-center
                    transition-transform
                    duration-[1000ms]
                    ease-out
                    motion-safe:group-hover:scale-[1.06]
                  "

                />


                {/* DARK GRADIENT OVERLAY */}

                <div

                  aria-hidden="true"

                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-linear-to-t
                    from-black/90
                    via-black/25
                    to-transparent
                  "

                />


                {/* ADDITIONAL HOVER OVERLAY */}

                <div

                  aria-hidden="true"

                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-ink/15 opacity-0
                    transition-opacity duration-500
                    group-hover:opacity-100
                  "

                />


                {/* SERVICE TITLE */}

                <div

                  className="
                    pointer-events-none
                    absolute inset-x-0 bottom-0
                    p-5 sm:p-6 xl:p-8
                    transition-transform duration-500
                    ease-out
                    motion-safe:group-hover:-translate-y-2
                  "

                >

                  <div

                    className="
                      mb-3 flex items-center gap-3
                      text-[9px] font-semibold
                      uppercase tracking-[0.2em]
                      text-paper/90
                      xl:text-[10px]
                    "

                  >

                    <span
                      aria-hidden="true"
                      className="h-px w-5 bg-paper/70"
                    />

                    {service.id} / Our Services

                  </div>


                  <h3

                    className="
                      font-heading
                      text-[clamp(1.7rem,2.7vw,3rem)]
                      leading-[1.08]
                      tracking-[-0.035em]
                      text-paper
                    "

                  >

                    {service.title}

                  </h3>


                  {/* SUBTLE ANIMATED UNDERLINE */}

                  <span

                    aria-hidden="true"

                    className="
                      mt-4 block h-px w-12
                      origin-left bg-paper/80
                      scale-x-0
                      transition-transform duration-500
                      group-hover:scale-x-100
                      group-focus-visible:scale-x-100
                    "

                  />

                </div>

              </Link>

            </article>

          ))}

        </div>

      </Reveal>


      {/* ========================================
          GALLERY PROGRESS INDICATORS
      ======================================== */}

      <Reveal delay={0.15} distance={12}>

        <div className="mt-7 md:mt-9">


          {/* CURRENT SERVICE COUNT */}

          <div

            className="
              mt-2 flex flex-wrap
              items-center justify-between
              gap-3
              text-[9px] font-semibold
              uppercase tracking-[0.18em]
              text-muted
              md:text-[10px]
            "

          >

            <span aria-live="polite">

              {String(
                activePage * cardsPerView + 1
              ).padStart(2, '0')}

              {' — '}

              {String(
                Math.min(
                  (activePage + 1) * cardsPerView,
                  services.length
                )
              ).padStart(2, '0')}

              {' / '}

              {services.length} Services

            </span>

            <span className="md:hidden">

              Swipe to discover

            </span>

          </div>

        </div>

      </Reveal>

    </div>

  )

}
