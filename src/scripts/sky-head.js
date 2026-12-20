// 첫 화면이 그려지기 전에 시각, 어두운 화면 여부, 하늘과 바다 색을 정한다. <head> 안에 그대로 들어간다.
// 시각은 5~29로 적는다(29는 다음 날 5시).
(function () {
// 시간대: 5시(여명)에서 다음 날 5시까지. 정해 둔 시각의 색 사이를 이어서 섞는다.
// 밤에도 글자가 읽히는 밝기(대비 4.5:1 이상)만 쓴다.
const HOURS = [
  //  시각   하늘 위     수평선      바다 위     바다 중간   바다 바닥   모래       구름       해         빛  별
  [ 5.0, '#a9b3e2', '#f7cdd6', '#cfd1ee', '#a3b7e2', '#7a98d2', '#eadbd8', '#fbe6ee', '#ffb59a', .80, .45],
  [ 6.6, '#cfe2f6', '#ffe2cb', '#dfe9f2', '#a3cbe6', '#6aa2d1', '#f8e6d2', '#fff5ec', '#ffc690', .75, 0],
  [ 8.5, '#f5fbfe', '#dff2fb', '#d3eff9', '#94cdec', '#5f9fcf', '#f8ebd5', '#ffffff', '#ffe6a3', .35, 0],
  [16.0, '#f5fbfe', '#dff2fb', '#d3eff9', '#94cdec', '#5f9fcf', '#f8ebd5', '#ffffff', '#ffe6a3', .35, 0],
  [17.9, '#f6cfdc', '#ffc99c', '#fdd5ba', '#dbb0c6', '#8799cf', '#f9dcc0', '#ffe9dc', '#ff9566', .95, 0],
  [19.4, '#a3a5da', '#eeb9c8', '#d2bbdd', '#a6a7d9', '#778ccb', '#e6d1d0', '#e9d0e1', '#f58a72', .60, .30],
  [21.0, '#7a8ac8', '#b3b3e0', '#a9bbe6', '#8ca3d9', '#708cca', '#d8d2dc', '#c6cbeb', '#fff3c8', .45, 1],
  [27.5, '#7a8ac8', '#b3b3e0', '#a9bbe6', '#8ca3d9', '#708cca', '#d8d2dc', '#c6cbeb', '#fff3c8', .45, 1],
  [29.0, '#a9b3e2', '#f7cdd6', '#cfd1ee', '#a3b7e2', '#7a98d2', '#eadbd8', '#fbe6ee', '#ffb59a', .55, .45]
];
// 어두운 화면의 하늘. 같은 시각에 같은 색조를 쓰되, 밝은 글자가 읽히도록 깊게 낮춘 색이다.
const DEEP = [
  ['#232b57', '#694a68', '#3a4272', '#263a68', '#14264a', '#494350', '#5b5480'],
  ['#27456b', '#74564f', '#34547a', '#1f4468', '#102c4b', '#544a44', '#6d7690'],
  ['#123150', '#1f5a80', '#1d5a7d', '#164a70', '#0c2b49', '#4d4638', '#4b7896'],
  ['#123150', '#1f5a80', '#1d5a7d', '#164a70', '#0c2b49', '#4d4638', '#4b7896'],
  ['#4a2c55', '#834737', '#794450', '#4c3a66', '#1f2b57', '#5a4238', '#8a5a60'],
  ['#262752', '#6a3f66', '#4b3a68', '#2f3464', '#182349', '#453c48', '#554a74'],
  ['#0a1530', '#1f2c5c', '#1c2f5e', '#14264d', '#0a1734', '#343748', '#2f3a66'],
  ['#0a1530', '#1f2c5c', '#1c2f5e', '#14264d', '#0a1734', '#343748', '#2f3a66'],
  ['#232b57', '#694a68', '#3a4272', '#263a68', '#14264a', '#494350', '#5b5480']
];
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function skyAt(h, d) {   // d: 0은 밝은 화면, 1은 다크 모드
  const n = Math.max(1, HOURS.findIndex(k => k[0] >= h)), a = HOURS[n - 1], b = HOURS[n], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0])));
  const c = i => { const x = mix(a[i], b[i], t); return i < 8 && d ? mix(x, mix(DEEP[n - 1][i - 1], DEEP[n][i - 1], t), d) : x; }, num = i => a[i] + (b[i] - a[i]) * t, [top, mid, low] = [c(3), c(4), c(5)];
  const v = { '--sky-top': c(1), '--sky': c(2), '--sand': c(6), '--cloud': c(7), '--orb': c(8), '--glow': num(9).toFixed(3), '--stars': num(10).toFixed(3) };
  for (let i = 0; i < 9; i++) v[`--l${i + 1}`] = i < 4 ? mix(top, mid, i / 4) : mix(mid, low, (i - 4) / 4);
  v['--swell'] = mix(top, mid, .45);
  const dim = Math.min(1, Math.max(0, h < 8.5 ? (8.5 - h) / 1.5 : (h - 16) / 1.2));   // 하늘이 짙어지면 글자도 진하게
  v['--beam'] = h >= 19 ? '#fff3c8' : v['--orb'];
  v['--sky-ink'] = mix('#12304a', '#0a1e36', dim); v['--sky-soft'] = mix('#466680', '#0d2440', dim);
  if (d > .5) { v['--sky-ink'] = '#eef6fd'; v['--sky-soft'] = '#c8d9e8'; }
  return v;
}
const isDark = () => document.documentElement.dataset.mode === 'dark';

const root = document.documentElement;
const isNight = h => h >= 20 && h < 28;
const now = new Date();
let hour = now.getHours() + now.getMinutes() / 60, moved = false, dark = false;
if (hour < 5) hour += 24;
try { const kept = parseFloat(sessionStorage.getItem('sky-hour')); if (kept >= 5 && kept <= 29) { hour = kept; moved = true; } } catch {} // 이번 방문에서 끌어 둔 시각
try { dark = localStorage.getItem('mode') === 'dark'; } catch {} // 버튼으로 켠 다크 모드
const paint = (h, deep) => { for (const [k, v] of Object.entries(skyAt(h, deep))) root.style.setProperty(k, v); };
const on = dark || isNight(hour);
if (on) root.dataset.mode = 'dark';
root.classList.add('js');
paint(hour, on ? 1 : 0);
window.SKY = { hour, moved, dark, isNight, paint, skyAt };
})();
