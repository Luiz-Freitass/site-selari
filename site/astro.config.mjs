// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Endereço oficial do site (usado em links completos, sitemap e dados para o Google)
  site: 'https://selari.com.br',
  // Estilo dentro da própria página: abre mais rápido (um pedido a menos) e vira um arquivo só
  build: { inlineStylesheets: 'always' },
});
