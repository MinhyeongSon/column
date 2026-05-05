import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');

function isMarkdownFile(name) {
	return name.endsWith('.md') || name.endsWith('.mdx');
}

function walkFiles(dir) {
	let out = [];
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) out = out.concat(walkFiles(p));
		else if (ent.isFile() && isMarkdownFile(ent.name)) out.push(p);
	}
	return out;
}

function fixInlineFenceClosers(markdown) {
	// If a closing fence is immediately followed by text on same line, split it.
	// E.g. "```text" right after code should be "```\ntext"
	return markdown.replace(/```([^\n`])/g, '```\n$1');
}

function ensureBlankLineBeforeFence(markdown) {
	// Ensure a fence starts on a new line.
	return markdown.replace(/([^\n])```/g, '$1\n```');
}

function main() {
	const files = walkFiles(BLOG_DIR);
	let changed = 0;
	let oddFenceFiles = 0;

	for (const file of files) {
		const raw = fs.readFileSync(file, 'utf8');
		let next = raw;

		next = ensureBlankLineBeforeFence(next);
		next = fixInlineFenceClosers(next);
		// Common case: closing fence followed immediately by prose.
		next = next.replace(/```\s*([^\n])/g, '```\n$1');

		// Normalize any "``` \nlang" cases into "```lang"
		next = next.replace(/```\n([a-zA-Z0-9#+-]{1,20})\n/g, '```$1\n');

		// If fence count is odd, append a closing fence at end as last resort.
		const fenceCount = (next.match(/```/g) || []).length;
		if (fenceCount % 2 === 1) {
			oddFenceFiles += 1;
			next = `${next.trimEnd()}\n\n\`\`\`\n`;
		}

		if (next !== raw) {
			fs.writeFileSync(file, next, 'utf8');
			changed += 1;
		}
	}

	console.log(`fixed_files: ${changed}`);
	console.log(`odd_fence_files_appended: ${oddFenceFiles}`);
}

main();

