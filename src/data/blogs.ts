
/* ========================================
   BLOG TYPES AND INTERFACES
======================================== */

export type BlogCategory =
  | 'Finishes'
  | 'Interiors'
  | 'Maintenance'

export type BlogFilter = 'All' | BlogCategory

export interface BlogSection {
  heading: string
  paragraphs: string[]
  image: string
  imageAlt: string
  imageCaption: string
}

export interface BlogTakeaway {
  title: string
  emphasis: string
  description: string
}

export interface Blog {
  id: string
  slug: string
  title: string
  category: BlogCategory
  description: string
  image: string
  imageAlt: string
  readingTime: number
  path: string
  isFeatured: boolean
  content: BlogSection[]
  takeaway: BlogTakeaway
  relevantServices: string[]
}

type BlogInput = Omit<Blog, 'readingTime'>

/* ========================================
   BLOG PAGE CONFIGURATION
======================================== */

export const blogConfig = {
  showFilters: false,
  showArticleCount: true,
}

/* ========================================
   DYNAMIC IMAGE LOADER
======================================== */

const blogAssets = import.meta.glob<string>(
  '../assets/images/blogs/*',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
)

export function getBlogImage(filename: string): string {
  const matchedImage = Object.entries(blogAssets).find(
    ([path]) => {
      const file = path.split('/').pop() ?? ''

      const validExtension =
        /\.(webp|jpeg|jpg|png)$/i.test(file)

      const baseName = file
        .replace(/\.[^.]+$/, '')
        .trim()
        .toLowerCase()

      return (
        validExtension &&
        baseName === filename.trim().toLowerCase()
      )
    }
  )

  return matchedImage?.[1] ?? ''
}

/* ========================================
   PAGE IMAGES
======================================== */

export const blogPageImages = {
  hero: getBlogImage('blog-hero'),
  consultation: getBlogImage('blog-consultation'),
}

/* ========================================
   BLOG CATEGORIES
======================================== */

export const blogCategories: BlogFilter[] = [
  'All',
  'Finishes',
  'Interiors',
  'Maintenance',
]

/* ========================================
   DYNAMIC READING TIME
======================================== */

export function calculateReadingTime(
  blog: BlogInput
): number {
  const articleText = [
    blog.title,
    blog.description,

    ...blog.content.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),

    blog.takeaway.title,
    blog.takeaway.emphasis,
    blog.takeaway.description,
  ].join(' ')

  const wordCount = articleText
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  const wordsPerMinute = 200

  return Math.max(
    1,
    Math.ceil(wordCount / wordsPerMinute)
  )
}

/* ========================================
   BLOG ARTICLE DATA
======================================== */

