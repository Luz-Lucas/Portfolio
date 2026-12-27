import { unstable_cache } from 'next/cache';
import { SEED_CONTENT } from '@/content/seed';
import type { SiteContent } from '@/content/types';
import { isSupabaseConfigured } from './supabase/env';
import { createPublicClient } from './supabase/public';

export const CONTENT_KEYS = ['readme', 'about', 'contact', 'skills', 'experience'] as const;
export type ContentKey = (typeof CONTENT_KEYS)[number];

type Row = { key: string; value: unknown };

export function buildSiteContent(rows: Row[]): SiteContent {
  const byKey = new Map(rows.map((r) => [r.key, r.value]));
  const pick = <K extends ContentKey>(k: K): SiteContent[K] => (byKey.get(k) as SiteContent[K]) ?? SEED_CONTENT[k];
  return {
    readme: pick('readme'),
    about: pick('about'),
    contact: pick('contact'),
    skills: pick('skills'),
    experience: pick('experience'),
    // Sempre o PDF versionado no repositório: nunca depende do Supabase nem de cache.
    cvUrl: SEED_CONTENT.cvUrl,
  };
}

const loadContent = unstable_cache(
  async () => {
    const { data, error } = await createPublicClient().from('content').select('key, value');
    if (error) throw new Error(`Falha ao ler conteúdo: ${error.message}`);
    return buildSiteContent(data ?? []);
  },
  // Trocar a chave descarta o que ficou preso no Data Cache da Vercel (ele sobrevive a novos deploys).
  ['site-content-v2'],
  { tags: ['content'] },
);

export async function getSiteContent(): Promise<SiteContent> {
  if (!isSupabaseConfigured()) return SEED_CONTENT;
  try {
    return await loadContent();
  } catch (err) {
    // Supabase pausado ou fora do ar: o site continua com o conteúdo padrão em vez de quebrar.
    console.error('[content] Supabase indisponível, usando o conteúdo padrão:', err);
    return SEED_CONTENT;
  }
}
