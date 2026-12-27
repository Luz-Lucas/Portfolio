import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SEED_CONTENT } from '@/content/seed';

const select = vi.fn();
vi.mock('@/lib/supabase/public', () => ({
  createPublicClient: () => ({ from: () => ({ select }) }),
}));
vi.mock('next/cache', () => ({ unstable_cache: (fn: () => unknown) => fn }));

const { buildSiteContent, getSiteContent } = await import('@/lib/content');

describe('buildSiteContent', () => {
  it('maps rows into SiteContent and keeps the versioned cv, ignoring any cv row', () => {
    const about = { ...SEED_CONTENT.about, name: 'Lucas' };
    const c = buildSiteContent([
      { key: 'about', value: about },
      { key: 'cv', value: { url: 'https://x/cv.pdf' } },
    ]);
    expect(c.about.name).toBe('Lucas');
    expect(c.cvUrl).toBe('/curriculo.pdf');
  });

  it('falls back to the seed for missing keys', () => {
    const c = buildSiteContent([]);
    expect(c.skills).toEqual(SEED_CONTENT.skills);
    expect(c.cvUrl).toBe(SEED_CONTENT.cvUrl);
  });
});

describe('getSiteContent', () => {
  const env = { ...process.env };
  beforeEach(() => {
    select.mockReset();
  });
  afterEach(() => {
    process.env = { ...env };
  });

  it('returns the seed without network when Supabase is not configured', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    expect(await getSiteContent()).toEqual(SEED_CONTENT);
    expect(select).not.toHaveBeenCalled();
  });

  it('falls back to the seed when Supabase errors (paused project), so builds and pages keep working', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://x.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
    select.mockResolvedValue({ data: null, error: { message: 'paused' } });
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await getSiteContent()).toEqual(SEED_CONTENT);
  });

  it('reads rows from Supabase when configured', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://x.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon';
    select.mockResolvedValue({ data: [{ key: 'readme', value: { body: 'oi' } }], error: null });
    expect((await getSiteContent()).readme.body).toBe('oi');
  });
});
