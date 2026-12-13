// 블로그 기본 정보. 이 파일만 고치면 사이트 전체에 반영된다.

/** 블로그 제목 (헤더, 브라우저 탭, RSS에 표시) */
export const SITE_TITLE = '개발 블로그';

/** 블로그 한 줄 소개 (첫 화면, 검색 결과 설명에 표시) */
export const SITE_DESCRIPTION = '개발하며 배운 것들을 기록합니다.';

/** 글쓴이 이름 (푸터에 표시) */
export const AUTHOR = '이호열';

/** GitHub 프로필 주소. 예: 'https://github.com/아이디'. 비워 두면 아이콘이 표시되지 않는다. */
export const GITHUB_URL = 'https://github.com/hoyeolee';

/**
 * 카테고리 목록. 여기에 한 줄 추가하면 새 카테고리가 생긴다.
 *   - name: 화면에 보이는 이름. 글 머리말의 category 에 이 이름을 그대로 적는다.
 *   - slug: 주소에 쓰이는 영문 이름. 예: /category/android/
 */
export const CATEGORIES = [
	{ slug: 'android', name: '안드로이드' },
	{ slug: 'ai', name: 'AI' },
] as const;

/** 첫 화면에 보여 줄 최근 글 개수 */
export const RECENT_POST_COUNT = 5;
