
import type { Service } from "../../types/service.types";
import ServiceCard from "./ServiceCard";

interface ServicesGridProps {
    services: Service[];
}

export default function ServicesGrid({ services }: ServicesGridProps) {
    if (services.length === 0) {
        return (
            <div className="py-20 text-center text-[#777568]">
                No services are currently available.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
                <ServiceCard
                    key={service.id}
                    service={service}
                />
            ))}
        </div>
    );
}
