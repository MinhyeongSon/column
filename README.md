# Column

흑백 에디토리얼 무드로 구성한 Astro 기반 기술 블로그 템플릿입니다. 긴 호흡의 소프트웨어 아티클, 매거진형 홈, 신문형 아카이브, GitHub Pages 배포를 기본값으로 잡았습니다.

## Stack

- Astro 6
- Content Collections (`src/content/blog`)
- Markdown / MDX
- GitHub Pages workflow

## Local Development

```bash
npm install
npm run dev
```

기본 개발 서버는 `http://localhost:4321`에서 열립니다.

## Writing

새 글은 `src/content/blog/` 아래에 `.md` 또는 `.mdx` 파일로 추가하면 됩니다. 현재 프론트매터는 아래 필드를 지원합니다.

```yaml
title: 글 제목
description: 카드/메타 설명
pubDate: 2026-05-01
updatedDate: 2026-05-05 # optional
heroImage: ../../assets/example.jpg # optional
heroAlt: 이미지 설명 # optional
eyebrow: Architecture
issue: Issue 01
featured: false
minutesToRead: 8
tags:
  - Systems
  - Platform
```

## Deploying to GitHub Pages

`.github/workflows/deploy.yml`가 포함되어 있어서 `main` 브랜치로 푸시하면 GitHub Actions로 배포할 수 있습니다.

1. GitHub 저장소의 `Settings > Pages`에서 Source를 `GitHub Actions`로 설정합니다.
2. 필요하면 `PUBLIC_SITE_URL`과 `PUBLIC_BASE_PATH`를 Actions 환경 변수로 지정합니다.
3. 커스텀 도메인을 쓸 경우 `PUBLIC_SITE_URL=https://your-domain.com` 형태로 설정하고, 필요하면 `public/CNAME` 파일을 추가합니다.

이 저장소는 기본적으로 GitHub 저장소 이름을 기준으로 `base`를 자동 추론하도록 구성했습니다. 예를 들어 저장소가 `column`이면 GitHub Pages 경로는 `/column/`을 사용합니다.

## Useful Commands

- `npm run dev`: 개발 서버
- `npm run build`: 프로덕션 빌드
- `npm run preview`: 빌드 결과 로컬 확인
