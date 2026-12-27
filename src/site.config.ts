// ─────────────────────────────────────────────────────────────────────────────
//  Single source of truth for site-wide settings.
//  Edit the values here to personalize the whole site.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
	// Brand.
	brand: 'Micro-Circuits Studio',
	wordmark: 'micro-circuits.cn',
	handle: '@bd7_iow',
	tagline: 'Open hardware from a small studio in Guangzhou, shipped worldwide.',
	description:
		'Micro-Circuits Studio designs small, open development boards, test tools, and sensor breakouts for makers and engineers worldwide. Pre-order, docs, and free engineering calculators.',

	// Canonical URL (used by the sitemap and SEO tags). Your real domain.
	url: 'https://micro-circuits.cn',

	// Contact & social.
	email: 'a693930096@gmail.com',
	location: 'Guangzhou, China',

	// ── Placeholder links — replace before launch ─────────────────────────────
	// PayPal.me or a PayPal "payment link" for the pre-order / deposit.
	paypal: 'https://paypal.me/microcircuits',
	github: 'https://github.com/micro-circuits',
	twitter: 'https://x.com/bd7_iow',
};

// Navigation shown in the marketing header.
export const NAV = [
	{ label: 'Products', href: '/products/' },
	{ label: 'Docs', href: '/docs/' },
	{ label: 'Tools', href: '/tools/' },
	{ label: 'About', href: '/#about' },
];
