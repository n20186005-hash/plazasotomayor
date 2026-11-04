import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const configuredSite = process.env.SITE?.trim() || 'https://plazasotomayor.com';

export default defineConfig({
  site: configuredSite,
  output: 'server',
  adapter: cloudflare({ configPath: './wrangler.jsonc' }),
  integrations: [sitemap({ filter: (url) => !/^\/(?:en\/|pt\/)?404(?:\/|$)/.test(new URL(url).pathname) })],
  vite: {
    plugins: [tailwindcss()]
  }
});
