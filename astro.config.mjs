// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is what makes canonical URLs, Open Graph images and the sitemap
// absolute — social platforms and search engines reject relative ones.
// https://astro.build/config
export default defineConfig({
	site: 'https://www.fxrxh.com',
	integrations: [
		// The throwaway comparison pages are noindex; keep them out of the
		// sitemap too, so nothing points a crawler at them in the first place.
		sitemap({
			filter: (page) =>
				!/\/(art-layouts|hover-options|list-options|home-layouts|home-ideas)\/?$|\/directions(\/|$)/.test(page),
		}),
	],
});
