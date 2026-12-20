// Windows의 Smart App Control은 서명이 없는 Astro 컴파일러 파일(.node)을 막는다.
// 그 장치는 켜 둔 채로, Astro 팀이 같은 버전으로 배포하는 WebAssembly 판을 써서 이 PC에서 미리보기를 한다.
//   npm run local:setup    처음 한 번, 그리고 Astro를 올린 뒤
//   npm run local:dev      미리보기
//   npm run local:build    배포 전 검사
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const folder = `${root}.local/compiler-wasm`;
const name = '@astrojs/compiler-binding-wasm32-wasi';
const { version } = JSON.parse(readFileSync(`${root}node_modules/@astrojs/compiler-binding/package.json`, 'utf8'));
const command = process.argv[2];

if (command === 'setup') {
  mkdirSync(folder, { recursive: true });
  writeFileSync(`${folder}/package.json`, JSON.stringify({ private: true }));
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('npm run local:setup 으로 실행하세요.');
  // WebAssembly는 CPU를 가리지 않는다. 패키지에 적힌 cpu: wasm32 검사만 --force로 넘긴다.
  execFileSync(process.execPath, [npm, 'install', '--force', '--ignore-scripts', '--save-exact', `${name}@${version}`], { cwd: folder, stdio: 'inherit' });
} else {
  const base = `${folder}/node_modules/${name}`;
  if (!existsSync(base) || JSON.parse(readFileSync(`${base}/package.json`, 'utf8')).version !== version) {
    console.error('먼저 npm run local:setup 을 실행하세요.');
    process.exit(1);
  }
  const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', NODE_PATH: `${folder}/node_modules` };
  spawn(process.execPath, [`${root}node_modules/astro/bin/astro.mjs`, command, ...process.argv.slice(3)], { cwd: root, env, stdio: 'inherit' }).on('exit', (code) => process.exit(code ?? 1));
}
