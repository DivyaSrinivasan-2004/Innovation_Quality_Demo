
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowUpRight, 
  Building2,
  Paintbrush,
  Layers,
  Sparkles,
  Image as ImageIcon,
  Armchair,
  ShieldCheck,
  Droplets,
  Waves,
  Sofa,
  ChefHat,
  House,
  ClipboardCheck,
} from "lucide-react";

import { getPublicServices } from "../../services/servicesApi";
import type { Service } from "../../types/service.types";
import ProcessReveal from "../../components/ProcessReveal";
import ServiceProjects from "./components/ServiceProjects";
import Footer from "../Home/Footer";

interface ServiceContent {
  subtitle: string;
  heading: string;
  description: string;
  points: string[];
}

const serviceContent: Record<string, ServiceContent> = {
  construction: {
    subtitle: "Thoughtful construction, planned around your site, scope and finish.",
    heading: "Built with care, from ground to finish.",
    description:
      "We handle construction projects with a focus on structural integrity, quality execution and a smooth, well-managed process from start to completion.",
    points: [
      "New construction",
      "Structural and civil coordination",
      "Finishing and handover",
    ],
  },

  "civil-works": {
    subtitle: "Reliable civil works built on careful planning and execution.",
    heading: "Strong foundations. Lasting results.",
    description:
      "From site preparation to essential structural works, we focus on quality, precision and dependable execution.",
    points: [
      "Site preparation",
      "Structural works",
      "Civil finishing",
    ],
  },

  "interior-exterior-painting": {
    subtitle: "Bring your spaces to life with considered colours and finishes.",
    heading: "A better finish changes everything.",
    description:
      "Our interior and exterior painting solutions focus on surface preparation, quality materials and a clean, lasting finish.",
    points: [
      "Interior painting",
      "Exterior painting",
      "Surface preparation and finishing",
    ],
  },

  "decorative-painting": {
    subtitle: "Distinctive decorative finishes for spaces with character.",
    heading: "Make every wall a statement.",
    description:
      "Explore decorative painting solutions that bring texture, personality and visual depth to your interiors.",
    points: [
      "Feature wall finishes",
      "Decorative techniques",
      "Custom wall treatments",
    ],
  },

  "texture-finishes": {
    subtitle: "Add depth and character through carefully selected textures.",
    heading: "Texture that transforms a space.",
    description:
      "Create distinctive surfaces with finishes that balance visual appeal and practical performance.",
    points: [
      "Textured wall finishes",
      "Contemporary surface treatments",
      "Custom finish applications",
    ],
  },

  wallpapers: {
    subtitle: "Thoughtfully selected wallpapers for beautiful interiors.",
    heading: "Give your walls a new perspective.",
    description:
      "Discover wallpaper solutions that bring patterns, colours and character into your living and working spaces.",
    points: [
      "Wallpaper selection",
      "Wall preparation",
      "Professional installation",
    ],
  },

  fabrics: {
    subtitle: "Finishing touches that bring comfort and character.",
    heading: "Details that make a space feel complete.",
    description:
      "Explore furnishing fabrics and textile solutions that complement your interior design.",
    points: [
      "Fabric selection",
      "Custom furnishing",
      "Interior styling",
    ],
  },

  "metal-coatings": {
    subtitle: "Protective finishes designed for lasting performance.",
    heading: "Protection with a quality finish.",
    description:
      "Our metal coating solutions help protect surfaces while maintaining a clean and considered appearance.",
    points: [
      "Surface preparation",
      "Protective coatings",
      "Finishing and inspection",
    ],
  },

  waterproofing: {
    subtitle: "Protect your property against unwanted water penetration.",
    heading: "Keep moisture out. Keep quality in.",
    description:
      "Practical waterproofing solutions designed to protect buildings and surfaces from moisture-related damage.",
    points: [
      "Terrace waterproofing",
      "Bathroom and wet-area protection",
      "Leakage treatment",
    ],
  },

  "pool-maintenance": {
    subtitle: "Keep your swimming pool clean, safe and ready to enjoy.",
    heading: "A better pool starts with better care.",
    description:
      "Swimming pool maintenance solutions focused on cleanliness, water quality and regular upkeep.",
    points: [
      "Pool cleaning",
      "Water quality maintenance",
      "Pool surface care",
    ],
  },

  "interior-works": {
    subtitle: "Considered interior solutions designed around everyday living.",
    heading: "Interiors made to feel like yours.",
    description:
      "We bring together materials, finishes and functional details to create balanced interior spaces.",
    points: [
      "Interior planning",
      "Material and finish selection",
      "Interior execution",
    ],
  },

  "modular-kitchens-wardrobes": {
    subtitle: "Smart storage and thoughtful designs for modern living.",
    heading: "Designed around the way you live.",
    description:
      "Functional modular kitchens and wardrobes that make better use of available space without compromising on style.",
    points: [
      "Modular kitchen solutions",
      "Custom wardrobes",
      "Storage and cabinetry",
    ],
  },
};

