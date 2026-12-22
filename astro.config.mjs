import { defineConfig } from 'astro/config';

// GitHub Pages serves the site at https://le00pp.github.io/portfolio
export default defineConfig({
  site: 'https://le00pp.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
