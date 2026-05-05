import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');

function isMarkdownFile(name) {
	return name.endsWith('.md') || name.endsWith('.mdx');
}

function walkMarkdownFiles(dirPath) {
	const out = [];
	for (const ent of fs.readdirSync(dirPath, { withFileTypes: true })) {
		const p = path.join(dirPath, ent.name);
		if (ent.isDirectory()) out.push(...walkMarkdownFiles(p));
		else if (ent.isFile() && isMarkdownFile(ent.name)) out.push(p);
	}
	return out;
}

function splitFrontmatter(markdown) {
	if (!markdown.startsWith('---\n')) return { fm: '', body: markdown };
	const end = markdown.indexOf('\n---\n', 4);
	if (end === -1) return { fm: '', body: markdown };
	return { fm: markdown.slice(0, end + '\n---\n'.length), body: markdown.slice(end + '\n---\n'.length) };
}

function applyReplacements(text) {
	// Korean colloquial -> neutral professional. Avoids word-boundary usage (not reliable for Korean).
	const rules = [
		// Light tone normalization (avoid meaning-changing deletes).
		[/시작해보고자 한다/g, '시작한다'],
		[/정리(를)? 해보고자 한다/g, '정리한다'],
		[/정리(를)? 해보려 한다/g, '정리한다'],
		[/정리를 할 예정인데/g, '정리한다'],
		[/정리를 할 예정/g, '정리한다'],
		[/정리할 예정/g, '정리한다'],
		[/살펴보자/g, '살펴본다'],
		[/알아보자/g, '확인한다'],
		[/생각해보자/g, '검토한다'],
		[/말해보자/g, '설명한다'],
		[/보자\./g, '본다.'],
		[/보자/g, '본다'],
		[/하겠다/g, '한다'],
		[/할 예정이다/g, '한다'],
		[/할 예정인데/g, '한다.'],
		[/틀릴거긴하다/g, '틀릴 수 있다'],
		[/틀릴 거긴 하다/g, '틀릴 수 있다'],
		[/삽질/g, '시행착오'],
		[/시행착오을/g, '시행착오를'],
		[/일단/g, '우선'],
		[/느낌으로/g, '관점으로'],
		[/굳이/g, ''],
		[/뭐냐면/g, '문제는'],
		[/어찌저찌/g, ''],
		[/그냥/g, ''],
		[/솔직히/g, ''],
		[/사실/g, ''],
		[/아무래도/g, ''],
		[/약간/g, ''],
		[/좀/g, ''],
		[/진짜/g, ''],
		[/너무/g, ''],
		[/막연히/g, ''],
		[/대충/g, ''],
		[/짱구를 굴려서/g, '스스로 사고해서'],
		[/못찾겠어서/g, '찾지 못해'],
		[/모르겠으면/g, '필요하면'],
		[/정답/g, '해답'],
		[/솔루션/g, '해법'],
		[/되시겠다/g, '이다'],
		[/하는거다/g, '하는 것이다'],
		[/하는 거다/g, '하는 것이다'],
		[/하는거/g, '하는 것'],
		[/거다/g, '것이다'],
		[/거임/g, '것이다'],
		[/거고/g, '것이고'],
		[/거라/g, '것이라'],
		[/거라서/g, '것이라서'],
		[/거라면/g, '것이라면'],
		[/거라고/g, '것이라고'],
		[/거니까/g, '것이므로'],
		[/거기 때문에/g, '따라서'],
		[/해보겠다/g, '정리한다'],
		[/해볼게/g, '정리한다'],
		[/해볼까/g, '검토한다'],
		[/해보자/g, '검토한다'],
		[/넘어가자/g, '넘어간다'],
		[/넘어가겠다/g, '넘어간다'],
		[/정리해보자/g, '정리한다'],
		[/정리해보겠다/g, '정리한다'],
		[/알아보자/g, '확인한다'],
		[/알아보겠다/g, '확인한다'],
		[/생각해보자/g, '검토한다'],
		[/생각해보겠다/g, '검토한다'],
		[/말해보자/g, '설명한다'],
		[/말해보겠다/g, '설명한다'],
		[/ㅋㅋ+/g, ''],
		[/ㅎㅎ+/g, ''],
		[/[ㅋㅎ]{2,}/g, ''],
		[/[!?]{2,}/g, '.'],
		[/\.\s*\.\s*\./g, '.'],
		[/~+/g, ''],
	];

	let out = text;
	for (const [re, rep] of rules) out = out.replace(re, rep);

	return out
		.replace(/[ \t]{2,}/g, ' ')
		.replace(/ \./g, '.')
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

function polishProseSegment(seg) {
	let s = applyReplacements(seg);
	s = s
		.replace(/입니다\.\s*입니다\./g, '입니다.')
		.replace(/다\.\s*다\./g, '다.')
		.replace(/것이다\.\s*것이다\./g, '것이다.')
		.replace(/입니다\.\s*다\./g, '입니다.');
	return s;
}

function polishFrontmatter(fm) {
	// Only polish description.
	return fm.replace(/^description:\s*'([\s\S]*?)'\s*$/m, (_, desc) => {
		const cleaned = polishProseSegment(desc);
		return `description: '${cleaned.replace(/'/g, "''")}'`;
	});
}

function polishMarkdownBody(body) {
	// Preserve fenced code blocks exactly.
	const parts = body.split(/```/);
	for (let i = 0; i < parts.length; i += 2) parts[i] = polishProseSegment(parts[i]);
	return parts.join('```');
}

function normalizeFenceSpacing(markdownBody) {
	return markdownBody
		// Join language line back onto fence line.
		.replace(/```\n([a-zA-Z0-9#+-]{1,20})\n/g, '```$1\n')
		// Ensure fences begin on new line.
		.replace(/([^\n])```/g, '$1\n```')
		.replace(/\n{3,}/g, '\n\n');
}

function main() {
	const files = walkMarkdownFiles(BLOG_DIR);
	let changed = 0;

	for (const file of files) {
		const raw = fs.readFileSync(file, 'utf8');
		const { fm, body } = splitFrontmatter(raw);
		const nextFm = fm ? polishFrontmatter(fm) : fm;
		const nextBody = normalizeFenceSpacing(polishMarkdownBody(body));
		const next = nextFm + nextBody;
		if (next !== raw) {
			fs.writeFileSync(file, next, 'utf8');
			changed += 1;
		}
	}

	console.log(`polished: ${changed} file(s)`);
}

main();

