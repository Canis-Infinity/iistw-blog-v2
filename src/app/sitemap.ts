// src\app\sitemap.ts

import type { MetadataRoute } from 'next'
import { getBlogPostList } from '@/lib/getBlogPosts'

const SITE_URL = 'https://blog.iistw.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPostList()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 1,
    },
  ]

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...postRoutes]
}
