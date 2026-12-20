import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { dateOf, getPosts, placeOf, urlOf } from '../lib/posts';
import { xml, xmlResponse } from '../lib/xml';

export const GET: APIRoute = async ({ site }) => {
  const items = (await getPosts()).slice(0, 30).map((post) => {
    const link = new URL(urlOf(post), site).href;
    const date = new Date(`${dateOf(post)}T09:00:00+09:00`).toUTCString();
    return `<item><title>${xml(post.data.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${date}</pubDate><category>${xml(placeOf(post))}</category><description>${xml(post.data.description)}</description></item>`;
  });
  return xmlResponse(`<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(SITE.title)}</title><link>${site}</link><description>${xml(SITE.description)}</description><language>ko</language><atom:link href="${new URL('/rss.xml', site)}" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>`);
};
