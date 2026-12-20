// 글 화면: 따라오는 목차, 읽은 만큼 나아가는 배, 코드 복사와 펼치기, 그림 크게 보기.
const prose = document.getElementById('prose')!;
const article = document.querySelector<HTMLElement>('.a-body')!;
const voyage = document.getElementById('voyage')!;
const [boat, wake] = [voyage.querySelector('svg')!, voyage.querySelector('i')!];
const toc = document.getElementById('toc') as HTMLDetailsElement | null;
const narrow = matchMedia('(max-width: 980px)');

const entries = [...(toc?.querySelectorAll('a') ?? [])].map((link) => ({ link, item: link.parentElement!, head: document.getElementById(decodeURIComponent(link.hash.slice(1)))! }));
const parents: number[] = [];
entries.forEach(({ item }, n) => parents.push(item.classList.contains('sub') ? (parents[n - 1] ?? -1) : n));
if (toc && narrow.matches) toc.open = false;
for (const { link } of entries) link.addEventListener('click', () => { if (narrow.matches) toc!.open = false; });

function follow() {
  const b = article.getBoundingClientRect();
  const gone = Math.min(1, Math.max(0, (90 - b.top) / Math.max(1, b.height - innerHeight + 90)));
  const x = 20 + gone * (document.documentElement.clientWidth - 40);
  boat.style.transform = `translateX(${x}px)`;
  wake.style.width = `${x}px`;
  if (!toc) return;
  let current = -1;
  entries.forEach(({ head }, n) => { if (head.getBoundingClientRect().top < 140) current = n; });
  entries.forEach(({ link, item }, n) => {
    if (n === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    item.classList.toggle('near', current >= 0 && parents[n] === parents[current]); // 작은 제목은 지금 읽는 절에서만 보인다
  });
  const item = entries[current]?.item;
  toc.querySelector<HTMLElement>('.drill')!.style.height = item ? `${item.offsetTop + item.offsetHeight}px` : '0';
  document.getElementById('now')!.textContent = item ? entries[current].link.textContent : '';
  if (item && !narrow.matches && toc.scrollHeight > toc.clientHeight) toc.scrollTop = item.offsetTop - toc.clientHeight / 2;
}
let queued = false;
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; follow(); });
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
follow();

prose.addEventListener('click', async (e) => {
  const target = e.target as HTMLElement;
  if (target.matches('.copy')) {
    try {
      await navigator.clipboard.writeText(target.closest('.term')!.querySelector('code')!.textContent!.replace(/\n$/, ''));
      target.textContent = '복사했습니다';
    } catch {
      target.textContent = '복사하지 못했습니다';
    }
    setTimeout(() => { target.textContent = '복사'; }, 1800);
  } else if (target.matches('.more')) {
    const box = target.closest('.term')!;
    const open = box.classList.toggle('open');
    target.textContent = open ? '접기' : `${target.dataset.lines}줄 모두 보기`;
    target.setAttribute('aria-expanded', String(open));
    if (!open) box.scrollIntoView({ block: 'nearest' });
  } else if (target instanceof HTMLImageElement) {
    zoom(target);
  }
});
// 그림은 키보드로도 크게 볼 수 있게 한다
for (const img of prose.querySelectorAll('img')) {
  img.tabIndex = 0;
  img.addEventListener('keydown', (e) => { if (e.key === 'Enter') zoom(img); });
}
function zoom(img: HTMLImageElement) {
  const dialog = document.createElement('dialog');
  const copy = img.cloneNode() as HTMLImageElement;
  dialog.className = 'zoom';
  dialog.setAttribute('aria-label', '그림 크게 보기');
  copy.removeAttribute('loading');
  dialog.append(copy);
  document.body.append(dialog);
  dialog.showModal();
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove());
}

export {};
