import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// A página /links é só para a bio do Instagram e fica fora do índice.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, changeFrequency: 'monthly', priority: 1 }];
}
