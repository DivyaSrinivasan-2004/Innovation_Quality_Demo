import gardenResidenceImage from '../assets/images/projects/garden-residence.webp'
import timberStoneImage from '../assets/images/projects/timber-stone-interior.webp'
import arcFacadeImage from '../assets/images/projects/arc-facade.webp'
import courtyardPoolImage from '../assets/images/projects/courtyard-pool.webp'
import fittedKitchenImage from '../assets/images/projects/fitted-kitchen.webp'

// ========================================
// TYPES AND INTERFACES
// ========================================

export type ProjectCategory =
  | 'Residential'
  | 'Interiors'
  | 'Commercial'

export type ProjectFilter = 'All' | ProjectCategory

export interface GalleryImage {
  src: string
  alt: string
  caption: string
}

export interface DesignHighlight {
  label: string
  title: string
  description: string
  imageNumber: number
}

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  image: string
  imageAlt: string
  type: 'Illustrative Project'
  path: string

  subtitle: string
  overview: string
  gallery: GalleryImage[]
  highlights: DesignHighlight[]
  relevantServices: string[]
}

// ========================================
// CATEGORY FILTERS
// ========================================

export const projectCategories: ProjectFilter[] = [
  'All',
  'Residential',
  'Interiors',
  'Commercial',
]

// ========================================
// LOAD ADDITIONAL WEBP IMAGES
// ========================================

