import { describe, expect, it } from 'vitest';
import { canonicalUrl, formatTitle, getRouteMeta, renderHeadTags } from './seo';

describe('seo helpers', () => {
  it('formats page titles', () => {
    expect(formatTitle('Resume')).toBe('Resume | Alice Barnes');
    expect(formatTitle()).toBe('Alice Barnes | Full-Stack Web Engineer');
  });

  it('builds canonical URLs without trailing slashes', () => {
    expect(canonicalUrl('/')).toBe('https://alicebarnes.vercel.app/');
    expect(canonicalUrl('/resume/')).toBe('https://alicebarnes.vercel.app/resume');
  });

  it('merges route meta with deeper routes winning', () => {
    const meta = getRouteMeta([
      { handle: { meta: { title: 'Parent', description: 'parent' } } },
      { route: { handle: { meta: { title: 'Child' } } } },
    ]);
    expect(meta).toEqual({ title: 'Child', description: 'parent' });
  });

  it('escapes HTML in meta values', () => {
    const head = renderHeadTags({ title: '<script>', description: 'a "quote" & more' }, '/x');
    expect(head).toContain('<title>&lt;script&gt; | Alice Barnes</title>');
    expect(head).toContain('content="a &quot;quote&quot; &amp; more"');
  });

  it('escapes "<" inside JSON-LD so it cannot close the script tag', () => {
    const head = renderHeadTags({ description: 'd', jsonLd: { name: '</script>' } }, '/');
    expect(head).toContain('\\u003c/script>');
    expect(head).not.toContain('"</script>');
  });
});
