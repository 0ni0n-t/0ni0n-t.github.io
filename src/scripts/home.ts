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
const search = () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const row of rows) {
    row.hidden = !words.every((w) => row.dataset.find!.includes(w));
    if (!row.hidden) shown++;
  }
  document.getElementById('none')!.hidden = shown > 0;
};
find.addEventListener('input', search);
search(); // 뒤로 가기로 돌아왔을 때 남아 있는 낱말을 적용한다

export {};
