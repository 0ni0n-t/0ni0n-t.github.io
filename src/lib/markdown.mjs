// Markdown 처리에 더하는 규칙. astro.config.mjs 에서 쓴다.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

/**
 * "3~5월, 6~7월"처럼 범위를 적은 물결표가 취소선으로 바뀌는 것을 막는다.
 * 취소선은 `~~두 개~~`로만 쓴다.
 */
export const keepTildeRanges = ({ source }) =>
  source.includes('~~')
    ? null
    : {
        name: 'keep-tilde-ranges',
        delete(node, ctx) {
          ctx.replaceNode(node, [{ type: 'text', value: '~' }, ...node.children, { type: 'text', value: '~' }]);
        },
      };

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const LANG = { bash: '셸', sh: '셸', text: '터미널', plaintext: '텍스트', json: 'JSON', c: 'C', go: 'Go', python: 'Python', yaml: 'YAML' };
const isCommand = (line) => /^(\$|\++) /.test(line);
const LONG = 24;

/** 코드 상자: 이름표와 복사 버튼을 달고, 명령과 출력을 구분하고, 긴 상자는 접을 수 있게 표시한다. */
export const dressCode = {
  name: 'dress-code',
  element: {
    filter: ['pre'],
    visit(node, ctx) {
      const code = node.children.find((c) => c.type === 'element' && c.tagName === 'code');
      if (!code) return;
      const names = [node.properties?.className, code.properties?.className].flat().filter(Boolean).join(' ');
      const lang = names.match(/language-([\w-]+)/)?.[1] ?? 'plaintext';
      const lines = ctx.textContent(node).replace(/\n$/, '').split('\n');
      const plain = lang === 'text' || lang === 'plaintext';
      const hasCommand = plain && lines.some(isCommand);
      const body = plain
        ? lines.map((line) => el('span', { className: ['ln', ...(hasCommand ? [isCommand(line) ? 'cmd' : 'out'] : [])] }, [text(line + '\n')]))
        : code.children;
      const long = lines.length > LONG;
      return el('div', { className: long ? ['term', 'long'] : ['term'] }, [
        el('header', {}, [el('span', {}, [text(hasCommand ? '명령과 출력' : (LANG[lang] ?? lang))]), el('button', { type: 'button', className: ['copy'] }, [text('복사')])]),
        el('pre', { tabIndex: 0 }, [el('code', { className: [`language-${lang}`] }, body)]),
        ...(long ? [el('button', { type: 'button', className: ['more'], 'data-lines': String(lines.length), ariaExpanded: 'false' }, [text(`${lines.length}줄 모두 보기`)])] : []),
      ]);
    },
  },
};

/** 표가 화면보다 넓으면 표만 옆으로 밀리게 한다. */
export const wrapTables = {
  name: 'wrap-tables',
  element: {
    filter: ['table'],
    visit: (node) => el('div', { className: ['scroll'] }, [node]),
  },
};

/** 그림 크기를 미리 적어 글을 읽는 중에 화면이 밀리지 않게 한다. */
export const sizeImages = {
  name: 'size-images',
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith('/')) return;
      const file = new URL(`../../public${decodeURI(src)}`, import.meta.url);
      if (!existsSync(file)) throw new Error(`그림 파일이 없습니다: public${src}`);
      const { width, height } = await sharp(await readFile(file)).metadata();
      for (const [key, value] of Object.entries({ width, height, loading: 'lazy', decoding: 'async' })) ctx.setProperty(node, key, value);
    },
  },
};
