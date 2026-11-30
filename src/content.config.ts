import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image: asset }) =>
		z.object({
			title: z.string(),
			// `description` doubles as the excerpt shown in the homepage feed.
			description: z.string(),
			// Optional subhed shown under the H1 on the post page only.
			subtitle: z.string().optional(),
			// Optional cover image: a path relative to the post file, pointing into
			// src/assets/posts/. Shown under the headline on the post page and in
			// the home page's "Latest post" card. `coverAlt` is its alt text.
			cover: asset().optional(),
			coverAlt: z.string().optional(),
			// Optional credit shown as a small caption under the cover.
			coverCredit: z.string().optional(),
			// Optional related posts, by post id (the filename without .md). Shown
			// as a "Related" block at the end of the post.
			related: z.array(z.string()).default([]),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// Optional tag chips shown at the bottom of a post.
			tags: z.array(z.string()).default([]),
			// Optional social/OG preview image (path under public/ or absolute URL).
			// When set, it overrides the auto-generated title card for this post.
			image: z.string().optional(),
			// Set only on posts migrated from the old Tumblr blog. When present,
			// the post is served at its original `/post/<tumblrId>/<slug>/` URL
			// (matching what search engines indexed) instead of `/blog/<slug>/`.
			tumblrId: z.string().optional(),
			// Set on posts republished from Medium. Points rel=canonical at the
			// original Medium URL so search engines credit that copy, not this one.
			canonical: z.string().url().optional(),
		}),
});

export const collections = { blog };
