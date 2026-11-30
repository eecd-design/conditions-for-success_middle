// 1. Import utilities from `astro:content`
import { defineCollection, z } from 'astro:content';

// 2. Import loader(s)
import { glob, file } from 'astro/loaders';

// 3. Define your collection(s)
const indicators = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/indicators' }),
	schema: z.object({
		tag: z.string(),
		title: z.string(),
		colour: z.string(),
	}),
});

const components = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/components' }),
	schema: z.object({
		indicator: z.string(),
		tag: z.string(),
		title: z.string(),
		explainerResource: z.optional(z.string()),
		initiating: z.object({
			considerations: z.array(
				z.object({
					tag: z.string(),
					title: z.string(),
					compass: z.boolean(),
					categories: z.array(z.string()),
				}),
			),
		}),
		implementing: z.object({
			considerations: z.array(
				z.object({
					tag: z.string(),
					title: z.string(),
					compass: z.boolean(),
					categories: z.array(z.string()),
				}),
			),
		}),
		developing: z.object({
			considerations: z.array(
				z.object({
					tag: z.string(),
					title: z.string(),
					compass: z.boolean(),
					categories: z.array(z.string()),
				}),
			),
		}),
		sustaining: z.object({
			considerations: z.array(
				z.object({
					tag: z.string(),
					title: z.string(),
					compass: z.boolean(),
					categories: z.array(z.string()),
				}),
			),
		}),
	}),
});

const resources = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/resources' }),
	schema: z.object({
		title: z.string(),
		published: z.boolean(),
		dateAdded: z.date(),
		description: z.optional(z.string()),
		type: z.string(),
		topics: z.array(z.string()),
		external: z.object({
			discriminant: z.boolean(),
			value: z.optional(
				z.object({
					url: z.optional(z.string()),
					fileType: z.optional(z.string()),
				}),
			),
		}),
		linkAction: z.string(),
		linkedIndicators: z.array(z.string()),
		linkedComponents: z.array(z.string()),
		linkedConsiderations: z.array(z.string()),
	}),
});

const training = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/training' }),
	schema: z.object({
		title: z.string(),
		published: z.boolean(),
		dateAdded: z.date(),
		order: z.optional(z.number()),
		dateStart: z.optional(z.date()),
		type: z.string(),
		audience: z.array(z.string()),
		provider: z.array(z.string()),
		location: z.string(),
		duration: z.optional(z.number()),
		description: z.string(),
		topics: z.array(z.string()),
		external: z.object({
			discriminant: z.boolean(),
			value: z.optional(
				z.object({
					url: z.optional(z.string()),
					fileType: z.optional(z.string()),
				}),
			),
		}),
		linkAction: z.string(),
		linkedIndicators: z.array(z.string()),
		linkedComponents: z.array(z.string()),
		linkedConsiderations: z.array(z.string()),
	}),
});

const guides = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/guides' }),
	schema: z.object({
		title: z.string(),
		published: z.boolean(),
		dateAdded: z.date(),
		featured: z.boolean(),
		order: z.optional(z.number()),
		type: z.string(),
		description: z.string(),
		topics: z.array(z.string()),
		external: z.object({
			discriminant: z.boolean(),
			value: z.optional(
				z.object({
					url: z.optional(z.string()),
					fileType: z.optional(z.string()),
				}),
			),
		}),
		linkAction: z.string(),
	}),
});

const faq = defineCollection({
	loader: glob({ pattern: '**/*.yaml', base: './src/content/faq' }),
	schema: z.object({
		question: z.string(),
		published: z.boolean(),
		dateAdded: z.date(),
		order: z.optional(z.number()),
	}),
});

// 4. Export a single `collections` object to register your collection(s)
export const collections = { indicators, components, resources, training, guides, faq };
