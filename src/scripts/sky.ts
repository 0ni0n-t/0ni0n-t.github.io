// 모든 페이지: 다크 모드 버튼과 시간대. 홈에서는 해와 달을 끌 수 있다.
// 밤(20시~4시)이면 사이트 전체가 어두워진다. 버튼으로 켠 다크 모드는 낮에도 유지한다.
type Sky = { hour: number; moved: boolean; dark: boolean; isNight(h: number): boolean; paint(h: number, deep: number): void };
const { isNight, paint, ...start } = (window as unknown as { SKY: Sky }).SKY;
const root = document.documentElement;
const byId = (id: string) => document.getElementById(id)!;
const clamp = (h: number) => Math.min(29, Math.max(5, h));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDark = () => root.dataset.mode === 'dark';

let { hour, moved, dark: wantsDark } = start;
let deep = isDark() ? 1 : 0;
let flight = 0;
let fade = 0;

const phase = (h: number) => (h < 6 ? '여명' : h < 8.5 ? '아침' : h < 16.5 ? '낮' : h < 18.8 ? '노을' : h < 20 ? '저녁' : h < 28 ? '밤' : '여명');
function clockText(h: number, step = 1) {
  const m = (Math.floor(((h % 24) * 60) / step + 0.01) * step) % 1440;
  const H = Math.floor(m / 60);
  return `${H < 12 ? '오전' : '오후'} ${H % 12 || 12}시${m % 60 ? ` ${m % 60}분` : ''}`;
}

const modeButton = byId('mode');
const MOON = '<path d="M14.500 2.500A10 10 0 1 0 21.500 15.500 8.500 8.500 0 0 1 14.500 2.500Z"/>';
const SUN = '<circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4.200 4.200l2.800 2.800M17 17l2.800 2.800M4.200 19.800l2.800-2.800M17 7l2.800-2.800" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
function drawMode() {
  modeButton.setAttribute('aria-pressed', String(isDark()));
  modeButton.querySelector('svg')!.innerHTML = isDark() ? SUN : MOON;
  modeButton.querySelector('span')!.textContent = isDark() ? '밝게' : '어둡게';
}

function syncDark() {
  const on = wantsDark || isNight(hour);
  if (on === isDark()) return;
  if (on) root.dataset.mode = 'dark';
  else delete root.dataset.mode;
  drawMode();
  cancelAnimationFrame(fade);
  const goal = on ? 1 : 0;
  if (calm()) { deep = goal; return; }
  const from = deep;
  const began = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - began) / 600));
    deep = from + (goal - from) * t;
    paint(hour, deep);
    if (t < 1) fade = requestAnimationFrame(step);
  };
  fade = requestAnimationFrame(step);
}

const orb = document.getElementById('orb');
let placeOrb = () => {};
function setHour(h: number) {
  hour = clamp(h);
  syncDark();
  paint(hour, deep);
  placeOrb();
}
const keepHour = () => { try { sessionStorage.setItem('sky-hour', hour.toFixed(2)); } catch {} };
/** 하늘을 누르거나 키보드, 버튼으로 옮기면 중간 시간대를 지나간다. */
function flyTo(target: number) {
  cancelAnimationFrame(flight);
  moved = true;
  const to = clamp(target);
  if (calm()) { setHour(to); keepHour(); return; }
  const from = hour;
  const began = performance.now();
  const span = Math.min(1600, 350 + Math.abs(to - from) * 110);
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - began) / span));
    setHour(from + (to - from) * (1 - (1 - t) ** 3));
    if (t < 1) flight = requestAnimationFrame(step);
    else keepHour();
  };
  flight = requestAnimationFrame(step);
}

modeButton.addEventListener('click', () => { // 켜면 달이 뜨고, 끄면 해가 뜬다
  wantsDark = !isDark();
  try { if (wantsDark) localStorage.setItem('mode', 'dark'); else localStorage.removeItem('mode'); } catch {}
  flyTo(wantsDark === isNight(hour) ? hour : wantsDark ? 23 : 13);
});

