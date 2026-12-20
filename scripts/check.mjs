// 빌드 결과(dist)를 검사한다. 하나라도 어긋나면 배포하지 않는다.
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const problems = [];
const files = (await readdir(root, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
const urlOf = (file) => '/' + relative(root, file).split(sep).join('/').replace(/(^|\/)index\.html$/, '$1');
const pages = new Map();
for (const file of files.filter((f) => f.endsWith('.html'))) pages.set(urlOf(file), await readFile(file, 'utf8'));
const decode = (s) => decodeURIComponent(s.replace(/&#38;|&amp;/g, '&'));
const exists = (path) => existsSync(join(root, path.endsWith('/') ? path + 'index.html' : path));

for (const [url, html] of pages) {
  if (url.startsWith('/lessons/')) continue; // 레슨은 따로 만든 완성본이다
  const fail = (message) => problems.push(`${url}: ${message}`);
  const body = html.replace(/<pre[\s\S]*?<\/pre>/g, '');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])));
  for (const [, attribute, raw] of body.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const value = decode(raw);
    if (value.startsWith('#')) {
      if (value.length > 1 && !ids.has(value.slice(1))) fail(`페이지 안의 링크가 끊겼습니다: ${value}`);
    } else if (value.startsWith('/')) {
      if (!exists(value.split('#')[0])) fail(`${attribute}가 가리키는 파일이 없습니다: ${value}`);
    } else if (attribute === 'src') fail(`다른 사이트의 파일을 불러옵니다: ${value}`);
  }
  if (!/http-equiv="content-security-policy"/i.test(html)) fail('CSP가 없습니다');
  if (/<[^>]+\sstyle="/.test(body)) fail('style 속성은 CSP에 막힙니다');
  if (/<[^>]+\son[a-z]+="/.test(body)) fail('onclick 같은 속성은 CSP에 막힙니다');
  if (/\{\{|\{%/.test(body)) fail('Jekyll 문법이 남아 있습니다');
  if (!/<title>[^<]+<\/title>/.test(html)) fail('제목이 없습니다');
}
// 비밀값과 개인정보. AWS 문서의 예시 키는 뺀다.
for (const file of files.filter((f) => /\.(html|xml|js|svg|txt)$/.test(f))) {
  const text = (await readFile(file, 'utf8')).replaceAll('AKIAIOSFODNN7EXAMPLE', '');
  const found = text.match(/\b(?:AKIA|ASIA)[0-9A-Z]{16}\b|-----BEGIN [A-Z ]*PRIVATE KEY|\bgh[pousr]_[A-Za-z0-9]{36}\b|\bsk-ant-[\w-]{20,}/);
  if (found) problems.push(`${urlOf(file)}: 비밀값으로 보이는 문자열이 있습니다 (${found[0].slice(0, 6)}…)`);
}
if (problems.length) {
  console.error(`검사에서 ${problems.length}건이 걸렸습니다.\n` + problems.map((p) => '- ' + p).join('\n'));
  process.exit(1);
}
console.log(`검사를 통과했습니다. 페이지 ${pages.size}개, 파일 ${files.length}개`);
