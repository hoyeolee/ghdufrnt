// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// 사이트 주소는 GitHub Actions가 넣어 주는 저장소 정보로 자동 계산한다.
//   - 저장소 이름이 <아이디>.github.io 이면  https://<아이디>.github.io/
//   - 그 외 이름이면                         https://<아이디>.github.io/<저장소>/
// 커스텀 도메인을 쓰려면 SITE_URL, BASE_PATH 환경 변수로 덮어쓴다.
const [owner = '', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site =
	process.env.SITE_URL ?? (owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321');
const base = process.env.BASE_PATH ?? (owner && !isUserSite ? `/${repo}` : '/');

// https://astro.build/config
export default defineConfig({
	site,
	base,
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			// 라이트/다크 테마를 함께 넣어 두고 CSS에서 전환한다.
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
		},
	},
});
