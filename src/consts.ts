// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Cory Bergman';
export const SITE_DESCRIPTION =
	'Cory Bergman combines AI and journalism to build mission-critical products in global security and disaster response. Co-founder and chief product officer of Factal. Writing and speaking on practical AI and verification.';

// Canonical URL for a blog post. Posts migrated from the old Tumblr blog keep
// their original `/post/<tumblrId>/<slug>/` path so search-indexed links don't
// break; native posts live at `/blog/<slug>/`.
export function postUrl(post: {
	id: string;
	data: { tumblrId?: string };
}): string {
	return post.data.tumblrId
		? `/post/${post.data.tumblrId}/${post.id}/`
		: `/blog/${post.id}/`;
}

// URL-safe slug for a tag chip, e.g. "breaking news" → "breaking-news".
// Used for both the /tags/<slug>/ routes and the links on tag chips, so they
// must stay in sync — always build tag links with this helper.
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

// Buttondown newsletter. The signup form posts here; the archive lives at `url`.
export const NEWSLETTER = {
	username: 'corybe',
	url: 'https://buttondown.com/corybe',
	subscribeAction: 'https://buttondown.com/api/emails/embed-subscribe/corybe',
};

// Social / nav links.
export const SOCIAL = {
	x: 'https://x.com/corybe',
	bluesky: 'https://bsky.app/profile/corybe.com',
	threads: 'https://www.threads.com/@corybe',
	facebook: 'https://www.facebook.com/cbergman',
	linkedin: 'https://www.linkedin.com/in/corybergman/',
	github: 'https://github.com/corybergman',
	email: 'mailto:blog+corybergman@gmail.com',
};
