import type { APIRoute } from 'astro';
import { CATEGORIES } from '../data/categories';
import { dateOf, getPosts, urlOf } from '../lib/posts';
import { xmlResponse } from '../lib/xml';

export const GET: APIRoute = async ({ site }) => {
  const pages = ['/', '/about/', ...CATEGORIES.map((c) => `/categories/${c.slug}/`), '/lessons/cloud/3-1-shared-responsibility/', '/lessons/cloud/3-2-iam/'].map((path) => ({ path, date: '' }));
  const posts = (await getPosts()).map((p) => ({ path: urlOf(p), date: dateOf(p) }));
  const urls = [...pages, ...posts].map(({ path, date }) => `<url><loc>${new URL(path, site)}</loc>${date && `<lastmod>${date}</lastmod>`}</url>`);
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
};
