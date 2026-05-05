import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ORIGIN_DIR = path.join(ROOT, 'origin-contents');
const OUT_CONTENT_DIR = path.join(ROOT, 'src', 'content', 'blog');
const OUT_ASSETS_DIR = path.join(ROOT, 'src', 'assets', 'blog');
const ASSET_PREFIX_FROM_CATEGORY = '../../../assets';

// User-approved inclusion list.
const INCLUDED = new Set([
	// Web/JS/etc (50)
	2, 3, 4, 7, 11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 27, 37, 38, 41, 43,
	44, 47, 48, 56, 61, 62, 65, 75, 77, 78, 79, 80, 82, 83, 86, 92, 93, 94, 95,
	99, 101, 102, 104, 109, 118, 121, 122, 123, 125, 126,
	// Coding tests (11)
	5, 6, 8, 9, 26, 31, 33, 34, 35, 36, 42,
	// Algorithm / DS (3)
	10, 72, 103,
	// Mobile (5)
	50, 51, 52, 53, 54,
	// Java / Debug (2)
	119, 133,
	// Principles (1)
	40,
]);

function ensureDir(p) {
	fs.mkdirSync(p, { recursive: true });
}

function rmDir(p) {
	if (!fs.existsSync(p)) return;
	fs.rmSync(p, { recursive: true, force: true });
}

function stripTags(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]+>/g, ' ');
}

function decodeEntitiesFragment(s) {
	return s
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
		.replace(/\s+/g, ' ')
		.trim();
}

function decodeEntitiesDoc(s) {
	return s
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
		.replace(/[ \t]+\n/g, '\n')
		.replace(/\n[ \t]+/g, '\n')
		.replace(/[ \t]{2,}/g, ' ')
		.trim();
}

function parseFirst(regex, html) {
	const m = html.match(regex);
	return m ? m[1] : '';
}