if (orb) {
  const [surface, track, clock, glint, home] = ['surface', 'track', 'clock', 'glint', 'home'].map(byId);
  const [clockName, clockNote] = [clock.querySelector('b')!, clock.querySelector('span')!];

  // 글자 옆의 별은 문장 부호처럼 보이므로 숨긴다
  type Box = { left: number; right: number; top: number; bottom: number };
  let stars: { el: SVGElement; x: number; y: number; hidden: boolean }[] = [];
  const touches = (x: number, y: number, b: Box) => x > b.left - 10 && x < b.right + 10 && y > b.top - 6 && y < b.bottom + 6;
  const clearClock = () => {
    if (!stars.length) return;
    const b = clock.getBoundingClientRect();
    for (const s of stars) s.el.style.visibility = s.hidden || touches(s.x, s.y - scrollY, b) ? 'hidden' : '';
  };
  const placeStars = () => {
    const words = [...home.querySelectorAll('.sky h1, .sky h2, .sky a, .sky p')].flatMap((e) => {
      const range = document.createRange();
      range.selectNodeContents(e);
      return [...range.getClientRects()];
    });
    stars = [...home.querySelectorAll<SVGElement>('.stars circle')].map((el) => {
      const b = el.getBoundingClientRect();
      const [x, y] = [b.left + b.width / 2, b.top + b.height / 2];
      return { el, x, y: y + scrollY, hidden: words.some((w) => touches(x, y, w)) };
    });
    clearClock();
  };

  placeOrb = () => {
    const night = hour >= 19;
    const up = Math.sin(Math.PI * (night ? (hour - 19) / 10 : (hour - 5) / 14));
    const x = (hour - 5) / 24;
    const size = orb.offsetHeight;
    const y = -size * 0.5 + up * (surface.offsetHeight - size * 0.5 - 4);
    const shift = (0.5 - x) * 5;
    orb.classList.toggle('night', night);
    orb.style.left = `calc(${x * 100}% + ${shift}rem)`;
    orb.style.bottom = `${y}px`;
    glint.style.left = `calc(var(--pad) + (100% - 2 * var(--pad)) * ${x} + ${shift}rem)`;
    orb.setAttribute('aria-valuenow', hour.toFixed(1));
    orb.setAttribute('aria-valuetext', `${phase(hour)}, ${clockText(hour, 30)}`);
    clockName.textContent = moved ? phase(hour) : `${phase(hour)}, 지금 ${clockText(hour)}`;
    clockNote.textContent = moved ? clockText(hour, 30) : `${night ? '달을' : '해를'} 끌어 보세요`;
    clock.style.bottom = `${Math.max(26, y + size / 2 - 20)}px`;
    const onLeft = x >= 0.78;
    clock.style.left = onLeft ? 'auto' : `calc(${x * 100}% + ${shift + 2.9}rem)`;
    clock.style.right = onLeft ? `calc(${(1 - x) * 100}% + ${2.9 - shift}rem)` : 'auto';
    clock.style.textAlign = onLeft ? 'right' : 'left';
    clearClock();
  };

  const hourAt = (e: PointerEvent | MouseEvent) => {
    const b = track.getBoundingClientRect();
    const half = orb.offsetWidth / 2;
    return 5 + (24 * (e.clientX - b.left - half)) / (b.width - half * 2);
  };
  let grab: number | null = null;
  orb.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    cancelAnimationFrame(flight);
    grab = hourAt(e) - hour;
    orb.setPointerCapture(e.pointerId);
  });
  orb.addEventListener('pointermove', (e) => {
    if (grab === null) return;
    moved = true;
    setHour(hourAt(e) - grab);
  });
  const drop = () => { if (grab !== null) { grab = null; if (moved) keepHour(); } };
  orb.addEventListener('pointerup', drop);
  orb.addEventListener('pointercancel', drop);
  track.addEventListener('click', (e) => { if (e.target === track) flyTo(hourAt(e)); });
  const KEYS: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 };
  orb.addEventListener('keydown', (e) => {
    const to = e.key === 'Home' ? 5 : e.key === 'End' ? 29 : e.key in KEYS ? Math.round(hour) + KEYS[e.key] : null;
    if (to === null) return;
    e.preventDefault();
    flyTo(to);
  });
  addEventListener('resize', () => { placeOrb(); placeStars(); });
  placeOrb();
  placeStars();
  document.fonts.ready.then(placeStars);
  home.classList.add('ready');
}
drawMode();
