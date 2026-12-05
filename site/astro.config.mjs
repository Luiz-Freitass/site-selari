// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Endereço oficial do site (usado em links completos, sitemap e dados para o Google)
  site: 'https://selari.com.br',
  // Estilo dentro da própria página: abre mais rápido (um pedido a menos) e vira um arquivo só
  build: { inlineStylesheets: 'always' },
  // Mapa das páginas para o Google (sitemap-index.xml), gerado a cada publicação. A página 404 e prévias ficam de fora.
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/previa') })],
});
