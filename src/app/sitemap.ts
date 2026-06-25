import type { MetadataRoute } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3002'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const sections = [
    'about',
    'experience',
    'approach',
    'ventures',
    'capabilities',
    'education',
    'recognition',
    'testimonials',
    'now',
  ]

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...sections.map((section) => ({
      url: `${baseUrl}/#${section}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
