import type { MetadataRoute } from 'next';
import { servicos } from '@/lib/content';
import { hubs } from '@/lib/hubs';
import { SITE } from '@/lib/site';

// A página /links é só para a bio do Instagram e fica fora do índice.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: 'monthly', priority: 1 },
    ...hubs.map((h) => ({ url: `${SITE.url}/${h.slug}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...servicos.map((s) => ({
      url: `${SITE.url}/servicos/${s.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
