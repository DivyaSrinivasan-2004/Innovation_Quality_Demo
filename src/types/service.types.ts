export interface Service {
    id: string;
    title: string;
    slug: string;
    description: string;
    image: string;
    imageAlt?: string;
    path?: string;
    sortOrder: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}