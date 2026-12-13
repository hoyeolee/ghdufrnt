---
title: '이 블로그에 글 쓰는 방법'
description: '새 글 파일을 만드는 법과 자주 쓰는 마크다운 문법을 정리했습니다.'
pubDate: 2026-12-12
tags: ['블로그', '마크다운']
---

글을 쓸 때 참고하려고 정리한 안내서입니다. 필요 없어지면 이 파일(`src/content/blog/writing-guide.md`)을 지우면 됩니다.

## 새 글 만들기

`src/content/blog/` 폴더에 `.md` 파일을 하나 만들면 글이 됩니다. 파일 이름이 곧 주소가 됩니다. 예를 들어 `my-first-post.md`는 `/blog/my-first-post/`로 열립니다.

파일 맨 위에는 글 정보를 적습니다.

```md
---
title: '글 제목'
description: '목록과 검색 결과에 보이는 한 줄 설명'
pubDate: 2026-12-13
category: '안드로이드'
tags: ['Kotlin', 'Compose']
---

여기서부터 본문을 씁니다.
```

| 항목          | 필수 | 설명                                             |
| ------------- | ---- | ------------------------------------------------ |
| `title`       | 예   | 글 제목                                          |
| `description` | 예   | 한 줄 설명                                       |
| `pubDate`     | 예   | 작성일. 최신 글이 목록 위에 옵니다               |
| `updatedDate` |      | 수정일. 적으면 글 상단에 함께 표시됩니다         |
| `category`    |      | 카테고리. `안드로이드`, `AI` 중 하나             |
| `tags`        |      | 태그 목록                                        |
| `draft`       |      | `true`로 두면 배포된 사이트에는 나오지 않습니다  |
| `heroImage`   |      | 글 상단 대표 이미지 경로                         |

카테고리는 큰 주제 하나를 고르는 것이고, 태그는 세부 주제를 여러 개 붙이는 것입니다. 카테고리를 새로 만들려면 `src/consts.ts`의 `CATEGORIES`에 한 줄 추가합니다.

## 코드 블록

언어 이름을 적으면 문법에 맞게 색이 입혀집니다. 코드 블록에 마우스를 올리면 복사 버튼이 나옵니다.

```ts
interface Post {
	title: string;
	tags: string[];
}

function hasTag(post: Post, tag: string): boolean {
	return post.tags.includes(tag);
}
```

```bash
npm run dev
```

문장 안에서는 `const answer = 42`처럼 짧은 코드를 넣을 수 있습니다.

## 자주 쓰는 문법

### 강조와 링크

**굵게**, _기울임_, ~~취소선~~을 쓸 수 있고, [Astro 문서](https://docs.astro.build)처럼 링크를 겁니다.

### 목록

- 순서 없는 목록
  - 들여쓰면 하위 항목
- 두 번째 항목

1. 순서 있는 목록
2. 두 번째 단계

### 인용

> 나중에 다시 볼 내용을 인용으로 적어 둡니다.

### 이미지

이미지 파일을 글과 같은 폴더에 두고 상대 경로로 넣습니다. 빌드할 때 크기가 자동으로 최적화됩니다.

```md
![이미지 설명](./screenshot.png)
```
