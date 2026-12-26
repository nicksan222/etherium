import { defineConfig } from 'astro/config';

// `site` arrives with the domain.
export default defineConfig({
  trailingSlash: 'always',
  devToolbar: { enabled: false }
});
