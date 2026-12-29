// One list for everything published: essays on this site (src/content/blog)
// plus podcasts, keynotes and videos elsewhere (src/data/media.json).
import { getCollection } from 'astro:content';
import appearances from '../data/media.json';

export type MediaKind = 'Essay' | 'Podcast' | 'Keynote' | 'Video';

export interface MediaItem {
  kind: MediaKind;
  title: string;
  /** show, event or publication; empty for essays */
  source: string;
  summary: string;
  /** e.g. "10 Jul 2026", "Feb 2025" or "2025" */
  dateLabel: string;
  sort: number;
  /** the main link: the post itself, or the first external link */
  href?: string;
  external: boolean;
  links: { label: string; url: string }[];
  /** shown large on the home page, with its video */
  featured?: boolean;
  /** YouTube video id, if there is a recording */
  youtube?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const formatDay = (d: Date) =>
  `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

const KINDS: Record<string, MediaKind> = { podcast: 'Podcast', keynote: 'Keynote', video: 'Video' };

export async function getMedia(): Promise<MediaItem[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const essays: MediaItem[] = posts.map((p) => ({
    kind: 'Essay',
    title: p.data.title,
    source: '',
    summary: p.data.description,
    dateLabel: formatDay(p.data.date),
    sort: p.data.date.valueOf(),
    href: `/blog/${p.id}/`,
    external: false,
    links: [],
  }));

  const elsewhere: MediaItem[] = appearances.map((m) => {
    // dates in media.json are "YYYY" or "YYYY-MM"
    const [y, mo] = String(m.date).split('-').map(Number);
    const links = Object.entries(m.links ?? {}).map(([label, url]) => ({ label, url: String(url) }));
    return {
      kind: KINDS[m.type] ?? 'Podcast',
      title: m.title,
      source: m.show,
      summary: m.summary,
      dateLabel: mo ? `${MONTHS[mo - 1]} ${y}` : String(y),
      sort: Date.UTC(y, mo ? mo - 1 : 0, 1),
      href: links[0]?.url,
      external: true,
      links,
      featured: 'featured' in m && !!m.featured,
      youtube: 'youtube' in m ? String(m.youtube) : undefined,
    };
  });

  return [...essays, ...elsewhere].sort((a, b) => b.sort - a.sort);
}
