import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { keepTildeRanges, dressCode, wrapTables, sizeImages } from './src/lib/markdown.mjs';
import { dropUnusedImages } from './src/lib/drop-unused-images.mjs';

export default defineConfig({
  site: 'https://0ni0n-t.github.io',
  trailingSlash: 'always',
  // 스타일 파일을 따로 두면 글을 옮겨 다닐 때 한 번만 받는다. data: 주소로 끼워 넣지 않아야 CSP를 좁게 쓸 수 있다.
  build: { inlineStylesheets: 'never' },
  vite: {
    build: { assetsInlineLimit: 0 },
    plugins: [
      {
        // 모든 최신 브라우저가 woff2를 읽으므로 같은 글꼴의 woff 사본은 빼고 내보낸다.
        name: 'fontsource-woff2-only',
        enforce: 'pre',
        transform(code, id) {
          if (id.includes('@fontsource') && id.includes('.css')) return code.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '');
        },
      },
    ],
  },
  markdown: {
    // Shiki는 style 속성을 쓰기 때문에 CSP와 함께 쓸 수 없다. Prism은 class만 쓴다.
    syntaxHighlight: 'prism',
    processor: satteri({
      features: { headingAttributes: true },
      mdastPlugins: [keepTildeRanges],
      hastPlugins: [dressCode, wrapTables, sizeImages],
    }),
  },
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },
  integrations: [dropUnusedImages()],
});
