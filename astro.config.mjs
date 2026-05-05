// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const customSiteUrl = process.env.PUBLIC_SITE_URL;
const inferredSiteUrl = process.env.GITHUB_ACTOR
	? `https://${process.env.GITHUB_ACTOR}.github.io`
	: 'https://example.com';
const shouldInferBase = !customSiteUrl && repositoryName && !repositoryName.endsWith('.github.io');

// https://astro.build/config
export default defineConfig({
	site: customSiteUrl ?? inferredSiteUrl,
	base: process.env.PUBLIC_BASE_PATH ?? (shouldInferBase ? `/${repositoryName}` : undefined),
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
});
