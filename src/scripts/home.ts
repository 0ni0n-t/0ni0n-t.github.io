// 줄에 마우스를 올리거나 초점을 두면 배가 그 글로 항해한다.
const ship = document.getElementById('ship')!;
const read = document.getElementById('read')!;
const [name, note] = [read.querySelector('b')!, read.querySelector('span')!];
const idle = [name.textContent, note.textContent];
const lines = [...document.querySelectorAll<HTMLAnchorElement>('.bore')];
let at = lines.length - 1;
const sail = (n: number) => {
  if (n !== at) ship.classList.toggle('back', n < at);
  at = n;
  ship.style.left = `${((n + 0.5) / lines.length) * 100}%`;
};
sail(at);
lines.forEach((line, n) => {
  const show = () => { sail(n); name.textContent = line.dataset.title!; note.textContent = line.dataset.note!; };
  const hide = () => { [name.textContent, note.textContent] = idle; };
  line.addEventListener('mouseenter', show);
  line.addEventListener('focus', show);
  line.addEventListener('mouseleave', hide);
  line.addEventListener('blur', hide);
});

const find = document.getElementById('find') as HTMLInputElement;
const rows = [...document.querySelectorAll<HTMLElement>('#list .post')];
const names = [...document.querySelectorAll<HTMLAnchorElement>('.row a')];
const heading = document.getElementById('heading')!;
const all = document.getElementById('all') as HTMLAnchorElement;
let layer = ''; // 바다 그림에서 고른 기술. 주소의 #layer-번호와 같다
const inLayer = (el: HTMLElement) => !layer || el.dataset.layers!.split(' ').includes(layer);
const search = () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const row of rows) {
    row.hidden = !inLayer(row) || !words.every((w) => row.dataset.find!.includes(w));
    if (!row.hidden) shown++;
  }
  document.getElementById('none')!.hidden = shown > 0;
};
find.addEventListener('input', search);

// 기술 이름을 누르면 그 기술을 다룬 글만 남긴다. 주소에 남으므로 뒤로 가기와 링크 공유가 된다.
const choose = () => {
  const picked = names.find((a) => a.hash === location.hash);
  layer = picked?.dataset.layer ?? '';
  for (const a of names) a === picked ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  for (const line of lines) line.classList.toggle('dim', !inLayer(line));
  heading.textContent = picked ? `${picked.dataset.name} 글 ${rows.filter(inLayer).length}편` : '모든 글';
  all.hidden = !picked;
  search(); // 뒤로 가기로 돌아왔을 때 남아 있는 낱말도 여기서 적용한다
};
for (const a of [...names, all]) a.addEventListener('click', () => { find.value = ''; search(); });
addEventListener('hashchange', choose);
choose();

export {};
