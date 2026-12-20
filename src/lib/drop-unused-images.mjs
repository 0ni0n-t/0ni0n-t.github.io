import { readdir, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';

/** 공개한 페이지가 쓰지 않는 글 그림을 결과물에서 뺀다. 비공개 글(published: false)의 그림이 주소로 열리는 것을 막는다. */
export const dropUnusedImages = () => ({
  name: 'drop-unused-images',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
      const pages = (await Promise.all(files.filter((f) => f.endsWith('.html')).map((f) => readFile(f, 'utf8')))).join('\n');
      for (const file of files) {
        const url = '/' + relative(root, file).split(sep).join('/');
        if (url.startsWith('/assets/img/') && !pages.includes(url)) {
          await rm(file);
          logger.info(`쓰지 않는 그림을 뺐습니다: ${url}`);
        }
      }
    },
  },
});
