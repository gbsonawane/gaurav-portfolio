import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site, profile, links } from './src/data/portfolio.js'

// Writes the SEO and social tags into index.html from src/data/portfolio.js,
// so crawlers that do not run JavaScript still see them.
function seoTags() {
  const base = site.url.replace(/\/$/, '')
  const image = `${base}/og.png`
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })

  return {
    name: 'seo-tags',
    transformIndexHtml: () => [
      { tag: 'title', children: site.title, injectTo: 'head' },
      meta({ name: 'description', content: site.description }),
      meta({ name: 'author', content: profile.name }),
      meta({ property: 'og:type', content: 'website' }),
      meta({ property: 'og:site_name', content: profile.name }),
      meta({ property: 'og:title', content: site.title }),
      meta({ property: 'og:description', content: site.description }),
      meta({ property: 'og:image', content: image }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ property: 'og:image:alt', content: `${profile.name}, ${profile.title}` }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ...(base
        ? [
            meta({ property: 'og:url', content: `${base}/` }),
            { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
          ]
        : []),
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          jobTitle: profile.title,
          email: `mailto:${links.email}`,
          sameAs: [links.github, links.linkedin],
          ...(base && { url: `${base}/` }),
        }),
        injectTo: 'head',
      },
    ],
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoTags()],
})
