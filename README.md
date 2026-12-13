# 개발 블로그

[Astro](https://astro.build)로 만든 개인 개발 블로그입니다. GitHub Pages에 무료로 배포합니다.

## 실행

```bash
npm install      # 처음 한 번
npm run dev      # 개발 서버 (http://localhost:4321)
npm run build    # 배포용 빌드 (dist/ 폴더)
npm run preview  # 빌드 결과 미리 보기
```

## 글 쓰기

`src/content/blog/` 폴더에 Markdown 파일을 추가합니다. 파일 이름이 글 주소가 됩니다.

```md
---
title: '글 제목'
description: '한 줄 설명'
pubDate: 2026-12-13
category: '안드로이드'
tags: ['태그1', '태그2']
---

본문
```

- 새 글은 먼저 `drafts/` 폴더에 초안으로 씁니다. 이 폴더는 git에 올라가지 않고, 개발 서버에서만 "초안" 표시와 함께 보입니다. 검수가 끝난 글만 `src/content/blog/`로 옮겨서 발행합니다.
- `category`에는 `안드로이드`, `AI` 중 하나를 적습니다. 생략해도 됩니다. 카테고리를 추가하려면 `src/consts.ts`의 `CATEGORIES`에 한 줄 추가합니다.
- `draft: true`를 넣으면 개발 서버에서만 보이고 배포된 사이트에는 나오지 않습니다.
- 자세한 문법은 블로그의 "이 블로그에 글 쓰는 방법" 글을 참고하세요.

## 블로그 정보 바꾸기

| 바꿀 것                            | 파일                    |
| ---------------------------------- | ----------------------- |
| 블로그 제목, 소개, 이름, GitHub 주소 | `src/consts.ts`         |
| 소개 페이지 내용                   | `src/pages/about.astro` |
| 색상, 글꼴                         | `src/styles/global.css` |
| 파비콘                             | `public/favicon.svg`    |

## 배포

`main`(또는 `master`) 브랜치에 push하면 GitHub Actions가 자동으로 빌드해서 배포합니다 (`.github/workflows/deploy.yml`).

처음 한 번만 설정이 필요합니다.

1. GitHub에 **공개(public)** 저장소를 만들고 이 프로젝트를 push합니다.
   - 저장소 이름을 `<아이디>.github.io`로 하면 주소가 `https://<아이디>.github.io/`가 됩니다.
   - 다른 이름이면 `https://<아이디>.github.io/<저장소 이름>/`이 됩니다.
2. 저장소 **Settings > Pages > Source**를 **GitHub Actions**로 바꿉니다.

사이트 주소는 저장소 이름에 맞춰 자동으로 계산되므로 따로 설정할 것이 없습니다. 커스텀 도메인을 쓸 때만 `astro.config.mjs` 상단의 안내를 참고하세요.
