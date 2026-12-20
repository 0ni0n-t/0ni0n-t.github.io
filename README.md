# 0ni0n__T 블로그

클라우드 보안을 애플리케이션부터 하드웨어까지 공부하고 실습한 기록. <https://0ni0n-t.github.io>

[Astro](https://astro.build)로 만든 정적 사이트다. `main`에 올리면 GitHub Actions가 검사하고 배포한다.

## 글 쓰기

`_posts/YYYY-MM-DD-영문-이름.md`로 만든다. 주소는 `/카테고리/YYYY/MM/DD/영문-이름/`이 된다.

```yaml
---
title: "제목"
description: "목록과 검색 결과에 나오는 한두 문장"
category: tech-docs          # src/data/categories.ts
sub: "AWS"                   # 그 카테고리의 세부 카테고리 (없으면 생략)
how: 직접 실습               # 직접 실습 | 원문 대조 | 개념 레슨 | 자료 정리 | 활동 기록
layers: [ID·권한, 컨테이너]  # src/data/layers.ts (층이 없으면 [])
how_note: "무엇을 어디까지 확인했는지"   # 선택
env: "실습 환경"                         # 선택
scope: "공개 범위"                       # 선택
---
```

`직접 실습`은 자기 환경에서 해 보고 출력까지 남긴 글에만 쓴다. 규칙에 맞지 않으면 빌드가 멈추고, 사이트는 이전 상태로 남는다.

- 그림은 `public/assets/img/posts/`에 두고 `![설명](/assets/img/posts/이름.svg)`로 쓴다.
- 코드 블록에서 `$ `나 `+ `로 시작하는 줄은 명령, 나머지는 출력으로 보인다. 24줄이 넘으면 접힌다.
- `3~5월, 6~7월`의 물결표는 글자 그대로 나온다. 취소선은 `~~이렇게~~` 쓴다.

## 올리지 않는 것

이 저장소는 공개다. **`published: false`는 사이트에서만 글을 빼고, 원본 파일은 누구나 읽을 수 있다.** 공개 전 취약점과 초안은 비공개 저장소에 둔다. `disclosure: embargoed`가 적힌 글이 들어오면 빌드가 멈춘다.

## 이 PC에서 보기

```bash
npm ci
npm run dev        # 미리보기
npm run build      # dist/ 만들기
npm run check      # 링크, 그림, CSP, 비밀값 검사
```

Windows의 Smart App Control이 서명 없는 Astro 컴파일러 파일을 막으면, 그 장치를 끄지 말고 아래 명령을 쓴다.

```bash
npm run local:setup   # 처음 한 번, 그리고 Astro를 올린 뒤
npm run local:dev
npm run local:build
```

## 구조

| 위치 | 내용 |
|---|---|
| `_posts/` | 글. 예약 작업 `x-daily`가 이 폴더에 글을 올리므로 이름을 바꾸지 않는다 |
| `src/data/` | 카테고리, 층, 홈의 "먼저 읽을 글" |
| `src/content.config.ts` | 머리말 규칙 |
| `src/scripts/sky-head.js` | 시간대별 하늘과 바다 색, 밤과 다크 모드 |
| `src/lib/markdown.mjs` | 코드 상자, 표, 그림 처리 |
| `public/lessons/` | 따로 만든 인터랙티브 레슨 |
