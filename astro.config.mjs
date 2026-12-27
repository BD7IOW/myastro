// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.config';

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	compressHTML: true,
	integrations: [
		starlight({
			title: SITE.brand,
			description: `Documentation for ${SITE.brand} products.`,
			disable404Route: true,
			logo: { src: './src/assets/logo.svg' },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/starlight.css'],
			head: [
				{
					tag: 'script',
					content: "document.documentElement.dataset.theme = 'dark';",
				},
			],
			social: [{ icon: 'github', label: 'GitHub', href: SITE.github }],
			sidebar: [
				{
					label: 'Site',
					items: [{ label: '← Back to main site', link: '/' }],
				},
				{
					label: 'Getting started',
					items: [
						{ label: 'Introduction', link: '/docs/' },
						{ label: 'Quick start', link: '/docs/getting-started/' },
					],
				},
				{
					label: 'Products',
					items: [
						{ label: 'TINY-32', link: '/docs/products/tiny-32/' },
						{ label: 'LOGIC-8', link: '/docs/products/logic-8/' },
						{ label: 'SENSE-HAT', link: '/docs/products/sense-hat/' },
					],
				},
				{
					label: 'Buying',
					items: [
						{ label: 'Payment & shipping', link: '/docs/payment-shipping/' },
						{ label: 'Refund & pre-order policy', link: '/docs/refund-policy/' },
					],
				},
				{
					label: 'Support',
					items: [
						{ label: 'Compliance & export', link: '/docs/compliance/' },
						{ label: 'FAQ', link: '/docs/faq/' },
					],
				},
			],
			lastUpdated: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			pagination: true,
			credits: false,
		}),
		sitemap(),
	],
});
