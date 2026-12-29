
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "../../types/service.types";

interface ServiceCardProps {
    service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
    return (
        <article className="group border-b border-[#C9C6BB] pb-7">

            {/* Service Image */}
            <Link
                to={`/services/${service.slug}`}
                className="relative block aspect-[4/3] overflow-hidden bg-[#DEDACF]"
            >
                <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            </Link>

            {/* Service Number */}
            <div className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#777568]">
                {String(service.sortOrder).padStart(2, "0")} / SERVICE
            </div>

            {/* Title and Arrow */}
            <div className="mt-3 flex items-start justify-between gap-3">

                <h3 className="max-w-[85%] font-serif text-3xl leading-[1.05] tracking-tight text-[#26271F] sm:text-4xl">
                    {service.title}
                </h3>

                <Link
                    to={`/services/${service.slug}`}
                    aria-label={`Explore ${service.title}`}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9C6BB] transition-all duration-300 group-hover:border-[#26271F] group-hover:bg-[#26271F] group-hover:text-white"
                >
                    <ArrowUpRight
                        size={22}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </Link>

            </div>

            {/* Description */}
            <p className="mt-4 max-w-[95%] text-base leading-7 text-[#777568]">
                {service.description}
            </p>

        </article>
    );
}
