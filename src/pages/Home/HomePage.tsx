
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router";
import testimonials from "../../data/testimonials.json";
import architecturalSketch from "../../assets/architectural-sketch.png";
import ProcessReveal from "../../components/ProcessReveal";
import StartConversation from "./StartConversation";

import EnquiryModal from "../../components/EnquiryModal";
import Footer from "./Footer";

import {
    SiWhatsapp,
} from "react-icons/si";

// ==========================================
// HERO SLIDER DATA
// ==========================================

const heroSlides = [
    {
        image:
            "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=2200&q=85",
        service: "Construction",
    },
    {
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2200&q=85",
        service: "Interiors",
    },
    {
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=2200&q=85",
        service: "Interior Design",
    },
];

// ==========================================
// SCROLL REVEAL COMPONENT
// ==========================================

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

function Reveal({
    children,
    delay = 0,
    className = "",
}: RevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={elementRef}
            data-reveal
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                    ? "translateY(0) scale(1)"
                    : "translateY(30px) scale(0.99)",
                transition: `opacity 800ms ease ${delay}ms, transform 800ms cubic-bezier(0.2, 0.65, 0.3, 1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

type PortfolioProject = {
    category: string;
    title: string;
    image: string;
    description: string;
};


function PortfolioProjects({
    projects
}: {
    projects: PortfolioProject[];
}) {
    const [activeIndex, setActiveIndex] = useState(0);

    // Automatic Portfolio Carousel
    useEffect(() => {
        const sliderInterval = window.setInterval(() => {
            setActiveIndex((current) =>
                (current + 1) % projects.length
            );
        }, 3000);

        return () => window.clearInterval(sliderInterval);
    }, [projects.length]);

    const previousSlide = () => {
        setActiveIndex((current) =>
            (current - 1 + projects.length) % projects.length
        );
    };

    const nextSlide = () => {
        setActiveIndex((current) =>
            (current + 1) % projects.length
        );
    };

    return (
        <>
            {/* Portfolio Heading */}
            <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end lg:mb-16">

                <div data-reveal>
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#605E52]" />
                        <span className="text-xs font-semibold tracking-[0.2em] text-[#605E52]">
                            03 / PORTFOLIO PREVIEW
                        </span>
                    </div>

                    <h2 className="font-serif text-5xl leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[88px]">
                        The IQ <span className="italic text-[#77766C]">portfolio.</span>
                    </h2>
                </div>

                <Link
                    to="/projects"
                    className="group inline-flex w-fit items-center gap-8 border-b border-[#26271F] pb-4 text-sm font-semibold transition-all hover:gap-11"
                >
                    View Portfolio
                    <ArrowUpRight size={20} />
                </Link>
            </div>

            {/* Overlapping Project Carousel */}
            <div className="relative mx-auto h-[500px] overflow-hidden sm:h-[540px] lg:h-[600px]">


                {projects.map((project, index) => {
                    const rawOffset =
                        (index - activeIndex + projects.length) % projects.length;

                    const offset =
                        rawOffset > projects.length / 2
                            ? rawOffset - projects.length
                            : rawOffset;

                    const isActive = offset === 0;
                    const isVisible = Math.abs(offset) <= 1;

                    return (
                        <button
                            key={project.title}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Show ${project.title}`}
                            aria-pressed={isActive}
                            className="absolute left-1/2 top-1/2 w-[72%] overflow-hidden rounded-2xl bg-white text-left shadow-[0_15px_50px_rgba(38,39,31,0.10)] transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[54%] lg:w-[40%]"
                            style={{
                                transform: `translate(-50%, -50%) translateX(${offset * 75}%) scale(${isActive ? 1 : 0.82})`,
                                zIndex: isActive ? 30 : 10,
                                opacity: isVisible ? (isActive ? 1 : 0.45) : 0,
                                pointerEvents: isVisible ? "auto" : "none",
                            }}
                        >
                            {/* Project Image */}
                            <div className="aspect-[16/9] overflow-hidden bg-[#E9E6DE]">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                                />
                            </div>

                            {/* Project Information */}
                            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-9">

                                <p className="text-[9px] font-semibold tracking-[0.2em] text-[#77766C] sm:text-[10px]">
                                    {project.category}
                                </p>

                                <h3 className="mt-3 font-serif text-2xl leading-tight text-[#26271F] sm:text-3xl lg:text-4xl">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-xs leading-6 text-[#77766C] sm:text-sm">
                                    {project.description}
                                </p>

                                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#605E52]">
                                    Learn More
                                    <ArrowUpRight size={17} />
                                </div>

                            </div>
                        </button>
                    );
                })}


            </div>

            {/* Carousel Navigation */}
            <div className="mt-8 flex items-center justify-center gap-5 sm:mt-10">

                <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous project"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#26271F]/25 transition-all duration-300 hover:bg-[#26271F] hover:text-white"
                >
                    <ArrowLeft size={19} />
                </button>

                {/* Pagination */}
                <div className="flex items-center gap-2.5">
                    {projects.map((project, index) => (
                        <button
                            key={project.title}
                            type="button"
                            aria-label={`Go to project ${index + 1}`}
                            aria-pressed={activeIndex === index}
                            onClick={() => setActiveIndex(index)}
                            className={`h-[3px] rounded-full transition-all duration-500 ${activeIndex === index
                                ? "w-9 bg-[#26271F]"
                                : "w-4 bg-[#26271F]/25 hover:bg-[#26271F]/60"
                                }`}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#26271F]/25 transition-all duration-300 hover:bg-[#26271F] hover:text-white"
                >
                    <ArrowRight size={19} />
                </button>

            </div>
        </>
    );
}

function CountUpNumber({ value }: { value: number }) {
    const [count, setCount] = useState(0);
    const numberRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const element = numberRef.current;
        if (!element) return;

        let animationFrame: number;
        let started = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    started = true;

                    const duration = 1800;
                    const startTime = performance.now();

                    const animate = (currentTime: number) => {
                        const progress = Math.min(
                            (currentTime - startTime) / duration,
                            1
                        );

                        // Smooth ease-out animation
                        const easedProgress = 1 - Math.pow(1 - progress, 4);

                        setCount(Math.floor(easedProgress * value));

                        if (progress < 1) {
                            animationFrame = requestAnimationFrame(animate);
                        } else {
                            setCount(value);
                        }
                    };

                    animationFrame = requestAnimationFrame(animate);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(animationFrame);
        };
    }, [value]);

    return (
        <span ref={numberRef}>
            {String(count).padStart(2, "0")}
        </span>
    );
}



