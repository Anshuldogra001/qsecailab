import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNews, toDate, formatDate } from '../lib/data';
import { lab } from '../data/site';
import { url, absoluteUrl } from '../lib/url';

export async function GET(context: APIContext) {
  const news = await getNews();
  return rss({
    title: `${lab.shortName} news`,
    description: `News from ${lab.shortName}, the ${lab.name} at IIT (BHU) Varanasi.`,
    site: new URL(url('/'), context.site).toString(),
    items: news.map((n) => ({
      title: n.data.title,
      pubDate: toDate(n.data.date),
      description: n.data.body ?? `${n.data.title} (${formatDate(n.data.date, true)}).`,
      link: n.data.link
        ? absoluteUrl(n.data.link, context.site)
        : absoluteUrl(`/news/#${n.id}`, context.site),
    })),
  });
}
