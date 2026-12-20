// 세부 카테고리 버튼으로 글 목록을 거른다.
const buttons = [...document.querySelectorAll<HTMLButtonElement>('#subs button')];
const rows = [...document.querySelectorAll<HTMLElement>('#list .post')];
const note = document.getElementById('sub-note')!;
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
    for (const row of rows) row.hidden = button.dataset.sub !== '' && row.dataset.sub !== button.dataset.sub;
    note.textContent = button.dataset.about!;
    note.hidden = !button.dataset.about;
  });
}

export {};
