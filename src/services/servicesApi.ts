
import { initialServices } from "../data/services";
import type { Service } from "../types/service.types";

// Temporary data source.
// Replace this with the backend API when admin integration is ready.

export async function getPublicServices(): Promise<Service[]> {
    return initialServices
        .filter((service) => service.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getServiceBySlug(
    slug: string
): Promise<Service | undefined> {
    const services = await getPublicServices();

    return services.find((service) => service.slug === slug);
}
