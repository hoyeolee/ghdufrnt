import { existsSync } from 'node:fs';
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

// 글 머리말의 category 에는 consts.ts 에 등록된 이름만 쓸 수 있다 (오타 방지).
const categoryNames = CATEGORIES.map((category) => category.name) as [string, ...string[]];

// 글 머리말(frontmatter) 형식. 발행된 글과 초안이 같은 형식을 쓴다.
const postSchema = ({ image }: SchemaContext) =>
	z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.enum(categoryNames).optional(),
		tags: z.array(z.string()).default([]),
		// true면 배포된 사이트에는 나오지 않는다 (개발 서버에서만 보임)
		draft: z.boolean().default(false),
		heroImage: z.optional(image()),
	});

// 발행된 글: src/content/blog/ 아래의 Markdown, MDX 파일
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

// 초안: drafts/ 폴더. git에 올라가지 않고 개발 서버에서만 보인다.
// 검수가 끝난 글은 파일을 src/content/blog/ 로 옮기면 발행 대상이 된다.
const drafts = defineCollection({
	loader: glob({ base: './drafts', pattern: '**/*.{md,mdx}' }),
	schema: (context) => postSchema(context).transform((data) => ({ ...data, draft: true })),
});

// drafts/ 는 git에 올라가지 않으므로 GitHub에서 빌드할 때는 폴더가 없다.
export const collections = existsSync('./drafts') ? { blog, drafts } : { blog };
