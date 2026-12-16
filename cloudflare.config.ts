import { defineConfig } from 'cf/config';

// The Worker that serves the site. The Astro adapter supplies the entrypoint and the assets.
export default defineConfig({
    worker: {
        name: 'telesphorepo-website',
        compatibilityDate: '2026-07-01',
        compatibilityFlags: ['nodejs_compat'],
    },
});