const galleryAssets = import.meta.glob<string>(
  '../assets/images/projects/*.{webp,jpeg,jpg,png}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

function createGallery(
  slug: string,
  captions: string[]
): GalleryImage[] {
  const extensions = ['webp', 'jpeg', 'jpg', 'png']

  return captions.flatMap((caption, index) => {
    const number = String(index + 2).padStart(2, '0')

    const src = extensions
      .map(
        (extension) =>
          galleryAssets[
            `../assets/images/projects/${slug}-${number}.${extension}`
          ]
      )
      .find((image) => Boolean(image))

    if (!src) return []

    return [
      {
        src,
        alt: caption,
        caption,
      },
    ]
  })
}

// ========================================
// PROJECT 01 — GARDEN RESIDENCE
// ========================================

export const projects: Project[] = [
  {
    id: '01',
    slug: 'garden-residence',
    title: 'Garden Residence',
    category: 'Residential',
    image: gardenResidenceImage,
    imageAlt:
      'Contemporary garden residence with timber cladding and large glass windows',
    type: 'Illustrative Project',
    path: '/projects/garden-residence',

    subtitle:
      'A residential reference for full-height glazing and a sheltered garden edge.',

    overview:
      'The warm interior lighting and dark exterior surfaces make a clear distinction between home and garden without closing off the view.',

    gallery: createGallery('garden-residence', [
      'Interior perspective and natural light',
      'Exterior materials and surface detailing',
      'Sheltered outdoor living inspiration',
      'Interior architectural detailing',
      'Garden and landscape inspiration',
    ]),

    highlights: [
      {
        label: 'Light',
        title: 'Full-height glazing',
        description:
          'Large glazed openings create a visual connection with the surrounding landscape.',
        imageNumber: 2,
      },
      {
        label: 'Material',
        title: 'Exterior finishes',
        description:
          'Dark exterior surfaces offer contrast against natural greenery.',
        imageNumber: 3,
      },
      {
        label: 'Space',
        title: 'Connected living',
        description:
          'Sheltered outdoor spaces extend the experience of everyday living.',
        imageNumber: 4,
      },
    ],

    relevantServices: [
      'construction',
      'civil-works',
      'interior-exterior-painting',
      'interior-works',
    ],
  },

  // ========================================
  // PROJECT 02 — TIMBER & STONE INTERIOR
  // ========================================

  {
    id: '02',
    slug: 'timber-stone-interior',
    title: 'Timber & Stone Interior',
    category: 'Interiors',
    image: timberStoneImage,
    imageAlt:
      'Contemporary interior featuring timber, stone and architectural glazing',
    type: 'Illustrative Project',
    path: '/projects/timber-stone-interior',

    subtitle:
      'An interior reference exploring natural materials, open spaces and considered finishes.',

    overview:
      'The combination of timber, stone and natural light creates a calm interior where materials and architectural details work together without overwhelming the space.',

    gallery: createGallery('timber-stone-interior', [
      'Natural timber interior inspiration',
      'Stone surfaces and material detailing',
      'Open-plan living and dining spaces',
      'Architectural lighting inspiration',
      'Interior joinery and finishing details',
    ]),

    highlights: [
      {
        label: 'Material',
        title: 'Natural textures',
        description:
          'Timber and stone introduce warmth, depth and character to interior spaces.',
        imageNumber: 2,
      },
      {
        label: 'Finish',
        title: 'Considered surfaces',
        description:
          'Coordinated finishes help create a consistent architectural identity.',
        imageNumber: 3,
      },
      {
        label: 'Space',
        title: 'Open-plan living',
        description:
          'Connected interior spaces encourage movement and visual continuity.',
        imageNumber: 4,
      },
    ],

    relevantServices: [
      'interior-works',
      'texture-finishes',
      'decorative-painting',
      'modular-kitchens-wardrobes',
    ],
  },

  // ========================================
  // PROJECT 03 — ARC FACADE
  // ========================================

  {
    id: '03',
    slug: 'arc-facade',
    title: 'Arc Façade',
    category: 'Commercial',
    image: arcFacadeImage,
    imageAlt:
      'Curved contemporary commercial building facade viewed against a blue sky',
    type: 'Illustrative Project',
    path: '/projects/arc-facade',

    subtitle:
      'A commercial architectural reference for curved forms and expressive exterior surfaces.',

    overview:
      'Repeated horizontal lines and sweeping curves create a distinctive architectural rhythm, showing how geometry and exterior finishes can shape the identity of a commercial building.',

    gallery: createGallery('arc-facade', [
      'Curved architectural forms',
      'Metal facade and surface inspiration',
      'Contemporary commercial glazing',
      'Structural geometry and architectural rhythm',
      'Exterior facade detailing',
    ]),

    highlights: [
      {
        label: 'Form',
        title: 'Curved geometry',
        description:
          'Expressive architectural forms create a strong visual identity.',
        imageNumber: 2,
      },
      {
        label: 'Surface',
        title: 'Facade finishes',
        description:
          'Exterior surface treatments contribute to appearance and protection.',
        imageNumber: 3,
      },
      {
        label: 'Rhythm',
        title: 'Architectural continuity',
        description:
          'Repeated lines and materials establish visual consistency.',
        imageNumber: 4,
      },
    ],

    relevantServices: [
      'construction',
      'civil-works',
      'metal-coatings',
      'interior-exterior-painting',
    ],
  },

  // ========================================
  // PROJECT 04 — COURTYARD POOL
  // ========================================

  {
    id: '04',
    slug: 'courtyard-pool',
    title: 'Courtyard Pool',
    category: 'Residential',
    image: courtyardPoolImage,
    imageAlt:
      'Contemporary white residence with an outdoor courtyard swimming pool',
    type: 'Illustrative Project',
    path: '/projects/courtyard-pool',

    subtitle:
      'A residential reference for outdoor living, pool surfaces and contemporary architectural finishes.',

    overview:
      'Clean architectural forms and reflective water surfaces create a relaxed outdoor setting, where the pool and surrounding finishes become part of the wider residential experience.',

    gallery: createGallery('courtyard-pool', [
      'Swimming pool surface inspiration',
      'Outdoor flooring and poolside finishes',
      'Residential courtyard and outdoor living',
      'Water features and architectural details',
      'Exterior landscaping inspiration',
    ]),

    highlights: [
      {
        label: 'Water',
        title: 'Pool surfaces',
        description:
          'Pool finishes influence the appearance and everyday experience of outdoor spaces.',
        imageNumber: 2,
      },
      {
        label: 'Protection',
        title: 'Outdoor finishes',
        description:
          'Exterior materials should be selected with exposure and maintenance in mind.',
        imageNumber: 3,
      },
      {
        label: 'Space',
        title: 'Courtyard living',
        description:
          'Outdoor spaces provide a natural extension to the residential environment.',
        imageNumber: 4,
      },
    ],

    relevantServices: [
      'PoolMaintenanceImage',
      'waterproofing',
      'civil-works',
      'interior-exterior-painting',
    ],
  },

  // ========================================
  // PROJECT 05 — THE FITTED KITCHEN
  // ========================================

  {
    id: '05',
    slug: 'fitted-kitchen',
    title: 'The Fitted Kitchen',
    category: 'Interiors',
    image: fittedKitchenImage,
    imageAlt:
      'Elegant fitted kitchen with white cabinetry and a central kitchen island',
    type: 'Illustrative Project',
    path: '/projects/fitted-kitchen',

    subtitle:
      'An interior reference for fitted cabinetry, practical storage and everyday kitchen living.',

    overview:
      'Coordinated cabinetry, work surfaces and lighting create a kitchen that balances visual simplicity with practical everyday use, allowing storage and preparation areas to work together.',

    gallery: createGallery('fitted-kitchen', [
      'Fitted kitchen cabinetry inspiration',
      'Worktop and surface detailing',
      'Practical kitchen storage inspiration',
      'Kitchen lighting and island design',
      'Cabinet hardware and finishing details',
    ]),

    highlights: [
      {
        label: 'Joinery',
        title: 'Fitted cabinetry',
        description:
          'Cabinet layouts can be considered around the available space and daily routines.',
        imageNumber: 2,
      },
      {
        label: 'Material',
        title: 'Worktop finishes',
        description:
          'Surface choices balance appearance, usability and maintenance.',
        imageNumber: 3,
      },
      {
        label: 'Function',
        title: 'Practical storage',
        description:
          'Thoughtful storage arrangements help make everyday kitchen activities easier.',
        imageNumber: 4,
      },
    ],

    relevantServices: [
      'modular-kitchens-wardrobes',
      'interior-works',
      'interior-exterior-painting',
      'texture-finishes',
    ],
  },
]