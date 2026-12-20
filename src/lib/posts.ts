import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryOf } from '../data/categories';
import { LAYERS } from '../data/layers';

export type Post = CollectionEntry<'posts'>;

export const dateOf = (post: Post) => post.id.slice(0, 10);
export const slugOf = (post: Post) => post.id.slice(11);
export const pathParts = (post: Post) => {
  const [year, month, day] = dateOf(post).split('-');
  return { category: post.data.category, year, month, day, slug: slugOf(post) };
};
// 지금까지 쓰던 글 주소와 같다: /카테고리/년/월/일/이름/
export const urlOf = (post: Post) => `/${Object.values(pathParts(post)).join('/')}/`;
export const layerNumbers = (post: Post) => post.data.layers.map((l) => LAYERS.indexOf(l) + 1);
export const placeOf = (post: Post) => categoryOf(post.data.category).name + (post.data.sub ? `, ${post.data.sub}` : '');

/** 공개한 글, 새 글부터. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => p.data.published);
  const time = (p: Post) => p.data.date?.getTime() ?? 0;
  return posts.sort((a, b) => dateOf(b).localeCompare(dateOf(a)) || time(b) - time(a) || a.id.localeCompare(b.id));
}

/** 코드와 주소를 뺀 글자 수로 어림한 읽는 시간(분당 500자). */
export function minutesOf(post: Post) {
  const words = (post.body ?? '').replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '').replace(/\]\([^)]*\)/g, '').replace(/https?:\/\/\S+/g, '').replace(/[\s|#>*`-]/g, '');
  return Math.max(1, Math.round(words.length / 500));
}

/** 같은 층을 많이 다룬 글부터 세 편. 층이 없는 글은 같은 카테고리에서 고른다. */
export function relatedTo(post: Post, all: Post[]) {
  const mine = post.data.layers;
  const shared = (p: Post) => p.data.layers.filter((l) => mine.includes(l)).length;
  return all
    .filter((p) => p.id !== post.id && (mine.length ? shared(p) > 0 : p.data.category === post.data.category))
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 3);
}