function slugifyAscii(s) {
	const cleaned = s
		.normalize('NFKD')
		.replace(/\[[^\]]+\]\s*/g, '')
		.replace(/[()]/g, ' ')
		.replace(/['"]/g, '')
		.replace(/&/g, ' and ')
		.replace(/[^a-zA-Z0-9\s-]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.toLowerCase();
	const slug = cleaned.replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
	return slug.length > 0 ? slug : '';
}

function pickEyebrow(category, title) {
	const t = `${category} ${title}`.toLowerCase();
	if (t.includes('react')) return 'React';
	if (t.includes('next.js') || t.includes('nextjs')) return 'Next.js';
	if (t.includes('typescript')) return 'TypeScript';
	if (t.includes('javascript') || t.includes('js')) return 'JavaScript';
	if (t.includes('http')) return 'HTTP';
	if (t.includes('rest')) return 'REST';
	if (t.includes('docker')) return 'Docker';
	if (t.includes('nginx')) return 'NGINX';
	if (t.includes('deployment') || t.includes('배포')) return 'Deployment';
	if (t.includes('코딩테스트')) return 'Coding Test';
	if (t.includes('algorithm') || t.includes('dfs') || t.includes('자료구조')) return 'Algorithm';
	if (t.includes('flutter') || t.includes('react native') || t.includes('mobileapp') || t.includes('app'))
		return 'Mobile';
	if (t.includes('debug') || t.includes('트러블')) return 'Debugging';
	if (t.includes('arch') || t.includes('msa') || t.includes('monolith')) return 'Architecture';
	if (t.includes('git')) return 'Git';
	if (t.includes('css')) return 'CSS';
	if (t.includes('html')) return 'HTML';
	if (t.includes('dom')) return 'DOM';
	return 'Post';
}

function eyebrowToSlugPrefix(eyebrow) {
	switch (eyebrow) {
		case 'React':
			return 'react';
		case 'Next.js':
			return 'nextjs';
		case 'TypeScript':
			return 'typescript';
		case 'JavaScript':
			return 'javascript';
		case 'HTTP':
			return 'http';
		case 'REST':
			return 'rest';
		case 'Docker':
			return 'docker';
		case 'NGINX':
			return 'nginx';
		case 'Deployment':
			return 'deployment';
		case 'Algorithm':
			return 'algorithm';
		case 'Coding Test':
			return 'codingtest';
		case 'Mobile':
			return 'mobile';
		case 'Debugging':
			return 'debugging';
		case 'Architecture':
			return 'architecture';
		case 'Git':
			return 'git';
		case 'CSS':
			return 'css';
		case 'HTML':
			return 'html';
		case 'DOM':
			return 'dom';
		default:
			return 'post';
	}
}

function normalizeCodeFenceLang(langRaw) {
	const lang = (langRaw || '').toLowerCase().trim();
	if (!lang) return '';
	if (lang === 'lasso' || lang === 'pf') return '';
	return lang.replace(/[^a-z0-9#+-]/g, '');
}

function rewriteImageSrcWithPrefix(src, slug, assetPrefix) {
	const m = src.match(/\.\/img\/([^/?#]+)(?:[?#].*)?$/);
	if (m) return `${assetPrefix}/blog/${slug}/${m[1]}`;
	return src;
}

function htmlToMarkdown(bodyHtml, { slug, assetPrefix }) {
	let s = bodyHtml.replace(/\r\n/g, '\n');

	s = s.replace(
		/<pre[^>]*?(?:data-ke-language="([^"]+)")?[^>]*class="([^"]*)"[^>]*>\s*<code>([\s\S]*?)<\/code>\s*<\/pre>/gi,
		(_, dataLang, className, code) => {
			const lang = normalizeCodeFenceLang(
				((dataLang || className || '').split(/\s+/).filter(Boolean)[0] || '').trim(),
			);
			const decoded = decodeEntitiesDoc(code.replace(/<\/?[^>]+>/g, ''));
			return `\n\n\`\`\`${lang}\n${decoded}\n\`\`\`\n\n`;
		},
	);

	s = s.replace(
		/<figure[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*>[\s\S]*?(?:<figcaption[^>]*>([\s\S]*?)<\/figcaption>)?[\s\S]*?<\/figure>/gi,
		(_, src, cap) => {
			const caption = decodeEntitiesFragment(stripTags(cap || '')) || '';
			const outSrc = rewriteImageSrcWithPrefix(src, slug, assetPrefix);
			return `\n\n![${caption}](${outSrc})\n\n`;
		},
	);

	s = s.replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, (_, src) => {
		const outSrc = rewriteImageSrcWithPrefix(src, slug, assetPrefix);
		return `\n\n![](${outSrc})\n\n`;
	});

	s = s.replace(
		/<h3[^>]*>([\s\S]*?)<\/h3>/gi,
		(_, t) => `\n\n### ${decodeEntitiesFragment(stripTags(t))}\n\n`,
	);
	s = s.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, t) => `\n\n#### ${decodeEntitiesFragment(stripTags(t))}\n\n`);
	s = s.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, (_, t) => `\n\n##### ${decodeEntitiesFragment(stripTags(t))}\n\n`);

	s = s.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `**${decodeEntitiesFragment(stripTags(t))}**`);
	s = s.replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `*${decodeEntitiesFragment(stripTags(t))}*`);

	s = s.replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
		const label = decodeEntitiesFragment(stripTags(text)) || href;
		return `[${label}](${href})`;
	});

	s = s.replace(/<\/li>\s*<li[^>]*>/gi, '</li>\n<li>');
	s = s.replace(/<ul[^>]*>/gi, '\n');
	s = s.replace(/<\/ul>/gi, '\n');
	s = s.replace(/<ol[^>]*>/gi, '\n');
	s = s.replace(/<\/ol>/gi, '\n');
	s = s.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `- ${decodeEntitiesFragment(stripTags(t))}\n`);

	s = s.replace(/<br\s*\/?>/gi, '\n');
	s = s.replace(/<hr\s*\/?>/gi, '\n\n---\n\n');
	s = s.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, t) => {
		const txt = decodeEntitiesFragment(stripTags(t));
		if (!txt) return '\n';
		return `\n\n${txt}\n\n`;
	});

	s = s.replace(/<[^>]+>/g, '');
	s = decodeEntitiesDoc(s);

	return `${s.replace(/\n{4,}/g, '\n\n\n').trim()}\n`;
}

function listOriginDirs() {
	return fs
		.readdirSync(ORIGIN_DIR, { withFileTypes: true })
		.filter((d) => d.isDirectory() && /^\d+$/.test(d.name))
		.map((d) => Number(d.name))
		.sort((a, b) => a - b);
}

function findHtmlFile(dirNumber) {
	const dir = path.join(ORIGIN_DIR, String(dirNumber));
	const files = fs.readdirSync(dir);
	const html = files.find((f) => f.toLowerCase().endsWith('.html'));
	if (!html) throw new Error(`No html found in ${dir}`);
	return path.join(dir, html);
}

function copyDir(srcDir, dstDir) {
	if (!fs.existsSync(srcDir)) return;
	ensureDir(dstDir);
	for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
		const from = path.join(srcDir, ent.name);
		const to = path.join(dstDir, ent.name);
		if (ent.isDirectory()) copyDir(from, to);
		else fs.copyFileSync(from, to);
	}
}

