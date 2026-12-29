import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../../../data/projects";
import type { Service } from "../../../types/service.types";

export default function ServiceProjects({ service }: { service: Service }) {
  const matches = projects.filter((project) =>
    project.relevantServices.includes(service.slug)
  );

  if (!matches.length) return null;

  return (
    <section
      aria-labelledby="service-projects-title"
      className="bg-paper px-6 pt-10 pb-3 text-ink sm:px-10 lg:px-14 lg:pt-14 lg:pb-5"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="service-projects-title"
            className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] lg:text-base"
          >
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-muted" />
            Recent {service.title} projects
          </h2>
          <p className="text-sm italic text-muted">Illustrative portfolio examples</p>
        </div>

        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((project) => (
            <li key={project.slug}>
              <Link
                to={project.path}
                className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="aspect-[2/1] overflow-hidden rounded-lg bg-linen lg:aspect-[11/5]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  />
                </div>
                <div className="flex items-end justify-between gap-3 px-3 pt-4 lg:px-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-heading text-2xl xl:text-[1.75rem] leading-tight tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={24}
                    strokeWidth={1.5}
                    className="mb-1 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
