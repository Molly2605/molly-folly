
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://molly-folly.amplify.app'

  const routes = [
    '',
    '/about',
    '/about/education',
    '/blog',
    '/contact',
    '/design',
    '/software-developer',
    '/portfolio',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.7,
  }))
}
