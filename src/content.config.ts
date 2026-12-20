import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, categoryOf } from './data/categories';
import { HOW, LAYERS } from './data/layers';

const DAILY = 'X 보안 이슈 데일리';

// 머리말이 규칙에 맞지 않으면 빌드가 멈추고, 사이트는 이전 상태로 남는다.
const posts = defineCollection({
  // x-daily 예약 작업이 _posts/날짜-x-security-daily.md 로 글을 올린다. 폴더와 파일 이름 규칙을 바꾸지 않는다.
  loader: glob({ base: './_posts', pattern: '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]-*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      category: z.enum(CATEGORIES.map((c) => c.slug) as [string, ...string[]]),
      sub: z.string().optional(),
      date: z.coerce.date().optional(), // 같은 날 올린 글의 순서를 정할 때만 쓴다
      how: z.enum(HOW).optional(),
      layers: z.array(z.enum(LAYERS)).optional(),
      how_note: z.string().optional(),
      env: z.string().optional(),
      scope: z.string().optional(),
      published: z.boolean().default(true),
      disclosure: z.enum(['public', 'embargoed']).default('public'),
    })
    .superRefine((post, ctx) => {
      const fail = (message: string) => ctx.addIssue({ code: 'custom', message });
      if (post.disclosure === 'embargoed') fail('공개 전 취약점 글은 이 공개 저장소에 둘 수 없습니다. 비공개 workspace 저장소로 옮기세요.');
      if (post.sub && !(post.sub in categoryOf(post.category).subs)) fail(`"${post.sub}"는 ${post.category}의 세부 카테고리가 아닙니다. src/data/categories.ts를 확인하세요.`);
      if (post.published && post.sub !== DAILY && (!post.how || !post.layers)) fail('how(확인 방법)와 layers(다루는 층)를 적어야 합니다. 층이 없는 글은 layers: [] 로 적습니다.');
    })
    .transform((post) => ({
      ...post,
      how: post.how ?? ('자료 정리' as const),
      layers: post.layers ?? [],
      title: post.sub === DAILY ? post.title.replace(/^\[([^\]]+)\]/, '$1') : post.title,
    })),
});

export const collections = { posts };
