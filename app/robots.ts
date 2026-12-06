import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Tudo liberado, inclusive os rastreadores de busca de IA (OAI-SearchBot, PerplexityBot, Claude-SearchBot).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