// ==========================================
// HOMEPAGE
// ==========================================

function HomePage() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [activeProcessStep, setActiveProcessStep] = useState(0);
    const [activeTestimonial, setActiveTestimonial] = useState(0);


    // Hero Image Automatic Slider
    useEffect(() => {
        const sliderInterval = window.setInterval(() => {
            setActiveSlide(
                (current) => (current + 1) % heroSlides.length
            );
        }, 5000);

        return () => window.clearInterval(sliderInterval);
    }, []);

    useEffect(() => {
        const counters = document.querySelectorAll<HTMLElement>("[data-count]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const element = entry.target as HTMLElement;
                    const target = Number(element.dataset.count);
                    const duration = 1000;
                    const startTime = performance.now();

                    const animate = (time: number) => {
                        const progress = Math.min((time - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 4);

                        element.textContent = String(
                            Math.floor(eased * target)
                        ).padStart(2, "0");

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            element.textContent = String(target).padStart(2, "0");
                        }
                    };

                    requestAnimationFrame(animate);
                    observer.unobserve(element);
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => observer.observe(counter));

        return () => observer.disconnect();
    }, []);


    useEffect(() => {
        const testimonialInterval = window.setInterval(() => {
            setActiveTestimonial((current) =>
                (current + 1) % testimonials.length
            );
        }, 6000);

        return () => window.clearInterval(testimonialInterval);
    }, []);


    return (
        <main>


            {/* ================================== */}
            {/* 01. HERO BANNER */}
            {/* ================================== */}

            <section className="relative flex min-h-[650px] h-screen items-center overflow-hidden bg-[#26271F]">

                {/* Background Image Slider */}
                {heroSlides.map((slide, index) => (
                    <img
                        key={slide.image}
                        src={slide.image}
                        alt={`${slide.service} architectural showcase`}
                        className={`hero-slide-image absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${activeSlide === index
                                ? "opacity-100"
                                : "opacity-0"
                            }`}
                        fetchPriority={index === 0 ? "high" : "auto"}
                    />
                ))}

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#171D20]/80 via-[#171D20]/45 to-[#171D20]/15" />

                {/* Initial Light Flash */}
                <div
                    aria-hidden="true"
                    className="hero-flash absolute inset-0 z-[2] bg-white pointer-events-none"
                />

                {/* Hero Content */}
                <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-24 pt-28 sm:px-10 lg:px-14">

                    <div className="max-w-[1100px]">

                        {/* Brand Label */}
                        <div className="hero-reveal hero-delay-1 mb-8 flex items-center gap-3">
                            <span className="h-px w-8 bg-white/80" />

                            <span className="text-xs font-semibold tracking-[0.2em] text-white">
                                IQ – INNOVATION QUALITY
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl md:text-7xl lg:text-[100px]">

                            <span className="hero-reveal hero-delay-2 block">
                                Transforming Spaces.
                            </span>

                            <span className="hero-reveal hero-delay-3 block font-normal italic">
                                Delivering Quality.
                            </span>

                        </h1>

                        {/* Description */}
                        <p className="hero-reveal hero-delay-4 mt-8 max-w-[460px] text-base leading-8 text-white/90 md:text-lg">
                            Construction, interiors and specialist finishes for
                            spaces you’re building, renewing or maintaining.
                        </p>

                        {/* CTA */}
                        <Link
                            to="/services"
                            className="hero-reveal hero-delay-5 group mt-10 inline-flex items-center gap-12 border border-white/70 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#26271F]"
                        >
                            Explore Our Services

                            <ArrowUpRight
                                size={20}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                    </div>
                </div>

                {/* Hero Bottom Information */}
                <div className="absolute bottom-0 left-0 right-0 z-10 mx-auto flex max-w-[1600px] flex-col gap-5 border-t border-white/40 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-14">

                    {/* Scroll Indicator */}
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-white">
                        <ChevronDown size={17} />
                        SCROLL TO EXPLORE
                    </div>

                    {/* Active Service and Slide Indicators */}
                    <div className="flex items-center justify-between gap-6 text-white md:justify-end">

                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.18em] text-white/75">
                                SERVICE ILLUSTRATION
                            </p>

                            <p className="mt-2 text-sm font-medium">
                                {heroSlides[activeSlide].service}

                                <ArrowUpRight
                                    className="ml-2 inline"
                                    size={15}
                                />
                            </p>
                        </div>

                        {/* Slide Indicators */}
                        <div className="flex items-center gap-2">
                            {heroSlides.map((slide, index) => (
                                <button
                                    key={slide.image}
                                    type="button"
                                    aria-label={`Show ${slide.service} image`}
                                    aria-pressed={activeSlide === index}
                                    onClick={() => setActiveSlide(index)}
                                    className={`h-[3px] rounded-full transition-all duration-500 ${activeSlide === index
                                            ? "w-9 bg-white"
                                            : "w-4 bg-white/40 hover:bg-white/80"
                                        }`}
                                />
                            ))}
                        </div>

                    </div>
                </div>

            </section>


            {/* Breathing Space Between Hero and About */}
            <div className="h-[100px] bg-[#F8F6F1] sm:h-[120px] lg:h-[140px]" />

            {/* ================================== */}
            {/* 02. ABOUT IQ + OUR CRAFT */}
            {/* SHARED BACKGROUND SECTION */}
            {/* ================================== */}

            <section className="relative isolate overflow-hidden bg-[#26271F] text-white">

                {/* Common Background Image */}
                <div
                    className="absolute inset-0 -z-20 bg-cover bg-center bg-fixed"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2200&q=85')",
                        backgroundAttachment: "fixed",
                    }}
                />

                {/* Common Dark Overlay */}
                <div className="absolute inset-0 -z-10 bg-[#26271F]/75" />


                {/* ================================== */}
                {/* ABOUT IQ */}
                {/* ================================== */}

                <div className="relative flex min-h-[620px] items-center px-6 py-28 sm:px-10 lg:px-14">

                    {/* Section Label */}
                    <div className="absolute left-6 top-16 flex items-center gap-3 sm:left-10 lg:left-14">
                        <span className="h-px w-8 bg-white/70" />

                        <span className="text-xs font-semibold tracking-[0.2em]">
                            01 / ABOUT IQ
                        </span>
                    </div>

                    {/* About Content - Image Left, Text Right */}
                    <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 pt-12 lg:grid-cols-2 lg:gap-20">

                        {/* Left - About Image */}
                        <Reveal>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85"
                                    alt="Contemporary architectural interior"
                                    className="aspect-[5/4] w-full object-cover"
                                    loading="lazy"
                                />

                                <div className="pointer-events-none absolute inset-0 border border-white/25" />
                            </div>
                        </Reveal>

                        {/* Right - About Text */}
                        <div>

                            <Reveal>
                                <h2 className="font-serif text-5xl leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
                                    From building work
                                    <br />
                                    <span className="font-normal italic">
                                        to the finishing touch.
                                    </span>
                                </h2>
                            </Reveal>

                            <Reveal delay={120}>
                                <p className="mt-8 text-base leading-8 text-white/85 sm:text-lg">
                                    IQ – Innovation Quality brings together construction,
                                    civil works, painting, decorative finishes and interiors.
                                    We also help protect and maintain spaces through
                                    waterproofing, metal coatings and swimming pool care,
                                    and fit modular kitchens and wardrobes around the way
                                    you use them.
                                </p>
                            </Reveal>

                            <Reveal delay={220}>
                                <Link
                                    to="/about"
                                    className="group mt-10 inline-flex items-center gap-12 border-b border-white/70 pb-4 text-sm font-semibold transition-all duration-300 hover:border-white"
                                >
                                    Get to Know Us

                                    <ArrowUpRight
                                        size={19}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>
                            </Reveal>

                        </div>
                    </div>
                </div>


                {/* ================================== */}
                {/* OUR CRAFT */}
                {/* ================================== */}

                <div className="relative min-h-[650px] border-t border-white/30 px-6 py-24 sm:px-10 lg:px-14">

                    <div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-2 lg:gap-20">

                        {/* Left - Craft Content */}
                        <div>

                            {/* Section Label */}
                            <Reveal>
                                <div className="mb-8 flex items-center gap-3">
                                    <span className="h-px w-8 bg-white/70" />

                                    <span className="text-xs font-semibold tracking-[0.2em]">
                                        IN THE DETAILS
                                    </span>
                                </div>
                            </Reveal>

                            {/* Heading */}
                            <Reveal delay={100}>
                                <h2 className="font-serif text-6xl tracking-[-0.04em] sm:text-7xl lg:text-[88px]">
                                    Our Craft
                                </h2>
                            </Reveal>

                            {/* Description */}
                            <Reveal delay={180}>
                                <p className="mt-8 max-w-[570px] text-base leading-8 text-white/85 sm:text-lg">
                                    A door that closes smoothly, a clean paint edge,
                                    a cabinet that sits flush against the wall. These
                                    details start with how we measure, prepare each
                                    surface and check the fit as we work.
                                </p>
                            </Reveal>

                            {/* Craft List */}
                            <div className="mt-10 max-w-[600px]">

                                {[
                                    "Precise measurements",
                                    "Thorough surface preparation",
                                    "A final check for fit and finish",
                                ].map((value, index) => (

                                    // Each value appears individually while scrolling
                                    <Reveal
                                        key={value}
                                        delay={index * 130}
                                    >
                                        <div className="flex items-center gap-5 border-t border-white/35 py-5">

                                            <span className="text-sm font-semibold tracking-wider">
                                                0{index + 1}
                                            </span>

                                            <h3 className="font-serif text-2xl sm:text-3xl">
                                                {value}
                                            </h3>

                                        </div>
                                    </Reveal>

                                ))}

                                <div className="border-t border-white/35" />

                            </div>
                        </div>


                        {/* Right - Craft Image */}
                        <Reveal>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85"
                                    alt="Contemporary interior showcasing quality finishes"
                                    className="aspect-[5/4] w-full object-cover"
                                    loading="lazy"
                                />

                                <div className="pointer-events-none absolute inset-0 border border-white/25" />
                            </div>
                        </Reveal>

                    </div>
                </div>

            </section>

            {/* Breathing Space Between Hero and About */}
            <div className="h-[100px] bg-[#F8F6F1] sm:h-[120px] lg:h-[140px]" />


            {/* What We Do Section */}
            <section className="bg-[#EFEBE3] px-6 pb-28 pt-20 text-[#26271F] sm:px-10 lg:px-14 lg:pb-36 lg:pt-24">

                <div className="mx-auto max-w-[1600px]">

                    {/* Section Heading */}
                    <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

                        <div>
                            <div data-reveal className="mb-8 flex items-center gap-3">
                                <span className="h-px w-8 bg-[#605E52]" />
                                <span className="text-xs font-semibold tracking-[0.2em] text-[#605E52]">
                                    02 / WHAT WE DO
                                </span>
                            </div>

                            <h2 data-reveal
                                className="font-serif text-5xl leading-[1.1] tracking-[-0.045em] sm:text-6xl lg:text-[82px]">
                                From site work{" "}
                                <span className="italic font-normal text-[#777568]">
                                    to final detail.
                                </span>
                            </h2>
                        </div>

                        <Link
                            to="/services"
                            data-reveal
                            className="group inline-flex w-fit items-center gap-8 border-b border-[#26271F] pb-4 text-sm font-semibold"
                        >
                            View All Services
                            <ArrowUpRight size={19}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                    </div>

                    {/* Service Cards */}
                    <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-3 md:gap-5 lg:gap-10">

                        {[
                            {
                                title: "Construction",
                                description: "Building works planned around the site, scope and agreed finishes.",
                                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=85",
                                path: "/services"
                            },
                            {
                                title: "Interior Works",
                                description: "Interior fit-outs that bring finishes and joinery together.",
                                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
                                path: "/services"
                            },
                            {
                                title: "Modular Kitchens & Wardrobes",
                                description: "Kitchen cabinetry and wardrobe storage arranged around daily routines.",
                                image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85",
                                path: "/services"
                            }
                        ].map((service, index) => (

                            <Link
                                to={service.path}
                                key={service.title}
                                data-reveal
                                style={{ transitionDelay: `${index * 130}ms` }}
                                className="group mx-auto block w-full max-w-md text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:even:mt-12 lg:even:mt-20"
                            >

                                <div className="relative mb-10">
                                    <div className="aspect-[4/5] overflow-hidden rounded-t-[50%_40%] bg-stone">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-105 group-focus-visible:scale-105"
                                        />
                                    </div>
                                    <span className="absolute -bottom-7 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border-4 border-linen bg-ink text-paper transition-colors group-hover:bg-muted group-focus-visible:bg-muted">
                                        <ArrowUpRight aria-hidden="true" size={21} className="motion-safe:transition-transform motion-safe:group-hover:rotate-45" />
                                    </span>
                                </div>

                                <span className="text-[10px] font-semibold tracking-[0.17em] text-muted">
                                    0{index + 1} / SERVICE
                                </span>
                                <h3 className="mt-3 text-balance font-heading text-[clamp(1.65rem,2.75vw,2.75rem)] leading-[1.1] tracking-tight">
                                    {service.title}
                                </h3>
                                <p className="mx-auto mt-3 max-w-[350px] text-pretty text-sm leading-6 text-muted">
                                    {service.description}
                                </p>
                            </Link>

                        ))}

                    </div>

                </div>
            </section>



            {/* Portfolio Section */}
            <section className="relative isolate overflow-hidden bg-[#F8F6F1] px-6 py-16 text-[#26271F] sm:px-10 lg:px-14 lg:py-24">
                {/* Architectural arches and drafting guides */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-muted opacity-10 md:opacity-[0.16]">
                    {[
                        "right-[-8%] top-0 w-[85%] md:w-[60%]",
                        "bottom-0 left-[-12%] w-[78%] rotate-180 md:w-[48%]",
                    ].map((position) => (
                        <svg
                            key={position}
                            viewBox="0 0 760 580"
                            className={`absolute ${position}`}
                            fill="none"
                            stroke="currentColor"
                            focusable="false"
                        >
                            <path d="M0 42H760M0 320H760M82 0V580M638 0V580" strokeWidth="0.7" />
                            <path d="M360 0V580M25 0V580M0 385H760" strokeDasharray="5 8" />
                            <path d="M70 18H650M76 24l12-12M354 24l12-12M632 24l12-12M58 30V332M52 48l12-12M52 326l12-12" />
                            {Array.from({ length: 9 }, (_, index) => {
                                const r = 278 - index * 13
                                return (
                                    <path
                                        key={r}
                                        d={`M${360 - r} 580V320a${r} ${r} 0 0 1 ${2 * r} 0V580`}
                                        strokeWidth={index === 0 || index === 8 ? 1.6 : 1}
                                    />
                                )
                            })}
                        </svg>
                    ))}
                </div>

                {/*
    Illustrative projects for the initial design.
    Replace images and details with actual client projects later.
  */}
                {(() => {
                    const projects = [
                        {
                            category: "RESIDENTIAL / ILLUSTRATIVE PROJECT",
                            title: "Garden Residence",
                            image:
                                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
                            description: "A contemporary residential space."
                        },
                        {
                            category: "INTERIORS / ILLUSTRATIVE PROJECT",
                            title: "Timber & Stone Interior",
                            image:
                                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85",
                            description: "Thoughtful interiors with natural finishes."
                        },
                        {
                            category: "ARCHITECTURE / ILLUSTRATIVE PROJECT",
                            title: "Modern Architecture",
                            image:
                                "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600&q=85",
                            description: "Contemporary architectural design."
                        }
                    ];

                    return (
                        <PortfolioProjects projects={projects} />
                    );
                })()}

            </section>

            {/* Statistics Section */}
            <section className="bg-[#26271F] px-6 py-20 text-[#F8F6F1] sm:px-10 lg:px-14 lg:py-4">

                <div className="mx-auto grid max-w-[1600px] grid-cols-2 lg:grid-cols-4">

                    {[
                        { value: 12, label: "Service categories" },
                        { value: 2, label: "Modular offerings" },
                        { value: 2, label: "Painting environments" },
                        { value: 4, label: "Project phases" },
                    ].map((item, index) => (
                        <div
                            key={item.label}
                            className={`border-white/30 px-5 py-5 sm:px-8 lg:px-7 ${index % 2 !== 0 ? "border-l" : ""
                                } ${index >= 2 ? "border-t lg:border-t-0" : ""
                                } ${index >= 1 ? "lg:border-l" : "lg:border-l-0"
                                }`}
                        >
                            <h3
                                data-count={item.value}
                                className="font-serif text-5xl sm:text-6xl lg:text-7xl"
                            >
                                00
                            </h3>

                            <p className="mt-4 text-sm font-medium sm:text-base">
                                {item.label}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* ================================== */}
            {/* 04. HOW WE WORK */}
            {/* ================================== */}

            <section className="bg-[#F8F6F1] px-6 py-16 text-[#26271F] sm:px-10 sm:py-20 lg:px-14 lg:py-24">

                <div className="mx-auto max-w-[1600px]">

                    {/* Section Heading */}
                    <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">

                        <div>
                            <ProcessReveal>
                                <div className="mb-7 flex items-center gap-3">
                                    <span className="h-px w-8 bg-[#605E52]" />

                                    <span className="text-xs font-semibold tracking-[0.2em] text-[#605E52]">
                                        04 / HOW WE WORK
                                    </span>
                                </div>
                            </ProcessReveal>

                            <ProcessReveal delay={120}>
                                <h2 className="font-serif text-5xl leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[88px]">
                                    A considered{" "}
                                    <span className="font-normal italic text-[#777568]">
                                        process.
                                    </span>
                                </h2>
                            </ProcessReveal>
                        </div>

                        <ProcessReveal delay={250}>
                            <Link
                                to="/our-process"
                                className="group inline-flex w-fit items-center gap-8 border-b border-[#26271F] pb-4 text-sm font-semibold transition-all duration-300 hover:gap-11"
                            >
                                Explore Our Process

                                <ArrowUpRight
                                    size={20}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </ProcessReveal>

                    </div>

                    {/* Image + Process Accordion */}
                    <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

                        {/* Left - Project Image */}
                        <ProcessReveal delay={150}>
                            <div className="relative overflow-hidden bg-[#E8E5DC]">

                                <img
                                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85"
                                    alt="Contemporary residential construction project"
                                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                                    loading="lazy"
                                />

                                <div className="pointer-events-none absolute inset-0 border border-[#26271F]/10" />

                            </div>
                        </ProcessReveal>

                        {/* Right - Process Steps */}
                        <div className="border-t border-[#C9C6BA]">

                            {[
                                {
                                    title: "Consultation",
                                    description:
                                        "Tell us what you want to change, where the work will happen and what budget and timeline you have in mind. We identify what needs a closer look on site.",
                                },
                                {
                                    title: "Planning",
                                    description:
                                        "We agree on the scope, materials, site requirements and sequence of work. Where useful, we review samples or layouts with you before execution.",
                                },
                                {
                                    title: "Execution",
                                    description:
                                        "Our team carries out the agreed work with attention to workmanship, coordination and quality at every stage.",
                                },
                                {
                                    title: "Completion",
                                    description:
                                        "We review the finished work, check the details and make sure everything meets the agreed requirements before handover.",
                                },
                            ].map((step, index) => {

                                const isActive = activeProcessStep === index;

                                return (
                                    <div
                                        key={step.title}
                                        className="border-b border-[#C9C6BA]"
                                    >

                                        {/* Accordion Heading */}
                                        <button
                                            type="button"
                                            aria-expanded={isActive}
                                            aria-controls={`process-panel-${index}`}
                                            onClick={() => setActiveProcessStep(index)}
                                            className="flex w-full items-center gap-5 py-5 text-left sm:py-6"
                                        >

                                            <span className="shrink-0 text-sm font-semibold text-[#605E52]">
                                                0{index + 1}
                                            </span>

                                            <span
                                                className={`flex-1 font-serif text-2xl tracking-tight transition-colors duration-500 sm:text-3xl ${isActive
                                                    ? "text-[#26271F]"
                                                    : "text-[#777568]"
                                                    }`}
                                            >
                                                {step.title}
                                            </span>

                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center text-2xl font-light transition-transform duration-500">
                                                {isActive ? "−" : "+"}
                                            </span>

                                        </button>

                                        {/* Accordion Description */}
                                        <div
                                            id={`process-panel-${index}`}
                                            aria-hidden={!isActive}
                                            className={`grid transition-[grid-template-rows] duration-700 ease-in-out ${isActive
                                                ? "grid-rows-[1fr]"
                                                : "grid-rows-[0fr]"
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p
                                                    className={`max-w-[760px] pb-6 pl-8 text-sm leading-7 text-[#777568] transition-all duration-700 sm:pl-9 sm:text-base ${isActive
                                                        ? "translate-y-0 opacity-100"
                                                        : "-translate-y-3 opacity-0"
                                                        }`}
                                                >
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

            </section>



            {/* 05 / CLIENT TESTIMONIALS */}
            <section className="bg-[#EFEBE3] px-6 py-24 text-[#26271F] sm:px-10 lg:px-14 lg:py-32">

                <div className="relative mx-auto max-w-[1600px]">
                    {/* Architectural Background Illustration */}
                    <div className="pointer-events-none absolute right-[-40px] top-[-150px] z-0 hidden w-[1500px] opacity-[0.50] lg:block">
                        <img
                            src={architecturalSketch}
                            alt=""
                            aria-hidden="true"
                            className="h-auto w-full object-contain"
                        />
                    </div>

                    {/* Section Heading */}
                    <div className="relative z-10 mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">

                        <ProcessReveal>
                            <div className="mb-8 flex items-center gap-3">
                                <span className="h-px w-8 bg-[#605E52]" />
                                <span className="text-xs font-semibold tracking-[0.2em] text-[#605E52]">
                                    05 / CLIENT PERSPECTIVES
                                </span>
                            </div>

                            <h2 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                                Good work.
                                <br />
                                <span className="font-normal italic text-[#777568]">
                                    Good words.
                                </span>
                            </h2>
                        </ProcessReveal>

                        <ProcessReveal delay={150}>
                            <p className="max-w-[440px] text-base leading-8 font-medium lg:ml-auto">
                                Every project tells a story. Here are a few
                                perspectives on the experience of working
                                with IQ – Innovation Quality.
                            </p>
                        </ProcessReveal>

                    </div>

                    {/* Testimonial Cards */}
                    {testimonials.length > 0 && (
                        <div className="grid gap-5 lg:grid-cols-[0.80fr_0.80fr]">

                            {/* Featured Testimonial */}
                            <div
                                key={`featured-${activeTestimonial}`}
                                className="testimonial-enter flex min-h-[390px] flex-col justify-between rounded-[18px] bg-[#26271F] p-7 text-[#F8F6F1] 
                                shadow-[12px_16px_30px_rgba(38,39,31,0.16),-5px_-5px_18px_rgba(255,255,255,0.25)] sm:p-10 lg:min-h-[470px] lg:p-14"
                            >

                                <div>

                                    <div className="mb-9 flex items-center justify-between">
                                        <span className="text-xs font-semibold tracking-[0.18em] text-white/60">
                                            FEATURED REVIEW
                                        </span>

                                        <span className="text-sm tracking-[0.2em] text-[#D5C9A7]">
                                            {"★".repeat(testimonials[activeTestimonial % testimonials.length].rating)}
                                        </span>
                                    </div>

                                    <span className="font-serif text-6xl leading-none text-[#B6B19F]">
                                        “
                                    </span>

                                    <h3 className="mt-2 max-w-[680px] font-serif text-3xl leading-[1.2] sm:text-4xl lg:text-[48px]">
                                        {testimonials[activeTestimonial % testimonials.length].quote}
                                    </h3>

                                </div>

                                <div className="mt-10 flex items-center gap-4 border-t border-white/20 pt-7">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 font-serif text-lg">
                                        {testimonials[activeTestimonial % testimonials.length].initials}
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">
                                            {testimonials[activeTestimonial % testimonials.length].name}
                                        </p>

                                        <p className="mt-1 text-xs text-white/60">
                                            {testimonials[activeTestimonial % testimonials.length].role}
                                            {testimonials[activeTestimonial % testimonials.length].isDemo && " · Demo review"}
                                        </p>
                                    </div>

                                </div>

                            </div>

                            {/* Supporting Testimonials */}
                            <div className="flex flex-col gap-5 rounded-[18px] shadow-[10px_12px_24px_rgba(38,39,31,0.08),-5px_-5px_16px_rgba(255,255,255,0.3)]">

                                {testimonials.length > 1 &&
                                    [1, 2].slice(0, testimonials.length - 1).map((offset) => {

                                        const index =
                                            (activeTestimonial + offset) % testimonials.length;

                                        const testimonial = testimonials[index];

                                        return (
                                            <div
                                                key={`${activeTestimonial}-${testimonial.id}`}
                                                className="testimonial-enter flex flex-1 flex-col justify-between border border-[#D5D1C6] p-7 sm:p-9"
                                                style={{
                                                    animationDelay: `${offset * 120}ms`,
                                                }}
                                            >

                                                <div>

                                                    <div className="mb-6 flex items-center justify-between">
                                                        <span className="text-xs font-semibold tracking-[0.16em] text-[#777568]">
                                                            CLIENT REVIEW
                                                        </span>

                                                        <span className="text-sm tracking-widest">
                                                            {"★".repeat(testimonial.rating)}
                                                        </span>
                                                    </div>

                                                    <h3 className="font-serif text-2xl leading-snug sm:text-3xl">
                                                        “{testimonial.quote}”
                                                    </h3>

                                                </div>

                                                <div className="mt-8 flex items-center gap-3 border-t border-[#D5D1C6] pt-5">

                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9E5DA] font-serif text-sm">
                                                        {testimonial.initials}
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-semibold">
                                                            {testimonial.name}
                                                        </p>

                                                        <p className="mt-1 text-xs text-[#777568]">
                                                            {testimonial.role}
                                                            {testimonial.isDemo && " · Demo review"}
                                                        </p>
                                                    </div>

                                                </div>

                                            </div>
                                        );
                                    })}

                            </div>

                        </div>
                    )}

                    {/* Carousel Controls */}
                    {testimonials.length > 1 && (
                        <div className="mt-10 flex items-center justify-between border-t border-[#D5D1C6] pt-7">

                            <span className="text-xs font-semibold tracking-widest text-[#777568]">
                                CLIENT EXPERIENCES
                            </span>

                            <div className="flex items-center gap-5">

                                <span className="text-sm font-semibold tabular-nums">
                                    {String(activeTestimonial + 1).padStart(2, "0")}
                                    {" / "}
                                    {String(testimonials.length).padStart(2, "0")}
                                </span>

                                <button
                                    type="button"
                                    aria-label="Previous testimonial"
                                    onClick={() =>
                                        setActiveTestimonial((current) =>
                                            (current - 1 + testimonials.length) % testimonials.length
                                        )
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-full border 
                                    border-[#BDB9AD] transition-all duration-300 hover:bg-[#26271F] hover:text-white"
                                >
                                    <ArrowLeft size={18} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next testimonial"
                                    onClick={() =>
                                        setActiveTestimonial((current) =>
                                            (current + 1) % testimonials.length
                                        )
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-full border 
                                    border-[#BDB9AD] transition-all duration-300 hover:bg-[#26271F] hover:text-white"
                                >
                                    <ArrowRight size={18} />
                                </button>

                            </div>

                        </div>
                    )}

                </div>
            </section>

            {/* Start a Conversation */}
            <StartConversation />


            {/* Footer */}
            <Footer />
            <EnquiryModal />
            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="whatsapp-float fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center 
                 justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 
                 transition-all duration-300 hover:scale-110 hover:shadow-xl">
                <SiWhatsapp size={28} />
            </a>


        </main>
    );
}



export default HomePage;

