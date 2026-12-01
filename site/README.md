# Site da Selari (Astro)

O site de verdade, montado com o Astro a partir do protótipo `../2026-11-30-prototipo-home.html` (versão 15).

## Como rodar

```sh
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site pronto na pasta dist/
```

## Onde fica cada coisa

- `src/data/site.ts`: número do WhatsApp, links de WhatsApp e lista de profissões. **Mudou aqui, muda no site todo.**
- `src/data/nichos.ts`: os ramos do topo da home (busca, site e mensagem de exemplo).
- `src/layouts/Base.astro`: o molde de toda página (cabeça, fontes, topo, rodapé, botão flutuante).
- `src/components/`: topo, rodapé, desenhos do vagalume e botão flutuante.
- `src/components/home/`: uma seção da home por arquivo.
- `src/styles/global.css`: o estilo do site.
- `src/scripts/home.js`: animações da home (busca do topo, calculadora, rastro e voo do vagalume).
- `public/`: arquivos servidos como estão (ícone da aba).

## Hospedagem

Cloudflare Pages, sem mensalidade: pasta raiz `site-selari/site`, comando `npm run build`, saída `dist`.
