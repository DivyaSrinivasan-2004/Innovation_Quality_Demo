
import { useEffect, useRef, useState } from "react";
import servicesHeroImage from "../../assets/services/services-hero.png";

export default function ServicesHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="page-hero border-b border-ink/15"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={servicesHeroImage}
          alt=""
          fetchPriority="high"
          className="page-hero-image hero-image-enter object-cover object-center"
        />
      </div>

      {/* Shared Hero Gradients */}
      <div
        aria-hidden="true"
        className="page-hero-overlay"
      />

      <div
        aria-hidden="true"
        className="page-hero-navbar-overlay"
      />

      {/* Hero Content */}
      <div className="site-container page-hero-content">
        <div
          className={`max-w-5xl transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* Section Label */}
          <div className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink">
            <span className="h-px w-8 bg-ink" />

            WHAT WE DO
          </div>

          {/* Main Heading */}
          <h1 className="page-hero-title text-ink">
            Build, finish,{" "}
            <span className="italic text-muted">
              and maintain.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-lg text-sm font-medium leading-[1.9] text-muted md:text-base">
            Explore our IQ service categories. Photography
            illustrates each service and does not depict
            completed IQ projects.
          </p>
        </div>
      </div>
    </section>
  );
}
