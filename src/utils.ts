import { type CollectionEntry, getCollection } from 'astro:content';
import { CATEGORIES } from './consts';

export type Post = CollectionEntry<'blog'>;

// 저장소 이름이 <아이디>.github.io 가 아니면 사이트가 /<저장소>/ 아래에 올라간다.
// 내부 링크는 모두 url()을 거쳐야 어느 경우에도 깨지지 않는다.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** 사이트 내부 경로에 base 경로를 붙인다. 예: url('/blog/') */
export function url(path = '/'): string {
	return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** 현재 주소에서 base 경로를 뗀 경로. 메뉴 활성 표시용. */
export function stripBase(pathname: string): string {
	return pathname.slice(BASE.length) || '/';
}

export function postUrl(post: Post): string {
	return url(`/blog/${post.id}/`);
}

/** 카테고리 이름으로 카테고리 페이지 주소를 만든다. 예: '안드로이드' -> /category/android/ */
export function categoryUrl(name: string): string {
	const slug = CATEGORIES.find((category) => category.name === name)?.slug ?? name;
	return url(`/category/${slug}/`);
}

export function tagUrl(tag: string): string {
	return url(`/tags/${encodeURIComponent(tag)}/`);
}

/**
 * 글을 최신순으로 가져온다.
 * 배포 빌드에는 발행된 글만 들어가고, 개발 서버에서는 drafts/ 폴더의 초안과 draft 글도 함께 보인다.
 */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	if (import.meta.env.DEV) {
		// 초안은 머리말 형식이 같으므로 발행된 글과 같은 타입으로 다룬다.
		// (drafts/ 폴더가 없으면 빈 목록이 온다)
		const drafts = ((await getCollection('drafts' as 'blog')) ?? []) as Post[];
		posts.push(...drafts);
	}
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 태그별 글 개수. 글이 많은 태그부터, 같으면 이름순. */
export function countTags(posts: Post[]): [tag: string, count: number][] {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
}
