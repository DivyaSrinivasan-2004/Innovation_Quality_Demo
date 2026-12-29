
import type { Service } from "../types/service.types";
import constructionImage from "../assets/services/construction.png";
import civilWorksImage from "../assets/services/civil-works.png";
import interiorPaintingImage from "../assets/services/interior-exterior-painting.png";
import decorativeImage from "../assets/services/decorative-painting.png";
import textureFinishesImage from "../assets/services/texture-finishes.png";
import wallpapersImage from "../assets/services/wallpapers.png";
import fabricsImage from "../assets/services/fabrics.png";
import interiorWorksImage from "../assets/services/interior-works.png";
import metalCoatingsImage from "../assets/services/metal-coatings.png";
import modularKitchensWardrobesImage from "../assets/services/modular-kitchens-wardrobes.png";
import swimmingPoolMaintenanceImage from "../assets/services/swimming-pool-maintenance.png";
import waterProofingImage from "../assets/services/waterproofing.png";

export const initialServices: Service[] = [
    {
        id: "1",
        title: "Construction",
        slug: "construction",
        description:
            "Building works planned around the site, scope and agreed finishes.",
        image: constructionImage,
        sortOrder: 1,
        isActive: true,
    },
    {
        id: "2",
        title: "Civil Works",
        slug: "civil-works",
        description:
            "Masonry, plastering and site improvements for new and existing spaces.",
        image: civilWorksImage,
        sortOrder: 2,
        isActive: true,
    },
    {
        id: "3",
        title: "Interior & Exterior Painting",
        slug: "interior-exterior-painting",
        description:
            "Paint systems suited to indoor surfaces and weather-exposed exteriors.",
        image: interiorPaintingImage,
        sortOrder: 3,
        isActive: true,
    },
    {
        id: "4",
        title: "Decorative Painting",
        slug: "decorative-painting",
        description:
            "Feature walls and decorative paint effects that bring focus to a room.",
        image: decorativeImage,
        sortOrder: 4,
        isActive: true,
    },
    {
        id: "5",
        title: "Texture Finishes",
        slug: "texture-finishes",
        description:
            "Tactile surfaces with depth, from subtle grain to more pronounced relief.",
        image: textureFinishesImage,
        sortOrder: 5,
        isActive: true,
    },
    {
        id: "6",
        title: "Wallpapers",
        slug: "wallpapers",
        description:
            "Wallpaper selection and installation, with care at seams and corners.",
        image: wallpapersImage,
        sortOrder: 6,
        isActive: true,
    },
    {
        id: "7",
        title: "Fabrics",
        slug: "fabrics",
        description:
            "Interior fabrics selected for how a room looks, feels and is used.",
        image: fabricsImage,
        sortOrder: 7,
        isActive: true,
    },
    {
        id: "8",
        title: "Metal Coatings",
        slug: "metal-coatings",
        description:
            "Protective and decorative coatings for metalwork.",
        image: metalCoatingsImage,
        sortOrder: 8,
        isActive: true,
    },
    {
        id: "9",
        title: "Waterproofing",
        slug: "waterproofing",
        description:
            "Waterproofing for terraces, wet areas and other vulnerable surfaces.",
        image: waterProofingImage,
        sortOrder: 9,
        isActive: true,
    },
    {
        id: "10",
        title: "Swimming Pool Maintenance",
        slug: "PoolMaintenanceImage",
        description:
            "Routine care for pool water, surfaces and filtration equipment.",
        image: swimmingPoolMaintenanceImage,
        sortOrder: 10,
        isActive: true,
    },
    {
        id: "11",
        title: "Interior Works",
        slug: "interior-works",
        description:
            "Interior fit-outs that bring finishes and joinery together.",
        image: interiorWorksImage,
        sortOrder: 11,
        isActive: true,
    },
    {
        id: "12",
        title: "Modular Kitchens & Wardrobes",
        slug: "modular-kitchens-wardrobes",
        description:
            "Kitchen cabinetry and wardrobe storage arranged around daily routines.",
        image: modularKitchensWardrobesImage,
        sortOrder: 12,
        isActive: true,
    },
];