const blogData: BlogInput[] = [

  /* ======================================
     ARTICLE 01 — PAINT FINISH
  ====================================== */

  {
    id: '01',

    slug: 'choosing-the-right-paint-finish',

    title: 'Choosing the right paint finish',

    category: 'Finishes',

    description:
      'How sheen, surface preparation and daylight affect the way paint looks in your space.',

    image: getBlogImage('paint-finish'),

    imageAlt:
      'Contemporary interior featuring a deep blue painted wall and wooden furniture',

    path: '/blogs/choosing-the-right-paint-finish',

    isFeatured: true,

    content: [
      {
        heading: 'Judge the sample in place',

        paragraphs: [
          'Apply a sample to the wall and look at it in daylight and under your usual lamps. Check both the brightest and darkest areas before committing to a colour.',
        ],

        image: getBlogImage('paint-sample'),

        imageAlt:
          'Paint colour samples being compared against an interior wall',

        imageCaption:
          'Understanding colour in natural and artificial light.',
      },

      {
        heading: 'Match the sheen to the room',

        paragraphs: [
          "Lower-sheen finishes can soften the appearance of uneven walls. For frequent cleaning or moisture exposure, check the product’s washability and suitability for the surface rather than choosing by sheen alone.",
        ],

        image: getBlogImage('paint-sheen'),

        imageAlt:
          'Architectural wall displaying a subtle painted surface finish',

        imageCaption:
          'The relationship between surface texture, sheen and light.',
      },

      {
        heading: 'Plan for preparation',

        paragraphs: [
          'Sound paint depends on a sound surface. Work out whether cracks, loose coatings or moisture need attention before choosing a primer and topcoat.',
        ],

        image: getBlogImage('paint-preparation'),

        imageAlt:
          'Wall surface being prepared before painting',

        imageCaption:
          'Careful preparation before applying the final finish.',
      },
    ],

    takeaway: {
      title:
        'A beautiful finish begins with a well-prepared',

      emphasis: 'surface.',

      description:
        'Consider the surface, lighting and everyday use of the room before selecting your paint finish.',
    },

    relevantServices: [
      'interior-exterior-painting',
      'decorative-painting',
      'texture-finishes',
    ],
  },

  /* ======================================
     ARTICLE 02 — MODULAR KITCHEN
  ====================================== */

  {
    id: '02',

    slug: 'planning-a-modular-kitchen',

    title:
      'What to plan before ordering a modular kitchen',

    category: 'Interiors',

    description:
      'Start with measurements, appliances and the way you cook, then choose the cabinet finishes.',

    image: getBlogImage('modular-kitchen'),

    imageAlt:
      'Contemporary white modular kitchen with fitted cabinetry and a central island',

    path: '/blogs/planning-a-modular-kitchen',

    isFeatured: false,

    content: [
      {
        heading: 'Start with accurate measurements',

        paragraphs: [
          'Before selecting a kitchen layout, record the available dimensions, ceiling height, door openings and window positions. Identify existing plumbing, electrical connections and ventilation requirements.',

          'Confirm appliance dimensions and installation clearances before finalising cabinet sizes.',
        ],

        image: getBlogImage('kitchen-measurements'),

        imageAlt:
          'Kitchen dimensions being measured during interior planning',

        imageCaption:
          'Accurate measurements establish the foundation of a functional kitchen.',
      },

      {
        heading: 'Design around the way you cook',

        paragraphs: [
          'Think about how you move between food preparation, cooking, washing and storage. Frequently used utensils and ingredients should be easy to access without interrupting your workflow.',

          'Plan drawer arrangements, countertop space, appliance locations and storage according to your everyday routine.',
        ],

        image: getBlogImage('kitchen-layout'),

        imageAlt:
          'Organised modular kitchen with functional cabinetry and storage',

        imageCaption:
          'Thoughtful storage and an efficient everyday workflow.',
      },

      {
        heading: 'Choose practical cabinet finishes',

        paragraphs: [
          'Cabinet finishes influence both the appearance and maintenance of a kitchen. Compare materials for durability, moisture resistance, cleaning requirements and suitability for the intended location.',

          'Review physical samples alongside countertop materials, flooring and lighting before making your final selection.',
        ],

        image: getBlogImage('kitchen-finishes'),

        imageAlt:
          'Cabinet finishes and countertop material samples',

        imageCaption:
          'Coordinating materials for appearance and everyday performance.',
      },
    ],

    takeaway: {
      title:
        'A well-designed kitchen begins with',

      emphasis: 'everyday living.',

      description:
        'Prioritise functionality, accurate measurements and practical storage before deciding on the final appearance.',
    },

    relevantServices: [
      'modular-kitchens-wardrobes',
      'interior-works',
    ],
  },

  /* ======================================
     ARTICLE 03 — WATERPROOFING
  ====================================== */

  {
    id: '03',

    slug: 'what-to-check-before-waterproofing',

    title:
      'What to check before waterproofing',

    category: 'Maintenance',

    description:
      'Before selecting a waterproofing system, find out how water is reaching the surface.',

    image: getBlogImage('waterproofing'),

    imageAlt:
      'Residential interior undergoing renovation and surface preparation',

    path: '/blogs/what-to-check-before-waterproofing',

    isFeatured: false,

    content: [
      {
        heading: 'Identify the source of moisture',

        paragraphs: [
          'Damp patches, peeling paint and discolouration can indicate moisture problems, but the visible damage may not reveal the actual source.',

          'Check whether the moisture could be associated with plumbing leaks, rainwater penetration, condensation or drainage problems before selecting a treatment.',
        ],

        image: getBlogImage('waterproofing-moisture'),

        imageAlt:
          'Interior wall displaying moisture damage and peeling paint',

        imageCaption:
          'Visible moisture damage should be investigated before treatment.',
      },

      {
        heading: 'Inspect the condition of the surface',

        paragraphs: [
          'Examine the affected area for cracks, loose plaster, damaged joints and deteriorating coatings. Terraces, balconies and wet areas may also require an assessment of drainage and surface slopes.',

          'Persistent dampness or significant structural cracks should be assessed by a qualified professional before repair work begins.',
        ],

        image: getBlogImage('waterproofing-inspection'),

        imageAlt:
          'Building surface being inspected for cracks and moisture damage',

        imageCaption:
          'Understanding the existing surface before choosing a repair system.',
      },

      {
        heading: 'Select a suitable waterproofing system',

        paragraphs: [
          'Different surfaces and exposure conditions require different waterproofing solutions. Consider the substrate, expected water exposure, movement and compatibility with existing materials.',

          'Surface preparation, application conditions and curing requirements should follow the selected system’s technical instructions.',
        ],

        image: getBlogImage('waterproofing-application'),

        imageAlt:
          'Waterproofing coating being applied to a prepared concrete surface',

        imageCaption:
          'Correct preparation and application support waterproofing performance.',
      },
    ],

    takeaway: {
      title:
        'Effective waterproofing starts by understanding',

      emphasis: 'the source.',

      description:
        'Identify how moisture is entering the structure before selecting a suitable waterproofing treatment.',
    },

    relevantServices: [
      'waterproofing',
      'civil-works',
      'interior-exterior-painting',
    ],
  },
]

/* ========================================
   FINAL BLOG DATA
======================================== */

export const blogs: Blog[] = blogData.map(
  (blog) => ({
    ...blog,
    readingTime: calculateReadingTime(blog),
  })
)
