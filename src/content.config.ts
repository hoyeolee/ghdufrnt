import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// src/content/blog/ 아래의 Markdown, MDX 파일을 글로 읽는다.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// 글 머리말(frontmatter) 형식
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			// true면 배포된 사이트에는 나오지 않는다 (개발 서버에서만 보임)
			draft: z.boolean().default(false),
			heroImage: z.optional(image()),
		}),
});

export const collections = { blog };