function extractFirstParagraphText(bodyHtml) {
	const paras = [...bodyHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
	for (const m of paras) {
		const txt = decodeEntitiesFragment(stripTags(m[1] || ''));
		if (txt && txt.length >= 10) return txt;
	}
	return decodeEntitiesFragment(stripTags(bodyHtml));
}

function cleanupGeneratedContentDirs() {
	const generatedDirs = [
		'codingtest',
		'algorithm',
		'react',
		'javascript',
		'typescript',
		'nextjs',
		'html',
		'css',
		'dom',
		'http',
		'rest',
		'nginx',
		'docker',
		'deployment',
		'git',
		'debugging',
		'architecture',
		'mobile',
		'post',
	];
	for (const d of generatedDirs) rmDir(path.join(OUT_CONTENT_DIR, d));
}

function main() {
	ensureDir(path.join(ROOT, 'scripts'));
	ensureDir(OUT_CONTENT_DIR);
	ensureDir(OUT_ASSETS_DIR);

	cleanupGeneratedContentDirs();

	const allDirs = listOriginDirs();
	const targetDirs = allDirs.filter((n) => INCLUDED.has(n));

	let migrated = 0;
	for (const n of targetDirs) {
		const htmlPath = findHtmlFile(n);
		const html = fs.readFileSync(htmlPath, 'utf8');

		const rawTitle =
			parseFirst(/<h2 class="title-article">([\s\S]*?)<\/h2>/i, html) ||
			parseFirst(/<title>([\s\S]*?)<\/title>/i, html);
		const title = decodeEntitiesFragment(stripTags(rawTitle)) || `Post ${n}`;

		const category = decodeEntitiesFragment(parseFirst(/<p class="category">([\s\S]*?)<\/p>/i, html));
		const dateRaw = decodeEntitiesFragment(parseFirst(/<p class="date">([\s\S]*?)<\/p>/i, html));
		const pubDate = (dateRaw.match(/\d{4}-\d{2}-\d{2}/) || [])[0] || '2023-01-01';

		const bodyMatch = html.match(/<div class="contents_style">\s*([\s\S]*?)\s*<\/div>/i);
		const bodyHtml = bodyMatch ? bodyMatch[1] : '';
		if (!bodyHtml) continue;

		const tagsRaw = decodeEntitiesFragment(parseFirst(/<div class="tags">([\s\S]*?)<\/div>/i, html));
		const tags = tagsRaw
			.split('#')
			.map((t) => t.trim())
			.filter(Boolean);

		const eyebrow = pickEyebrow(category, title);
		const slugPrefix = eyebrowToSlugPrefix(eyebrow);
		const baseSlug = slugifyAscii(title);
		const compactBase = baseSlug.replace(new RegExp(`^${slugPrefix}-?`), '').replace(/^-+/, '');
		const slug = (compactBase ? `${slugPrefix}-${compactBase}` : `${slugPrefix}-${n}`).slice(0, 80);

		const originImgDir = path.join(ORIGIN_DIR, String(n), 'img');
		const outImgDir = path.join(OUT_ASSETS_DIR, slug);
		copyDir(originImgDir, outImgDir);

		const firstImg = (() => {
			const m = bodyHtml.match(/<img[^>]*src="([^"]+)"[^>]*>/i);
			return m ? rewriteImageSrcWithPrefix(m[1], slug, ASSET_PREFIX_FROM_CATEGORY) : '';
		})();

		const descriptionSource = extractFirstParagraphText(bodyHtml);
		const description = (descriptionSource.slice(0, 140) || title).replace(/\s+$/g, '');
		const fullText = decodeEntitiesFragment(stripTags(bodyHtml)).replace(/\s+/g, ' ').trim();
		const minutesToRead = Math.max(2, Math.round(fullText.length / 600));

		const heroImage = firstImg || `${ASSET_PREFIX_FROM_CATEGORY}/blog-placeholder-${((n - 1) % 5) + 1}.jpg`;
		const heroAlt = title;

		const mdBody = htmlToMarkdown(bodyHtml, { slug, assetPrefix: ASSET_PREFIX_FROM_CATEGORY });

		const frontmatter =
			`---\n` +
			`title: '${title.replace(/'/g, "''")}'\n` +
			`description: '${description.replace(/'/g, "''")}'\n` +
			`pubDate: ${pubDate}\n` +
			`heroImage: ${heroImage}\n` +
			`heroAlt: '${heroAlt.replace(/'/g, "''")}'\n` +
			`eyebrow: '${eyebrow.replace(/'/g, "''")}'\n` +
			`issue: 'Issue 02'\n` +
			`minutesToRead: ${minutesToRead}\n` +
			(tags.length
				? `tags:\n${tags.map((t) => `  - ${t.replace(/'/g, "''")}\n`).join('')}`
				: `tags: []\n`) +
			`---\n\n`;

		const outDir = path.join(OUT_CONTENT_DIR, slugPrefix);
		ensureDir(outDir);
		const basename = compactBase ? `${compactBase}.md` : `${n}.md`;
		fs.writeFileSync(path.join(outDir, basename), frontmatter + mdBody, 'utf8');
		migrated += 1;
	}

	console.log(`Migrated: ${migrated} posts`);
}

main();

