// ─────────────────────────────────────────────────────────────────────────────
//  Single source of truth for site-wide settings.
//  Edit the values here to personalize the whole site before launch.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
	// Brand — replace with your own name / handle.
	brand: 'TINYBYTE LABS',
	wordmark: 'tinybyte.labs',
	handle: '@tinybyte_labs',
	tagline: 'Independent open hardware, designed in China, shipped worldwide.',
	description:
		'TinyByte Labs is a one-person electronics studio designing small, open development boards, test tools, and sensor breakouts. Pre-order, docs, and free engineering calculators.',

	// Canonical URL (used by the sitemap and SEO tags). Set to your real domain.
	url: 'https://tinybyte.labs',

	// Contact & social.
	email: 'hello@tinybyte.labs',
	location: 'Shenzhen, China',

	// ── Placeholder links — replace before launch ─────────────────────────────
	// PayPal.me or a PayPal "payment link" for the pre-order / deposit.
	paypal: 'https://paypal.me/tinybytelabs',
	github: 'https://github.com/tinybyte-labs',
	twitter: 'https://x.com/tinybyte_labs',
};

// Navigation shown in the marketing header.
export const NAV = [
	{ label: 'Products', href: '/products/' },
	{ label: 'Docs', href: '/docs/' },
	{ label: 'Tools', href: '/tools/' },
	{ label: 'About', href: '/#about' },
];

