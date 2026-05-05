export function normalizePath(path = '/') {
	if (!path) return '/';

	let normalized = path.startsWith('/') ? path : `/${path}`;
	const hasFileExtension = /\.[a-z0-9]+$/i.test(normalized);

	if (!hasFileExtension && !normalized.endsWith('/')) {
		normalized = `${normalized}/`;
	}

	return normalized.replace(/\/{2,}/g, '/');
}

export function withBase(path = '/') {
	const normalized = normalizePath(path);
	const base = import.meta.env.BASE_URL;

	if (normalized === '/') {
		return base;
	}

	return `${base}${normalized.slice(1)}`;
}
