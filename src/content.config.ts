import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional().default(''),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			heroAlt: z.string().optional(),
			eyebrow: z.string().default('Essay'),
			issue: z.string().default('Issue 01'),
			featured: z.boolean().default(false),
			minutesToRead: z.number().int().positive().default(5),
			tags: z.array(z.string()).default([]),
		}),
});

export const collections = { blog };