const serviceIcons: Record<string, React.ElementType> = {
  construction: Building2,
  "civil-works": Layers,
  "interior-exterior-painting": Paintbrush,
  "decorative-painting": Sparkles,
  "texture-finishes": Layers,
  wallpapers: ImageIcon,
  fabrics: Sofa,
  "metal-coatings": ShieldCheck,
  waterproofing: Droplets,
  "pool-maintenance": Waves,
  "interior-works": Armchair,
  "modular-kitchens-wardrobes": ChefHat,
};

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Discuss your needs, site and scope.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Finalize design, costing and execution plan.",
  },
  {
    number: "03",
    title: "Build",
    description: "Execute with quality, safety and regular updates.",
  },
  {
    number: "04",
    title: "Handover",
    description: "Deliver a completed, ready-to-use space.",
  },
];

const pointIcons = [House, Layers, ClipboardCheck];

export default function ServiceDetailsPage() {
  const { serviceSlug } = useParams();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        setLoading(true);
        setError("");

        const data = await getPublicServices();

        if (isMounted) {
          setServices(data);
        }
      } catch (err) {
        console.error("Failed to load services:", err);

        if (isMounted) {
          setError("Unable to load services. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  const service = services.find(
    (item) => item.slug === serviceSlug && item.isActive
  );

  const content = service
    ? serviceContent[service.slug] ?? {
        subtitle: `Explore our ${service.title.toLowerCase()} solutions.`,
        heading: "Quality and care in every detail.",
        description: `Discover our ${service.title.toLowerCase()} services, planned around your requirements and delivered with attention to quality and execution.`,
        points: [
          "Understanding your requirements",
          "Planning and material selection",
          "Quality execution and finishing",
        ],
      }
    : null;

  const ServiceIcon = service
    ? serviceIcons[service.slug] ?? Building2
    : Building2;

  if (loading) {
    return (
      <>
        <main className="flex min-h-[60vh] items-center justify-center bg-paper">
          <p className="text-sm tracking-widest text-muted">
            LOADING SERVICE...
          </p>
        </main>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-paper px-6 text-center">
          <p className="text-muted">{error}</p>
          <Link to="/services" className="underline underline-offset-4">
            Back to all services
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  if (!service || !content) {
    return (
      <>
        <main className="flex min-h-[60vh] flex-col items-center justify-center bg-paper px-6 text-center">
          <h1 className="font-heading text-4xl text-ink">
            Service not found
          </h1>
          <Link
            to="/services"
            className="mt-6 underline underline-offset-4"
          >
            Back to all services
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="bg-paper text-ink">

        {/* 01 — SERVICE HERO */}

        <section className="page-hero border-b border-ink/15">

          <img
            src={service.image}
            alt=""
            fetchPriority="high"
            className="page-hero-image hero-image-enter"
          />

          <div
            aria-hidden="true"
            className="page-hero-overlay"
          />

          <div
            aria-hidden="true"
            className="page-hero-navbar-overlay"
          />

          <div className="site-container page-hero-content">

            <div className="max-w-5xl">

              <Link
                to="/services"
                className="mb-7 inline-flex items-center gap-2 border border-ink/20 bg-paper/80 px-4 py-3 text-sm text-ink backdrop-blur-sm transition-colors duration-300 hover:bg-ink hover:text-paper"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
                All services
              </Link>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink">
                  <span className="h-px w-8 bg-ink" />
                  Our services
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="page-hero-title text-ink"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 max-w-xl text-sm font-medium leading-[1.9] text-muted md:text-base"
              >
                {content.subtitle}
              </motion.p>

            </div>
          </div>
        </section>

        {/* 02 — HOW WE CAN HELP */}

        <section className="bg-paper px-6 pt-16 pb-8 sm:px-10 md:pt-24 md:pb-12 lg:px-14 lg:pt-28 lg:pb-16">

          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">

            {/* Service Image */}

            <figure className="min-w-0">

              <ProcessReveal className="group relative overflow-hidden bg-linen">
                <div className="aspect-[5/4] overflow-hidden lg:aspect-[7/5]">
                  <img
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out motion-safe:group-hover:scale-105"
                  />
                </div>

                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-5 right-5 flex h-16 w-16 items-center justify-center border border-stone bg-paper/95 sm:h-20 sm:w-20"
                >
                  <ServiceIcon size={34} strokeWidth={1.2} />
                </motion.div>
              </ProcessReveal>

              <ProcessReveal delay={150}>
                <figcaption className="mt-3 text-[11px] leading-relaxed text-muted">
                  {service.imageAlt || `${service.title} service`}
                </figcaption>
              </ProcessReveal>

            </figure>

            {/* Service Description */}

            <div className="min-w-0">

              <ProcessReveal>
                <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                  <span className="h-px w-8 bg-muted" />
                  How we can help
                </div>
              </ProcessReveal>

              <ProcessReveal delay={100}>
                <h2 className="font-heading text-[clamp(2.5rem,4.5vw,5rem)] leading-[1.06] tracking-[-0.045em] text-ink">
                  {content.heading}
                </h2>
              </ProcessReveal>

              <ProcessReveal delay={200}>
                <p className="mt-6 max-w-xl text-sm leading-[1.9] text-muted md:text-base">
                  {content.description}
                </p>
              </ProcessReveal>

              <div className="mt-8">

                {content.points.map((point, index) => {
                  const PointIcon =
                    pointIcons[index % pointIcons.length];

                  return (
                    <ProcessReveal
                      key={point}
                      delay={index * 120}
                    >
                      <div className="group flex items-center gap-5 border-t border-ink/15 py-5 transition-colors duration-300 hover:border-stone">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink/15 transition-colors duration-300 group-hover:border-stone group-hover:bg-linen">
                          <PointIcon size={23} strokeWidth={1.3} />
                        </div>

                        <h3 className="text-sm font-semibold text-ink md:text-base">
                          {point}
                        </h3>

                      </div>
                    </ProcessReveal>
                  );
                })}

                <div className="border-t border-ink/15" />

              </div>
            </div>

          </div>
        </section>

        {/* 03 — OUR PROCESS */}

        <section
          aria-labelledby="service-process-heading"
          className="border-y border-ink/15 bg-linen/60 px-6 py-8 text-ink sm:px-10 lg:px-14 lg:py-5"
        >
          <div className="mx-auto grid max-w-[1600px] items-center gap-y-6 lg:grid-cols-[38%_1fr]">
            <h2
              id="service-process-heading"
              className="text-balance font-heading text-3xl leading-tight tracking-[-0.045em] sm:text-4xl lg:pr-5 lg:text-[clamp(1.375rem,2.15vw,2.35rem)]"
            >
              A clear process.{" "}
              <span className="italic">A considered result.</span>
            </h2>

            <ol className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 lg:border-l lg:border-ink/15">
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-2 border-ink/15 px-3 py-1 odd:pl-0 even:border-l sm:border-l sm:first:border-l-0 sm:odd:pl-3 sm:first:pl-0 lg:py-1.5 lg:first:pl-5 xl:gap-3 xl:px-5 xl:odd:pl-5 xl:first:pl-8"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-ink/20 text-xs font-semibold xl:size-9 xl:text-sm">
                    {step.number}
                  </span>
                  <div className="pt-1 xl:pt-1.5">
                    <h3 className="font-body text-sm font-bold leading-5 xl:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink/80 2xl:text-sm">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 — RECENT PROJECTS */}
        <ServiceProjects service={service} />

        {/* 05 — CONSULTATION CTA */}

        <section className="bg-paper px-6 py-8 sm:px-10 lg:px-14 lg:py-10">

          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 rounded-2xl bg-ink px-7 py-9 text-paper shadow-xl sm:px-10 lg:flex-row lg:items-center lg:rounded-3xl lg:px-12 lg:py-10"
          >

            <div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px]">
                Planning a {service.title.toLowerCase()} project?
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-paper/80">
                Let's discuss your requirements and find the right solution for your space.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-8 bg-paper px-7 py-4 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-stone"
            >
              Talk to our team
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </Link>

          </motion.div>
        </section>

      </main>

      <Footer />
    </>
  );
}
